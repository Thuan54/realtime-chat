WITH direct_pairs AS (
    SELECT
        n AS conversation_number,
        seed_uuid('user:demo') AS user_a,
        seed_uuid('user:' || LPAD(n::TEXT, 2, '0')) AS user_b,
        seed_uuid('user:demo') AS created_by
    FROM GENERATE_SERIES(1, 8) AS n

    UNION ALL

    SELECT
        8 + ROW_NUMBER() OVER (),
        seed_uuid('user:' || LPAD(a::TEXT, 2, '0')),
        seed_uuid('user:' || LPAD(b::TEXT, 2, '0')),
        seed_uuid('user:' || LPAD(a::TEXT, 2, '0'))
    FROM (
        VALUES
            (9, 10),
            (11, 12),
            (13, 14),
            (15, 16)
    ) AS pairs(a, b)
),
direct_conversations AS (
    SELECT
        seed_uuid(
            'conversation:direct:' ||
            LPAD(conversation_number::TEXT, 2, '0')
        ) AS id,
        'direct'::TEXT AS conversation_type,
        LEAST(user_a, user_b) AS direct_user_low_id,
        GREATEST(user_a, user_b) AS direct_user_high_id,
        created_by,
        conversation_number
    FROM direct_pairs
),
group_conversations AS (
    SELECT
        seed_uuid(
            'conversation:group:' ||
            LPAD(n::TEXT, 2, '0')
        ),
        'group'::TEXT,
        NULL::UUID,
        NULL::UUID,
        seed_uuid('user:' || LPAD(n::TEXT, 2, '0')),
        12 + n
    FROM GENERATE_SERIES(1, 3) AS n
)
INSERT INTO conversations (
    id,
    conversation_type,
    direct_user_low_id,
    direct_user_high_id,
    created_by,
    created_at,
    updated_at
)
SELECT
    id,
    conversation_type,
    direct_user_low_id,
    direct_user_high_id,
    created_by,
    NOW() - INTERVAL '35 days',
    NOW() - INTERVAL '3 days'
FROM (
    SELECT * FROM direct_conversations
    UNION ALL
    SELECT * FROM group_conversations
) AS all_conversations;
