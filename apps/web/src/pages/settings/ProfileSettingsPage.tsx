import { useState, type FormEvent } from "react";

import { NavLink } from "react-router-dom";

import { useAuth } from "../../features/auth/hooks/useAuth";

function SettingsNavigation() {
  return (
    <nav className="settings-sidebar">
      <h2 className="text-body text-bold">Settings</h2>
      <NavLink to="/settings/account" className="app-sidebar-link">
        Account
      </NavLink>
      <NavLink
        to="/settings/profile"
        className={({ isActive }) =>
          `app-sidebar-link ${
            isActive ? "app-sidebar-link-active" : ""
          }`
        }
      >
        Profile
      </NavLink>
      <NavLink to="/settings/privacy" className="app-sidebar-link">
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

export default function ProfileSettingsPage() {
  const { user } = useAuth();
  const [displayName, setDisplayName] = useState(
    user?.displayName ?? user?.username ?? "",
  );
  const [avatarUrl, setAvatarUrl] = useState(user?.avatarUrl ?? "");
  const [bio, setBio] = useState(user?.bio ?? "");
  const [saved, setSaved] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaved(true);
  };

  return (
    <div className="settings-layout">
      <SettingsNavigation />

      <main className="settings-content">
        <h1 className="settings-title">Profile</h1>

        <form onSubmit={handleSubmit}>
          <section className="settings-section">
            <div className="settings-row">
              <label className="text-body" htmlFor="display-name">
                Display name
              </label>
              <input
                id="display-name"
                type="text"
                value={displayName}
                onChange={(event) =>
                  setDisplayName(event.target.value)
                }
              />
            </div>

            <div className="settings-row">
              <label className="text-body" htmlFor="avatar-url">
                Avatar URL
              </label>
              <input
                id="avatar-url"
                type="url"
                value={avatarUrl}
                onChange={(event) =>
                  setAvatarUrl(event.target.value)
                }
              />
            </div>

            <div className="settings-row">
              <label className="text-body" htmlFor="bio">
                Bio
              </label>
              <textarea
                id="bio"
                value={bio}
                maxLength={255}
                onChange={(event) => setBio(event.target.value)}
              />
            </div>
          </section>

          <button type="submit" className="btn btn-primary">
            Save profile
          </button>

          {saved && (
            <p className="settings-description" role="status">
              Profile settings saved.
            </p>
          )}
        </form>
      </main>
    </div>
  );
}
