import { useState } from "react";

import { useFriends } from "../../features/friends";
import FriendItem from "../../features/friends/components/FriendItem";

type FriendTab = "online" | "all";

export default function FriendsPage() {
  const [activeTab, setActiveTab] = useState<FriendTab>("online");

  const {
    data: friends = [],
    isLoading,
    isError,
    refetch,
  } = useFriends();

  const onlineFriends = friends.filter(
    (friend) => friend.status === "online"
  );

  const displayedFriends =
    activeTab === "online" ? onlineFriends : friends;

  return (
    <div className="friends-layout">
      <header className="friends-header">
        <div className="friends-tabs">
          <button
            type="button"
            className={`friends-tab ${
              activeTab === "online" ? "friends-tab-active" : ""
            }`}
            onClick={() => setActiveTab("online")}
          >
            Online
          </button>

          <button
            type="button"
            className={`friends-tab ${
              activeTab === "all" ? "friends-tab-active" : ""
            }`}
            onClick={() => setActiveTab("all")}
          >
            All
          </button>

          <button
            type="button"
            className="btn btn-primary btn-sm"
            disabled
            title="Friend requests will be implemented later"
          >
            Add Friend
          </button>
        </div>
      </header>

      <section className="friends-page-content">
        <h2 className="text-small text-bold text-muted friends-list-heading">
          {activeTab === "online"
            ? `ONLINE — ${onlineFriends.length}`
            : `ALL FRIENDS — ${friends.length}`}
        </h2>

        {isLoading && (
          <div className="friends-state">
            <p className="text-body text-muted">
              Loading friends...
            </p>
          </div>
        )}

        {isError && (
          <div className="friends-state">
            <p className="text-body text-muted">
              Unable to load your friends.
            </p>

            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => void refetch()}
            >
              Try Again
            </button>
          </div>
        )}

        {!isLoading && !isError && displayedFriends.length === 0 && (
          <div className="friends-state">
            <div className="friends-empty-icon">👥</div>

            <h3 className="text-heading">
              {activeTab === "online"
                ? "Nobody is around"
                : "No friends yet"}
            </h3>

            <p className="text-body text-muted">
              {activeTab === "online"
                ? "Your online friends will appear here."
                : "When you add friends, they will appear here."}
            </p>
          </div>
        )}

        {!isLoading && !isError && displayedFriends.length > 0 && (
          <div className="friends-list">
            {displayedFriends.map((friend) => (
              <FriendItem
                key={friend.id}
                friend={friend}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
