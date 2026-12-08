CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    email VARCHAR(255) NOT NULL,
    username VARCHAR(30) NOT NULL,

    password_hash TEXT NOT NULL,

    is_active BOOLEAN NOT NULL DEFAULT TRUE,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    deleted_at TIMESTAMPTZ,

    CONSTRAINT users_email_format_check
        CHECK (email = LOWER(email)),

    CONSTRAINT users_username_format_check
        CHECK (
            username ~ '^[a-zA-Z0-9_]{3,30}$'
        )
);

CREATE UNIQUE INDEX users_email_unique_idx
    ON users (email)
    WHERE deleted_at IS NULL;

CREATE UNIQUE INDEX users_username_unique_idx
    ON users (LOWER(username))
    WHERE deleted_at IS NULL;

CREATE INDEX users_active_idx
    ON users (id)
    WHERE is_active = TRUE
      AND deleted_at IS NULL;
