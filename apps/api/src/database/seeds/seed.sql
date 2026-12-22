\set ON_ERROR_STOP on

BEGIN;

\ir 00_seed_helpers.sql

\ir 01_users.sql
\ir 02_user_profiles.sql
\ir 03_sessions.sql
\ir 04_friendships.sql
\ir 05_conversations.sql
\ir 06_conversation_members.sql
\ir 07_messages.sql

COMMIT;

SELECT 'Seed completed successfully!' AS result;
