export interface MessageSender {
  id: string;
  username: string;
  displayName: string | null;
  avatarUrl: string | null;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  clientMessageId: string | null;
  content: string;
  createdAt: string;
  sender: MessageSender;
}

export interface MessagesResponse {
  success: boolean;
  data: {
    messages: Message[];
  };
}

export interface SendMessageRequest {
  clientMessageId: string;
  content: string;
}

export interface SendMessageResponse {
  success: boolean;
  data: {
    message: Message;
  };
}
