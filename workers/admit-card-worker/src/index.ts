import {
  CreateBucketCommand,
  HeadBucketCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { QUEUE_NAMES, createLogger, startQueueWorker } from "@parikshahub/shared";

const logger = createLogger("admit-card-worker");
const APPLICATION_SERVICE_URL =
  process.env.APPLICATION_SERVICE_URL || "http://application-service:3001";
const BUCKET = process.env.MINIO_BUCKET || "admit-cards";

const minioHost = process.env.MINIO_ENDPOINT || "minio";
const minioPort = process.env.MINIO_PORT || "9000";
const endpoint = minioHost.startsWith("http")
  ? minioHost
  : `http://${minioHost}:${minioPort}`;

const s3 = new S3Client({
  region: "us-east-1",
  endpoint,
  forcePathStyle: true,
  credentials: {
    accessKeyId: process.env.MINIO_ACCESS_KEY || "minioadmin",
    secretAccessKey: process.env.MINIO_SECRET_KEY || "minioadmin",
  },
});

async function ensureBucket() {
  try {
    await s3.send(new HeadBucketCommand({ Bucket: BUCKET }));
  } catch {
    await s3.send(new CreateBucketCommand({ Bucket: BUCKET }));
    logger.info({ bucket: BUCKET }, "created MinIO bucket");
  }
}

try {
  await startQueueWorker({
    workerName: "admit-card-worker",
    queueName: QUEUE_NAMES.admitCard,
    logger,
    processor: async (job) => {
      const raw = (job.data ?? {}) as Record<string, unknown>;
      const payload = ((raw.payload as Record<string, unknown>) ?? raw) as {
        applicationId?: string;
        examId?: string;
        candidateName?: string;
        candidateEmail?: string;
      };

      const applicationId = String(payload.applicationId ?? raw.aggregateId ?? "");
      if (!applicationId) {
        throw new Error("Missing applicationId in admit-card job payload");
      }

      const rollNumber = `PH-${applicationId.replace(/-/g, "").slice(0, 8).toUpperCase()}`;
      const admitCardKey = `${BUCKET}/${rollNumber}.html`;

      const html = `<!doctype html>
<html>
  <head><meta charset="utf-8"><title>ParikshaHub Admit Card - ${rollNumber}</title></head>
  <body style="font-family: sans-serif; padding: 24px;">
    <h1>ParikshaHub Official Admit Card</h1>
    <p><strong>Roll Number:</strong> ${rollNumber}</p>
    <p><strong>Application ID:</strong> ${applicationId}</p>
    <p><strong>Exam ID:</strong> ${payload.examId ?? "N/A"}</p>
    <p><strong>Candidate:</strong> ${payload.candidateName ?? "N/A"} (${payload.candidateEmail ?? "N/A"})</p>
    <p><strong>Issued At:</strong> ${new Date().toISOString()}</p>
  </body>
</html>`;

      await ensureBucket();
      await s3.send(
        new PutObjectCommand({
          Bucket: BUCKET,
          Key: `${rollNumber}.html`,
          Body: html,
          ContentType: "text/html",
        }),
      );

      logger.info({ applicationId, rollNumber, admitCardKey }, "uploaded admit card to MinIO");

      const res = await fetch(
        `${APPLICATION_SERVICE_URL}/internal/applications/${applicationId}/admit-card`,
        {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ rollNumber, admitCardKey }),
        },
      );

      if (!res.ok) {
        const text = await res.text();
        throw new Error(`Failed to update application-service (${res.status}): ${text}`);
      }

      logger.info({ applicationId, rollNumber }, "admit card recorded in application-service");
    },
  });
} catch (error) {
  logger.fatal({ err: error }, "startup failed");
  process.exit(1);
}
