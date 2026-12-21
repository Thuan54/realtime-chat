import { Router } from "express";

import { requireAuth } from "../auth/auth.middleware.js";
import { usersController } from "./users.controller.js";

const router = Router();

router.use(requireAuth);

router.get("/:userId", usersController.getPublicProfile);

export default router;
