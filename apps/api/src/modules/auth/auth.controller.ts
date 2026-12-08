import type { Request, Response, NextFunction} from "express";

import { env } from "../../config/env.js";
import { AppError } from "../../shared/errors/app-error.js";

import { authService } from "./auth.service.js";

import { loginSchema, registerSchema} from "./auth.validation.js";

const cookieOptions = {
  httpOnly: true,
  secure: env.NODE_ENV === "production",
  sameSite: env.NODE_ENV === "production"
    ? "none" as const
    : "lax" as const,
  path: "/",
};

function setSessionCookie(
  res: Response,
  token: string,
  rememberMe: boolean
): void {
  res.cookie(
    env.SESSION_COOKIE_NAME,
    token,
    {
      ...cookieOptions,

      ...(rememberMe && {
        maxAge: env.REMEMBER_ME_DURATION,
      }),
    }
  );
}

function clearSessionCookie(res: Response): void {
  res.clearCookie(
    env.SESSION_COOKIE_NAME,
    cookieOptions
  );
}

export const authController = {
  async register(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const validation = registerSchema.safeParse(
        req.body
      );

      if (!validation.success) {
        throw new AppError(
          validation.error.issues[0].message,
          400
        );
      }

      const result = await authService.register(
        validation.data
      );

      setSessionCookie(
        res,
        result.sessionToken,
        result.rememberMe
      );

      res.status(201).json({
        success: true,
        data: {
          user: result.user,
        },
        message: "Account created successfully",
      });
    } catch (error) {
      next(error);
    }
  },

  async login(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const validation = loginSchema.safeParse(
        req.body
      );

      if (!validation.success) {
        throw new AppError(
          validation.error.issues[0].message,
          400
        );
      }

      const result = await authService.login(
        validation.data
      );

      setSessionCookie(
        res,
        result.sessionToken,
        result.rememberMe
      );

      res.status(200).json({
        success: true,
        data: {
          user: result.user,
        },
        message: "Login successful",
      });
    } catch (error) {
      next(error);
    }
  },

  async getCurrentUser(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      if (!req.auth) {
        throw new AppError(
          "Authentication required",
          401
        );
      }

      const user = await authService.getCurrentUser(
        req.auth.userId
      );

      res.status(200).json({
        success: true,
        data: {
          user,
        },
      });
    } catch (error) {
      next(error);
    }
  },

  async logout(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      if (!req.auth) {
        throw new AppError(
          "Authentication required",
          401
        );
      }

      await authService.logout(
        req.auth.sessionId,
        req.auth.userId
      );

      clearSessionCookie(res);

      res.status(200).json({
        success: true,
        message: "Logout successful",
      });
    } catch (error) {
      next(error);
    }
  },
};
