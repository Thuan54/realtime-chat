CREATE TABLE friendships (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    requester_id UUID NOT NULL,
    addressee_id UUID NOT NULL,

    status VARCHAR(20) NOT NULL DEFAULT 'pending',

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT friendships_requester_fk
        FOREIGN KEY (requester_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    CONSTRAINT friendships_addressee_fk
        FOREIGN KEY (addressee_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    CONSTRAINT friendships_different_users_check
        CHECK (requester_id <> addressee_id),

    CONSTRAINT friendships_status_check
        CHECK (
            status IN (
                'pending',
                'accepted',
                'rejected'
            )
        )
);

CREATE UNIQUE INDEX friendships_unique_pair_idx
    ON friendships (
        LEAST(requester_id, addressee_id),
        GREATEST(requester_id, addressee_id)
    );

CREATE INDEX friendships_requester_status_idx
    ON friendships(requester_id, status);

CREATE INDEX friendships_addressee_status_idx
    ON friendships(addressee_id, status);
