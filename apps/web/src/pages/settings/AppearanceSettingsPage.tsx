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
        className="app-sidebar-link"
      >
        Notifications
      </NavLink>
      <NavLink
        to="/settings/appearance"
        className={({ isActive }) =>
          `app-sidebar-link ${
            isActive ? "app-sidebar-link-active" : ""
          }`
        }
      >
        Appearance
      </NavLink>
    </nav>
  );
}

export default function AppearanceSettingsPage() {
  const [theme, setTheme] = useState("dark");
  const [compactMode, setCompactMode] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaved(true);
  };

  return (
    <div className="settings-layout">
      <SettingsNavigation />

      <main className="settings-content">
        <h1 className="settings-title">Appearance</h1>

        <form onSubmit={handleSubmit}>
          <section className="settings-section">
            <h2 className="text-body text-bold">Theme</h2>
            <div className="settings-row">
              <label className="text-body" htmlFor="theme">
                Color theme
              </label>
              <select
                id="theme"
                value={theme}
                onChange={(event) => setTheme(event.target.value)}
              >
                <option value="dark">Dark</option>
                <option value="light">Light</option>
                <option value="system">System</option>
              </select>
            </div>
          </section>

          <section className="settings-section">
            <h2 className="text-body text-bold">Layout</h2>
            <div className="settings-row">
              <div>
                <span className="text-body">Compact mode</span>
                <p className="settings-description">
                  Reduce spacing in lists and message views.
                </p>
              </div>
              <input
                type="checkbox"
                checked={compactMode}
                onChange={(event) =>
                  setCompactMode(event.target.checked)
                }
              />
            </div>
          </section>

          <button type="submit" className="btn btn-primary">
            Save appearance
          </button>

          {saved && (
            <p className="settings-description" role="status">
              Appearance settings saved.
            </p>
          )}
        </form>
      </main>
    </div>
  );
}
