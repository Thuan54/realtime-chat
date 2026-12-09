import { useParams, Link } from "react-router-dom";

import { MessageCircle } from "lucide-react";

import { useConversations } from "../../features/conversations";

import {
  MessageList,
  MessageInput,
} from "../../features/messages";

export default function DirectMessagesPage() {
  const { conversationId } = useParams<{
    conversationId: string;
  }>();

  const {
    data: conversations = [],
    isLoading,
    isError,
  } = useConversations();

  if (isLoading) {
    return (
      <div className="direct-message-state">
        <p className="text-body text-muted">
          Loading conversation...
        </p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="direct-message-state">
        <p className="text-body text-muted">
          Unable to load conversation.
        </p>
      </div>
    );
  }

  const conversation = conversations.find(
    (item) => item.id === conversationId
  );

  if (!conversation) {
    return (
      <div className="direct-message-state">
        <MessageCircle size={48} className="text-muted" />

        <h2 className="text-heading">
          Conversation not found
        </h2>

        <p className="text-body text-muted">
          This conversation may no longer exist.
        </p>

        <Link
          to="/channels/@me"
          className="btn btn-primary btn-sm"
        >
          Back to Friends
        </Link>
      </div>
    );
  }

  const participant = conversation.participant;

  const displayName =
    participant.displayName || participant.username;

  return (
    <div className="direct-message-layout">
      <header className="direct-message-header">
        <div className="avatar avatar-md">
          {participant.avatarUrl ? (
            <img
              src={participant.avatarUrl}
              alt={displayName}
            />
          ) : (
            <span>{displayName.charAt(0).toUpperCase()}</span>
          )}
        </div>

        <div className="direct-message-header-info">
          <span className="text-body text-bold">
            {displayName}
          </span>

          <span className="text-small text-muted">
            {participant.status}
          </span>
        </div>
      </header>

      <main className="direct-message-body">
        <MessageList conversationId={conversation.id} />
      </main>

      <footer className="direct-message-footer">
        <MessageInput conversationId={conversation.id} />
      </footer>
    </div>
  );
}
