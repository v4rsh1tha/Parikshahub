import { QUEUE_NAMES, createLogger, startQueueWorker } from "@parikshahub/shared";

const logger = createLogger("notification-worker");
const SIMULATOR_URL = process.env.SIMULATOR_URL || "http://simulators:3004";

try {
  await startQueueWorker({
    workerName: "notification-worker",
    queueName: QUEUE_NAMES.notification,
    logger,
    processor: async (job) => {
      const raw = (job.data ?? {}) as Record<string, unknown>;
      const payload = ((raw.payload as Record<string, unknown>) ?? raw) as {
        applicationId?: string;
        candidateEmail?: string;
        rollNumber?: string;
        admitCardKey?: string;
      };

      const applicationId = String(payload.applicationId ?? raw.aggregateId ?? "");
      const eventType = String(raw.eventType ?? "ADMIT_CARD_READY");

      const res = await fetch(`${SIMULATOR_URL}/notifications/send`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          applicationId,
          channel: "email",
          eventType,
          to: payload.candidateEmail,
          rollNumber: payload.rollNumber,
          admitCardKey: payload.admitCardKey,
        }),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(`Notification simulator failed (${res.status}): ${text}`);
      }

      const data = await res.json();
      logger.info({ applicationId, eventType, data }, "notification delivered");
    },
  });
} catch (error) {
  logger.fatal({ err: error }, "startup failed");
  process.exit(1);
}
