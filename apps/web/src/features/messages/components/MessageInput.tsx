import { useState, type FormEvent } from "react";

import { Send } from "lucide-react";

import { useSendMessage } from "../hooks/useMessages";

interface MessageInputProps {
  conversationId: string;
}

export default function MessageInput({
  conversationId,
}: MessageInputProps) {
  const [content, setContent] = useState("");

  const sendMessage = useSendMessage(conversationId);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedContent = content.trim();

    if (!trimmedContent || sendMessage.isPending) {
      return;
    }

    sendMessage.mutate(
      {
        clientMessageId: crypto.randomUUID(),
        content: trimmedContent,
      },
      {
        onSuccess: () => {
          setContent("");
        },
      }
    );
  };

  return (
    <form
      className="message-input-container"
      onSubmit={handleSubmit}
    >
      <div className="message-input-wrapper">
        <input
          type="text"
          className="input message-input"
          placeholder="Message..."
          value={content}
          onChange={(event) => setContent(event.target.value)}
          maxLength={4000}
          disabled={sendMessage.isPending}
          aria-label="Message content"
        />

        <button
          type="submit"
          className="btn btn-primary message-send-button"
          disabled={!content.trim() || sendMessage.isPending}
          aria-label="Send message"
        >
          <Send size={18} />
        </button>
      </div>

      {sendMessage.isError && (
        <p className="text-small message-error">
          Failed to send message. Please try again.
        </p>
      )}
    </form>
  );
}
