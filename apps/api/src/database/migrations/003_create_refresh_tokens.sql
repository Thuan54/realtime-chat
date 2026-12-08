CREATE TABLE refresh_tokens (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    user_id UUID NOT NULL,

    token_hash TEXT NOT NULL UNIQUE,

    expires_at TIMESTAMPTZ NOT NULL,

    revoked_at TIMESTAMPTZ,

    replaced_by_token_id UUID,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT refresh_tokens_user_fk
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    CONSTRAINT refresh_tokens_replaced_by_fk
        FOREIGN KEY (replaced_by_token_id)
        REFERENCES refresh_tokens(id)
        ON DELETE SET NULL,

    CONSTRAINT refresh_tokens_expiration_check
        CHECK (expires_at > created_at)
);

CREATE INDEX refresh_tokens_user_idx
    ON refresh_tokens(user_id);

CREATE INDEX refresh_tokens_active_idx
    ON refresh_tokens(user_id, expires_at)
    WHERE revoked_at IS NULL;
