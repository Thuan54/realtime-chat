import dotenv from "dotenv";

dotenv.config();

export const env = {
  NODE_ENV: process.env.NODE_ENV ?? "development",
  PORT: Number(process.env.PORT ?? 3000),
  API_PREFIX: process.env.API_PREFIX ?? "/api/v1",
  FRONTEND_URL: process.env.FRONTEND_URL ?? "http://localhost:5173",

  DATABASE_URL: process.env.DATABASE_URL ?? "",
  DB_POOL_MIN: Number(process.env.DB_POOL_MIN ?? 2),
  DB_POOL_MAX: Number(process.env.DB_POOL_MAX ?? 10),
  DB_IDLE_TIMEOUT: Number(process.env.DB_IDLE_TIMEOUT ?? 30000),
  DB_CONNECTION_TIMEOUT: Number(process.env.DB_CONNECTION_TIMEOUT ?? 5000),
  
  SESSION_COOKIE_NAME: "session_id",

  SESSION_DURATION: 24 * 60 * 60 * 1000,

  REMEMBER_ME_DURATION: 30 * 24 * 60 * 60 * 1000,

  LOG_LEVEL: process.env.LOG_LEVEL ?? "debug",
} as const;
