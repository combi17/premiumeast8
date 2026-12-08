import { sql } from "drizzle-orm";
import { connection } from "next/server";
import { db } from "@/server/db";

export async function GET() {
  await connection();
  const headers = { "Cache-Control": "no-store" };
  try {
    await db().execute(sql`select id from properties limit 1`);
    return Response.json({ status: "ok" }, { headers });
  } catch {
    return Response.json({ status: "unavailable" }, { status: 503, headers });
  }
}
