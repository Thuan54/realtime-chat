INSERT INTO user_profiles (
    user_id,
    display_name,
    avatar_url,
    bio,
    created_at,
    updated_at
)
SELECT
    seed_uuid(
        CASE
            WHEN n = 0 THEN 'user:demo'
            ELSE 'user:' || LPAD(n::TEXT, 2, '0')
        END
    ),
    CASE
        WHEN n = 0 THEN 'Demo User'
        ELSE 'User ' || LPAD(n::TEXT, 2, '0')
    END,
    CASE
        WHEN n <= 20 THEN
            'https://api.dicebear.com/9.x/initials/svg?seed=' ||
            CASE
                WHEN n = 0 THEN 'demo_user'
                ELSE 'user_' || LPAD(n::TEXT, 2, '0')
            END
        ELSE NULL
    END,
    CASE
        WHEN n <= 18 THEN
            CASE (n % 6)
                WHEN 0 THEN 'Always learning something new.'
                WHEN 1 THEN 'Developer who enjoys building things.'
                WHEN 2 THEN 'Coffee, music, and good conversations.'
                WHEN 3 THEN 'Exploring the world one day at a time.'
                WHEN 4 THEN 'Passionate about technology and creativity.'
                ELSE 'Just here to connect with friends.'
            END
        ELSE NULL
    END,
    NOW() - INTERVAL '90 days' + MAKE_INTERVAL(days => n::INTEGER),
    NOW() - INTERVAL '90 days' + MAKE_INTERVAL(days => n::INTEGER)
FROM GENERATE_SERIES(0, 24) AS n;
