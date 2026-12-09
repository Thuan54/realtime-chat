export {
  useMessages,
  useSendMessage,
} from "./hooks/useMessages";

export { default as MessageList } from "./components/MessageList";

export { default as MessageItem } from "./components/MessageItem";

export { default as MessageInput } from "./components/MessageInput";

export { messageService } from "./services/messageService";

export type {
  Message,
  MessageSender,
} from "./types/message.types";
