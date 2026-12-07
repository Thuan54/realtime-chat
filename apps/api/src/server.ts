import http from "node:http";
import app from "./app.js";
import { env } from "./config/env.js";
import {
  connectDatabase,
  disconnectDatabase,
} from "./database/connection.js";

const server = http.createServer(app);

let shuttingDown = false;

async function startServer(): Promise<void> {
  try {
    await connectDatabase();

    server.listen(env.PORT, () => {
      console.log("-----------------------------------");
      console.log(" Realtime chat API");
      console.log("-----------------------------------");
      console.log(` Environment: ${env.NODE_ENV}`);
      console.log(` Port: ${env.PORT}`);
      console.log(` API: ${env.API_PREFIX}`);
      console.log(` Health: ${env.API_PREFIX}/health`);
      console.log("-----------------------------------");
    });
  } catch (error) {
    console.error("[SERVER] Startup failed:", error);

    await disconnectDatabase().catch(() => undefined);

    process.exitCode = 1;
  }
}

async function shutdown(signal: string): Promise<void> {
  if (shuttingDown) return;

  shuttingDown = true;

  console.log(`[SERVER] Received ${signal}. Shutting down...`);

  const forceShutdown = setTimeout(() => {
    console.error("[SERVER] Forced shutdown");

    process.exit(1);
  }, 10000);

  forceShutdown.unref();

  try {
    await new Promise<void>((resolve, reject) => {
      server.close((error) => {
        if (error) reject(error);
        else resolve();
      });
    });

    await disconnectDatabase();

    console.log("[SERVER] Shutdown completed");

    process.exitCode = 0;
  } catch (error) {
    console.error("[SERVER] Shutdown failed:", error);

    process.exitCode = 1;
  } finally {
    clearTimeout(forceShutdown);
  }
}

process.on("SIGINT", () => {
  void shutdown("SIGINT");
});

process.on("SIGTERM", () => {
  void shutdown("SIGTERM");
});

void startServer();
