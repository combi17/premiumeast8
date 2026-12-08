import nextEnv from "@next/env";
import { Client } from "pg";
import { z } from "zod";
import { hashPassword } from "../src/server/password.mjs";

nextEnv.loadEnvConfig(process.cwd());
const email = (process.env.ADMIN_EMAIL ?? "").trim().toLowerCase();
const password = process.env.ADMIN_PASSWORD ?? "";
const reset = process.argv.includes("--reset");

if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is missing.");
if (!z.email().max(254).safeParse(email).success) throw new Error("Set ADMIN_EMAIL to a valid email address.");
if (password.length < 14 || password.length > 200) throw new Error("ADMIN_PASSWORD must be 14 to 200 characters.");

const client = new Client({ connectionString: process.env.DATABASE_URL, connectionTimeoutMillis: 10000 });
try {
  await client.connect();
  const hash = await hashPassword(password);
  if (reset) {
    await client.query("BEGIN");
    try {
      const { rows } = await client.query(
        "UPDATE admin_users SET password_hash = $2, updated_at = now() WHERE email = $1 RETURNING id",
        [email, hash],
      );
      if (!rows.length) throw new Error("No admin account has that email.");
      await client.query("DELETE FROM admin_sessions WHERE user_id = $1", [rows[0].id]);
      await client.query("COMMIT");
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    }
    console.log("Admin password reset. Existing sessions were revoked.");
  } else {
    const result = await client.query(
      "INSERT INTO admin_users (email, password_hash) VALUES ($1, $2) ON CONFLICT (email) DO NOTHING",
      [email, hash],
    );
    if (result.rowCount === 0) throw new Error("That admin already exists. Use --reset to change its password.");
    console.log("Admin account created.");
  }
} finally {
  await client.end();
}
