WITH session_data AS (
    SELECT
        n,
        CASE
            WHEN n <= 5 THEN seed_uuid('user:demo')
            ELSE seed_uuid(
                'user:' ||
                LPAD((((n - 6) % 24) + 1)::TEXT, 2, '0')
            )
        END AS user_id
    FROM GENERATE_SERIES(1, 35) AS n
),
session_states AS (
    SELECT
        *,
        CASE
            WHEN n IN (4, 6, 31, 32, 33, 34, 35) THEN
                CASE
                    WHEN n IN (4, 31, 32, 33, 34, 35)
                        THEN 'revoked'
                    ELSE 'expired'
                END
            WHEN n BETWEEN 7 AND 11 THEN 'expired'
            ELSE 'active'
        END AS session_state
    FROM session_data
)
INSERT INTO sessions (
    id,
    user_id,
    token_hash,
    expires_at,
    revoked_at,
    created_at
)
SELECT
    seed_uuid('session:' || n),
    user_id,
    ENCODE(
        DIGEST('fake-session-token-' || n, 'sha256'),
        'hex'
    ),
    CASE
        WHEN n IN (4, 6, 7, 8, 9, 10, 11, 31, 32, 33, 34, 35)
            THEN NOW() - INTERVAL '1 day'
        ELSE NOW() + INTERVAL '30 days'
    END,
    CASE
        WHEN n IN (4, 31, 32, 33, 34, 35)
            THEN NOW() - INTERVAL '1 hour'
        ELSE NULL
    END,
    NOW() - INTERVAL '20 days' + MAKE_INTERVAL(hours => n::INTEGER)
FROM session_states;
