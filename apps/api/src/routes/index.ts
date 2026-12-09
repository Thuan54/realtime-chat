import { Router } from "express";

import healthRoutes from "./health.routes.js";
import { authRoutes } from "../modules/auth/index.js";
import { friendsRoutes } from "../modules/friends/index.js";

const router = Router();

router.use("/health", healthRoutes);
router.use('/auth', authRoutes)
router.use('/friends', friendsRoutes)

export default router;
