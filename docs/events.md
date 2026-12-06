# ParikshaHub — Events & Queues Catalogue

All domain events are written atomically to each service's `OutboxEvent` table and polled into Redis/BullMQ queues with a shared `x-correlation-id` header for cross-service tracing.

| Queue / Event | Producer | Consumer | Payload (v1) | Retry & DLQ Policy |
| :--- | :--- | :--- | :--- | :--- |
| `admit-card-generation` (`ApplicationSubmitted`) | `application-service` | `admit-card-worker` | `{ applicationId, examId, candidateName, rollNumber, correlationId }` | 5 attempts, exponential backoff (2s base); failed jobs move to `failed-jobs` DLQ |
| `answer-sheet-scoring` (`AnswerSheetUploaded`) | `exam-service` | `scoring-worker` | `{ sheetId, examId, applicationId, rollNumber, storageKey, correlationId }` | 5 attempts, exponential backoff; idempotent upsert on `applicationId` |
| `notifications` (`AdmitCardReady` / `ResultPublished`) | `application-service`, `result-service` | `notification-worker` | `{ applicationId, channel, eventType, idempotencyKey, message }` | 5 attempts, exponential backoff; deduped via `NotificationLog.idempotencyKey` |
| `failed-jobs` (DLQ) | Any worker | Ops / Admin Dashboard | `{ originalQueue, jobId, payload, error, failedAt }` | Retained for manual inspection and replay |

## Department Webhook Verification
Recruiting department notifications include an HMAC-SHA256 signature header (`X-ParikshaHub-Signature`) computed over `timestamp + "." + rawBody` using the department's shared secret. Departments verify the signature using constant-time comparison and reject timestamps older than 5 minutes.
