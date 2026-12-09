import { useEffect, useRef } from "react";

import { useMessages } from "../hooks/useMessages";

import { useAuth } from "../../auth/hooks/useAuth";

import MessageItem from "./MessageItem";

interface MessageListProps {
  conversationId: string;
}

export default function MessageList({
  conversationId,
}: MessageListProps) {
  const { user } = useAuth();

  const {
    data: messages = [],
    isLoading,
    isError,
    refetch,
  } = useMessages(conversationId);

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages.length]);

  if (isLoading) {
    return (
      <div className="message-list-state">
        <p className="text-body text-muted">
          Loading messages...
        </p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="message-list-state">
        <p className="text-body text-muted">
          Unable to load messages.
        </p>

        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={() => void refetch()}
        >
          Try Again
        </button>
      </div>
    );
  }

  if (messages.length === 0) {
    return (
      <div className="message-list-state">
        <div className="message-empty-icon">💬</div>

        <h3 className="text-heading">
          Start a conversation
        </h3>

        <p className="text-body text-muted">
          Send your first message to get things started.
        </p>
      </div>
    );
  }

  return (
    <div className="message-list">
      {messages.map((message) => (
        <MessageItem
          key={message.id}
          message={message}
          isOwnMessage={message.senderId === user?.id}
        />
      ))}

      <div ref={bottomRef} />
    </div>
  );
}
