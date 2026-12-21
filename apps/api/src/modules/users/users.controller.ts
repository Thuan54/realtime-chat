import type {
  Request,
  Response,
  NextFunction,
} from "express";
import { z } from "zod";

import { AppError } from "../../shared/errors/app-error.js";

import { usersService } from "./users.service.js";

const userParamsSchema = z.object({
  userId: z.string().uuid("Invalid user ID"),
});

export const usersController = {
  async getPublicProfile(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      if (!req.auth) {
        throw new AppError("Authentication required", 401);
      }

      const validation = userParamsSchema.safeParse(req.params);

      if (!validation.success) {
        throw new AppError("Invalid user ID", 400);
      }

      const user = await usersService.getPublicProfile(
        req.auth.userId,
        validation.data.userId,
      );

      res.status(200).json({
        success: true,
        data: { user },
      });
    } catch (error) {
      next(error);
    }
  },
};
