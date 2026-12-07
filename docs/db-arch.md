# Phase 1 — PostgreSQL Database Migrations

## 1\. Database Relationship Overview

### Entity Relationships

| Relationship | Type | Description |
| --- | --- | --- |
| users → user\_profiles | 1:1 | One profile per user |
| users → refresh\_tokens | 1:N | Multiple refresh sessions |
| users → friendships | 1:N | User can send multiple requests |
| users → friendships | 1:N | User can receive multiple requests |
| users → conversations | 1:N | User can create conversations |
| users → conversation\_members | 1:N | User can join multiple conversations |
| conversations → conversation\_members | 1:N | Conversation has multiple members |
| conversations → messages | 1:N | Conversation contains messages |
| users → messages | 1:N | User can send multiple messages |

### Important Design Decisions

1. Use UUID as primary keys.
2. Use `TIMESTAMPTZ` for timestamps.
3. Use UTC timestamps.
4. Use foreign keys to enforce relational integrity.
5. Use database constraints to prevent invalid relationships.
6. Use indexes for frequently queried fields.
7. Use soft deletion for user accounts and messages where appropriate.
8. Use transactions for multi-table operations.

---

## 2\. Migration File Structure

Create the following files:

```text
apps/api/src/database/
│
├── migrations/
│   ├── 001_create_users.sql
│   ├── 002_create_user_profiles.sql
│   ├── 003_create_refresh_tokens.sql
│   ├── 004_create_friendships.sql
│   ├── 005_create_conversations.sql
│   ├── 006_create_conversation_members.sql
│   └── 007_create_messages.sql
│
├── seeds/
│   └── development.sql
│
└── connection.ts
```