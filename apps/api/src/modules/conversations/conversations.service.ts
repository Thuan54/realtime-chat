import { AppError } from "../../shared/errors/app-error.js";

import { conversationsRepository } from "./conversations.repository.js";

export const conversationsService = {
  async getConversations(userId: string) {
    return conversationsRepository.findConversations(userId);
  },

  async createConversation(
    userId: string,
    targetUserId: string,
  ) {
    if (userId === targetUserId) {
      throw new AppError(
        "You cannot create a conversation with yourself",
        400,
      );
    }

    const areFriends =
      await conversationsRepository.findAcceptedFriendship(
        userId,
        targetUserId,
      );

    if (!areFriends) {
      throw new AppError(
        "You can only message accepted friends",
        403,
      );
    }

    const conversationId =
      await conversationsRepository.createOrFindDirectConversation(
        userId,
        targetUserId,
      );

    return { id: conversationId };
  },

  async getMessages(
    userId: string,
    conversationId: string,
    before: string | undefined,
    limit: number,
  ) {
    const isMember =
      await conversationsRepository.isConversationMember(
        conversationId,
        userId,
      );

    if (!isMember) {
      throw new AppError("Conversation not found", 404);
    }

    const messages =
      await conversationsRepository.findMessages(
        conversationId,
        before,
        limit,
      );

    return {
      messages,
      nextCursor:
        messages.length === limit
          ? messages[0].createdAt
          : null,
    };
  },

  async sendMessage(
    userId: string,
    conversationId: string,
    content: string,
    clientMessageId?: string,
  ) {
    const isMember =
      await conversationsRepository.isConversationMember(
        conversationId,
        userId,
      );

    if (!isMember) {
      throw new AppError("Conversation not found", 404);
    }

    return conversationsRepository.createMessage(
      conversationId,
      userId,
      content,
      clientMessageId,
    );
  },
};
