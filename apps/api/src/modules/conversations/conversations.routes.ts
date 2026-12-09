import { Router } from "express";

import { requireAuth } from "../auth/auth.middleware.js";
import { conversationsController } from "./conversations.controller.js";

const router = Router();

// All conversation endpoints require authentication.
router.use(requireAuth);

// Conversations
router.get("/", conversationsController.getConversations);

router.post("/", conversationsController.createConversation);

// Messages
router.get(
  "/:conversationId/messages",
  conversationsController.getMessages,
);

router.post(
  "/:conversationId/messages",
  conversationsController.sendMessage,
);

export default router;
