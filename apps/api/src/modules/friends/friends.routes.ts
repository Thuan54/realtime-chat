import { Router } from "express";

import { requireAuth } from "../auth/auth.middleware.js";
import { friendsController } from "./friends.controller.js";

const router = Router();

// All friends endpoints require authentication.
router.use(requireAuth);

// Friends
router.get("/", friendsController.getFriends);

router.delete(
  "/:friendId",
  friendsController.removeFriend,
);

// User search
router.get(
  "/search",
  friendsController.searchUsers,
);

// Friend requests
router.post(
  "/requests",
  friendsController.sendFriendRequest,
);

router.get(
  "/requests/incoming",
  friendsController.getIncomingRequests,
);

router.get(
  "/requests/outgoing",
  friendsController.getOutgoingRequests,
);

router.patch(
  "/requests/:requestId/accept",
  friendsController.acceptFriendRequest,
);

router.patch(
  "/requests/:requestId/reject",
  friendsController.rejectFriendRequest,
);

export default router;
