import { useState } from "react";

import { Bell, Check } from "lucide-react";

interface Notification {
  id: string;
  title: string;
  body: string;
  read: boolean;
}

const initialNotifications: Notification[] = [
  {
    id: "notification-1",
    title: "New friend request",
    body: "Alex sent you a friend request.",
    read: false,
  },
  {
    id: "notification-2",
    title: "New mention",
    body: "You were mentioned in #general.",
    read: false,
  },
];

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(
    initialNotifications,
  );

  const unreadCount = notifications.filter(
    (notification) => !notification.read,
  ).length;

  const markAsRead = (notificationId: string) => {
    setNotifications((current) =>
      current.map((notification) =>
        notification.id === notificationId
          ? { ...notification, read: true }
          : notification,
      ),
    );
  };

  const markAllAsRead = () => {
    setNotifications((current) =>
      current.map((notification) => ({
        ...notification,
        read: true,
      })),
    );
  };

  return (
    <div className="app-page">
      <header className="home-header">
        <div>
          <h1 className="text-heading">Notifications</h1>
          <p className="text-small text-muted">
            {unreadCount} unread
          </p>
        </div>

        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={markAllAsRead}
          disabled={unreadCount === 0}
        >
          <Check size={18} />
          Mark all read
        </button>
      </header>

      <section>
        {notifications.map((notification) => (
          <article
            className="settings-row"
            key={notification.id}
          >
            <div>
              <div className="settings-title">
                <Bell size={18} />
                {notification.title}
              </div>
              <p className="settings-description">
                {notification.body}
              </p>
            </div>

            {!notification.read && (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => markAsRead(notification.id)}
              >
                Mark read
              </button>
            )}
          </article>
        ))}
      </section>
    </div>
  );
}
