import { QUEUE_NAMES, createLogger, startQueueWorker } from "@parikshahub/shared";

const logger = createLogger("admit-card-worker");

try {
  await startQueueWorker({
    workerName: "admit-card-worker",
    queueName: QUEUE_NAMES.admitCard,
    logger,
  });
} catch (error) {
  logger.fatal({ err: error }, "startup failed");
  process.exit(1);
}
