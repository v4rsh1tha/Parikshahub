import assert from "node:assert/strict";

const EXAM = process.env.EXAM_URL || "http://localhost:3002";
const RESULT = process.env.RESULT_URL || "http://localhost:3003";
const seed = process.argv.find((a) => a.startsWith("--seed="))?.split("=")[1] || String(Date.now());

async function req(url, method, body) {
  const res = await fetch(url, { method, headers: { "content-type": "application/json" }, body: body ? JSON.stringify(body) : undefined });
  return { status: res.status, ok: res.ok, json: await res.json().catch(() => null) };
}

async function run() {
  console.log(`\n=== Scenarios 2, 7, 10 Runner (seed=${seed}) ===\n`);

  // Scenario 2: Deterministic allocation, seat caps, ground-floor accessibility
  const allocPayload = {
    centres: [
      { id: "C1", district: "HYD", capacity: 2, groundFloorSeats: 1 },
      { id: "C2", district: "WGL", capacity: 2, groundFloorSeats: 1 },
    ],
    candidates: [
      { applicationId: "A1", districtPrefs: ["HYD", "WGL"], needsGroundFloor: true, appliedAt: "2026-12-01T10:00:00Z" },
      { applicationId: "A2", districtPrefs: ["HYD", "WGL"], appliedAt: "2026-12-01T09:00:00Z" },
      { applicationId: "A3", districtPrefs: ["HYD", "WGL"], appliedAt: "2026-12-01T11:00:00Z" },
    ],
  };
  const a1 = await req(`${EXAM}/exams/EX-${seed}/allocate`, "POST", allocPayload);
  const a2 = await req(`${EXAM}/exams/EX-${seed}/allocate`, "POST", allocPayload);
  assert.equal(a1.status, 200);
  assert.equal(a1.json.checksum, a2.json.checksum, "Allocation must be deterministic");
  assert.ok(a1.json.centreUsage.every((c) => c.used <= c.capacity), "No centre overfilled");
  assert.equal(a1.json.allocations.find((x) => x.applicationId === "A1").floor, "GROUND", "Accessibility met");
  console.log(`  PASS [Scenario 2]: Deterministic allocation (checksum=${a1.json.checksum.slice(0, 12)}...).`);

  // Scenario 7: Resumable chunked hub upload + duplicate batch
  const batchId = `BATCH-${seed}`;
  const init1 = await req(`${EXAM}/hubs/uploads/init`, "POST", { batchId, hubId: "HUB-01", totalChunks: 3 });
  assert.equal(init1.status, 201);
  await req(`${EXAM}/hubs/uploads/${batchId}/chunks/0`, "PUT", {});
  const resume = await req(`${EXAM}/hubs/uploads/init`, "POST", { batchId, hubId: "HUB-01", totalChunks: 3 });
  assert.equal(resume.json.resumed, true);
  assert.deepEqual(resume.json.receivedChunks, [0]);
  await req(`${EXAM}/hubs/uploads/${batchId}/chunks/1`, "PUT", {});
  await req(`${EXAM}/hubs/uploads/${batchId}/chunks/2`, "PUT", {});
  const comp1 = await req(`${EXAM}/hubs/uploads/${batchId}/complete`, "POST", {});
  assert.equal(comp1.json.duplicate, false);
  const comp2 = await req(`${EXAM}/hubs/uploads/${batchId}/complete`, "POST", {});
  assert.equal(comp2.json.duplicate, true, "Duplicate batch must be flagged");
  console.log(`  PASS [Scenario 7]: Resumed after chunk 0 & deduplicated repeat batch ${batchId}.`);

  // Scenario 10: Revised key (3 changed answers, 1 dropped question) + normalisation + diff
  const exId = `KEY-${seed}`;
  const sheets = [
    { rollNumber: "R1", shift: "S1", responses: { Q1: "A", Q2: "B", Q3: "C", Q4: "D", Q5: "A" } },
    { rollNumber: "R2", shift: "S2", responses: { Q1: "B", Q2: "A", Q3: "D", Q4: "A", Q5: "A" } },
  ];
  await req(`${RESULT}/exams/${exId}/answer-keys`, "POST", { version: 1, answers: { Q1: ["A"], Q2: ["A"], Q3: ["A"], Q4: ["A"], Q5: ["A"] }, droppedQuestions: [] });
  const r1 = await req(`${RESULT}/exams/${exId}/rescore`, "POST", { keyVersion: 1, sheets });
  assert.equal(r1.status, 200);
  await req(`${RESULT}/exams/${exId}/answer-keys`, "POST", { version: 2, answers: { Q1: ["B"], Q2: ["B"], Q3: ["C"], Q4: ["A"], Q5: ["A"] }, droppedQuestions: ["Q4"] });
  const r2 = await req(`${RESULT}/exams/${exId}/rescore`, "POST", { keyVersion: 2, sheets });
  assert.equal(r2.status, 200);
  const cand1 = r2.json.results.find((x) => x.rollNumber === "R1");
  assert.ok(cand1.changes.length >= 3, "Candidate must see why their marks changed");
  assert.ok(cand1.changes.some((c) => c.question === "Q4" && c.reason.includes("dropped")), "Dropped question explained");
  console.log(`  PASS [Scenario 10]: Re-scored with v2 key, normalised (${cand1.normalisedScore}), ${cand1.changes.length} mark changes explained.\n`);
}

run().catch((e) => { console.error("FAILED:", e); process.exit(1); });
