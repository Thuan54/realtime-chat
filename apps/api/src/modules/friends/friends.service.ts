import { AppError } from "../../shared/errors/app-error.js";

import { friendsRepository } from "./friends.repository.js";

export const friendsService = {
  async getFriends(userId: string) {
    return friendsRepository.findFriends(userId);
  },

  async searchUsers(userId: string, query: string) {
    return friendsRepository.searchUsers(userId, query);
  },

  async sendFriendRequest(
    userId: string,
    targetUserId: string,
  ) {
    if (userId === targetUserId) {
      throw new AppError(
        "You cannot send a friend request to yourself",
        400,
      );
    }

    const targetExists =
      await friendsRepository.findActiveUser(targetUserId);

    if (!targetExists) {
      throw new AppError("User not found", 404);
    }

    const friendship =
      await friendsRepository.findFriendshipBetweenUsers(
        userId,
        targetUserId,
      );

    if (friendship?.status === "accepted") {
      throw new AppError(
        "You are already friends with this user",
        409,
      );
    }

    if (friendship?.status === "pending") {
      throw new AppError(
        "A friend request already exists",
        409,
      );
    }

    const request =
      await friendsRepository.createFriendRequest(
        userId,
        targetUserId,
      );

    if (!request) {
      throw new AppError(
        "A friend request already exists",
        409,
      );
    }

    return {
      id: request.id,
      createdAt: request.created_at.toISOString(),
    };
  },

  async getIncomingRequests(userId: string) {
    return friendsRepository.findIncomingRequests(userId);
  },

  async getOutgoingRequests(userId: string) {
    return friendsRepository.findOutgoingRequests(userId);
  },

  async acceptFriendRequest(
    userId: string,
    requestId: string,
  ) {
    const updated =
      await friendsRepository.updateFriendRequest(
        requestId,
        userId,
        "accepted",
      );

    if (!updated) {
      throw new AppError(
        "Friend request not found or already processed",
        404,
      );
    }
  },

  async rejectFriendRequest(
    userId: string,
    requestId: string,
  ) {
    const updated =
      await friendsRepository.updateFriendRequest(
        requestId,
        userId,
        "rejected",
      );

    if (!updated) {
      throw new AppError(
        "Friend request not found or already processed",
        404,
      );
    }
  },

  async removeFriend(
    userId: string,
    friendId: string,
  ) {
    if (userId === friendId) {
      throw new AppError("Invalid friend ID", 400);
    }

    const removed = await friendsRepository.removeFriend(
      userId,
      friendId,
    );

    if (!removed) {
      throw new AppError("Friendship not found", 404);
    }
  },
};