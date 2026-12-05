import type { Queue } from "bullmq";
import type { Logger } from "pino";
import { pushToDeadLetterQueue } from "./queue.js";

export interface OutboxPollerOptions {
  prisma: any;
  getQueueForEvent: (event: { aggregateType: string; eventType: string }) => Queue | undefined;
  deadLetterQueue: Queue;
  logger: Logger;
  pollIntervalMs?: number;
}

export function startOutboxPoller(options: OutboxPollerOptions): { stop: () => void } {
  const { prisma, getQueueForEvent, deadLetterQueue, logger, pollIntervalMs = 1000 } = options;
  let stopped = false;
  let timer: NodeJS.Timeout | null = null;
  let isPolling = false;

  async function poll() {
    if (stopped || isPolling) return;
    isPolling = true;

    try {
      await prisma.$transaction(async (tx: any) => {
        const events = (await tx.$queryRawUnsafe(
          `SELECT id, "aggregateType", "aggregateId", "eventType", payload, "correlationId", status, attempts, "lastError", "createdAt", "processedAt" FROM "OutboxEvent" WHERE status = 'PENDING' ORDER BY "createdAt" ASC LIMIT 20 FOR UPDATE SKIP LOCKED`
        )) as any[];

        if (!events || events.length === 0) return;

        for (const event of events) {
          try {
            const queue = getQueueForEvent(event);
            if (!queue) {
              throw new Error(`No queue found for aggregateType=${event.aggregateType} eventType=${event.eventType}`);
            }

            await queue.add(event.eventType, event.payload, {
              jobId: event.id,
            });

            await tx.outboxEvent.update({
              where: { id: event.id },
              data: {
                status: "PROCESSED",
                processedAt: new Date(),
              },
            });
            logger.info({ eventId: event.id, eventType: event.eventType }, "outbox event processed and enqueued");
          } catch (err: any) {
            const attempts = (event.attempts ?? 0) + 1;
            const lastError = err?.message ?? String(err);
            logger.error({ err, eventId: event.id, attempts }, "failed to process outbox event");

            if (attempts >= 5) {
              await tx.outboxEvent.update({
                where: { id: event.id },
                data: {
                  status: "FAILED",
                  attempts,
                  lastError,
                },
              });

              try {
                await pushToDeadLetterQueue(deadLetterQueue, {
                  sourceQueue: "outbox-poller",
                  jobId: event.id,
                  jobName: event.eventType,
                  data: event.payload,
                  failedReason: lastError,
                  attemptsMade: attempts,
                });
                logger.warn({ eventId: event.id }, "outbox event moved to dead-letter queue after 5 failures");
              } catch (dlqErr) {
                logger.error({ err: dlqErr, eventId: event.id }, "failed to push event to DLQ");
              }
            } else {
              await tx.outboxEvent.update({
                where: { id: event.id },
                data: {
                  attempts,
                  lastError,
                },
              });
            }
          }
        }
      });
    } catch (dbErr) {
      logger.debug({ err: dbErr }, "outbox poll transaction cycle encountered an error");
    } finally {
      isPolling = false;
      if (!stopped) {
        timer = setTimeout(poll, pollIntervalMs);
      }
    }
  }

  timer = setTimeout(poll, pollIntervalMs);

  return {
    stop: () => {
      stopped = true;
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
    },
  };
}
