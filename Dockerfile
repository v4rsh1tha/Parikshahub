# syntax=docker/dockerfile:1

FROM node:24-slim AS base

ENV PNPM_HOME="/pnpm" \
    PATH="/pnpm:$PATH" \
    CI=true \
    COREPACK_ENABLE_DOWNLOAD_PROMPT=0

RUN apt-get update -y && apt-get install -y openssl && rm -rf /var/lib/apt/lists/*

RUN corepack enable && corepack prepare pnpm@10.34.9 --activate

WORKDIR /repo

FROM base AS build

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml tsconfig.base.json tsconfig.json ./
COPY packages/shared/package.json packages/shared/package.json
COPY apps/application-service/package.json apps/application-service/package.json
COPY apps/exam-service/package.json apps/exam-service/package.json
COPY apps/result-service/package.json apps/result-service/package.json
COPY apps/simulators/package.json apps/simulators/package.json
COPY apps/frontend/package.json apps/frontend/package.json
COPY workers/admit-card-worker/package.json workers/admit-card-worker/package.json
COPY workers/scoring-worker/package.json workers/scoring-worker/package.json
COPY workers/notification-worker/package.json workers/notification-worker/package.json

RUN pnpm install --frozen-lockfile

COPY packages packages
COPY apps apps
COPY workers workers

RUN find packages apps workers -name "*.tsbuildinfo" -delete
RUN pnpm -r run build
RUN cp -r apps/application-service/src/generated apps/application-service/dist/generated && cp -r apps/exam-service/src/generated apps/exam-service/dist/generated && cp -r apps/result-service/src/generated apps/result-service/dist/generated

FROM base AS runtime

WORKDIR /repo

COPY --from=build /repo /repo

CMD ["pnpm", "--filter", "@parikshahub/application-service", "start"]


