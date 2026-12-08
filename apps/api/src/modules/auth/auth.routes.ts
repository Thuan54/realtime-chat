import { Router } from "express";

import { authController } from "./auth.controller.js";
import { requireAuth } from "./auth.middleware.js";

const router = Router();

// Public routes
router.post(
  "/register",
  authController.register
);

router.post(
  "/login",
  authController.login
);

// Protected routes
router.get(
  "/me",
  requireAuth,
  authController.getCurrentUser
);

router.post(
  "/logout",
  requireAuth,
  authController.logout
);

export default router;
