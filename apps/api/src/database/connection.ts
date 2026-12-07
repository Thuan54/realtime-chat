import pg from "pg";
import { env } from "../config/env.js";

const { Pool } = pg;

export const db = new Pool({
  connectionString: env.DATABASE_URL,

  min: env.DB_POOL_MIN,
  max: env.DB_POOL_MAX,

  idleTimeoutMillis: env.DB_IDLE_TIMEOUT,

  connectionTimeoutMillis: env.DB_CONNECTION_TIMEOUT,

  application_name: "realtime-chat",
});

db.on("error", (error) => {
  console.error(
    "[DATABASE] Unexpected idle client error:",
    error,
  );
});

export async function connectDatabase(): Promise<void> {
  const client = await db.connect();

  try {
    await client.query("SELECT 1");

    console.log("[DATABASE] PostgreSQL connected successfully");
  } finally {
    client.release();
  }
}

export async function disconnectDatabase(): Promise<void> {
  await db.end();

  console.log("[DATABASE] PostgreSQL connection closed");
}
