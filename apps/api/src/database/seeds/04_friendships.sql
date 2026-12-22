WITH friendship_data AS (
    -- 8 accepted friendships involving demo
    SELECT
        seed_uuid('user:demo') AS requester_id,
        seed_uuid('user:' || LPAD(n::TEXT, 2, '0')) AS addressee_id,
        'accepted'::TEXT AS status,
        n AS sequence
    FROM GENERATE_SERIES(1, 8) AS n

    UNION ALL

    -- 10 accepted friendships between other users
    SELECT
        seed_uuid('user:' || LPAD(a::TEXT, 2, '0')),
        seed_uuid('user:' || LPAD(b::TEXT, 2, '0')),
        'accepted',
        8 + ROW_NUMBER() OVER ()
    FROM (
        VALUES
            (9, 10),
            (11, 12),
            (13, 14),
            (15, 16),
            (17, 18),
            (19, 20),
            (19, 21),
            (2, 9),
            (3, 10),
            (4, 11)
    ) AS pairs(a, b)

    UNION ALL

    -- 5 incoming pending requests
    SELECT
        seed_uuid('user:' || LPAD(n::TEXT, 2, '0')),
        seed_uuid('user:demo'),
        'pending',
        n + 10
    FROM GENERATE_SERIES(9, 13) AS n

    UNION ALL

    -- 5 outgoing pending requests
    SELECT
        seed_uuid('user:demo'),
        seed_uuid('user:' || LPAD(n::TEXT, 2, '0')),
        'pending',
        23 + n - 13
    FROM GENERATE_SERIES(14, 18) AS n

    UNION ALL

    -- 2 rejected relationships involving demo
    SELECT
        seed_uuid('user:demo'),
        seed_uuid('user:' || LPAD(n::TEXT, 2, '0')),
        'rejected',
        n + 10
    FROM GENERATE_SERIES(19, 20) AS n

    UNION ALL

    -- 4 rejected relationships between other users
    SELECT
        seed_uuid('user:' || LPAD(a::TEXT, 2, '0')),
        seed_uuid('user:' || LPAD(b::TEXT, 2, '0')),
        'rejected',
        30 + ROW_NUMBER() OVER ()
    FROM (
        VALUES
            (21, 22),
            (22, 23),
            (23, 24),
            (20, 21)
    ) AS pairs(a, b)
)
INSERT INTO friendships (
    id,
    requester_id,
    addressee_id,
    status,
    created_at,
    updated_at
)
SELECT
    seed_uuid('friendship:' || sequence),
    requester_id,
    addressee_id,
    status,
    NOW() - INTERVAL '75 days' + MAKE_INTERVAL(hours => sequence::INTEGER),
    NOW() - INTERVAL '75 days' + MAKE_INTERVAL(hours => sequence::INTEGER)
FROM friendship_data;
