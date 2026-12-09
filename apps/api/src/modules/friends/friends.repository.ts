import { db } from "../../database/connection.js";

import type {
  Friend, FriendRequest, UserSearchResult, UserRow,
} from "./friends.types.js";

export const friendsRepository = {
  async findActiveUser(userId: string): Promise<boolean> {
    const result = await db.query(
      `
        SELECT id
        FROM users
        WHERE id = $1
          AND is_active = TRUE
          AND deleted_at IS NULL
        LIMIT 1
      `,
      [userId],
    );

    return result.rowCount === 1;
  },
  async findFriends(userId: string): Promise<Friend[]> {
    const result = await db.query<{
      id: string;
      friendship_id: string;
      username: string;
      display_name: string | null;
      avatar_url: string | null;
      bio: string | null;
      created_at: Date;
    }>(
      `
        SELECT
          u.id, f.id AS friendship_id, u.username,
          p.display_name, p.avatar_url, p.bio,
          f.updated_at AS created_at
        FROM friendships f
        INNER JOIN users u
          ON u.id = CASE
            WHEN f.requester_id = $1
            THEN f.addressee_id
            ELSE f.requester_id
          END
        LEFT JOIN user_profiles p
          ON p.user_id = u.id
        WHERE (
          f.requester_id = $1
          OR f.addressee_id = $1
        )
          AND f.status = 'accepted'
          AND u.is_active = TRUE
          AND u.deleted_at IS NULL
        ORDER BY u.username ASC
      `,
      [userId],
    );

    return result.rows.map((row) => ({
      id: row.id,
      username: row.username,
      displayName: row.display_name,
      avatarUrl: row.avatar_url,
      bio: row.bio,
      friendshipId: row.friendship_id,
      friendsSince: row.created_at.toISOString(),
    }));
  },

  async searchUsers(
    userId: string,
    query: string,
  ): Promise<UserSearchResult[]> {
    const result = await db.query<UserRow>(
      `
        SELECT
          u.id, u.username, p.display_name,
          p.avatar_url, p.bio
        FROM users u
        LEFT JOIN user_profiles p
          ON p.user_id = u.id
        WHERE u.id <> $1
          AND u.is_active = TRUE
          AND u.deleted_at IS NULL
          AND (
            u.username ILIKE $2
            OR p.display_name ILIKE $2
          )
        ORDER BY u.username ASC
        LIMIT 20
      `,
      [userId, `%${query}%`],
    );

    return result.rows.map((row) => ({
      id: row.id,
      username: row.username,
      displayName: row.display_name,
      avatarUrl: row.avatar_url,
      bio: row.bio ?? null,
    }));
  },

  async findIncomingRequests(
    userId: string,
  ): Promise<FriendRequest[]> {
    const result = await db.query<{
      id: string;
      created_at: Date;
      user_id: string;
      username: string;
      display_name: string | null;
      avatar_url: string | null;
    }>(
      `
        SELECT
          f.id, f.created_at, u.id AS user_id,
          u.username, p.display_name, p.avatar_url
        FROM friendships f
        INNER JOIN users u
          ON u.id = f.requester_id
        LEFT JOIN user_profiles p
          ON p.user_id = u.id
        WHERE f.addressee_id = $1
          AND f.status = 'pending'
          AND u.is_active = TRUE
          AND u.deleted_at IS NULL
        ORDER BY f.created_at DESC
      `,
      [userId],
    );

    return result.rows.map((row) => ({
      id: row.id,
      user: {
        id: row.user_id,
        username: row.username,
        displayName: row.display_name,
        avatarUrl: row.avatar_url,
      },
      createdAt: row.created_at.toISOString(),
    }));
  },

  async findOutgoingRequests(
    userId: string,
  ): Promise<FriendRequest[]> {
    const result = await db.query<{
      id: string;
      created_at: Date;
      user_id: string;
      username: string;
      display_name: string | null;
      avatar_url: string | null;
    }>(
      `
        SELECT
          f.id, f.created_at, u.id AS user_id, u.username,
          p.display_name, p.avatar_url
        FROM friendships f
        INNER JOIN users u
          ON u.id = f.addressee_id
        LEFT JOIN user_profiles p
          ON p.user_id = u.id
        WHERE f.requester_id = $1
          AND f.status = 'pending'
          AND u.is_active = TRUE
          AND u.deleted_at IS NULL
        ORDER BY f.created_at DESC
      `,
      [userId],
    );

    return result.rows.map((row) => ({
      id: row.id,
      user: {
        id: row.user_id,
        username: row.username,
        displayName: row.display_name,
        avatarUrl: row.avatar_url,
      },
      createdAt: row.created_at.toISOString(),
    }));
  },

  async findFriendshipBetweenUsers(
    userId: string,
    targetUserId: string,
  ) {
    const result = await db.query<{
      id: string;
      status: string;
      requester_id: string;
      addressee_id: string;
    }>(
      `
        SELECT
          id, status, requester_id, addressee_id
        FROM friendships
        WHERE (
          requester_id = $1
          AND addressee_id = $2
        )
        OR (
          requester_id = $2
          AND addressee_id = $1
        )
        LIMIT 1
      `,
      [userId, targetUserId],
    );

    return result.rows[0] ?? null;
  },

  async createFriendRequest(
    userId: string,
    targetUserId: string,
  ) {
    const result = await db.query<{
      id: string;
      created_at: Date;
    }>(
      `
        INSERT INTO friendships (
          requester_id,
          addressee_id,
          status
        )
        VALUES ($1, $2, 'pending')
        ON CONFLICT (
          LEAST(requester_id, addressee_id),
          GREATEST(requester_id, addressee_id)
        )
        DO UPDATE
        SET
          requester_id = EXCLUDED.requester_id,
          addressee_id = EXCLUDED.addressee_id,
          status = 'pending',
          created_at = NOW(),
          updated_at = NOW()
        WHERE friendships.status = 'rejected'
        RETURNING id, created_at
      `,
      [userId, targetUserId],
    );

    return result.rows[0] ?? null;
  },

  async updateFriendRequest(
    requestId: string,
    userId: string,
    status: "accepted" | "rejected",
  ): Promise<boolean> {
    const result = await db.query(
      `
        UPDATE friendships
        SET
          status = $3,
          updated_at = NOW()
        WHERE id = $1
          AND addressee_id = $2
          AND status = 'pending'
      `,
      [requestId, userId, status],
    );

    return result.rowCount === 1;
  },

  async removeFriend(
    userId: string,
    friendId: string,
  ): Promise<boolean> {
    const result = await db.query(
      `
        DELETE FROM friendships
        WHERE status = 'accepted'
          AND (
            requester_id = $1
            AND addressee_id = $2
          OR
            requester_id = $2
            AND addressee_id = $1
          )
      `,
      [userId, friendId],
    );

    return result.rowCount === 1;
  },
};
