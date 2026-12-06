# ParikshaHub — Solution Document

## 1. Derived Requirements & Conflicts Resolved
1. **Payment timeouts & duplicate callbacks (Finance vs. Candidates):** Database-level unique `Idempotency-Key` on `Application` and `Payment`. Finalization updates status to `SUBMITTED` and writes an `OutboxEvent` inside one PostgreSQL transaction.
2. **State vs. event consistency:** Transactional Outbox pattern (`OutboxEvent` table polled per service) guarantees at-least-once delivery to BullMQ; consumers are idempotent.
3. **Deterministic allocation & accessibility (Controller):** Candidates are sorted deterministically (accessibility needs first, then `appliedAt`, then `applicationId`); centres are sorted by ID and checked against total capacity and `groundFloorSeats`.
4. **Resumable hub uploads (Scanning Agency):** Chunked upload sessions tracked in Redis (`init`, `chunks/:index`, `complete`) let hubs resume after mid-upload drops and deduplicate repeat batches.
5. **Revised answer keys & normalisation (Subject Experts vs. Helpdesk):** Answer keys are versioned (`+1` correct, `-0.25` wrong, `0` blank, `+1` dropped). Re-scoring recomputes shift normalisation and returns per-question mark-change explanations.
6. **Peak result-day reads & privacy (IT Cell vs. Invariant 10):** `result-service` owns an isolated DB and serves merit lists independently. JWT auth enforces role-based access so candidates cannot view other candidates' applications (`403 Forbidden`).

## 2. Architecture & Service Boundaries

    [React + Vite Frontend :5173]
      |-> application-service :3001 -> Postgres (application_db) --(Outbox)--> Redis/BullMQ
      |-> exam-service        :3002 -> Postgres (exam_db)        --(Outbox)--> Redis/BullMQ
      |-> result-service      :3003 -> Postgres (result_db)
      |-> simulators          :3004 (Payment, Notification, Evaluator faults + Mock Clock)

    Workers: admit-card-worker (MinIO :9000), scoring-worker, notification-worker (DLQ)

## 3. Architecture Decision Records (ADRs)
* **ADR-01 Database-per-Service:** Separate PostgreSQL databases and Prisma schemas for `application-service`, `exam-service`, and `result-service`; zero cross-DB reads.
* **ADR-02 Redis + BullMQ:** Unified broker/queue with exponential backoff, retries, DLQ (`failed-jobs`), and shared mock clock (`getCurrentTime`).
* **ADR-03 Built-in Crypto Auth:** HMAC-SHA256 JWT + `scrypt` hashing via `node:crypto` in `@parikshahub/shared`.
* **ADR-04 MinIO Object Storage:** Admit cards live in S3-compatible MinIO with `minio-init` configuring public-read on startup.

## 4. Scenario Status
| Scenario | Status | Verification |
| :--- | :--- | :--- |
| 1. Payment timeout + duplicate callback | **Passing** | `scripts/scenario-runner.mjs` |
| 2. Deterministic allocation + accessibility | **Passing** | `scripts/scenarios-2-7-10.mjs` |
| 4. Background admit card gen + worker kill | **Passing** | `scripts/scenario-runner.mjs` + `docker compose kill` |
| 7. Resumable hub upload + duplicate batch | **Passing** | `scripts/scenarios-2-7-10.mjs` & `scenario-runner.mjs` |
| 10. Revised key + normalisation + score diff | **Passing** | `scripts/scenarios-2-7-10.mjs` |
| 3, 5, 6, 8, 9, 11–18 | **Not Implemented** | Scoped to deliver a solid minimum-level core first |

## 5. Known Limitations
* Admit cards are stored as HTML files in MinIO rather than PDFs with verifiable QR codes.
* Database bootstrap uses `prisma db push` on startup rather than checked-in `prisma migrate` SQL files.
* Allocation, hub upload state, and versioned answer keys are stored in Redis for fast iteration rather than normalized Postgres tables.

## 6. AI Usage & Verification
AI tools assisted with boilerplate scaffolding for Express routes, Prisma schemas, BullMQ workers, React UI, and test scripts. All outputs were verified via strict `pnpm -r run build`, Docker Compose rebuilds, live browser checks, `scenario-runner.mjs`, `scenarios-2-7-10.mjs`, and `load-test.mjs`.
