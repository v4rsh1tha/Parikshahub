import { createHash } from "node:crypto";
import type { Express } from "express";
interface RedisLike { set(k: string, v: string): Promise<unknown>; hgetall(k: string): Promise<Record<string, string>>; hset(k: string, ...args: any[]): Promise<unknown>; smembers(k: string): Promise<string[]>; sadd(k: string, ...args: string[]): Promise<unknown>; scard(k: string): Promise<number>; }

interface CentreIn { id: string; district: string; capacity: number; groundFloorSeats: number }
interface CandIn { applicationId: string; districtPrefs: string[]; needsGroundFloor?: boolean; needsScribe?: boolean; appliedAt: string }

export function registerScenarioRoutes(app: Express, redis: RedisLike): void {
  app.post("/exams/:id/allocate", async (req, res) => {
    const { centres, candidates } = req.body as { centres: CentreIn[]; candidates: CandIn[] };
    if (!Array.isArray(centres) || !Array.isArray(candidates)) {
      res.status(400).json({ error: "centres and candidates arrays are required" });
      return;
    }
    const sorted = [...candidates].sort((a, b) => {
      const accA = a.needsGroundFloor || a.needsScribe ? 0 : 1;
      const accB = b.needsGroundFloor || b.needsScribe ? 0 : 1;
      if (accA !== accB) return accA - accB;
      return a.appliedAt !== b.appliedAt ? a.appliedAt.localeCompare(b.appliedAt) : a.applicationId.localeCompare(b.applicationId);
    });
    const state = [...centres].sort((a, b) => a.id.localeCompare(b.id)).map((c) => ({ ...c, used: 0, gfUsed: 0 }));
    const allocations: Array<{ applicationId: string; centreId: string; district: string; floor: "GROUND" | "UPPER"; seatNumber: string }> = [];
    for (const cand of sorted) {
      const needsGF = Boolean(cand.needsGroundFloor || cand.needsScribe);
      let chosen = cand.districtPrefs.map((p) => state.find((c) => c.district === p && c.used < c.capacity && (!needsGF || c.gfUsed < c.groundFloorSeats))).find(Boolean)
        || state.find((c) => c.used < c.capacity && (!needsGF || c.gfUsed < c.groundFloorSeats));
      if (!chosen) continue;
      chosen.used += 1;
      const floor = needsGF || chosen.gfUsed < chosen.groundFloorSeats ? "GROUND" : "UPPER";
      if (floor === "GROUND") chosen.gfUsed += 1;
      allocations.push({ applicationId: cand.applicationId, centreId: chosen.id, district: chosen.district, floor, seatNumber: `${chosen.id}-${String(chosen.used).padStart(4, "0")}` });
    }
    const checksum = createHash("sha256").update(JSON.stringify(allocations)).digest("hex");
    await redis.set(`allocation:${req.params.id}`, JSON.stringify({ checksum, allocations }));
    res.json({ examId: req.params.id, checksum, totalAllocated: allocations.length, centreUsage: state.map((c) => ({ id: c.id, used: c.used, capacity: c.capacity, gfUsed: c.gfUsed })), allocations });
  });
  app.post("/hubs/uploads/init", async (req, res) => {
    const { batchId, hubId, totalChunks } = req.body ?? {};
    if (!batchId || !hubId || !totalChunks) { res.status(400).json({ error: "batchId, hubId, totalChunks required" }); return; }
    const key = `hub-upload:${batchId}`;
    const existing = await redis.hgetall(key);
    if (existing?.batchId) {
      const received = (await redis.smembers(`${key}:chunks`)).map(Number).sort((a: number, b: number) => a - b);
      res.json({ duplicate: existing.status === "COMPLETED", resumed: existing.status !== "COMPLETED", batchId, status: existing.status, receivedChunks: received });
      return;
    }
    await redis.hset(key, { batchId: String(batchId), hubId: String(hubId), totalChunks: String(totalChunks), status: "IN_PROGRESS" });
    res.status(201).json({ duplicate: false, resumed: false, batchId, status: "IN_PROGRESS", receivedChunks: [] });
  });

  app.put("/hubs/uploads/:batchId/chunks/:chunkIndex", async (req, res) => {
    const key = `hub-upload:${req.params.batchId}`;
    const meta = await redis.hgetall(key);
    if (!meta?.batchId) { res.status(404).json({ error: "Batch not found" }); return; }
    if (meta.status === "COMPLETED") { res.json({ duplicate: true, batchId: req.params.batchId }); return; }
    await redis.sadd(`${key}:chunks`, String(req.params.chunkIndex));
    res.json({ duplicate: false, batchId: req.params.batchId, receivedCount: await redis.scard(`${key}:chunks`), totalChunks: Number(meta.totalChunks) });
  });

  app.post("/hubs/uploads/:batchId/complete", async (req, res) => {
    const key = `hub-upload:${req.params.batchId}`;
    const meta = await redis.hgetall(key);
    if (!meta?.batchId) { res.status(404).json({ error: "Batch not found" }); return; }
    if (meta.status === "COMPLETED") { res.json({ ok: true, duplicate: true, status: "COMPLETED" }); return; }
    const receivedCount = await redis.scard(`${key}:chunks`);
    if (receivedCount < Number(meta.totalChunks)) { res.status(409).json({ error: "Incomplete batch", receivedCount }); return; }
    await redis.hset(key, "status", "COMPLETED");
    res.json({ ok: true, duplicate: false, status: "COMPLETED" });
  });
}

