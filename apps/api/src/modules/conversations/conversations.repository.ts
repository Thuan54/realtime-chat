import { db } from "../../database/connection.js";
import { withTransaction } from "../../database/transaction.js";

import type {
  Conversation,
  Message,
} from "./conversations.types.js";

export const conversationsRepository = {
  async findAcceptedFriendship(
    userId: string,
    targetUserId: string,
  ): Promise<boolean> {
    const result = await db.query(
      `
        SELECT id
        FROM friendships
        WHERE status = 'accepted'
          AND (
            (requester_id = $1 AND addressee_id = $2)
            OR
            (requester_id = $2 AND addressee_id = $1)
          )
        LIMIT 1
      `,
      [userId, targetUserId],
    );

    return result.rowCount === 1;
  },

  async createOrFindDirectConversation(
    userId: string,
    targetUserId: string,
  ): Promise<string> {
    const [lowUserId, highUserId] =
      userId < targetUserId
        ? [userId, targetUserId]
        : [targetUserId, userId];

    return withTransaction(async (client) => {
      // Reuse an existing conversation when possible.
      let result = await client.query<{ id: string }>(
        `
          SELECT id
          FROM conversations
          WHERE conversation_type = 'direct'
            AND direct_user_low_id = $1
            AND direct_user_high_id = $2
          LIMIT 1
        `,
        [lowUserId, highUserId],
      );

      let conversationId = result.rows[0]?.id;

      // Create the conversation if it does not exist.
      if (!conversationId) {
        result = await client.query<{ id: string }>(
          `
            INSERT INTO conversations (
              conversation_type,
              direct_user_low_id,
              direct_user_high_id,
              created_by
            )
            VALUES ('direct', $1, $2, $3)

            ON CONFLICT (
              direct_user_low_id,
              direct_user_high_id
            )
            WHERE conversation_type = 'direct'
            DO NOTHING

            RETURNING id
          `,
          [lowUserId, highUserId, userId],
        );

        conversationId = result.rows[0]?.id;

        // Another request may have created it concurrently.
        if (!conversationId) {
          const existing = await client.query<{ id: string }>(
            `
              SELECT id
              FROM conversations
              WHERE conversation_type = 'direct'
                AND direct_user_low_id = $1
                AND direct_user_high_id = $2
              LIMIT 1
            `,
            [lowUserId, highUserId],
          );

          conversationId = existing.rows[0]?.id;
        }
      }

      if (!conversationId) {
        throw new Error("Unable to create conversation");
      }

      // Ensure both users belong to the conversation.
      await client.query(
        `
          INSERT INTO conversation_members (
            conversation_id,
            user_id
          )
          VALUES
            ($1, $2),
            ($1, $3)
          ON CONFLICT (conversation_id, user_id)
          DO NOTHING
        `,
        [conversationId, lowUserId, highUserId],
      );

      return conversationId;
    });
  },

  async findConversations(
    userId: string,
  ): Promise<Conversation[]> {
    const result = await db.query<{
      id: string;
      conversation_type: "direct" | "group";
      created_at: Date;
      updated_at: Date;
      recipient_id: string;
      username: string;
      display_name: string | null;
      avatar_url: string | null;
      last_message_id: string | null;
      last_message_content: string | null;
      last_message_sender_id: string | null;
      last_message_created_at: Date | null;
    }>(
      `
        SELECT
          c.id,
          c.conversation_type,
          c.created_at,
          c.updated_at,

          u.id AS recipient_id,
          u.username,
          p.display_name,
          p.avatar_url,

          lm.id AS last_message_id,
          lm.content AS last_message_content,
          lm.sender_id AS last_message_sender_id,
          lm.created_at AS last_message_created_at

        FROM conversation_members cm

        INNER JOIN conversations c
          ON c.id = cm.conversation_id

        INNER JOIN conversation_members other_member
          ON other_member.conversation_id = c.id
          AND other_member.user_id <> $1

        INNER JOIN users u
          ON u.id = other_member.user_id
          AND u.is_active = TRUE
          AND u.deleted_at IS NULL

        LEFT JOIN user_profiles p
          ON p.user_id = u.id

        LEFT JOIN LATERAL (
          SELECT
            m.id,
            m.content,
            m.sender_id,
            m.created_at
          FROM messages m
          WHERE m.conversation_id = c.id
          ORDER BY m.created_at DESC, m.id DESC
          LIMIT 1
        ) lm ON TRUE

        WHERE cm.user_id = $1
          AND c.conversation_type = 'direct'

        ORDER BY c.updated_at DESC
      `,
      [userId],
    );

    return result.rows.map((row) => ({
      id: row.id,
      type: row.conversation_type,

      recipient: {
        id: row.recipient_id,
        username: row.username,
        displayName: row.display_name,
        avatarUrl: row.avatar_url,
      },

      lastMessage: row.last_message_id
        ? {
            id: row.last_message_id,
            content: row.last_message_content!,
            senderId: row.last_message_sender_id!,
            createdAt: row.last_message_created_at!.toISOString(),
          }
        : null,

      createdAt: row.created_at.toISOString(),
      updatedAt: row.updated_at.toISOString(),
    }));
  },

  async isConversationMember(
    conversationId: string,
    userId: string,
  ): Promise<boolean> {
    const result = await db.query(
      `
        SELECT id
        FROM conversation_members
        WHERE conversation_id = $1
          AND user_id = $2
        LIMIT 1
      `,
      [conversationId, userId],
    );

    return result.rowCount === 1;
  },

  async findMessages(
    conversationId: string,
    before: string | undefined,
    limit: number,
  ): Promise<Message[]> {
    const result = await db.query<{
      id: string;
      conversation_id: string;
      content: string;
      created_at: Date;
      sender_id: string;
      username: string;
      display_name: string | null;
      avatar_url: string | null;
    }>(
      `
        SELECT
          m.id,
          m.conversation_id,
          m.content,
          m.created_at,

          u.id AS sender_id,
          u.username,
          p.display_name,
          p.avatar_url

        FROM messages m

        INNER JOIN users u
          ON u.id = m.sender_id

        LEFT JOIN user_profiles p
          ON p.user_id = u.id

        WHERE m.conversation_id = $1

          AND (
            $2::timestamptz IS NULL
            OR m.created_at < $2
          )

        ORDER BY m.created_at DESC, m.id DESC

        LIMIT $3
      `,
      [conversationId, before ?? null, limit],
    );

    // Return messages in chronological order.
    return result.rows.reverse().map((row) => ({
      id: row.id,
      conversationId: row.conversation_id,

      sender: {
        id: row.sender_id,
        username: row.username,
        displayName: row.display_name,
        avatarUrl: row.avatar_url,
      },

      content: row.content,
      createdAt: row.created_at.toISOString(),
    }));
  },

  async createMessage(
    conversationId: string,
    senderId: string,
    content: string,
    clientMessageId?: string,
  ): Promise<Message> {
    return withTransaction(async (client) => {
      let result = await client.query<{
        id: string;
        created_at: Date;
      }>(
        `
          INSERT INTO messages (
            conversation_id,
            sender_id,
            content,
            client_message_id
          )
          VALUES ($1, $2, $3, $4)

          ON CONFLICT (
            sender_id,
            client_message_id
          )
          WHERE client_message_id IS NOT NULL
          DO NOTHING

          RETURNING id, created_at
        `,
        [
          conversationId,
          senderId,
          content,
          clientMessageId ?? null,
        ],
      );

      let message = result.rows[0];

      // Return the existing message for duplicate client IDs.
      if (!message && clientMessageId) {
        result = await client.query<{
          id: string;
          created_at: Date;
        }>(
          `
            SELECT id, created_at
            FROM messages
            WHERE sender_id = $1
              AND client_message_id = $2
            LIMIT 1
          `,
          [senderId, clientMessageId],
        );

        message = result.rows[0];
      }

      if (!message) {
        throw new Error("Unable to create message");
      }

      // Update conversation activity.
      await client.query(
        `
          UPDATE conversations
          SET updated_at = NOW()
          WHERE id = $1
        `,
        [conversationId],
      );

      // Retrieve sender information.
      const senderResult = await client.query<{
        id: string;
        username: string;
        display_name: string | null;
        avatar_url: string | null;
      }>(
        `
          SELECT
            u.id,
            u.username,
            p.display_name,
            p.avatar_url
          FROM users u
          LEFT JOIN user_profiles p
            ON p.user_id = u.id
          WHERE u.id = $1
        `,
        [senderId],
      );

      const sender = senderResult.rows[0];

      return {
        id: message.id,
        conversationId,

        sender: {
          id: sender.id,
          username: sender.username,
          displayName: sender.display_name,
          avatarUrl: sender.avatar_url,
        },

        content,
        createdAt: message.created_at.toISOString(),
      };
    });
  },
};
