import { NavLink, useNavigate } from "react-router-dom";

import { Plus } from "lucide-react";

import UserPanel from "./UserPanel";

import { ConversationList } from "../../features/conversations";

export default function DirectMessageSidebar() {
const navigate = useNavigate();

  return (
    <aside className="app-sidebar app-dm-sidebar">
      <div className="dm-sidebar-header">
        <span className="text-title">
          Messages
        </span>
      </div>

      <nav className="dm-sidebar-navigation">
        <NavLink
          to="/channels/@me"
          end
          className={({ isActive }) =>
            `app-sidebar-link ${
              isActive ? "app-sidebar-link-active" : ""
            }`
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
              aria-label="Start a direct message"
              title="Start a direct message"
              onClick={() => navigate("/channels/@me")}
            >
              <Plus size={16} />
            </button>
          </div>

          <ConversationList />
        </div>
      </nav>

      <div className="dm-sidebar-footer">
        <UserPanel />
      </div>
    </aside>
  );
}
