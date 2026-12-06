import { QUEUE_NAMES, createLogger, startQueueWorker } from "@parikshahub/shared";

const logger = createLogger("scoring-worker");
const SIMULATOR_URL = process.env.SIMULATOR_URL || "http://simulators:3004";
const EXAM_SERVICE_URL = process.env.EXAM_SERVICE_URL || "http://exam-service:3002";
const RESULT_SERVICE_URL = process.env.RESULT_SERVICE_URL || "http://result-service:3003";

try {
  await startQueueWorker({
    workerName: "scoring-worker",
    queueName: QUEUE_NAMES.scoring,
    logger,
    processor: async (job) => {
      const raw = (job.data ?? {}) as Record<string, unknown>;
      const payload = ((raw.payload as Record<string, unknown>) ?? raw) as {
        examId?: string;
        applicationId?: string;
        rollNumber?: string;
        storageKey?: string;
      };

      const examId = String(payload.examId ?? "");
      const applicationId = String(payload.applicationId ?? "");
      const rollNumber = String(payload.rollNumber ?? "");
      const storageKey = String(payload.storageKey ?? "");

      if (!examId || !applicationId || !rollNumber) {
        throw new Error("Missing examId, applicationId, or rollNumber in scoring job");
      }

      // 1. Evaluate via simulator
      const evalRes = await fetch(`${SIMULATOR_URL}/evaluator/score`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ applicationId, rollNumber, storageKey }),
      });

      if (!evalRes.ok) {
        const text = await evalRes.text();
        throw new Error(`Evaluator simulator failed (${evalRes.status}): ${text}`);
      }

      const evalData = (await evalRes.json()) as {
        rawScore: number;
        maxScore: number;
      };

      // 2. Record score in result-service
      const scoreRes = await fetch(`${RESULT_SERVICE_URL}/internal/scores`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          examId,
          applicationId,
          rollNumber,
          rawScore: evalData.rawScore,
          maxScore: evalData.maxScore ?? 100,
        }),
      });

      if (!scoreRes.ok) {
        const text = await scoreRes.text();
        throw new Error(`result-service /internal/scores failed (${scoreRes.status}): ${text}`);
      }

      // 3. Mark answer sheet SCORED in exam-service
      const statusRes = await fetch(
        `${EXAM_SERVICE_URL}/internal/answer-sheets/${applicationId}/status`,
        {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ status: "SCORED" }),
        },
      );

      if (!statusRes.ok) {
        const text = await statusRes.text();
        throw new Error(`exam-service status update failed (${statusRes.status}): ${text}`);
      }

      logger.info(
        { examId, applicationId, rollNumber, rawScore: evalData.rawScore },
        "answer sheet scored and recorded",
      );
    },
  });
} catch (error) {
  logger.fatal({ err: error }, "startup failed");
  process.exit(1);
}
