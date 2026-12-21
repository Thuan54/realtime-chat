import { useState } from "react";

import { Check, X } from "lucide-react";

interface MessageRequest {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string | null;
  preview: string;
}

const initialRequests: MessageRequest[] = [
  {
    id: "request-1",
    username: "alex",
    displayName: "Alex",
    avatarUrl: null,
    preview: "Hey, do you want to chat?",
  },
];

export default function MessageRequestsPage() {
  const [requests, setRequests] = useState(initialRequests);

  const resolveRequest = (requestId: string) => {
    setRequests((current) =>
      current.filter((request) => request.id !== requestId),
    );
  };

  return (
    <div className="app-page">
      <header className="home-header">
        <div>
          <h1 className="text-heading">Message Requests</h1>
          <p className="text-small text-muted">
            Messages from people outside your friends list.
          </p>
        </div>

        <span className="text-small text-muted">
          {requests.length} pending
        </span>
      </header>

      {requests.length === 0 ? (
        <div className="friends-state">
          <h2 className="text-heading">No message requests</h2>
          <p className="text-body text-muted">
            New requests will appear here.
          </p>
        </div>
      ) : (
        <div className="friends-list">
          {requests.map((request) => (
            <article className="friend-item" key={request.id}>
              <div className="avatar avatar-lg">
                {request.avatarUrl ? (
                  <img
                    src={request.avatarUrl}
                    alt={request.displayName}
                  />
                ) : (
                  <span>
                    {request.displayName.charAt(0).toUpperCase()}
                  </span>
                )}
              </div>

              <div className="friend-info">
                <span className="text-body text-bold">
                  {request.displayName}
                </span>
                <span className="text-small text-muted">
                  @{request.username}
                </span>
                <p className="text-small text-muted">
                  {request.preview}
                </p>
              </div>

              <div className="friend-actions">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => resolveRequest(request.id)}
                  aria-label={`Accept request from ${request.displayName}`}
                >
                  <Check size={18} />
                </button>

                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => resolveRequest(request.id)}
                  aria-label={`Reject request from ${request.displayName}`}
                >
                  <X size={18} />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
