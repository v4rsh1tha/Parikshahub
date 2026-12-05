import { QUEUE_NAMES, createLogger, startQueueWorker } from "@parikshahub/shared";

const logger = createLogger("notification-worker");

try {
  await startQueueWorker({
    workerName: "notification-worker",
    queueName: QUEUE_NAMES.notification,
    logger,
  });
} catch (error) {
  logger.fatal({ err: error }, "startup failed");
  process.exit(1);
}
