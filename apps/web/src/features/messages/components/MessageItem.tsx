import type { Message } from "../types/message.types";

interface MessageItemProps {
  message: Message;
  isOwnMessage: boolean;
}

export default function MessageItem({
  message,
  isOwnMessage,
}: MessageItemProps) {
  const displayName =
    message.sender.displayName || message.sender.username;

  const formattedTime = new Date(
    message.createdAt
  ).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div
      className={`message-item ${
        isOwnMessage ? "message-item-own" : ""
      }`}
    >
      <div className="avatar avatar-md">
        {message.sender.avatarUrl ? (
          <img
            src={message.sender.avatarUrl}
            alt={displayName}
          />
        ) : (
          <span>{displayName.charAt(0).toUpperCase()}</span>
        )}
      </div>

      <div className="message-content">
        <div className="message-meta">
          <span className="text-body text-bold">
            {displayName}
          </span>

          <span className="text-small text-muted">
            {formattedTime}
          </span>
        </div>

        <p className="text-body message-text">
          {message.content}
        </p>
      </div>
    </div>
  );
}
