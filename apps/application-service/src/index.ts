import {
  correlationMiddleware,
  createLogger,
  createRedisConnection,
  getCurrentTime,
  readPort,
  redisHealthCheck,
  registerHealthRoute,
  requireEnv,
  startServer,
} from "@parikshahub/shared";
import cors from "cors";
import express from "express";
import { Pool } from "pg";

const service = "application-service";
const logger = createLogger(service);

try {
  const port = readPort(3001);
  const pool = new Pool({
    connectionString: requireEnv("DATABASE_URL"),
    connectionTimeoutMillis: 5_000,
  });
  pool.on("error", (error: Error) => {
    logger.error({ err: error }, "postgres pool error");
  });

  const redis = createRedisConnection();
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
          await pool.query("SELECT 1");
        },
      },
      redisHealthCheck(redis),
    ],
    now: () => getCurrentTime(redis),
  });

  startServer({
    app,
    port,
    logger,
    shutdown: async () => {
      await pool.end();
      await redis.quit();
    },
  });
} catch (error) {
  logger.fatal({ err: error }, "startup failed");
  process.exit(1);
}
