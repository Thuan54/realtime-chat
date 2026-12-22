CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE OR REPLACE FUNCTION seed_uuid(seed_key TEXT)
RETURNS UUID
LANGUAGE SQL
IMMUTABLE
STRICT
AS $$
    SELECT (
        SUBSTRING(MD5(seed_key), 1, 8) || '-' ||
        SUBSTRING(MD5(seed_key), 9, 4) || '-' ||
        SUBSTRING(MD5(seed_key), 13, 4) || '-' ||
        SUBSTRING(MD5(seed_key), 17, 4) || '-' ||
        SUBSTRING(MD5(seed_key), 21, 12)
    )::UUID;
$$;
