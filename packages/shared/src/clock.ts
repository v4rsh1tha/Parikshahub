import type { Redis } from "ioredis";
import { logger } from "./logger.js";

/** Redis key holding an ISO-8601 instant that overrides the wall clock. */
export const MOCK_TIME_KEY = "system:mock_time";

/**
 * Returns the platform time. When `system:mock_time` is unset, this is `new Date()`.
 * Invalid values are ignored so a bad key cannot take the process down.
 */
export async function getCurrentTime(redis: Pick<Redis, "get">): Promise<Date> {
  const stored = await redis.get(MOCK_TIME_KEY);
  if (stored === null || stored.trim() === "") {
    return new Date();
  }

  const parsed = new Date(stored.trim());
  if (Number.isNaN(parsed.getTime())) {
    logger.warn({ key: MOCK_TIME_KEY }, "invalid mock time, using system clock");
    return new Date();
  }

  return parsed;
}
