import { AsyncLocalStorage } from "node:async_hooks";
import { randomUUID } from "node:crypto";
import type { NextFunction, Request, Response } from "express";
import pino, { type Logger } from "pino";

export const CORRELATION_ID_HEADER = "x-correlation-id";

const CORRELATION_ID_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$/;

interface RequestContext {
  correlationId: string;
}

const requestContext = new AsyncLocalStorage<RequestContext>();

export function getCorrelationId(): string | undefined {
  return requestContext.getStore()?.correlationId;
}

export const logger: Logger = pino({
  level: process.env.LOG_LEVEL ?? "info",
  messageKey: "msg",
  timestamp: pino.stdTimeFunctions.isoTime,
  base: {
    service: process.env.SERVICE_NAME ?? "parikshahub",
  },
  formatters: {
    level(label) {
      return { level: label };
    },
  },
  serializers: {
    err: pino.stdSerializers.err,
  },
  mixin() {
    const correlationId = getCorrelationId();
    return correlationId ? { correlationId } : {};
  },
});

export function createLogger(service: string): Logger {
  return logger.child({ service });
}

export function correlationMiddleware(req: Request, res: Response, next: NextFunction): void {
  const incoming = req.header(CORRELATION_ID_HEADER);
  const correlationId =
    incoming !== undefined && CORRELATION_ID_PATTERN.test(incoming) ? incoming : randomUUID();

  res.setHeader(CORRELATION_ID_HEADER, correlationId);

  requestContext.run({ correlationId }, () => {
    if (req.path !== "/health") {
      logger.info({ method: req.method, path: req.path }, "request");
    }
    next();
  });
}
