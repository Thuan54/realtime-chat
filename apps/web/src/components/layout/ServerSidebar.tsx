import { Link } from "react-router-dom";

export default function ServerSidebar() {
  return (
    <aside className="app-sidebar app-server-sidebar">
      <nav className="server-navigation" aria-label="Server navigation">
        <Link
          to="/channels/@me"
          className="server-navigation-item server-navigation-home"
          aria-label="Home"
          title="Home"
        >
          <span>💬</span>
        </Link>

        <div className="server-navigation-divider" />

        {/* Community navigation will be implemented later. */}

        <button
          type="button"
          className="server-navigation-item"
          title="Add a community"
          aria-label="Add a community"
          disabled
        >
          +
        </button>
      </nav>
    </aside>
  );
}
