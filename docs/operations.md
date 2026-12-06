# ParikshaHub — Operations Document

## 1. Deployed Architecture
* **Frontend:** React + Vite SPA served over HTTPS, configured via `VITE_*` API URLs.
* **Services:** `application-service`, `exam-service`, `result-service`, and `simulators` (Node.js/Express).
* **Workers:** Horizontally scalable BullMQ workers (`admit-card-worker`, `scoring-worker`, `notification-worker`).
* **State:** PostgreSQL (isolated DB per service), Redis (BullMQ + mock clock + fast state), MinIO/S3 (admit cards).

## 2. Load Test Results (Local Single-Node)
Measured via `node scripts/load-test.mjs` against `GET /exams/:id/merit-list` (500 requests, concurrency 25):
* **Throughput:** 226.9 req/s | **Errors:** 0 (0.00%)
* **Latency:** p50 `82.6 ms`, p95 `255.2 ms`, p99 `406.5 ms`
* **Where it struggles first:** Single PostgreSQL connection pool saturates around ~1,500–2,000 req/s before Redis read-through caching or CDN edge caching is enabled.

## 3. Handling Peak Events
* **Admit Card Release (9 lakh downloads / 48 hrs ~ 5–50 req/s burst):** Serve immutable admit cards directly from S3/MinIO behind a CDN (CloudFront/Cloudflare). Scale `admit-card-worker` replicas to drain the BullMQ queue ahead of release.
* **Result Day (20 lakh lookups / first hour ~ 555 req/s avg, ~2,000 req/s peak):** `result-service` runs on its own DB, independent of `exam-service` and `scoring-worker`. Add Redis caching on `/merit-list` + 4–6 `result-service` replicas to handle peak load comfortably.
* **Notifications (9 lakh / 30 min = 500 msg/s):** BullMQ rate-limits SMS workers to vendor cap (100/s) with automatic backoff; undelivered jobs route to WhatsApp or the `failed-jobs` DLQ.

## 4. Correctness, Monitoring & Rough Monthly Cost
* **Marks & Money:** Unique `Idempotency-Key` constraints prevent double charges; Transactional Outbox prevents lost events; versioned answer keys preserve full mark-change diffs.
* **Monitoring & Alerts:** Alert on BullMQ queue depth > 10k, DLQ (`failed-jobs`) count > 0, Outbox lag > 30s, HTTP 5xx > 1%, and Postgres connection usage > 80%.
* **Rough Monthly Cost (Idle vs. Exam Month):** ~$45/mo baseline (managed Postgres, Redis, S3, small containers); ~$250–$400 during peak exam/result week with autoscaled workers and CDN egress.
