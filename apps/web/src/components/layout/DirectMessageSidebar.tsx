import { NavLink } from "react-router-dom";

import UserPanel from "./UserPanel";

export default function DirectMessageSidebar() {
  return (
    <aside className="app-sidebar app-dm-sidebar">
      <div className="dm-sidebar-header">
        <span className="text-title">Messages</span>
      </div>

      <nav className="dm-sidebar-navigation">
        <NavLink
          to="/channels/@me"
          end
          className={({ isActive }) =>
            `app-sidebar-link ${isActive ? "app-sidebar-link-active" : ""}`
          }
        >
          <span>👥</span>
          <span>Friends</span>
        </NavLink>

        <div className="app-sidebar-section">
          <div className="app-sidebar-section-header">
            <span className="text-small text-bold text-muted">
              DIRECT MESSAGES
            </span>

            <button
              type="button"
              className="btn btn-ghost btn-sm"
              disabled
              aria-label="Create direct message"
              title="Coming soon"
            >
              +
            </button>
          </div>

          <p className="text-small text-muted dm-empty">
            Your conversations will appear here.
          </p>
        </div>
      </nav>

      <div className="dm-sidebar-footer">
        <UserPanel />
      </div>
    </aside>
  );
}
