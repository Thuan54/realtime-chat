import type { PoolClient } from "pg";

import { db } from "../../database/connection.js";

import type { AuthUser } from "./auth.types.js";

interface UserRow {
  id: string;
  email: string;
  username: string;
  password_hash?: string;
  display_name: string | null;
  avatar_url: string | null;
  bio: string | null;
  created_at: Date;
}

function mapUser(row: UserRow): AuthUser {
  return {
    id: row.id,
    email: row.email,
    username: row.username,
    displayName: row.display_name,
    avatarUrl: row.avatar_url,
    bio: row.bio,
    createdAt: row.created_at.toISOString(),
  };
}

export const authRepository = {
  async findUserByEmail(email: string) {
    const result = await db.query<UserRow>(
      `
        SELECT
          u.id, u.email, u.username, u.password_hash,
          p.display_name, p.avatar_url, p.bio, u.created_at
        FROM users u
        LEFT JOIN user_profiles p
          ON p.user_id = u.id
        WHERE u.email = $1
          AND u.is_active = TRUE
          AND u.deleted_at IS NULL
        LIMIT 1
      `,
      [email]
    );

    return result.rows[0] ?? null;
  },

  async findUserById(userId: string): Promise<AuthUser | null> {
    const result = await db.query<UserRow>(
      `
        SELECT
          u.id, u.email, u.username, p.display_name,
          p.avatar_url, p.bio, u.created_at
        FROM users u
        LEFT JOIN user_profiles p
          ON p.user_id = u.id
        WHERE u.id = $1
          AND u.is_active = TRUE
          AND u.deleted_at IS NULL
        LIMIT 1
      `,
      [userId]
    );

    const user = result.rows[0];

    return user ? mapUser(user) : null;
  },

  async createUser(
    client: PoolClient,
    data: {
      email: string;
      username: string;
      passwordHash: string;
    }
  ): Promise<AuthUser> {
    const result = await client.query<UserRow>(
      `
        INSERT INTO users (
          email, username, password_hash, is_active
        )
        VALUES ($1, $2, $3, TRUE)
        RETURNING
          id,
          email,
          username,
          created_at
      `,
      [
        data.email,
        data.username,
        data.passwordHash,
      ]
    );

    const user = result.rows[0];

    await client.query(
      `
        INSERT INTO user_profiles (
          user_id,
          display_name
        )
        VALUES ($1, $2)
      `,
      [user.id, user.username]
    );

    return {
      id: user.id,
      email: user.email,
      username: user.username,
      displayName: user.username,
      avatarUrl: null,
      bio: null,
      createdAt: user.created_at.toISOString(),
    };
  },

  async createSession(
    client: PoolClient,
    data: {
      userId: string;
      tokenHash: string;
      expiresAt: Date;
    }
  ) {
    const result = await client.query<{
      id: string;
      expires_at: Date;
    }>(
      `
        INSERT INTO sessions (
          user_id,
          token_hash,
          expires_at
        )
        VALUES ($1, $2, $3)
        RETURNING id, expires_at
      `,
      [
        data.userId,
        data.tokenHash,
        data.expiresAt,
      ]
    );

    return result.rows[0];
  },

  async revokeSession(
    sessionId: string,
    userId: string
  ): Promise<void> {
    await db.query(
      `
        UPDATE sessions
        SET revoked_at = NOW()
        WHERE id = $1
          AND user_id = $2
          AND revoked_at IS NULL
      `,
      [sessionId, userId]
    );
  },
};

export { mapUser };
