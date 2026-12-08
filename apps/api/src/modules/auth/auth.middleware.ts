import { createHash } from "node:crypto";

import type { Request, Response, NextFunction} from "express";

import { db } from "../../database/connection.js";
import { env } from "../../config/env.js";
import { AppError } from "../../shared/errors/app-error.js";

import type { AuthenticatedRequest } from "./auth.types.js";

declare global {
  namespace Express {
    interface Request {
      auth?: AuthenticatedRequest;
    }
  }
}

export async function requireAuth(
  req: Request,
  _res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const sessionToken =
      req.cookies?.[env.SESSION_COOKIE_NAME];

    if (!sessionToken || typeof sessionToken !== "string") {
      throw new AppError(
        "Authentication required",
        401
      );
    }

    const tokenHash = createHash("sha256")
      .update(sessionToken)
      .digest("hex");

    const result = await db.query<{
      id: string;
      user_id: string;
    }>(
      `
        SELECT
          s.id, s.user_id
        FROM sessions s
        INNER JOIN users u
          ON u.id = s.user_id
        WHERE s.token_hash = $1
          AND s.revoked_at IS NULL
          AND s.expires_at > NOW()
          AND u.is_active = TRUE
          AND u.deleted_at IS NULL
        LIMIT 1
      `,
      [tokenHash]
    );

    const session = result.rows[0];

    if (!session) {
      throw new AppError(
        "Session expired or invalid",
        401
      );
    }

    req.auth = {
      userId: session.user_id,
      sessionId: session.id,
    };

    next();
  } catch (error) {
    next(error);
  }
}
