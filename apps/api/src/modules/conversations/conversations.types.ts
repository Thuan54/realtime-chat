export interface ConversationUser {
  id: string;
  username: string;
  displayName: string | null;
  avatarUrl: string | null;
}

export interface LastMessage {
  id: string;
  content: string;
  senderId: string;
  createdAt: string;
}

export interface Conversation {
  id: string;
  type: "direct" | "group";
  recipient: ConversationUser;
  lastMessage: LastMessage | null;
  createdAt: string;
  updatedAt: string;
}

export interface Message {
  id: string;
  conversationId: string;
  sender: ConversationUser;
  content: string;
  createdAt: string;
}

export interface CreateConversationInput {
  userId: string;
}

export interface SendMessageInput {
  content: string;
  clientMessageId?: string;
}
