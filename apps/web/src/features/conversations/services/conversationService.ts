import { api } from "../../../lib/axios";

import type {
  Conversation,
  ConversationsResponse,
  CreateConversationRequest,
  CreateConversationResponse,
} from "../types/conversation.types";

export const conversationService = {
  async getConversations(): Promise<Conversation[]> {
    const response = await api.get<ConversationsResponse>(
      "/conversations"
    );

    return response.data.data.conversations;
  },

  async createConversation(
    data: CreateConversationRequest
  ): Promise<{ id: string }> {
    const response = await api.post<CreateConversationResponse>(
      "/conversations",
      data
    );

    return response.data.data.conversation;
  },
};
