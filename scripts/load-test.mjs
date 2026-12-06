const RESULT_URL = process.env.RESULT_URL || "http://localhost:3003";
const EXAM_URL = process.env.EXAM_URL || "http://localhost:3002";
const CONCURRENCY = Number(process.env.CONCURRENCY || 25);
const TOTAL_REQUESTS = Number(process.env.TOTAL_REQUESTS || 500);

async function run() {
  const examsRes = await fetch(`${EXAM_URL}/exams`);
  const { exams } = await examsRes.json();
  const examId = exams?.[0]?.id;
  if (!examId) {
    console.error("No exams found. Run scenario-runner.mjs first.");
    process.exit(1);
  }

  const target = `${RESULT_URL}/exams/${examId}/merit-list`;
  console.log(`\n=== ParikshaHub Result Lookup Load Test ===`);
  console.log(`Target:      ${target}`);
  console.log(`Requests:    ${TOTAL_REQUESTS} (concurrency=${CONCURRENCY})\n`);

  const latencies = [];
  let errors = 0;
  let completed = 0;
  const startedAt = performance.now();

  async function worker() {
    while (true) {
      const idx = completed++;
      if (idx >= TOTAL_REQUESTS) break;
      const t0 = performance.now();
      try {
        const res = await fetch(target);
        if (!res.ok) errors++;
        await res.text();
      } catch {
        errors++;
      }
      latencies.push(performance.now() - t0);
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));
  const elapsedSec = (performance.now() - startedAt) / 1000;
  latencies.sort((a, b) => a - b);

  const pct = (p) => latencies[Math.min(latencies.length - 1, Math.floor(latencies.length * p))] || 0;
  console.log(`Elapsed:     ${elapsedSec.toFixed(2)}s`);
  console.log(`Throughput:  ${(TOTAL_REQUESTS / elapsedSec).toFixed(1)} req/s`);
  console.log(`Errors:      ${errors} (${((errors / TOTAL_REQUESTS) * 100).toFixed(2)}%)`);
  console.log(`Latency p50: ${pct(0.5).toFixed(1)} ms`);
  console.log(`Latency p95: ${pct(0.95).toFixed(1)} ms`);
  console.log(`Latency p99: ${pct(0.99).toFixed(1)} ms\n`);
}

run();
