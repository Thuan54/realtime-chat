import { useState, type FormEvent } from "react";

import { NavLink } from "react-router-dom";

function SettingsNavigation() {
  return (
    <nav className="settings-sidebar">
      <h2 className="text-body text-bold">Settings</h2>
      <NavLink to="/settings/account" className="app-sidebar-link">
        Account
      </NavLink>
      <NavLink to="/settings/profile" className="app-sidebar-link">
        Profile
      </NavLink>
      <NavLink to="/settings/privacy" className="app-sidebar-link">
        Privacy &amp; Safety
      </NavLink>
      <NavLink
        to="/settings/notifications"
        className={({ isActive }) =>
          `app-sidebar-link ${
            isActive ? "app-sidebar-link-active" : ""
          }`
        }
      >
        Notifications
      </NavLink>
      <NavLink to="/settings/appearance" className="app-sidebar-link">
        Appearance
      </NavLink>
    </nav>
  );
}

export default function NotificationSettingsPage() {
  const [mentions, setMentions] = useState(true);
  const [friendRequests, setFriendRequests] = useState(true);
  const [push, setPush] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaved(true);
  };

  return (
    <div className="settings-layout">
      <SettingsNavigation />

      <main className="settings-content">
        <h1 className="settings-title">Notifications</h1>

        <form onSubmit={handleSubmit}>
          <section className="settings-section">
            <h2 className="text-body text-bold">In-app notifications</h2>

            <div className="settings-row">
              <div>
                <span className="text-body">Mentions</span>
                <p className="settings-description">
                  Notify me when someone mentions me.
                </p>
              </div>
              <input
                type="checkbox"
                checked={mentions}
                onChange={(event) =>
                  setMentions(event.target.checked)
                }
              />
            </div>

            <div className="settings-row">
              <div>
                <span className="text-body">Friend requests</span>
                <p className="settings-description">
                  Notify me about new friend requests.
                </p>
              </div>
              <input
                type="checkbox"
                checked={friendRequests}
                onChange={(event) =>
                  setFriendRequests(event.target.checked)
                }
              />
            </div>
          </section>

          <section className="settings-section">
            <h2 className="text-body text-bold">Push notifications</h2>
            <div className="settings-row">
              <div>
                <span className="text-body">Enable push</span>
                <p className="settings-description">
                  Receive notifications when the app is closed.
                </p>
              </div>
              <input
                type="checkbox"
                checked={push}
                onChange={(event) => setPush(event.target.checked)}
              />
            </div>
          </section>

          <button type="submit" className="btn btn-primary">
            Save notification settings
          </button>

          {saved && (
            <p className="settings-description" role="status">
              Notification settings saved.
            </p>
          )}
        </form>
      </main>
    </div>
  );
}
