CREATE TABLE conversations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    conversation_type VARCHAR(20) NOT NULL DEFAULT 'direct',

    direct_user_low_id UUID,
    direct_user_high_id UUID,

    created_by UUID,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT conversations_type_check
        CHECK (
            conversation_type IN ('direct', 'group')
        ),

    CONSTRAINT conversations_direct_users_check
        CHECK (
            (
                conversation_type = 'direct'
                AND direct_user_low_id IS NOT NULL
                AND direct_user_high_id IS NOT NULL
                AND direct_user_low_id < direct_user_high_id
            )
            OR
            (
                conversation_type = 'group'
                AND direct_user_low_id IS NULL
                AND direct_user_high_id IS NULL
            )
        ),

    CONSTRAINT conversations_direct_user_low_fk
        FOREIGN KEY (direct_user_low_id)
        REFERENCES users(id)
        ON DELETE RESTRICT,

    CONSTRAINT conversations_direct_user_high_fk
        FOREIGN KEY (direct_user_high_id)
        REFERENCES users(id)
        ON DELETE RESTRICT,

    CONSTRAINT conversations_created_by_fk
        FOREIGN KEY (created_by)
        REFERENCES users(id)
        ON DELETE SET NULL
);

CREATE UNIQUE INDEX conversations_direct_pair_unique_idx
    ON conversations (
        direct_user_low_id,
        direct_user_high_id
    )
    WHERE conversation_type = 'direct';

CREATE INDEX conversations_created_at_idx
    ON conversations(created_at DESC);
