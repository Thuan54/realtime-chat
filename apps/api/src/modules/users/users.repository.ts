import { db } from "../../database/connection.js";

import type {
  ProfileRelationship,
  PublicProfile,
} from "./users.types.js";

interface ProfileRow {
  id: string;
  username: string;
  display_name: string | null;
  avatar_url: string | null;
  bio: string | null;
  created_at: Date;
  friendship_status: "pending" | "accepted" | "rejected" | null;
  friendship_requester_id: string | null;
}

function getRelationship(
  currentUserId: string,
  targetUserId: string,
  row: ProfileRow,
): ProfileRelationship {
  if (currentUserId === targetUserId) {
    return "self";
  }

  if (row.friendship_status === "accepted") {
    return "friend";
  }

  if (row.friendship_status === "pending") {
    return row.friendship_requester_id === currentUserId
      ? "outgoing-request"
      : "incoming-request";
  }

  return "none";
}

export const usersRepository = {
  async findPublicProfile(
    currentUserId: string,
    targetUserId: string,
  ): Promise<PublicProfile | null> {
    const result = await db.query<ProfileRow>(
      `
        SELECT
          u.id,
          u.username,
          p.display_name,
          p.avatar_url,
          p.bio,
          u.created_at,
          f.status AS friendship_status,
          f.requester_id AS friendship_requester_id
        FROM users u
        LEFT JOIN user_profiles p
          ON p.user_id = u.id
        LEFT JOIN friendships f
          ON (
            f.requester_id = $1
            AND f.addressee_id = u.id
          )
          OR (
            f.requester_id = u.id
            AND f.addressee_id = $1
          )
        WHERE u.id = $2
          AND u.is_active = TRUE
          AND u.deleted_at IS NULL
        LIMIT 1
      `,
      [currentUserId, targetUserId],
    );

    const row = result.rows[0];

    if (!row) {
      return null;
    }

    return {
      id: row.id,
      username: row.username,
      displayName: row.display_name,
      avatarUrl: row.avatar_url,
      bio: row.bio,
      createdAt: row.created_at.toISOString(),
      relationship: getRelationship(
        currentUserId,
        targetUserId,
        row,
      ),
    };
  },
};
