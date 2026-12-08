import { randomBytes, createHash } from "node:crypto";
import bcrypt from "bcrypt";
import type { PoolClient } from "pg";

import { db } from "../../database/connection.js";
import { withTransaction } from "../../database/transaction.js";
import { env } from "../../config/env.js";
import { AppError } from "../../shared/errors/app-error.js";

import {
  authRepository,
  mapUser,
} from "./auth.repository.js";

import type {
  AuthUser,
  LoginInput,
  RegisterInput,
} from "./auth.types.js";

interface AuthResult {
  user: AuthUser;
  sessionToken: string;
  expiresAt: Date;
  rememberMe: boolean;
}

function hashToken(token: string): string {
  return createHash("sha256")
    .update(token)
    .digest("hex");
}

async function createSession(
  client: PoolClient,
  userId: string,
  rememberMe: boolean
) {
  const sessionToken = randomBytes(32).toString("base64url");

  const tokenHash = hashToken(sessionToken);

  const duration = rememberMe
    ? env.REMEMBER_ME_DURATION
    : env.SESSION_DURATION;

  const expiresAt = new Date(Date.now() + duration);

  const session = await authRepository.createSession(
    client,
    {
      userId,
      tokenHash,
      expiresAt,
    }
  );

  return {
    sessionId: session.id,
    sessionToken,
    expiresAt: session.expires_at,
  };
}

export const authService = {
  async register(data: RegisterInput): Promise<AuthResult> {
    return withTransaction(async (client) => {
      const passwordHash = await bcrypt.hash(
        data.password,
        12
      );

      const user = await authRepository.createUser(
        client,
        {
          email: data.email,
          username: data.username,
          passwordHash,
        }
      );

      const session = await createSession(
        client,
        user.id,
        false
      );

      return {
        user,
        sessionToken: session.sessionToken,
        expiresAt: session.expiresAt,
        rememberMe: false,
      };
    }).catch((error: unknown) => {
      if (
        typeof error === "object" &&
        error !== null &&
        "code" in error &&
        error.code === "23505"
      ) {
        throw new AppError(
          "Email or username is already registered",
          409
        );
      }

      throw error;
    });
  },

  async login(data: LoginInput): Promise<AuthResult> {
    const user = await authRepository.findUserByEmail(
      data.email
    );

    if (!user || !user.password_hash) {
      throw new AppError(
        "Invalid email or password",
        401
      );
    }

    const passwordMatches = await bcrypt.compare(
      data.password,
      user.password_hash
    );

    if (!passwordMatches) {
      throw new AppError(
        "Invalid email or password",
        401
      );
    }

    return withTransaction(async (client) => {
      const session = await createSession(
        client,
        user.id,
        data.rememberMe
      );

      return {
        user: mapUser(user),
        sessionToken: session.sessionToken,
        expiresAt: session.expiresAt,
        rememberMe: data.rememberMe,
      };
    });
  },

  async getCurrentUser(userId: string): Promise<AuthUser> {
    const user = await authRepository.findUserById(userId);

    if (!user) {
      throw new AppError(
        "User account not found",
        401
      );
    }

    return user;
  },

  async logout(
    sessionId: string,
    userId: string
  ): Promise<void> {
    await authRepository.revokeSession(
      sessionId,
      userId
    );
  },
};
