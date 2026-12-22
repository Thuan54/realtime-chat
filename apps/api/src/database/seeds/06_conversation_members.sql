WITH direct_members AS (
    SELECT
        seed_uuid(
            'conversation:direct:' || LPAD(n::TEXT, 2, '0')
        ) AS conversation_id,
        seed_uuid('user:demo') AS user_id
    FROM GENERATE_SERIES(1, 8) AS n

    UNION ALL

    SELECT
        seed_uuid(
            'conversation:direct:' || LPAD((8 + n)::TEXT, 2, '0')
        ),
        seed_uuid(
            'user:' || LPAD(
                CASE n
                    WHEN 1 THEN 9
                    WHEN 2 THEN 11
                    WHEN 3 THEN 13
                    WHEN 4 THEN 15
                END::TEXT,
                2,
                '0'
            )
        )
    FROM GENERATE_SERIES(1, 4) AS n

    UNION ALL

    SELECT
        seed_uuid(
            'conversation:direct:' || LPAD(n::TEXT, 2, '0')
        ),
        seed_uuid('user:' || LPAD(n::TEXT, 2, '0'))
    FROM GENERATE_SERIES(1, 8) AS n

    UNION ALL

    SELECT
        seed_uuid(
            'conversation:direct:' || LPAD((8 + n)::TEXT, 2, '0')
        ),
        seed_uuid(
            'user:' || LPAD(
                CASE n
                    WHEN 1 THEN 10
                    WHEN 2 THEN 12
                    WHEN 3 THEN 14
                    WHEN 4 THEN 16
                END::TEXT,
                2,
                '0'
            )
        )
    FROM GENERATE_SERIES(1, 4) AS n
),
group_members AS (
    SELECT
        seed_uuid(
            'conversation:group:' || LPAD(group_no::TEXT, 2, '0')
        ) AS conversation_id,
        seed_uuid('user:' || LPAD(user_no::TEXT, 2, '0')) AS user_id
    FROM GENERATE_SERIES(1, 3) AS group_no
    CROSS JOIN GENERATE_SERIES(1, 5) AS member_no
    CROSS JOIN LATERAL (
        SELECT
            (group_no - 1) * 5 + member_no AS user_no
    ) AS member_data
)
INSERT INTO conversation_members (
    id,
    conversation_id,
    user_id,
    joined_at
)
SELECT
    seed_uuid(
        'membership:' || conversation_id::TEXT || ':' || user_id::TEXT
    ),
    conversation_id,
    user_id,
    NOW() - INTERVAL '34 days'
FROM (
    SELECT * FROM direct_members
    UNION ALL
    SELECT * FROM group_members
) AS members;
