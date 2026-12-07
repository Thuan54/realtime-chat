import { db } from "./connection.js";

export async function checkDatabaseHealth(): Promise<boolean> {
  try {
    await db.query("SELECT 1");
    return true;
  } catch (error) {
    console.error("[DATABASE] Health check failed:", error);
    return false;
  }
}
