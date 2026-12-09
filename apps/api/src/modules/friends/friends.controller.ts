import type {
  Request,
  Response,
  NextFunction,
} from "express";

import { AppError } from "../../shared/errors/app-error.js";

import { friendsService } from "./friends.service.js";

import {
  searchUsersSchema,
  sendFriendRequestSchema,
  friendshipParamsSchema,
  friendParamsSchema,
} from "./friends.validation.js";

export const friendsController = {
  async getFriends(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      if (!req.auth) {
        throw new AppError("Authentication required", 401);
      }

      const friends = await friendsService.getFriends(
        req.auth.userId,
      );

      res.status(200).json({
        success: true,
        data: { friends },
      });
    } catch (error) {
      next(error);
    }
  },

  async searchUsers(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      if (!req.auth) {
        throw new AppError("Authentication required", 401);
      }

      const validation = searchUsersSchema.safeParse(
        req.query,
      );

      if (!validation.success) {
        throw new AppError(
          validation.error.issues[0].message,
          400,
        );
      }

      const users = await friendsService.searchUsers(
        req.auth.userId,
        validation.data.q,
      );

      res.status(200).json({
        success: true,
        data: { users },
      });
    } catch (error) {
      next(error);
    }
  },

  async sendFriendRequest(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      if (!req.auth) {
        throw new AppError("Authentication required", 401);
      }

      const validation = sendFriendRequestSchema.safeParse(
        req.body,
      );

      if (!validation.success) {
        throw new AppError(
          validation.error.issues[0].message,
          400,
        );
      }

      const request =
        await friendsService.sendFriendRequest(
          req.auth.userId,
          validation.data.userId,
        );

      res.status(201).json({
        success: true,
        data: { request },
        message: "Friend request sent successfully",
      });
    } catch (error) {
      next(error);
    }
  },

  async getIncomingRequests(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      if (!req.auth) {
        throw new AppError("Authentication required", 401);
      }

      const requests =
        await friendsService.getIncomingRequests(
          req.auth.userId,
        );

      res.status(200).json({
        success: true,
        data: { requests },
      });
    } catch (error) {
      next(error);
    }
  },

  async getOutgoingRequests(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      if (!req.auth) {
        throw new AppError("Authentication required", 401);
      }

      const requests =
        await friendsService.getOutgoingRequests(
          req.auth.userId,
        );

      res.status(200).json({
        success: true,
        data: { requests },
      });
    } catch (error) {
      next(error);
    }
  },

  async acceptFriendRequest(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      if (!req.auth) {
        throw new AppError("Authentication required", 401);
      }

      const validation = friendshipParamsSchema.safeParse(
        req.params,
      );

      if (!validation.success) {
        throw new AppError("Invalid request ID", 400);
      }

      await friendsService.acceptFriendRequest(
        req.auth.userId,
        validation.data.requestId,
      );

      res.status(200).json({
        success: true,
        message: "Friend request accepted successfully",
      });
    } catch (error) {
      next(error);
    }
  },

  async rejectFriendRequest(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      if (!req.auth) {
        throw new AppError("Authentication required", 401);
      }

      const validation = friendshipParamsSchema.safeParse(
        req.params,
      );

      if (!validation.success) {
        throw new AppError("Invalid request ID", 400);
      }

      await friendsService.rejectFriendRequest(
        req.auth.userId,
        validation.data.requestId,
      );

      res.status(200).json({
        success: true,
        message: "Friend request rejected successfully",
      });
    } catch (error) {
      next(error);
    }
  },

  async removeFriend(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      if (!req.auth) {
        throw new AppError("Authentication required", 401);
      }

      const validation = friendParamsSchema.safeParse(
        req.params,
      );

      if (!validation.success) {
        throw new AppError("Invalid friend ID", 400);
      }

      await friendsService.removeFriend(
        req.auth.userId,
        validation.data.friendId,
      );

      res.status(200).json({
        success: true,
        message: "Friend removed successfully",
      });
    } catch (error) {
      next(error);
    }
  },
};
