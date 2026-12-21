import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../../features/auth/hooks/useAuth";

export default function UserPanel() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const displayName =
    user?.displayName || user?.username || "User";

  const initial = displayName.charAt(0).toUpperCase();

  return (
    <div className="user-panel">
      <div className="avatar avatar-md">
        {user?.avatarUrl ? (
          <img src={user.avatarUrl} alt={displayName} />
        ) : (
          <span>{initial}</span>
        )}
      </div>

      <div className="user-panel-info">
        <Link
          to={user ? `/users/${user.id}` : "/channels/@me"}
          className="user-panel-profile-link"
        >
          <span className="text-small text-bold u-truncate">
            {displayName}
          </span>
        </Link>

        <span className="text-small text-muted u-truncate">
          Online
        </span>
      </div>

      <button
        type="button"
        className="btn btn-ghost btn-icon"
        onClick={handleLogout}
        title="Log out"
        aria-label="Log out"
      >
        ↪
      </button>
    </div>
  );
}
