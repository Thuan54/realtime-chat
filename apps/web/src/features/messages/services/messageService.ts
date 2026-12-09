import { api } from "../../../lib/axios";

import type {
  Message,
  MessagesResponse,
  SendMessageRequest,
  SendMessageResponse,
} from "../types/message.types";

export const messageService = {
  async getMessages(conversationId: string): Promise<Message[]> {
    const response = await api.get<MessagesResponse>(
      `/conversations/${conversationId}/messages`
    );

    return response.data.data.messages;
  },

  async sendMessage(
    conversationId: string,
    data: SendMessageRequest
  ): Promise<Message> {
    const response = await api.post<SendMessageResponse>(
      `/conversations/${conversationId}/messages`,
      data
    );

    return response.data.data.message;
  },
};
