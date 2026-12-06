# ParikshaHub

Distributed recruitment exam platform built for the Saptagiri State Recruitment Board assessment using isolated microservices, a transactional outbox, BullMQ workers, fault-injection simulators, and MinIO object storage.

## Quick Start (One Command)
Prerequisites: Docker Desktop (or any container runtime with Docker Compose).

    docker compose up --build -d

Open **http://localhost:5173** once containers are healthy.

## Demo Logins
| Role | Email | Password |
| :--- | :--- | :--- |
| Admin | `admin@parikshahub.local` | `admin123` |
| Candidate | `candidate@parikshahub.local` | `candidate123` |

## Tests, Scenario Runner & Load Test

    node scripts/scenario-runner.mjs --seed=43
    node scripts/scenarios-2-7-10.mjs --seed=43
    node scripts/load-test.mjs

## Scaling & Fault Testing

    docker compose up -d --scale admit-card-worker=3 --scale scoring-worker=2
    docker compose kill admit-card-worker && docker compose up -d admit-card-worker

## Live Deployment & Walkthrough Video
* **Live URL:** _<To HTTPS added after be deploy>_
* **Walkthrough Video (<= 3 min):** _<To added after be recording>_

## Documentation Index
* [`docs/solution.md`](docs/solution.md) — Requirements, conflicts, architecture, ADRs, scenario table, limitations, AI usage
* [`docs/openapi.yaml`](docs/openapi.yaml) — OpenAPI 3.0 spec for all HTTP endpoints
* [`docs/events.md`](docs/events.md) — Event & queue catalogue, payloads, retry & DLQ rules
* [`docs/operations.md`](docs/operations.md) — Load test numbers, scaling, failure modes, monitoring & cost
