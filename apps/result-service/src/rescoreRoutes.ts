import type { Express } from "express";
interface RedisLike { set(k: string, v: string): Promise<unknown>; get(k: string): Promise<string | null>; }

interface AnswerKey { version: number; answers: Record<string, string[]>; droppedQuestions: string[] }
interface Sheet { rollNumber: string; shift: string; responses: Record<string, string> }

function scoreSheet(key: AnswerKey, sheet: Sheet) {
  let raw = 0; let wrong = 0;
  const dropped = new Set(key.droppedQuestions);
  const breakdown: Record<string, number> = {};
  for (const [q, accepted] of Object.entries(key.answers)) {
    if (dropped.has(q)) { raw += 1; breakdown[q] = 1; continue; }
    const ans = (sheet.responses[q] || "").trim();
    if (!ans) breakdown[q] = 0;
    else if (accepted.includes(ans)) { raw += 1; breakdown[q] = 1; }
    else { raw -= 0.25; wrong += 1; breakdown[q] = -0.25; }
  }
  return { raw, wrong, breakdown };
}

function meanStd(nums: number[]) {
  if (!nums.length) return { mean: 0, std: 1 };
  const mean = nums.reduce((a, b) => a + b, 0) / nums.length;
  const std = Math.sqrt(nums.reduce((a, b) => a + (b - mean) ** 2, 0) / nums.length) || 1;
  return { mean, std };
}
export function registerRescoreRoutes(app: Express, redis: RedisLike): void {
  app.post("/exams/:id/answer-keys", async (req, res) => {
    const { version, answers, droppedQuestions = [] } = req.body as AnswerKey;
    if (!version || !answers) { res.status(400).json({ error: "version and answers required" }); return; }
    const keyObj: AnswerKey = { version: Number(version), answers, droppedQuestions };
    await redis.set(`answer-key:${req.params.id}:v${version}`, JSON.stringify(keyObj));
    res.status(201).json({ ok: true, examId: req.params.id, key: keyObj });
  });

  app.post("/exams/:id/rescore", async (req, res) => {
    const { keyVersion, sheets } = req.body as { keyVersion: number; sheets: Sheet[] };
    const rawKey = await redis.get(`answer-key:${req.params.id}:v${keyVersion}`);
    if (!rawKey) { res.status(404).json({ error: `Answer key v${keyVersion} not found` }); return; }
    const key = JSON.parse(rawKey) as AnswerKey;
    const prevRaw = await redis.get(`rescore-latest:${req.params.id}`);
    const prevMap: Record<string, { raw: number; breakdown: Record<string, number> }> = prevRaw ? JSON.parse(prevRaw) : {};
    const scored = sheets.map((s) => ({ rollNumber: s.rollNumber, shift: s.shift, ...scoreSheet(key, s) }));
    const overall = meanStd(scored.map((s) => s.raw));
    const shiftStats = new Map<string, { mean: number; std: number }>();
    for (const sh of new Set(scored.map((s) => s.shift))) {
      shiftStats.set(sh, meanStd(scored.filter((s) => s.shift === sh).map((s) => s.raw)));
    }
    const nextMap: typeof prevMap = {};
    const results = scored.map((s) => {
      const st = shiftStats.get(s.shift) || overall;
      const normalisedScore = Number((((s.raw - st.mean) / st.std) * overall.std + overall.mean).toFixed(2));
      const prev = prevMap[s.rollNumber];
      const changes = prev ? Object.entries(s.breakdown).filter(([q, v]) => (prev.breakdown[q] ?? 0) !== v).map(([q, v]) => ({
        question: q, previous: prev.breakdown[q] ?? 0, current: v,
        reason: key.droppedQuestions.includes(q) ? "Question dropped (+1 awarded)" : "Revised answer key",
      })) : [];
      nextMap[s.rollNumber] = { raw: s.raw, breakdown: s.breakdown };
      return { rollNumber: s.rollNumber, shift: s.shift, keyVersion: key.version, rawScore: s.raw, normalisedScore, wrongAnswers: s.wrong, rawDelta: prev ? Number((s.raw - prev.raw).toFixed(2)) : 0, changes };
    });
    await redis.set(`rescore-latest:${req.params.id}`, JSON.stringify(nextMap));
    res.json({ examId: req.params.id, keyVersion: key.version, count: results.length, results });
  });
}

