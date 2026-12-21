export type ConversationType = "direct";

export interface ConversationParticipant {
  id: string;
  username: string;
  displayName: string | null;
  avatarUrl: string | null;
  status: "online" | "idle" | "dnd" | "offline";
}

export interface ConversationLastMessage {
  id: string;
  content: string;
  senderId: string;
  createdAt: string;
}

export interface Conversation {
  id: string;
  type: ConversationType;
  participant: ConversationParticipant;
  lastMessage: ConversationLastMessage | null;
  updatedAt: string;
}

export interface ConversationsResponse {
  success: boolean;
  data: {
    conversations: Conversation[];
  };
}

export interface CreateConversationRequest {
  userId: string;
}

export interface CreateConversationResponse {
  success: boolean;
  data: {
    conversation: {
      id: string;
    };
  };
}
