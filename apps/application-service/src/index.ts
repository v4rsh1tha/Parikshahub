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

const service = "application-service";
const logger = createLogger(service);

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
      if (event.eventType.includes("ADMIT_CARD") || event.eventType.includes("EXAM")) {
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

  runStartupWithPrismaPush(() => {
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
