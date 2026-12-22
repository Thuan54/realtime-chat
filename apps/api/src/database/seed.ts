import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { db } from "./connection.js";

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const seedDirectory = path.resolve(currentDirectory, "./seeds");
const masterSeedFile = path.join(seedDirectory, "seed.sql");

async function resolveSeedFile(filePath: string): Promise<string> {
  const sql = await fs.readFile(filePath, "utf-8");
  const directory = path.dirname(filePath);

  const resolvedLines = await Promise.all(
    sql.split(/\r?\n/).map(async (line) => {
      const include = line.match(/^\\ir\s+(.+)$/);

      if (!include) {
        return line;
      }

      const includedFile = include[1].trim().replace(/^['"]|['"]$/g, "");

      return resolveSeedFile(path.resolve(directory, includedFile));
    }),
  );

  return resolvedLines.join("\n");
}

async function seed(): Promise<void> {
  const sql = await resolveSeedFile(masterSeedFile);
  const executableSql = sql
    .split(/\r?\n/)
    .filter((line) => !/^\\set\s+/.test(line))
    .join("\n");

  await db.query(executableSql);
}

async function main(): Promise<void> {
  try {
    console.log("[SEED] Running seed.sql");
    await seed();
    console.log("[SEED] Seed completed successfully");
  } finally {
    await db.end();
  }
}

main().catch((error) => {
  console.error("[SEED] Error:", error);
  process.exitCode = 1;
});
