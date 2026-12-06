import type { Express } from "express";
import {
  hashPassword,
  requireAuth,
  signJwt,
  verifyPassword,
  type AuthenticatedRequest,
} from "@parikshahub/shared";
import type { PrismaClient } from "./generated/prisma/index.js";

export async function seedDefaultAdmin(prisma: PrismaClient): Promise<void> {
  const demoUsers = [
    { email: "admin@parikshahub.local", name: "Platform Admin", pass: "admin123", role: "ADMIN" as const },
    { email: "candidate@parikshahub.local", name: "Demo Candidate", pass: "candidate123", role: "CANDIDATE" as const },
  ];
  for (const u of demoUsers) {
    const existing = await prisma.user.findUnique({ where: { email: u.email } });
    if (!existing) {
      await prisma.user.create({
        data: { email: u.email, name: u.name, passwordHash: hashPassword(u.pass), role: u.role },
      });
    }
  }
}

export function registerAuthRoutes(app: Express, prisma: PrismaClient): void {
  app.post("/auth/register", async (req, res) => {
    try {
      const { email, name, password } = req.body ?? {};
      if (!email || !name || !password || String(password).length < 6) {
        res.status(400).json({ error: "email, name, and password (min 6 chars) are required" });
        return;
      }
      const normalizedEmail = String(email).trim().toLowerCase();
      if (await prisma.user.findUnique({ where: { email: normalizedEmail } })) {
        res.status(409).json({ error: "Email already registered" });
        return;
      }
      const user = await prisma.user.create({
        data: { email: normalizedEmail, name: String(name).trim(), passwordHash: hashPassword(String(password)), role: "CANDIDATE" },
      });
      const token = signJwt({ sub: user.id, email: user.email, name: user.name, role: user.role });
      res.status(201).json({ token, user: { id: user.id, email: user.email, name: user.name, role: user.role } });
    } catch {
      res.status(500).json({ error: "Registration failed" });
    }
  });

  app.post("/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body ?? {};
      if (!email || !password) {
        res.status(400).json({ error: "email and password are required" });
        return;
      }
      const user = await prisma.user.findUnique({ where: { email: String(email).trim().toLowerCase() } });
      if (!user || !verifyPassword(String(password), user.passwordHash)) {
        res.status(401).json({ error: "Invalid email or password" });
        return;
      }
      const token = signJwt({ sub: user.id, email: user.email, name: user.name, role: user.role });
      res.json({ token, user: { id: user.id, email: user.email, name: user.name, role: user.role } });
    } catch {
      res.status(500).json({ error: "Login failed" });
    }
  });

  app.get("/auth/me", requireAuth(), (req: AuthenticatedRequest, res) => {
    res.json({ user: req.user });
  });
}
