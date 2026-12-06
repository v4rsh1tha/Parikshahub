export {
  CORRELATION_ID_HEADER,
  correlationMiddleware,
  createLogger,
  getCorrelationId,
  logger,
} from "./logger.js";
export { MOCK_TIME_KEY, getCurrentTime } from "./clock.js";
export {
  FAILED_JOBS_QUEUE,
  QUEUE_NAMES,
  createDeadLetterQueue,
  createQueue,
  createRedisConnection,
  isPermanentlyFailed,
  pushToDeadLetterQueue,
} from "./queue.js";
export type { DeadLetterJob } from "./queue.js";
export {
  redisHealthCheck,
  registerHealthRoute,
  startServer,
} from "./http.js";
export type { HealthCheck, HealthRouteOptions } from "./http.js";
export { startQueueWorker } from "./worker.js";
export type { StartWorkerOptions } from "./worker.js";
export { readPort, requireEnv } from "./env.js";
export { startOutboxPoller } from "./outbox.js";
export type { OutboxPollerOptions } from "./outbox.js";
export { runStartupWithPrismaPush } from "./startup.js";

export { hashPassword, requireAuth, signJwt, verifyJwt, verifyPassword } from "./auth.js";
export type { AuthenticatedRequest, AuthUser, UserRole } from "./auth.js";
