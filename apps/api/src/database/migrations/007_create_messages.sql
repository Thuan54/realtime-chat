CREATE TABLE messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    conversation_id UUID NOT NULL,

    sender_id UUID NOT NULL,

    client_message_id UUID,

    content TEXT NOT NULL,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT messages_conversation_fk
        FOREIGN KEY (conversation_id)
        REFERENCES conversations(id)
        ON DELETE CASCADE,

    CONSTRAINT messages_sender_fk
        FOREIGN KEY (sender_id)
        REFERENCES users(id)
        ON DELETE RESTRICT,

    CONSTRAINT messages_content_check
        CHECK (
            LENGTH(TRIM(content)) > 0
            AND LENGTH(content) <= 10000
        )
);

CREATE UNIQUE INDEX messages_client_idempotency_idx
    ON messages(sender_id, client_message_id)
    WHERE client_message_id IS NOT NULL;

CREATE INDEX messages_conversation_history_idx
    ON messages (
        conversation_id,
        created_at DESC,
        id DESC
    );

CREATE INDEX messages_sender_idx
    ON messages(sender_id);
