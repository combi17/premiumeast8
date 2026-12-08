import "server-only";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

let database: ReturnType<typeof drizzle> | undefined;

export function db() {
  if (!database) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) throw new Error("DATABASE_URL is missing.");
    const pool = new Pool({ connectionString, max: 10, connectionTimeoutMillis: 5000 });
    pool.on("error", () => console.error("An idle PostgreSQL connection was lost."));
    database = drizzle(pool);
  }
  return database;
}
