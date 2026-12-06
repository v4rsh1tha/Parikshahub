import assert from "node:assert/strict";

const API = {
  app: process.env.APPLICATION_URL || "http://localhost:3001",
  exam: process.env.EXAM_URL || "http://localhost:3002",
  result: process.env.RESULT_URL || "http://localhost:3003",
  sim: process.env.SIMULATOR_URL || "http://localhost:3004",
  minio: process.env.MINIO_URL || "http://localhost:9000",
};

const seedArg = process.argv.find((a) => a.startsWith("--seed="));
const seed = seedArg ? seedArg.split("=")[1] : String(Date.now());
const runId = Date.now().toString(36);

async function req(url, opts = {}) {
  const res = await fetch(url, {
    ...opts,
    headers: { "content-type": "application/json", ...(opts.headers || {}) },
  });
  const text = await res.text();
  let json = null;
  try { json = JSON.parse(text); } catch {}
  return { status: res.status, ok: res.ok, json, text };
}

async function poll(fn, timeoutMs = 15000, intervalMs = 500) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    const val = await fn();
    if (val) return val;
    await new Promise((r) => setTimeout(r, intervalMs));
  }
  throw new Error("Timed out waiting for async worker");
}

async function run() {
  console.log(`\n=== ParikshaHub Scenario Runner (seed=${seed}) ===\n`);

  // 0. Reset simulator to clean state
  await req(`${API.sim}/simulators/reset`, { method: "POST" });

  // Auth Check (Invariant 10 / Role logins)
  console.log("[Auth] Checking Admin & Candidate logins...");
  const adminLogin = await req(`${API.app}/auth/login`, {
    method: "POST",
    body: JSON.stringify({ email: "admin@parikshahub.local", password: "admin123" }),
  });
  assert.equal(adminLogin.status, 200, "Admin login should succeed");
  assert.equal(adminLogin.json.user.role, "ADMIN");

  const candLogin = await req(`${API.app}/auth/login`, {
    method: "POST",
    body: JSON.stringify({ email: "candidate@parikshahub.local", password: "candidate123" }),
  });
  assert.equal(candLogin.status, 200, "Candidate login should succeed");
  assert.equal(candLogin.json.user.role, "CANDIDATE");

  const badAuth = await req(`${API.app}/auth/me`, { headers: { Authorization: "Bearer invalid" } });
  assert.equal(badAuth.status, 401, "Invalid JWT must be rejected");
  console.log("  PASS: Auth & JWT verification passed.");

  // Scenario 1: Idempotent application + payment with duplicate webhook fault
  console.log("[Scenario 1] Payment fault injection (duplicate webhook) & Invariant 1...");
  await req(`${API.sim}/simulators/config`, {
    method: "POST",
    body: JSON.stringify({
      payment: { failRate: 0, delayMs: 50, forceNextError: false, duplicateWebhook: true },
    }),
  });

  const examCode = `SCEN-${seed}`;
  const idempKey = `idem-${seed}-${runId}`;
  const create1 = await req(`${API.app}/applications`, {
    method: "POST",
    headers: { "Idempotency-Key": idempKey },
    body: JSON.stringify({
      examId: examCode,
      candidateName: `Candidate ${seed}`,
      candidateEmail: `cand-${seed}-${runId}@example.com`,
      candidatePhone: "9876543210",
    }),
  });
  assert.equal(create1.status, 201);
  const appId = create1.json.application.id;

  // Replay same idempotency key
  const create2 = await req(`${API.app}/applications`, {
    method: "POST",
    headers: { "Idempotency-Key": idempKey },
    body: JSON.stringify({
      examId: examCode,
      candidateName: `Candidate ${seed}`,
      candidateEmail: `cand-${seed}-${runId}@example.com`,
      candidatePhone: "9876543210",
    }),
  });
  assert.equal(create2.status, 200);
  assert.equal(create2.json.idempotent, true);
  assert.equal(create2.json.application.id, appId, "Idempotent replay must return same ID");

  // Pay (triggers duplicate webhook internally) + replay pay endpoint
  const pay1 = await req(`${API.app}/applications/${appId}/pay`, {
    method: "POST",
    body: JSON.stringify({ amount: 500 }),
  });
  assert.equal(pay1.status, 200);
  const pay2 = await req(`${API.app}/applications/${appId}/pay`, {
    method: "POST",
    body: JSON.stringify({ amount: 500 }),
  });
  assert.equal(pay2.status, 200);
  assert.equal(pay2.json.idempotent, true, "Second payment must be idempotent");
  console.log(`  PASS: Application ${appId} charged exactly once under duplicate webhook.`);

  // Scenario 4: Background admit card generation via Outbox + BullMQ + MinIO
  console.log("[Scenario 4] Background admit card generation & MinIO storage...");
  const candForbidden = await req(`${API.app}/applications/${appId}`, {
    headers: { Authorization: `Bearer ${candLogin.json.token}` },
  });
  assert.equal(candForbidden.status, 403, "Invariant 10: candidate must not view another candidate's application");
  console.log("  PASS: Invariant 10 enforced (other candidate blocked with 403).");

  const readyApp = await poll(async () => {
    const r = await req(`${API.app}/applications/${appId}`, {
      headers: { Authorization: `Bearer ${adminLogin.json.token}` },
    });
    return r.json?.application?.status === "ADMIT_CARD_READY" ? r.json.application : null;
  });
  assert.ok(readyApp.rollNumber, "Roll number must be assigned");
  assert.ok(readyApp.admitCardKey, "Admit card key must be set");
  console.log(`  PASS: Admit card generated (${readyApp.rollNumber} -> ${readyApp.admitCardKey}).`);

  // Scenario 7 (partial): Duplicate answer sheet upload idempotency (Invariant 4)
  console.log("[Scenario 7] Duplicate answer sheet upload & scoring pipeline (Invariant 4)...");
  const examRes = await req(`${API.exam}/exams`, {
    method: "POST",
    body: JSON.stringify({ code: examCode, name: `Scenario Exam ${seed}`, totalSeats: 100 }),
  });
  assert.ok(examRes.ok, "Exam creation should succeed");
  const examId = examRes.json.exam.id;

  const sheet1 = await req(`${API.exam}/exams/${examId}/answer-sheets`, {
    method: "POST",
    body: JSON.stringify({ applicationId: appId, rollNumber: readyApp.rollNumber }),
  });
  assert.ok(sheet1.ok);

  const sheet2 = await req(`${API.exam}/exams/${examId}/answer-sheets`, {
    method: "POST",
    body: JSON.stringify({ applicationId: appId, rollNumber: readyApp.rollNumber }),
  });
  assert.ok(sheet2.ok);
  assert.equal(sheet2.json.duplicate, true, "Duplicate answer sheet upload must be flagged");

  // Wait for scoring worker
  const scored = await poll(async () => {
    const r = await req(`${API.result}/scores?examId=${examId}`);
    const list = r.json?.scores || [];
    return list.length > 0 ? list : null;
  });
  assert.equal(scored.length, 1, "Answer sheet must be scored exactly once");
  console.log(`  PASS: Sheet scored exactly once (${scored[0].rawScore}/${scored[0].maxScore}).`);

  // Publish Merit List
  console.log("[Results] Publishing merit list...");
  const pub = await req(`${API.result}/exams/${examId}/publish`, { method: "POST" });
  assert.ok(pub.ok, "Publish should succeed");
  const merit = await req(`${API.result}/exams/${examId}/merit-list`);
  assert.equal(merit.json.meritList.length, 1);
  assert.equal(merit.json.meritList[0].rank, 1);
  console.log(`  PASS: Merit list published (Rank #1: ${merit.json.meritList[0].rollNumber}).`);

  // Reset simulator
  await req(`${API.sim}/simulators/reset`, { method: "POST" });
  console.log("\nALL CHECKS PASSED.\n");
}

run().catch((err) => {
  console.error("\nSCENARIO RUNNER FAILED:", err);
  process.exit(1);
});

