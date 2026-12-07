import type {
  Request,
  Response,
  NextFunction,
} from "express";

import { AppError } from "../shared/errors/app-error.js";
import { env } from "../config/env.js";

export function errorHandler(
  error: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  const isOperational = error instanceof AppError;

  const statusCode = isOperational
    ? error.statusCode
    : 500;

  if (statusCode >= 500) {
    console.error("[ERROR]", error);
  }

  res.status(statusCode).json({
    success: false,

    error: {
      message: isOperational
        ? error.message
        : "Internal server error",

      ...(env.NODE_ENV === "development" && {
        stack: error.stack,
      }),
    },
  });
}
