import { Queue, type JobsOptions } from "bullmq";
import { Redis } from "ioredis";
import { logger } from "./logger.js";

/** Explicit dead-letter queue for jobs that will not be retried. */
export const FAILED_JOBS_QUEUE = "failed-jobs";

export const QUEUE_NAMES = {
  admitCard: "admit-card",
  scoring: "scoring",
  notification: "notification",
  failedJobs: FAILED_JOBS_QUEUE,
} as const;

export interface DeadLetterJob {
  sourceQueue: string;
  jobId: string | undefined;
  jobName: string;
  data: unknown;
  failedReason: string;
  attemptsMade: number;
}

const retainedJobOptions = {
  removeOnComplete: false,
  removeOnFail: false,
} as const satisfies JobsOptions;

export function createRedisConnection(url?: string): Redis {
  const redisUrl = url ?? process.env.REDIS_URL ?? "redis://127.0.0.1:6379";
  const connectionName = process.env.SERVICE_NAME;
  const redis = new Redis(redisUrl, {
    maxRetriesPerRequest: null,
    ...(connectionName ? { connectionName } : {}),
  });

  redis.on("error", (error: Error) => {
    logger.error({ err: error }, "redis connection error");
  });

  return redis;
}

export function createQueue(name: string, connection: Redis = createRedisConnection()): Queue {
  return new Queue(name, { connection });
}

export function createDeadLetterQueue(connection: Redis = createRedisConnection()): Queue {
  return createQueue(FAILED_JOBS_QUEUE, connection);
}

export function isPermanentlyFailed(job: {
  attemptsMade: number;
  opts: { attempts?: number };
}): boolean {
  const configured = job.opts.attempts ?? 0;
  const maxAttempts = configured > 0 ? configured : 1;
  return job.attemptsMade >= maxAttempts;
}

/**
 * Appends a permanently failed job to the `failed-jobs` queue.
 * The queue argument must already be that dead-letter queue.
 */
export async function pushToDeadLetterQueue(queue: Queue, job: DeadLetterJob): Promise<void> {
  if (queue.name !== FAILED_JOBS_QUEUE) {
    throw new Error(
      `Refusing to enqueue a dead letter on "${queue.name}". Expected "${FAILED_JOBS_QUEUE}".`,
    );
  }

  await queue.add(
    "dead-letter",
    {
      ...job,
      failedAt: new Date().toISOString(),
    },
    retainedJobOptions,
  );
}
