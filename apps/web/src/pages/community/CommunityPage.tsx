import { Link, useParams } from "react-router-dom";

const channels = [
  {
    id: "general",
    name: "general",
    description: "Talk about anything with the community.",
  },
  {
    id: "announcements",
    name: "announcements",
    description: "Important updates from community admins.",
  },
];

export default function CommunityPage() {
  const { communityId = "community" } = useParams<{
    communityId: string;
  }>();

  return (
    <div className="home-layout">
      <div className="home-content">
        <header className="home-header">
          <div>
            <h1 className="text-heading">Community</h1>
            <p className="text-small text-muted">
              {communityId}
            </p>
          </div>

          <button
            type="button"
            className="btn btn-secondary btn-sm"
            disabled
          >
            Community settings
          </button>
        </header>

        <section>
          <h2 className="text-body text-bold">Text channels</h2>

          <div className="home-grid">
            {channels.map((channel) => (
              <Link
                key={channel.id}
                to={`/channels/${communityId}/${channel.id}`}
                className="card card-default card-interactive"
              >
                <div className="card-header">
                  <span className="text-body text-bold">
                    # {channel.name}
                  </span>
                </div>

                <p className="text-small text-muted">
                  {channel.description}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
