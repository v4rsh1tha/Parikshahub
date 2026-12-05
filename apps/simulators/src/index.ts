import {
  correlationMiddleware,
  createLogger,
  createRedisConnection,
  getCurrentTime,
  readPort,
  redisHealthCheck,
  registerHealthRoute,
  startServer,
} from "@parikshahub/shared";
import cors from "cors";
import express from "express";

const service = "simulators";
const logger = createLogger(service);

try {
  const port = readPort(3004);
  const redis = createRedisConnection();
  const app = express();
  app.disable("x-powered-by");
  app.use(cors());
  app.use(express.json());
  app.use(correlationMiddleware);
  registerHealthRoute(app, {
    service,
    logger,
    checks: [redisHealthCheck(redis)],
    now: () => getCurrentTime(redis),
  });

  startServer({
    app,
    port,
    logger,
    shutdown: async () => {
      await redis.quit();
    },
  });
} catch (error) {
  logger.fatal({ err: error }, "startup failed");
  process.exit(1);
}
