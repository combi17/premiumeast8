import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { and, eq, gt, lte } from "drizzle-orm";
import { io } from "next/cache";
import { cookies } from "next/headers";
import { db } from "./db";
import { adminSessions, adminUsers } from "./db/schema";

const SESSION_COOKIE = "pe8_admin_session";
const SESSION_SECONDS = 12 * 60 * 60;
const cookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  path: "/",
  secure: process.env.NODE_ENV === "production",
} as const;

function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

export async function adminSession() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token || !/^[0-9a-f]{64}$/.test(token)) return null;
  await io();
  const [session] = await db().select({ userId: adminSessions.userId }).from(adminSessions)
    .where(and(eq(adminSessions.tokenHash, hashToken(token)), gt(adminSessions.expiresAt, new Date())))
    .limit(1);
  return session ?? null;
}

export async function createSession(userId: string, passwordHash: string) {
  const jar = await cookies();
  const token = randomBytes(32).toString("hex");
  const previous = jar.get(SESSION_COOKIE)?.value;
  await db().transaction(async (transaction) => {
    const [user] = await transaction.select({ passwordHash: adminUsers.passwordHash }).from(adminUsers)
      .where(eq(adminUsers.id, userId)).for("update");
    if (user?.passwordHash !== passwordHash) throw new Error("Credentials changed during sign-in.");
    await transaction.delete(adminSessions).where(lte(adminSessions.expiresAt, new Date()));
    if (previous) await transaction.delete(adminSessions).where(eq(adminSessions.tokenHash, hashToken(previous)));
    await transaction.insert(adminSessions).values({
      tokenHash: hashToken(token),
      userId,
      expiresAt: new Date(Date.now() + SESSION_SECONDS * 1000),
    });
  });
  jar.set(SESSION_COOKIE, token, { ...cookieOptions, maxAge: SESSION_SECONDS });
}

export async function endSession() {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token) await db().delete(adminSessions).where(eq(adminSessions.tokenHash, hashToken(token)));
  jar.set(SESSION_COOKIE, "", { ...cookieOptions, maxAge: 0 });
}
