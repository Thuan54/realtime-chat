import { Link, useNavigate } from "react-router-dom";

import { MessageCircle } from "lucide-react";

import { useCreateConversation } from "../../conversations";

import type { Friend } from "../types/friend.types";

interface FriendItemProps {
  friend: Friend;
}

const statusLabels: Record<string, string> = {
  online: "Online",
  idle: "Idle",
  dnd: "Do Not Disturb",
  offline: "Offline",
};

export default function FriendItem({ friend }: FriendItemProps) {
  const navigate = useNavigate();

  const createConversation = useCreateConversation();

  const displayName = friend.displayName || friend.username;

  const handleMessage = () => {
    createConversation.mutate(
      { userId: friend.id },
      {
        onSuccess: (conversation) => {
          navigate(`/channels/@me/${conversation.id}`);
        },
      }
    );
  };

  return (
    <div className="friend-item">
      <Link
        to={`/users/${friend.id}`}
        className="friend-profile-link"
        aria-label={`View ${displayName}'s profile`}
      >
        <div className="friend-avatar-wrapper">
          <div className="avatar avatar-lg">
            {friend.avatarUrl ? (
              <img src={friend.avatarUrl} alt={displayName} />
            ) : (
              <span>
                {displayName.charAt(0).toUpperCase()}
              </span>
            )}
          </div>

          <span
            className={`avatar-status friend-status-indicator friend-status-${friend.status}`}
            aria-label={statusLabels[friend.status] || "Unknown"}
          />
        </div>

        <div className="friend-info">
          <span className="text-body text-bold u-truncate">
            {displayName}
          </span>

          <span className="text-small text-muted u-truncate">
            {statusLabels[friend.status] || friend.status}
          </span>
        </div>
      </Link>

      <div className="friend-actions">
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={handleMessage}
          disabled={createConversation.isPending}
          aria-label={`Message ${displayName}`}
          title="Send message"
        >
          <MessageCircle size={18} />
        </button>
      </div>
    </div>
  );
}
