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
      <NavLink
        to="/settings/privacy"
        className={({ isActive }) =>
          `app-sidebar-link ${
            isActive ? "app-sidebar-link-active" : ""
          }`
        }
      >
        Privacy &amp; Safety
      </NavLink>
      <NavLink
        to="/settings/notifications"
        className="app-sidebar-link"
      >
        Notifications
      </NavLink>
      <NavLink to="/settings/appearance" className="app-sidebar-link">
        Appearance
      </NavLink>
    </nav>
  );
}

export default function PrivacySettingsPage() {
  const [directMessages, setDirectMessages] = useState("friends");
  const [showOnlineStatus, setShowOnlineStatus] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaved(true);
  };

  return (
    <div className="settings-layout">
      <SettingsNavigation />

      <main className="settings-content">
        <h1 className="settings-title">Privacy &amp; Safety</h1>

        <form onSubmit={handleSubmit}>
          <section className="settings-section">
            <h2 className="text-body text-bold">Direct messages</h2>
            <div className="settings-row">
              <div>
                <span className="text-body">Who can message you</span>
                <p className="settings-description">
                  Choose who can start a direct conversation.
                </p>
              </div>
              <select
                value={directMessages}
                onChange={(event) =>
                  setDirectMessages(event.target.value)
                }
              >
                <option value="friends">Friends only</option>
                <option value="everyone">Everyone</option>
              </select>
            </div>
          </section>

          <section className="settings-section">
            <h2 className="text-body text-bold">Presence</h2>
            <div className="settings-row">
              <div>
                <span className="text-body">Show online status</span>
                <p className="settings-description">
                  Let friends see when you are online.
                </p>
              </div>
              <input
                type="checkbox"
                checked={showOnlineStatus}
                onChange={(event) =>
                  setShowOnlineStatus(event.target.checked)
                }
              />
            </div>
          </section>

          <button type="submit" className="btn btn-primary">
            Save privacy settings
          </button>

          {saved && (
            <p className="settings-description" role="status">
              Privacy settings saved.
            </p>
          )}
        </form>
      </main>
    </div>
  );
}
