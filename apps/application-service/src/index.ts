import { randomUUID } from "node:crypto";
import {
  correlationMiddleware,
  createDeadLetterQueue,
  createLogger,
  createQueue,
  createRedisConnection,
  getCurrentTime,
  QUEUE_NAMES,
  readPort,
  redisHealthCheck,
  registerHealthRoute,
  runStartupWithPrismaPush,
  startOutboxPoller,
  startServer,
  requireAuth,
  type AuthenticatedRequest,
} from "@parikshahub/shared";
import cors from "cors";
import express from "express";
import { PrismaClient } from "./generated/prisma/index.js";
import { registerAuthRoutes, seedDefaultAdmin } from "./authRoutes.js";

const service = "application-service";
const logger = createLogger(service);
const SIMULATOR_URL = process.env.SIMULATOR_URL || "http://simulators:3004";

function withAdmitCardKey<T extends { rollNumber: string | null }>(app: T) {
  return {
    ...app,
    admitCardKey: app.rollNumber ? `admit-cards/${app.rollNumber}.html` : null,
  };
}

try {
  const port = readPort(3001);
  const prisma = new PrismaClient();
  const redis = createRedisConnection();
  const deadLetterQueue = createDeadLetterQueue(redis);

  const admitCardQueue = createQueue(QUEUE_NAMES.admitCard, redis);
  const notificationQueue = createQueue(QUEUE_NAMES.notification, redis);

  const outboxPoller = startOutboxPoller({
    prisma,
    deadLetterQueue,
    logger,
    getQueueForEvent: (event: { aggregateType: string; eventType: string }) => {
      if (event.eventType === "APPLICATION_SUBMITTED") {
        return admitCardQueue;
      }
      return notificationQueue;
    },
  });

  const app = express();
  app.disable("x-powered-by");
  app.use(cors());
  app.use(express.json());
  app.use(correlationMiddleware);

  registerHealthRoute(app, {
    service,
    logger,
    checks: [
      {
        name: "postgres",
        run: async () => {
          await prisma.$queryRawUnsafe("SELECT 1");
        },
      },
      redisHealthCheck(redis),
    ],
    now: () => getCurrentTime(redis),
  });

  registerAuthRoutes(app, prisma);

  // 1. Create Application (Idempotent via Idempotency-Key header)
  app.post("/applications", async (req, res) => {
    try {
      const { examId, candidateName, candidateEmail, candidatePhone } = req.body ?? {};
      if (!examId || !candidateName || !candidateEmail || !candidatePhone) {
        res.status(400).json({ error: "examId, candidateName, candidateEmail, and candidatePhone are required" });
        return;
      }

      const idempotencyKey =
        (req.header("idempotency-key") || req.body?.idempotencyKey || randomUUID()).toString();

      const existing = await prisma.application.findUnique({
        where: { idempotencyKey },
        include: { payments: true },
      });

      if (existing) {
        res.status(200).json({ idempotent: true, application: withAdmitCardKey(existing) });
        return;
      }

      const created = await prisma.application.create({
        data: {
          examId: String(examId),
          candidateName: String(candidateName),
          candidateEmail: String(candidateEmail),
          candidatePhone: String(candidatePhone),
          idempotencyKey,
          status: "PAYMENT_PENDING",
        },
        include: { payments: true },
      });

      res.status(201).json({ idempotent: false, application: withAdmitCardKey(created) });
    } catch (err) {
      logger.error({ err }, "failed to create application");
      res.status(500).json({ error: "Failed to create application" });
    }
  });

  // 2. List & Get Applications
  app.get("/applications", requireAuth(), async (req: AuthenticatedRequest, res) => {
    try {
      const where = req.user?.role === "CANDIDATE" ? { candidateEmail: req.user.email } : undefined;
      const apps = await prisma.application.findMany({
        where,
        include: { payments: true },
        orderBy: { createdAt: "desc" },
      });
      res.json({ applications: apps.map(withAdmitCardKey) });
    } catch (err) {
      logger.error({ err }, "failed to list applications");
      res.status(500).json({ error: "Failed to list applications" });
    }
  });

  app.get("/applications/:id", requireAuth(), async (req: AuthenticatedRequest, res) => {
    try {
      const application = await prisma.application.findUnique({
        where: { id: req.params.id },
        include: { payments: true },
      });
      if (!application) {
        res.status(404).json({ error: "Application not found" });
        return;
      }
      if (req.user?.role === "CANDIDATE" && application.candidateEmail.toLowerCase() !== req.user.email.toLowerCase()) {
        res.status(403).json({ error: "Forbidden: cannot view another candidate's application" });
        return;
      }
      res.json({ application: withAdmitCardKey(application) });
    } catch (err) {
      logger.error({ err }, "failed to fetch application");
      res.status(500).json({ error: "Failed to fetch application" });
    }
  });

  // Shared idempotent payment finalizer (used by /webhooks/payment and /pay)
  async function finalizePaymentWebhook(params: {
    applicationId: string;
    externalTxnId: string;
    amount: number;
    idempotencyKey: string;
    correlationId: string;
  }) {
    return prisma.$transaction(async (tx) => {
      const application = await tx.application.findUnique({
        where: { id: params.applicationId },
      });
      if (!application) {
        return { notFound: true as const };
      }

      if (application.status === "SUBMITTED" || application.status === "ADMIT_CARD_READY") {
        return { duplicate: true as const, application };
      }

      await tx.payment.upsert({
        where: { idempotencyKey: params.idempotencyKey },
        update: {
          externalTxnId: params.externalTxnId,
          status: "SUCCESS",
          amount: params.amount,
        },
        create: {
          applicationId: application.id,
          idempotencyKey: params.idempotencyKey,
          externalTxnId: params.externalTxnId,
          amount: params.amount,
          status: "SUCCESS",
        },
      });

      const updated = await tx.application.update({
        where: { id: application.id },
        data: {
          status: "SUBMITTED",
          paymentRef: params.externalTxnId,
        },
      });

      await tx.outboxEvent.create({
        data: {
          aggregateType: "Application",
          aggregateId: updated.id,
          eventType: "APPLICATION_SUBMITTED",
          correlationId: params.correlationId,
          payload: {
            applicationId: updated.id,
            examId: updated.examId,
            candidateName: updated.candidateName,
            candidateEmail: updated.candidateEmail,
            paymentRef: params.externalTxnId,
          },
        },
      });

      return { duplicate: false as const, application: updated };
    });
  }

  // 3. Initiate Payment via Simulator
  app.post("/applications/:id/pay", async (req, res) => {
    try {
      const application = await prisma.application.findUnique({
        where: { id: req.params.id },
      });
      if (!application) {
        res.status(404).json({ error: "Application not found" });
        return;
      }

      if (application.status === "SUBMITTED" || application.status === "ADMIT_CARD_READY") {
        res.status(200).json({ idempotent: true, application: withAdmitCardKey(application) });
        return;
      }

      const amount = Number(req.body?.amount ?? 500);
      const idempotencyKey =
        (req.header("idempotency-key") || req.body?.idempotencyKey || `pay-${application.id}`).toString();
      const correlationId = req.header("x-correlation-id") || randomUUID();

      await prisma.payment.upsert({
        where: { idempotencyKey },
        update: {},
        create: {
          applicationId: application.id,
          idempotencyKey,
          amount,
          status: "INITIATED",
        },
      });

      const simRes = await fetch(`${SIMULATOR_URL}/payments/charge`, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-correlation-id": correlationId,
        },
        body: JSON.stringify({ applicationId: application.id, amount, idempotencyKey }),
      });

      if (!simRes.ok) {
        const errBody = await simRes.text();
        await prisma.payment.update({
          where: { idempotencyKey },
          data: { status: "FAILED" },
        });
        res.status(502).json({ error: "Payment simulator failed", details: errBody });
        return;
      }

      const simData = (await simRes.json()) as {
        externalTxnId: string;
        amount: number;
        duplicateWebhook?: boolean;
      };

      const result = await finalizePaymentWebhook({
        applicationId: application.id,
        externalTxnId: simData.externalTxnId,
        amount: simData.amount ?? amount,
        idempotencyKey,
        correlationId,
      });

      // If simulator has duplicateWebhook enabled, fire a second identical pass to exercise idempotency
      if (simData.duplicateWebhook) {
        await finalizePaymentWebhook({
          applicationId: application.id,
          externalTxnId: simData.externalTxnId,
          amount: simData.amount ?? amount,
          idempotencyKey,
          correlationId,
        });
      }

      if ("notFound" in result) {
        res.status(404).json({ error: "Application not found" });
        return;
      }

      res.status(200).json({
        duplicate: result.duplicate,
        application: withAdmitCardKey(result.application),
      });
    } catch (err) {
      logger.error({ err }, "payment processing failed");
      res.status(502).json({ error: "Payment processing failed" });
    }
  });

  // 4. Idempotent Payment Webhook Receiver
  app.post("/webhooks/payment", async (req, res) => {
    try {
      const { applicationId, externalTxnId, amount, idempotencyKey } = req.body ?? {};
      if (!applicationId || !externalTxnId) {
        res.status(400).json({ error: "applicationId and externalTxnId are required" });
        return;
      }

      const correlationId = req.header("x-correlation-id") || randomUUID();
      const result = await finalizePaymentWebhook({
        applicationId: String(applicationId),
        externalTxnId: String(externalTxnId),
        amount: Number(amount ?? 500),
        idempotencyKey: String(idempotencyKey || `pay-${applicationId}`),
        correlationId,
      });

      if ("notFound" in result) {
        res.status(404).json({ error: "Application not found" });
        return;
      }

      res.status(200).json({
        ok: true,
        duplicate: result.duplicate,
        application: withAdmitCardKey(result.application),
      });
    } catch (err) {
      logger.error({ err }, "webhook processing failed");
      res.status(500).json({ error: "Webhook processing failed" });
    }
  });

  // 5. Internal Endpoint for Admit Card Worker
  app.post("/internal/applications/:id/admit-card", async (req, res) => {
    try {
      const { rollNumber, admitCardKey } = req.body ?? {};
      if (!rollNumber) {
        res.status(400).json({ error: "rollNumber is required" });
        return;
      }

      const correlationId = req.header("x-correlation-id") || randomUUID();
      const result = await prisma.$transaction(async (tx) => {
        const application = await tx.application.findUnique({
          where: { id: req.params.id },
        });
        if (!application) {
          return { notFound: true as const };
        }
        if (application.status === "ADMIT_CARD_READY") {
          return { duplicate: true as const, application };
        }

        const updated = await tx.application.update({
          where: { id: application.id },
          data: {
            status: "ADMIT_CARD_READY",
            rollNumber: String(rollNumber),
          },
        });

        await tx.outboxEvent.create({
          data: {
            aggregateType: "Application",
            aggregateId: updated.id,
            eventType: "ADMIT_CARD_READY",
            correlationId,
            payload: {
              applicationId: updated.id,
              examId: updated.examId,
              candidateName: updated.candidateName,
              candidateEmail: updated.candidateEmail,
              rollNumber: updated.rollNumber,
              admitCardKey: admitCardKey || `admit-cards/${updated.rollNumber}.html`,
            },
          },
        });

        return { duplicate: false as const, application: updated };
      });

      if ("notFound" in result) {
        res.status(404).json({ error: "Application not found" });
        return;
      }

      res.status(200).json({
        ok: true,
        duplicate: result.duplicate,
        application: withAdmitCardKey(result.application),
      });
    } catch (err) {
      logger.error({ err }, "failed to record admit card");
      res.status(500).json({ error: "Failed to record admit card" });
    }
  });

  runStartupWithPrismaPush(() => {
    void seedDefaultAdmin(prisma).catch((err) => logger.error({ err }, "admin seed failed"));
    startServer({
      app,
      port,
      logger,
      shutdown: async () => {
        outboxPoller.stop();
        await prisma.$disconnect();
        await admitCardQueue.close();
        await notificationQueue.close();
        await deadLetterQueue.close();
        await redis.quit();
      },
    });
  });
} catch (error) {
  logger.fatal({ err: error }, "startup failed");
  process.exit(1);
}


