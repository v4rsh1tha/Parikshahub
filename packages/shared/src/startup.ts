import { execSync } from "node:child_process";
import { logger } from "./logger.js";

export async function runStartupWithPrismaPush(
  startService: () => void,
  maxRetries = 15,
  delayMs = 2000,
) {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      logger.info({ attempt, maxRetries }, "running prisma db push --skip-generate...");
      execSync("npx prisma db push --skip-generate --accept-data-loss", {
        stdio: "inherit",
        env: process.env,
      });
      logger.info("prisma db push completed successfully.");
      startService();
      return;
    } catch (error) {
      logger.warn({ err: error, attempt }, "prisma db push failed, retrying in 2s...");
      if (attempt >= maxRetries) {
        logger.fatal("max prisma db push retries reached, exiting.");
        process.exit(1);
      }
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }
}
