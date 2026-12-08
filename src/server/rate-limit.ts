import "server-only";
import { createHash } from "node:crypto";
import { isIP } from "node:net";
import { lt, sql } from "drizzle-orm";
import { db } from "./db";
import { rateLimits } from "./db/schema";

export function clientAddress(headers: Headers) {
  const forwardedIp = process.env.RAILWAY_ENVIRONMENT_ID && headers.get("x-real-ip");
  return forwardedIp && isIP(forwardedIp) ? forwardedIp : "shared";
}

export async function takeAttempt(scope: string, address: string, limit: number, minutes: number) {
  const key = `${scope}:${createHash("sha256").update(address).digest("hex")}`;
  const now = new Date();
  const expiresAt = new Date(now.getTime() + minutes * 60_000);
  const [row] = await db().insert(rateLimits).values({ key, attempts: 1, expiresAt })
    .onConflictDoUpdate({
      target: rateLimits.key,
      set: {
        attempts: sql`case when ${rateLimits.expiresAt} <= ${now} then 1 else least(${rateLimits.attempts} + 1, ${limit + 1}) end`,
        expiresAt: sql`case when ${rateLimits.expiresAt} <= ${now} then excluded.expires_at else ${rateLimits.expiresAt} end`,
      },
    }).returning({ attempts: rateLimits.attempts });
  if (row.attempts === 1) {
    await db().delete(rateLimits).where(lt(rateLimits.expiresAt, new Date(now.getTime() - 3_600_000)));
  }
  return row.attempts <= limit;
}
