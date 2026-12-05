import type { Job, Worker } from "bullmq";
import { Worker as BullWorker } from "bullmq";
import type { Logger } from "pino";
import {
  createDeadLetterQueue,
  createRedisConnection,
  isPermanentlyFailed,
  pushToDeadLetterQueue,
} from "./queue.js";

export interface StartWorkerOptions {
  workerName: string;
  queueName: string;
  logger: Logger;
  processor?: (job: Job) => Promise<void>;
}

async function safeQuit(connection: { quit: () => Promise<unknown>; status: string }, logger: Logger): Promise<void> {
  if (connection.status === "end" || connection.status === "close") {
    return;
  }
  try {
    await connection.quit();
  } catch (error) {
    logger.warn({ err: error }, "redis quit failed");
  }
}

export async function startQueueWorker(options: StartWorkerOptions): Promise<Worker> {
  const workerConnection = createRedisConnection();
  const deadLetterConnection = createRedisConnection();
  const deadLetterQueue = createDeadLetterQueue(deadLetterConnection);

  const worker = new BullWorker(
    options.queueName,
    async (job) => {
      if (options.processor) {
        await options.processor(job);
        return;
      }
      options.logger.info({ jobId: job.id, jobName: job.name, queue: options.queueName }, "job received");
    },
    { connection: workerConnection },
  );

  worker.on("failed", (job, error) => {
    if (!job || !isPermanentlyFailed(job)) {
      return;
    }
    void pushToDeadLetterQueue(deadLetterQueue, {
      sourceQueue: options.queueName,
      jobId: job.id,
      jobName: job.name,
      data: job.data,
      failedReason: error.message,
      attemptsMade: job.attemptsMade,
    }).catch((dlqError: unknown) => {
      options.logger.error({ err: dlqError, jobId: job.id }, "failed to push job to dead letter queue");
    });
  });

  worker.on("error", (error: Error) => {
    options.logger.error({ err: error }, "worker error");
  });

  let closing = false;
  const shutdown = (signal: string): void => {
    if (closing) {
      return;
    }
    closing = true;
    options.logger.info({ signal }, "shutting down");
    void worker
      .close()
      .then(() => deadLetterQueue.close())
      .then(() => safeQuit(workerConnection, options.logger))
      .then(() => safeQuit(deadLetterConnection, options.logger))
      .catch((error: unknown) => {
        options.logger.error({ err: error }, "shutdown failed");
      })
      .finally(() => {
        process.exit(0);
      });
  };

  process.once("SIGTERM", () => {
    shutdown("SIGTERM");
  });
  process.once("SIGINT", () => {
    shutdown("SIGINT");
  });

  options.logger.info({ queue: options.queueName }, "worker connecting");
  await worker.waitUntilReady();
  options.logger.info(`Worker ${options.workerName} ready`);
  return worker;
}
