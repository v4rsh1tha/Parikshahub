import {
  MOCK_TIME_KEY,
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

interface PaymentConfig {
  failRate: number;
  delayMs: number;
  forceNextError: boolean;
  duplicateWebhook: boolean;
}

interface NotificationConfig {
  failRate: number;
  delayMs: number;
  forceNextError: boolean;
}

interface EvaluatorConfig {
  failRate: number;
  delayMs: number;
  forceNextError: boolean;
}

interface SimulatorConfig {
  payment: PaymentConfig;
  notification: NotificationConfig;
  evaluator: EvaluatorConfig;
}

const defaultConfig: SimulatorConfig = {
  payment: { failRate: 0, delayMs: 0, forceNextError: false, duplicateWebhook: false },
  notification: { failRate: 0, delayMs: 0, forceNextError: false },
  evaluator: { failRate: 0, delayMs: 0, forceNextError: false },
};

let currentConfig: SimulatorConfig = JSON.parse(JSON.stringify(defaultConfig));

async function applyFaults(
  serviceName: keyof SimulatorConfig,
  cfg: { delayMs: number; failRate: number; forceNextError: boolean },
) {
  if (cfg.delayMs > 0) {
    await new Promise((resolve) => setTimeout(resolve, cfg.delayMs));
  }
  if (cfg.forceNextError) {
    cfg.forceNextError = false; // consume one-time error
    throw new Error(`Simulated forced error for ${serviceName}`);
  }
  if (cfg.failRate > 0 && Math.random() < cfg.failRate) {
    throw new Error(`Simulated random error (failRate=${cfg.failRate}) for ${serviceName}`);
  }
}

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

  // Config endpoints
  app.get("/simulators/config", (_req, res) => {
    res.json(currentConfig);
  });

  app.post("/simulators/config", (req, res) => {
    const body = req.body ?? {};
    if (body.payment) Object.assign(currentConfig.payment, body.payment);
    if (body.notification) Object.assign(currentConfig.notification, body.notification);
    if (body.evaluator) Object.assign(currentConfig.evaluator, body.evaluator);
    logger.info({ currentConfig }, "simulator config updated");
    res.json(currentConfig);
  });

  app.post("/simulators/reset", (_req, res) => {
    currentConfig = JSON.parse(JSON.stringify(defaultConfig));
    logger.info("simulator config reset to default");
    res.json(currentConfig);
  });

  // Simulator operational endpoints
  app.post("/payments/charge", async (req, res) => {
    try {
      await applyFaults("payment", currentConfig.payment);
      const { applicationId, amount, idempotencyKey } = req.body ?? {};
      const externalTxnId = `txn_${applicationId ? Buffer.from(String(applicationId)).toString("hex").substring(0, 10) : Math.random().toString(36).substring(2, 10)}`;
      res.json({
        success: true,
        externalTxnId,
        amount: amount ?? 0,
        idempotencyKey,
        duplicateWebhook: currentConfig.payment.duplicateWebhook,
      });
    } catch (err: any) {
      logger.warn({ err: err.message }, "payment charge simulation failed");
      res.status(400).json({ success: false, error: err.message });
    }
  });

  app.post("/notifications/send", async (req, res) => {
    try {
      await applyFaults("notification", currentConfig.notification);
      const { applicationId, channel, eventType } = req.body ?? {};
      const messageId = `msg_${Math.random().toString(36).substring(2, 10)}`;
      res.json({
        success: true,
        messageId,
        applicationId,
        channel: channel ?? "email",
        eventType,
      });
    } catch (err: any) {
      logger.warn({ err: err.message }, "notification send simulation failed");
      res.status(400).json({ success: false, error: err.message });
    }
  });

  app.post("/evaluator/score", async (req, res) => {
    try {
      await applyFaults("evaluator", currentConfig.evaluator);
      const { applicationId, rollNumber, storageKey } = req.body ?? {};

      let hash = 0;
      const str = String(applicationId ?? rollNumber ?? "default");
      for (let i = 0; i < str.length; i++) {
        hash = (hash * 31 + str.charCodeAt(i)) % 101;
      }
      const rawScore = hash;

      res.json({
        success: true,
        applicationId,
        rollNumber,
        storageKey,
        rawScore,
        maxScore: 100,
      });
    } catch (err: any) {
      logger.warn({ err: err.message }, "evaluator score simulation failed");
      res.status(400).json({ success: false, error: err.message });
    }
  });

  // Mock time endpoints
  app.get("/simulators/time", async (_req, res) => {
    const mockTime = await redis.get(MOCK_TIME_KEY);
    res.json({
      mockTime: mockTime ?? null,
      systemTime: new Date().toISOString(),
    });
  });

  app.post("/simulators/time", async (req, res) => {
    const { time } = req.body ?? {};
    if (!time) {
      res.status(400).json({ error: "Missing time field in request body" });
      return;
    }
    const parsed = new Date(time);
    if (Number.isNaN(parsed.getTime())) {
      res.status(400).json({ error: "Invalid ISO-8601 time string" });
      return;
    }
    await redis.set(MOCK_TIME_KEY, parsed.toISOString());
    logger.info({ mockTime: parsed.toISOString() }, "mock time set");
    res.json({ mockTime: parsed.toISOString() });
  });

  app.delete("/simulators/time", async (_req, res) => {
    await redis.del(MOCK_TIME_KEY);
    logger.info("mock time cleared");
    res.json({ success: true });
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
