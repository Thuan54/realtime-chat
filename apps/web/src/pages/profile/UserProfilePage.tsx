import { useNavigate, useParams } from "react-router-dom";

import { MessageCircle, UserPlus } from "lucide-react";

import { useAuth } from "../../features/auth/hooks/useAuth";
import { useCreateConversation } from "../../features/conversations";
import { useSendFriendRequest } from "../../features/friends/hooks/useFriends";
import { useProfile } from "../../features/profile";

const relationshipLabels = {
  self: "This is you",
  friend: "Friends",
  "incoming-request": "Friend request received",
  "outgoing-request": "Friend request sent",
  none: "Not connected",
} as const;

export default function UserProfilePage() {
  const navigate = useNavigate();
  const { userId = "" } = useParams<{ userId: string }>();
  const { user: currentUser } = useAuth();
  const profileQuery = useProfile(userId);
  const createConversation = useCreateConversation();
  const sendFriendRequest = useSendFriendRequest();

  if (profileQuery.isLoading) {
    return (
      <div className="profile-state">
        <p className="text-body text-muted">
          Loading profile...
        </p>
      </div>
    );
  }

  if (profileQuery.isError || !profileQuery.data) {
    return (
      <div className="profile-state">
        <h2 className="text-heading">Profile not found</h2>
        <p className="text-body text-muted">
          This user may no longer exist.
        </p>
      </div>
    );
  }

  const profile = profileQuery.data;
  const displayName =
    profile.displayName || profile.username;
  const initial = displayName.charAt(0).toUpperCase();
  const joinedAt = new Intl.DateTimeFormat(undefined, {
    dateStyle: "long",
  }).format(new Date(profile.createdAt));

  const handleMessage = () => {
    createConversation.mutate(
      { userId: profile.id },
      {
        onSuccess: (conversation) => {
          navigate(`/channels/@me/${conversation.id}`);
        },
      },
    );
  };

  const handleAddFriend = () => {
    sendFriendRequest.mutate(profile.id);
  };

  const isCurrentUser =
    currentUser?.id === profile.id ||
    profile.relationship === "self";

  return (
    <div className="app-page profile-page">
      <article className="profile-container">
        <div className="profile-banner" />

        <div className="profile-header">
          <div className="profile-avatar">
            {profile.avatarUrl ? (
              <img
                src={profile.avatarUrl}
                alt={displayName}
              />
            ) : (
              <span>{initial}</span>
            )}
          </div>

          <div className="profile-actions">
            {profile.relationship === "friend" && (
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={handleMessage}
                disabled={createConversation.isPending}
              >
                <MessageCircle size={18} />
                Message
              </button>
            )}

            {profile.relationship === "none" && (
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={handleAddFriend}
                disabled={sendFriendRequest.isPending}
              >
                <UserPlus size={18} />
                Add Friend
              </button>
            )}

            {!isCurrentUser &&
              (profile.relationship === "incoming-request" ||
                profile.relationship === "outgoing-request") && (
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  disabled
                >
                  {relationshipLabels[profile.relationship]}
                </button>
              )}
          </div>
        </div>

        <div className="profile-info">
          <h1 className="text-heading profile-name">
            {displayName}
          </h1>

          <p className="text-small text-muted profile-username">
            @{profile.username}
          </p>

          <p className="profile-bio">
            {profile.bio || "No bio yet."}
          </p>

          <div className="profile-meta">
            <span className="text-small text-muted">
              Joined {joinedAt}
            </span>

            <span className="profile-relationship">
              {relationshipLabels[profile.relationship]}
            </span>
          </div>

          {(createConversation.isError ||
            sendFriendRequest.isError) && (
            <p className="profile-action-error" role="alert">
              Unable to complete this action. Please try again.
            </p>
          )}
        </div>
      </article>
    </div>
  );
}
