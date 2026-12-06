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
import { registerRescoreRoutes } from "./rescoreRoutes.js";

const service = "result-service";
const logger = createLogger(service);

try {
  const port = readPort(3003);
  const prisma = new PrismaClient();
  const redis = createRedisConnection();
  const deadLetterQueue = createDeadLetterQueue(redis);

  const notificationQueue = createQueue(QUEUE_NAMES.notification, redis);

  const outboxPoller = startOutboxPoller({
    prisma,
    deadLetterQueue,
    logger,
    getQueueForEvent: () => notificationQueue,
  });

  const app = express();
  app.disable("x-powered-by");
  app.use(cors());
  app.use(express.json());
  app.use(correlationMiddleware);
  registerRescoreRoutes(app, redis);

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

  // 1. Internal: Record Calculated Score (called by scoring-worker)
  app.post("/internal/scores", async (req, res) => {
    try {
      const { examId, applicationId, rollNumber, rawScore, maxScore = 100 } = req.body ?? {};
      if (!examId || !applicationId || !rollNumber || rawScore === undefined) {
        res.status(400).json({ error: "examId, applicationId, rollNumber, and rawScore are required" });
        return;
      }

      const score = await prisma.score.upsert({
        where: { applicationId: String(applicationId) },
        update: {
          rawScore: Number(rawScore),
          maxScore: Number(maxScore),
          status: "CALCULATED",
          calculatedAt: new Date(),
        },
        create: {
          examId: String(examId),
          applicationId: String(applicationId),
          rollNumber: String(rollNumber),
          rawScore: Number(rawScore),
          maxScore: Number(maxScore),
          status: "CALCULATED",
        },
      });

      res.status(200).json({ ok: true, score });
    } catch (err) {
      logger.error({ err }, "failed to record score");
      res.status(500).json({ error: "Failed to record score" });
    }
  });

  // 2. List Scores (optionally filter by ?examId=...)
  app.get("/scores", async (req, res) => {
    try {
      const examId = req.query.examId ? String(req.query.examId) : undefined;
      const scores = await prisma.score.findMany({
        where: examId ? { examId } : undefined,
        orderBy: [{ rawScore: "desc" }, { calculatedAt: "asc" }],
      });
      res.json({ scores });
    } catch (err) {
      logger.error({ err }, "failed to list scores");
      res.status(500).json({ error: "Failed to list scores" });
    }
  });

  app.get("/scores/:applicationId", async (req, res) => {
    try {
      const score = await prisma.score.findUnique({
        where: { applicationId: req.params.applicationId },
      });
      if (!score) {
        res.status(404).json({ error: "Score not found" });
        return;
      }
      res.json({ score });
    } catch (err) {
      logger.error({ err }, "failed to fetch score");
      res.status(500).json({ error: "Failed to fetch score" });
    }
  });

  // 3. Publish Exam Results -> Rank Merit List + Outbox Notifications
  app.post("/exams/:examId/publish", async (req, res) => {
    try {
      const examId = req.params.examId;
      const correlationId = req.header("x-correlation-id") || randomUUID();

      const meritList = await prisma.$transaction(async (tx) => {
        const scores = await tx.score.findMany({
          where: { examId },
          orderBy: [{ rawScore: "desc" }, { calculatedAt: "asc" }],
        });

        const entries = [];
        for (let i = 0; i < scores.length; i++) {
          const s = scores[i];
          if (!s) continue;
          const rank = i + 1;

          const entry = await tx.meritEntry.upsert({
            where: { applicationId: s.applicationId },
            update: { rank, score: s.rawScore, publishedAt: new Date() },
            create: {
              examId: s.examId,
              applicationId: s.applicationId,
              rollNumber: s.rollNumber,
              rank,
              score: s.rawScore,
            },
          });

          await tx.score.update({
            where: { id: s.id },
            data: { status: "PUBLISHED" },
          });

          await tx.outboxEvent.create({
            data: {
              aggregateType: "MeritEntry",
              aggregateId: entry.id,
              eventType: "RESULT_PUBLISHED",
              correlationId,
              payload: {
                examId: s.examId,
                applicationId: s.applicationId,
                rollNumber: s.rollNumber,
                score: s.rawScore,
                maxScore: s.maxScore,
                rank,
              },
            },
          });

          entries.push(entry);
        }

        return entries;
      });

      res.json({ ok: true, publishedCount: meritList.length, meritList });
    } catch (err) {
      logger.error({ err }, "failed to publish results");
      res.status(500).json({ error: "Failed to publish results" });
    }
  });

  // 4. Get Merit List for an Exam
  app.get("/exams/:examId/merit-list", async (req, res) => {
    try {
      const meritList = await prisma.meritEntry.findMany({
        where: { examId: req.params.examId },
        orderBy: { rank: "asc" },
      });
      res.json({ meritList });
    } catch (err) {
      logger.error({ err }, "failed to fetch merit list");
      res.status(500).json({ error: "Failed to fetch merit list" });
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


