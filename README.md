# ParikshaHub

Exam platform monorepo. This step is the infrastructure skeleton: pnpm workspaces, shared logging and queues, and local Docker services. Exam workflows are not implemented yet.

## Run

Docker Compose is the supported fresh-clone path. It does not need a `.env` file.

```bash
docker compose up --build
```

| Service | Address |
| --- | --- |
| application-service | http://localhost:3001/health |
| exam-service | http://localhost:3002/health |
| result-service | http://localhost:3003/health |
| simulators | http://localhost:3004/health |
| frontend | http://localhost:5173 |
| MinIO API | http://localhost:9000 |
| MinIO console | http://localhost:9001 (`minioadmin` / `minioadmin`) |
| Postgres | `localhost:5432` (`postgres` / `postgres`) |
| Redis | `localhost:6379` |

Workers do not publish ports, so they can be scaled:

```bash
docker compose up --build --scale admit-card-worker=3 --scale scoring-worker=3 --scale notification-worker=3
```

`infra/init-dbs.sql` creates `application_db`, `exam_db`, and `result_db` the first time the Postgres volume is empty. Each API receives only its own `DATABASE_URL`.

## Host toolchain

Node.js 24 and pnpm 10.34.9 (`packageManager` in the root `package.json`).

```bash
corepack pnpm install
corepack pnpm build
```

Copy `.env.example` to `.env` only when a process runs on the host against the published ports. Containers ignore that file and use Docker network hostnames.
