import { useState, type FormEvent } from "react";

import { Link, useParams } from "react-router-dom";

interface ChannelMessage {
  id: string;
  author: string;
  content: string;
  time: string;
}

const initialMessages: ChannelMessage[] = [
  {
    id: "message-1",
    author: "Alex",
    content: "Welcome to the channel!",
    time: "10:00",
  },
];

export default function TextChannelPage() {
  const { communityId = "community", channelId = "general" } =
    useParams<{
      communityId: string;
      channelId: string;
    }>();
  const [messages, setMessages] = useState(initialMessages);
  const [draft, setDraft] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const content = draft.trim();

    if (!content) {
      return;
    }

    setMessages((current) => [
      ...current,
      {
        id: `message-${current.length + 1}`,
        author: "You",
        content,
        time: "Now",
      },
    ]);
    setDraft("");
  };

  return (
    <div className="chat-layout">
      <aside className="chat-sidebar">
        <div className="app-header">
          <Link
            to={`/channels/${communityId}`}
            className="text-body text-bold"
          >
            Community
          </Link>
        </div>

        <nav className="server-navigation">
          <Link
            to={`/channels/${communityId}/general`}
            className="app-sidebar-link"
          >
            # general
          </Link>
          <Link
            to={`/channels/${communityId}/announcements`}
            className="app-sidebar-link"
          >
            # announcements
          </Link>
        </nav>
      </aside>

      <main className="chat-main">
        <header className="chat-header">
          <div>
            <h1 className="text-body text-bold"># {channelId}</h1>
            <p className="text-small text-muted">
              Community channel
            </p>
          </div>
        </header>

        <section className="chat-messages" aria-live="polite">
          {messages.map((message) => (
            <article className="chat-message" key={message.id}>
              <div className="chat-message-avatar avatar">
                {message.author.charAt(0).toUpperCase()}
              </div>

              <div className="chat-message-content">
                <div>
                  <span className="chat-message-author">
                    {message.author}
                  </span>
                  <span className="chat-message-time">
                    {message.time}
                  </span>
                </div>
                <p className="text-body">{message.content}</p>
              </div>
            </article>
          ))}
        </section>

        <form className="chat-input" onSubmit={handleSubmit}>
          <input
            type="text"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder={`Message #${channelId}`}
            aria-label={`Message #${channelId}`}
          />
        </form>
      </main>
    </div>
  );
}
