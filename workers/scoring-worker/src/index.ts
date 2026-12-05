import { QUEUE_NAMES, createLogger, startQueueWorker } from "@parikshahub/shared";

const logger = createLogger("scoring-worker");

try {
  await startQueueWorker({
    workerName: "scoring-worker",
    queueName: QUEUE_NAMES.scoring,
    logger,
  });
} catch (error) {
  logger.fatal({ err: error }, "startup failed");
  process.exit(1);
}
