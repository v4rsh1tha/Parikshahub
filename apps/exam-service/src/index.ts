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
} from "@parikshahub/shared";
import cors from "cors";
import express from "express";
import { PrismaClient } from "./generated/prisma/index.js";
import { registerScenarioRoutes } from "./scenarioRoutes.js";

const service = "exam-service";
const logger = createLogger(service);

try {
  const port = readPort(3002);
  const prisma = new PrismaClient();
  const redis = createRedisConnection();
  const deadLetterQueue = createDeadLetterQueue(redis);

  const scoringQueue = createQueue(QUEUE_NAMES.scoring, redis);
  const notificationQueue = createQueue(QUEUE_NAMES.notification, redis);

  const outboxPoller = startOutboxPoller({
    prisma,
    deadLetterQueue,
    logger,
    getQueueForEvent: (event: { aggregateType: string; eventType: string }) => {
      if (event.eventType.includes("SCORE") || event.eventType.includes("EVAL")) {
        return scoringQueue;
      }
      return notificationQueue;
    },
  });

  const app = express();
  app.disable("x-powered-by");
  app.use(cors());
  app.use(express.json());
  app.use(correlationMiddleware);
  registerScenarioRoutes(app, redis);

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

  // 1. Create Exam (idempotent by code)
  app.post("/exams", async (req, res) => {
    try {
      const {
        code,
        name,
        totalSeats = 100,
        registrationOpenAt,
        registrationCloseAt,
        resultPublishAt,
        centres,
      } = req.body ?? {};

      if (!code || !name) {
        res.status(400).json({ error: "code and name are required" });
        return;
      }

      const existing = await prisma.exam.findUnique({
        where: { code: String(code) },
        include: { centres: true },
      });

      if (existing) {
        res.status(200).json({ idempotent: true, exam: existing });
        return;
      }

      const now = new Date();
      const exam = await prisma.exam.create({
        data: {
          code: String(code),
          name: String(name),
          totalSeats: Number(totalSeats),
          registrationOpenAt: registrationOpenAt ? new Date(registrationOpenAt) : now,
          registrationCloseAt: registrationCloseAt
            ? new Date(registrationCloseAt)
            : new Date(now.getTime() + 7 * 86400_000),
          resultPublishAt: resultPublishAt
            ? new Date(resultPublishAt)
            : new Date(now.getTime() + 14 * 86400_000),
          centres: {
            create:
              Array.isArray(centres) && centres.length > 0
                ? centres.map((c: { name: string; capacity?: number }) => ({
                    name: String(c.name),
                    capacity: Number(c.capacity ?? 50),
                  }))
                : [{ name: "Hyderabad Central", capacity: Number(totalSeats) }],
          },
        },
        include: { centres: true },
      });

      res.status(201).json({ idempotent: false, exam });
    } catch (err) {
      logger.error({ err }, "failed to create exam");
      res.status(500).json({ error: "Failed to create exam" });
    }
  });

  // 2. List Exams
  app.get("/exams", async (_req, res) => {
    try {
      const exams = await prisma.exam.findMany({
        include: { centres: true },
        orderBy: { createdAt: "desc" },
      });
      res.json({ exams });
    } catch (err) {
      logger.error({ err }, "failed to list exams");
      res.status(500).json({ error: "Failed to list exams" });
    }
  });

  // 3. Submit Answer Sheet -> Outbox (ANSWER_SHEET_SCORE_REQUESTED -> scoringQueue)
  app.post("/exams/:examId/answer-sheets", async (req, res) => {
    try {
      const { applicationId, rollNumber, storageKey } = req.body ?? {};
      if (!applicationId || !rollNumber) {
        res.status(400).json({ error: "applicationId and rollNumber are required" });
        return;
      }

      const exam = await prisma.exam.findFirst({
        where: { OR: [{ id: req.params.examId }, { code: req.params.examId }] },
      });
      if (!exam) {
        res.status(404).json({ error: "Exam not found" });
        return;
      }

      const correlationId = req.header("x-correlation-id") || randomUUID();
      const resolvedKey = String(storageKey || `answer-sheets/${exam.code}/${rollNumber}.json`);

      const result = await prisma.$transaction(async (tx) => {
        const existing = await tx.answerSheet.findUnique({
          where: { applicationId: String(applicationId) },
        });
        if (existing) {
          return { duplicate: true as const, answerSheet: existing };
        }

        const sheet = await tx.answerSheet.create({
          data: {
            examId: exam.id,
            applicationId: String(applicationId),
            rollNumber: String(rollNumber),
            storageKey: resolvedKey,
            status: "SCORING",
          },
        });

        await tx.outboxEvent.create({
          data: {
            aggregateType: "AnswerSheet",
            aggregateId: sheet.id,
            eventType: "ANSWER_SHEET_SCORE_REQUESTED",
            correlationId,
            payload: {
              examId: exam.id,
              examCode: exam.code,
              applicationId: sheet.applicationId,
              rollNumber: sheet.rollNumber,
              storageKey: sheet.storageKey,
            },
          },
        });

        return { duplicate: false as const, answerSheet: sheet };
      });

      res.status(result.duplicate ? 200 : 201).json(result);
    } catch (err) {
      logger.error({ err }, "failed to submit answer sheet");
      res.status(500).json({ error: "Failed to submit answer sheet" });
    }
  });

  // 4. List Answer Sheets for an Exam
  app.get("/exams/:examId/answer-sheets", async (req, res) => {
    try {
      const exam = await prisma.exam.findFirst({
        where: { OR: [{ id: req.params.examId }, { code: req.params.examId }] },
      });
      if (!exam) {
        res.status(404).json({ error: "Exam not found" });
        return;
      }

      const answerSheets = await prisma.answerSheet.findMany({
        where: { examId: exam.id },
        orderBy: { uploadedAt: "desc" },
      });
      res.json({ answerSheets });
    } catch (err) {
      logger.error({ err }, "failed to list answer sheets");
      res.status(500).json({ error: "Failed to list answer sheets" });
    }
  });

  // 5. Internal: Update Answer Sheet Status (called by scoring-worker)
  app.post("/internal/answer-sheets/:applicationId/status", async (req, res) => {
    try {
      const status = String(req.body?.status || "SCORED");
      if (status !== "SCORED" && status !== "FAILED") {
        res.status(400).json({ error: "status must be SCORED or FAILED" });
        return;
      }

      const updated = await prisma.answerSheet.update({
        where: { applicationId: req.params.applicationId },
        data: { status },
      });

      res.json({ ok: true, answerSheet: updated });
    } catch (err) {
      logger.error({ err }, "failed to update answer sheet status");
      res.status(500).json({ error: "Failed to update answer sheet status" });
    }
  });

  runStartupWithPrismaPush(() => {
    startServer({
      app,
      port,
      logger,
      shutdown: async () => {
        outboxPoller.stop();
        await prisma.$disconnect();
        await scoringQueue.close();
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

