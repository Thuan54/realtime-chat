import { Router } from "express";

import healthRoutes from "./health.routes.js";
import { authRoutes } from "../modules/auth/index.js";
import { friendsRoutes } from "../modules/friends/index.js";
import { conversationsRoutes } from "../modules/conversations/index.js";
import { usersRoutes } from "../modules/users/index.js";

const router = Router();

router.use("/health", healthRoutes);
router.use('/auth', authRoutes)
router.use('/friends', friendsRoutes)
router.use('/conversations', conversationsRoutes)
router.use('/users', usersRoutes)

export default router;
