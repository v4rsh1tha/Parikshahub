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
