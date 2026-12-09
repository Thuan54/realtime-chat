import { NavLink } from "react-router-dom";

import type { Conversation } from "../types/conversation.types";

interface ConversationItemProps {
  conversation: Conversation;
}

export default function ConversationItem({
  conversation,
}: ConversationItemProps) {
  const participant = conversation.participant;

  const displayName =
    participant.displayName || participant.username;

  return (
    <NavLink
      to={`/channels/@me/${conversation.id}`}
      className={({ isActive }) =>
        `conversation-item ${
          isActive ? "conversation-item-active" : ""
        }`
      }
    >
      <div className="conversation-avatar-wrapper">
        <div className="avatar avatar-md">
          {participant.avatarUrl ? (
            <img src={participant.avatarUrl} alt={displayName} />
          ) : (
            <span>{displayName.charAt(0).toUpperCase()}</span>
          )}
        </div>

        <span
          className={`avatar-status friend-status-${participant.status}`}
        />
      </div>

      <div className="conversation-info">
        <span className="text-body text-bold u-truncate">
          {displayName}
        </span>

        <span className="text-small text-muted u-truncate">
          {conversation.lastMessage?.content || "Start a conversation"}
        </span>
      </div>
    </NavLink>
  );
}
