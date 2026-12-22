WITH password AS (
    SELECT crypt('Test1234!', gen_salt('bf', 10)) AS hash
),
seed_users AS (
    SELECT
        'demo'::TEXT AS user_key,
        'demo@example.com'::TEXT AS email,
        'demo_user'::TEXT AS username,
        'Demo User'::TEXT AS display_name,
        TRUE AS is_active,
        NULL::TIMESTAMPTZ AS deleted_at,
        90 AS days_ago

    UNION ALL

    SELECT
        'user:' || LPAD(n::TEXT, 2, '0'),
        'user' || LPAD(n::TEXT, 2, '0') || '@example.com',
        'user_' || LPAD(n::TEXT, 2, '0'),
        'User ' || LPAD(n::TEXT, 2, '0'),
        n NOT IN (23, 24),
        CASE
            WHEN n = 22 THEN NOW()
            ELSE NULL
        END,
        90 - n
    FROM GENERATE_SERIES(1, 24) AS n
)
INSERT INTO users (
    id,
    email,
    username,
    password_hash,
    is_active,
    created_at,
    updated_at,
    deleted_at
)
SELECT
    seed_uuid(
        CASE
            WHEN user_key = 'demo' THEN 'user:demo'
            ELSE user_key
        END
    ),
    email,
    username,
    password.hash,
    is_active,
    NOW() - MAKE_INTERVAL(days => days_ago::INTEGER),
    NOW() - MAKE_INTERVAL(days => days_ago::INTEGER),
    deleted_at
FROM seed_users
CROSS JOIN password;
