CREATE TABLE user_profiles (
    user_id UUID PRIMARY KEY,

    display_name VARCHAR(50),

    avatar_url TEXT,

    bio VARCHAR(255),

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT user_profiles_user_fk
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE
);
