CREATE TABLE conversation_members (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    conversation_id UUID NOT NULL,
    user_id UUID NOT NULL,

    joined_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT conversation_members_conversation_fk
        FOREIGN KEY (conversation_id)
        REFERENCES conversations(id)
        ON DELETE CASCADE,

    CONSTRAINT conversation_members_user_fk
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    CONSTRAINT conversation_members_unique
        UNIQUE (conversation_id, user_id)
);

CREATE INDEX conversation_members_user_idx
    ON conversation_members(user_id);

CREATE INDEX conversation_members_conversation_idx
    ON conversation_members(conversation_id);
