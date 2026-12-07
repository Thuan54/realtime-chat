import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { db } from "./connection.js";

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));

const migrationsDirectory = path.resolve(
  currentDirectory,
  "./migrations",
);

async function initializeMigrationTable(): Promise<void> {
  await db.query(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      version VARCHAR(255) PRIMARY KEY,
      applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);
}

async function getMigrationFiles(): Promise<string[]> {
  const files = await fs.readdir(migrationsDirectory);

  return files
    .filter((file) => /^\d+_[\w-]+\.sql$/.test(file))
    .sort((a, b) => a.localeCompare(b));
}

async function getAppliedMigrations(): Promise<Set<string>> {
  const result = await db.query<{ version: string }>(
    "SELECT version FROM schema_migrations",
  );

  return new Set(result.rows.map((row) => row.version));
}

async function migrate(): Promise<void> {
  const client = await db.connect();

  try {
    await client.query(`
      SELECT pg_advisory_lock(72819452)
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS schema_migrations (
        version VARCHAR(255) PRIMARY KEY,
        applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);

    const files = await getMigrationFiles();

    const appliedResult = await client.query<{ version: string }>(
      "SELECT version FROM schema_migrations",
    );

    const applied = new Set(
      appliedResult.rows.map((row) => row.version),
    );

    for (const file of files) {
      if (applied.has(file)) {
        console.log(`[MIGRATION] Skipping ${file}`);
        continue;
      }

      const filePath = path.join(migrationsDirectory, file);
      const sql = await fs.readFile(filePath, "utf-8");

      console.log(`[MIGRATION] Running ${file}`);

      try {
        await client.query("BEGIN");

        await client.query(sql);

        await client.query(
          `INSERT INTO schema_migrations (version) VALUES ($1)`,
          [file],
        );

        await client.query("COMMIT");

        console.log(`[MIGRATION] Completed ${file}`);
      } catch (error) {
        await client.query("ROLLBACK");

        throw new Error(
          `Migration failed: ${file}`,
          { cause: error },
        );
      }
    }

    console.log("[MIGRATION] All migrations completed");
  } finally {
    try {
      await client.query("SELECT pg_advisory_unlock(72819452)");
    } finally {
      client.release();
    }
  }
}

async function showStatus(): Promise<void> {
  await initializeMigrationTable();

  const files = await getMigrationFiles();
  const applied = await getAppliedMigrations();

  console.log("\nDatabase migration status:\n");

  for (const file of files) {
    const status = applied.has(file) ? "APPLIED" : "PENDING";

    console.log(`${status.padEnd(10)} ${file}`);
  }

  console.log();
}

async function main(): Promise<void> {
  try {
    if (process.argv.includes("--status")) {
      await showStatus();
    } else {
      await migrate();
      console.log("Successfully applied migrations!\n")
    }
  } finally {
    await db.end();
  }
}

main().catch((error) => {
  console.error("[MIGRATION] Error:", error);
  process.exitCode = 1;
});