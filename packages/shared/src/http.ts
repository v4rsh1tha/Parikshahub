import type { Server } from "node:http";
import type { Express, Response } from "express";
import type { Redis } from "ioredis";
import type { Logger } from "pino";

export interface HealthCheck {
  name: string;
  run: () => Promise<void>;
}

export interface HealthRouteOptions {
  service: string;
  logger: Logger;
  checks: readonly HealthCheck[];
  now: () => Promise<Date>;
}

export function redisHealthCheck(redis: Redis): HealthCheck {
  return {
    name: "redis",
    run: async () => {
      const pong = await redis.ping();
      if (pong !== "PONG") {
        throw new Error(`Unexpected Redis ping response: ${pong}`);
      }
    },
  };
}

export function registerHealthRoute(app: Express, options: HealthRouteOptions): void {
  app.get("/health", (_req, res) => {
    void respondToHealth(res, options);
  });
}

async function respondToHealth(res: Response, options: HealthRouteOptions): Promise<void> {
  try {
    for (const check of options.checks) {
      await check.run();
    }
    const timestamp = (await options.now()).toISOString();
    res.status(200).json({
      status: "ok",
      service: options.service,
      timestamp,
    });
  } catch (error) {
    options.logger.error({ err: error }, "health check failed");
    if (res.headersSent) {
      return;
    }
    res.status(503).json({
      status: "error",
      service: options.service,
      timestamp: new Date().toISOString(),
    });
  }
}

export function startServer(options: {
  app: Express;
  port: number;
  logger: Logger;
  shutdown: () => Promise<void>;
}): Server {
  const server = options.app.listen(options.port, "0.0.0.0", () => {
    options.logger.info({ port: options.port }, "http server listening");
  });

  server.on("error", (error: NodeJS.ErrnoException) => {
    options.logger.fatal({ err: error }, "http server failed");
    process.exit(1);
  });

  let closing = false;
  const close = (signal: string): void => {
    if (closing) {
      return;
    }
    closing = true;
    options.logger.info({ signal }, "shutting down");
    server.close((closeError) => {
      if (closeError) {
        options.logger.error({ err: closeError }, "http server close failed");
      }
      void options
        .shutdown()
        .catch((error: unknown) => {
          options.logger.error({ err: error }, "shutdown failed");
        })
        .finally(() => {
          process.exit(closeError ? 1 : 0);
        });
    });
    server.closeAllConnections();
  };

  process.once("SIGTERM", () => {
    close("SIGTERM");
  });
  process.once("SIGINT", () => {
    close("SIGINT");
  });

  return server;
}
