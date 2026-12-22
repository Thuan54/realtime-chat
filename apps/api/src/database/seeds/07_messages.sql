WITH conversations_data AS (
    SELECT
        c.id AS conversation_id,
        c.conversation_type,
        c.direct_user_low_id,
        c.direct_user_high_id,

        ROW_NUMBER() OVER (
            ORDER BY
                CASE c.conversation_type
                    WHEN 'direct' THEN 1
                    ELSE 2
                END,
                c.id
        ) AS conversation_number

    FROM conversations c
),
message_data AS (
    SELECT
        c.*,
        message_number
    FROM conversations_data c
    CROSS JOIN GENERATE_SERIES(1, 20) AS message_number
),
messages_with_senders AS (
    SELECT
        m.*,

        CASE
            WHEN conversation_type = 'direct' THEN
                CASE
                    WHEN message_number % 2 = 1
                        THEN direct_user_low_id
                    ELSE direct_user_high_id
                END

            ELSE (
                SELECT cm.user_id
                FROM conversation_members cm
                WHERE cm.conversation_id = m.conversation_id
                ORDER BY cm.user_id
                OFFSET ((message_number - 1) % 5)
                LIMIT 1
            )
        END AS sender_id

    FROM message_data m
),
chat_messages AS (
    SELECT
        *,
        ARRAY[
            'Hey! How are you doing?',
            'I have been pretty busy lately.',
            'That sounds really interesting!',
            'What are you working on today?',
            'I just finished my latest task.',
            'Nice! Keep up the good work.',
            'Are you free this weekend?',
            'Let me check my schedule.',
            'Sounds good to me!',
            'Thanks for letting me know.',
            'I will get back to you soon.',
            'That makes perfect sense.',
            'Have you tried this before?',
            'Yes, it worked really well.',
            'I will take a look at it.',
            'We should catch up sometime.',
            'Haha, that is actually funny!',
            'No worries, take your time.',
            'Everything is going smoothly.',
            'Talk to you later!'
        ] AS contents
    FROM messages_with_senders
)
INSERT INTO messages (
    id,
    conversation_id,
    sender_id,
    client_message_id,
    content,
    created_at
)
SELECT
    seed_uuid(
        'message:' ||
        conversation_number::TEXT ||
        ':' ||
        message_number::TEXT
    ),

    conversation_id,

    sender_id,

    CASE
        WHEN (
            (conversation_number - 1) * 20 + message_number
        ) <= 280
        THEN seed_uuid(
            'client-message:' ||
            conversation_number::TEXT ||
            ':' ||
            message_number::TEXT
        )
        ELSE NULL
    END,

    contents[
        ((message_number - 1) % 20) + 1
    ],

    NOW() - INTERVAL '30 days'
        + MAKE_INTERVAL(
            days => message_number::INTEGER,
            hours => conversation_number::INTEGER
        )

FROM chat_messages;
