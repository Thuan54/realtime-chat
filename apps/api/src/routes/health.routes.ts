import { Router } from "express";

import { checkDatabaseHealth } from "../database/health.js";

const router = Router();

router.get("/", async (_req, res) => {
  const databaseHealthy = await checkDatabaseHealth();

  const healthy = databaseHealthy;

  res.status(healthy ? 200 : 503).json({
    success: healthy,

    data: {
      status: healthy ? "healthy" : "unhealthy",

      services: {
        api: "healthy",
        database: databaseHealthy ? "healthy" : "unhealthy",
      },

      timestamp: new Date().toISOString(),
    },
  });
});

export default router;
