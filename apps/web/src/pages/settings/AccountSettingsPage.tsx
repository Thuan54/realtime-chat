import { useState, type FormEvent } from "react";

import { NavLink } from "react-router-dom";

import { useAuth } from "../../features/auth/hooks/useAuth";

function SettingsNavigation() {
  return (
    <nav className="settings-sidebar">
      <h2 className="text-body text-bold">Settings</h2>
      <NavLink
        to="/settings/account"
        className={({ isActive }) =>
          `app-sidebar-link ${
            isActive ? "app-sidebar-link-active" : ""
          }`
        }
      >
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

export default function AccountSettingsPage() {
  const { user } = useAuth();
  const [email, setEmail] = useState(user?.email ?? "");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [saved, setSaved] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaved(true);
  };

  return (
    <div className="settings-layout">
      <SettingsNavigation />

      <main className="settings-content">
        <h1 className="settings-title">Account</h1>

        <form onSubmit={handleSubmit}>
          <section className="settings-section">
            <h2 className="text-body text-bold">Email</h2>
            <div className="settings-row">
              <div>
                <span className="text-body">Email address</span>
                <p className="settings-description">
                  Used for sign-in and account recovery.
                </p>
              </div>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>
          </section>

          <section className="settings-section">
            <h2 className="text-body text-bold">Password</h2>
            <div className="settings-row">
              <label className="text-body" htmlFor="current-password">
                Current password
              </label>
              <input
                id="current-password"
                type="password"
                value={currentPassword}
                onChange={(event) =>
                  setCurrentPassword(event.target.value)
                }
              />
            </div>
            <div className="settings-row">
              <label className="text-body" htmlFor="new-password">
                New password
              </label>
              <input
                id="new-password"
                type="password"
                value={newPassword}
                onChange={(event) =>
                  setNewPassword(event.target.value)
                }
              />
            </div>
          </section>

          <button type="submit" className="btn btn-primary">
            Save changes
          </button>

          {saved && (
            <p className="settings-description" role="status">
              Account settings saved.
            </p>
          )}
        </form>
      </main>
    </div>
  );
}
