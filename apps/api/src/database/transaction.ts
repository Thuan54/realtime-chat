import type { PoolClient } from "pg";
import { db } from "./connection.js";

export async function withTransaction<T>(
  callback: (client: PoolClient) => Promise<T>,
): Promise<T> {
  const client = await db.connect();

  try {
    await client.query("BEGIN");

    const result = await callback(client);

    await client.query("COMMIT");

    return result;
  } catch (error) {
    try {
      await client.query("ROLLBACK");
    } catch (rollbackError) {
      console.error(
        "[DATABASE] Transaction rollback failed:",
        rollbackError,
      );
    }

    throw error;
  } finally {
    client.release();
  }
}
