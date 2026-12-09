import { useConversations } from "../hooks/useConversations";
import ConversationItem from "./ConversationItem";

export default function ConversationList() {
  const {
    data: conversations = [],
    isLoading,
    isError,
    refetch,
  } = useConversations();

  if (isLoading) {
    return (
      <p className="text-small text-muted dm-empty">
        Loading conversations...
      </p>
    );
  }

  if (isError) {
    return (
      <div className="dm-empty">
        <p className="text-small text-muted">
          Unable to load conversations.
        </p>

        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={() => void refetch()}
        >
          Retry
        </button>
      </div>
    );
  }

  if (conversations.length === 0) {
    return (
      <p className="text-small text-muted dm-empty">
        Your conversations will appear here.
      </p>
    );
  }

  return (
    <div className="conversation-list">
      {conversations.map((conversation) => (
        <ConversationItem
          key={conversation.id}
          conversation={conversation}
        />
      ))}
    </div>
  );
}
