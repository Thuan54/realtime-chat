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


### Table: `users`

| Field | Type | Purpose |
| --- | --- | --- |
| id | UUID | Unique identifier for each user. |
| email | VARCHAR(255) | User's email address, stored in lowercase. |
| username | VARCHAR(30) | User's unique username (3–30 characters). |
| password\_hash | TEXT | Stores the hashed user password. |
| is\_active | BOOLEAN | Indicates whether the user account is active. |
| created\_at | TIMESTAMPTZ | Records when the user account was created. |
| updated\_at | TIMESTAMPTZ | Records the last account update time. |
| deleted\_at | TIMESTAMPTZ | Records the account soft-deletion time; NULL means not deleted. |


### Table: `user_profiles`

| Field | Type | Purpose |
| --- | --- | --- |
| user\_id | UUID | Unique user identifier; references `users.id`. |
| display\_name | VARCHAR(50) | User's public display name. |
| avatar\_url | TEXT | URL of the user's profile avatar. |
| bio | VARCHAR(255) | Short personal biography or profile description. |
| created\_at | TIMESTAMPTZ | Records when the profile was created. |
| updated\_at | TIMESTAMPTZ | Records the last profile update time. |


### Table: `friendships`

| Field | Type | Purpose |
| --- | --- | --- |
| id | UUID | Unique identifier for each friendship request. |
| requester\_id | UUID | References `users.id`; identifies the user who sends the friendship request. |
| addressee\_id | UUID | References `users.id`; identifies the user who receives the friendship request. |
| status | VARCHAR(20) | Friendship status: `pending`, `accepted`, or `rejected`. Defaults to `pending`. |
| created\_at | TIMESTAMPTZ | Records when the friendship request was created. |
| updated\_at | TIMESTAMPTZ | Records the last friendship status update time. |

### Table: `sessions`

| Field | Type | Purpose |
| --- | --- | --- |
| id | UUID | Unique identifier for each session. |
| user\_id | UUID | References `users.id`; identifies the user who owns the session. |
| token\_hash | TEXT | Stores the SHA-256 hash of the session token. Must be unique. |
| expires\_at | TIMESTAMPTZ | Records when the session expires. |
| revoked\_at | TIMESTAMPTZ | Records when the session was revoked; NULL means the session is active. |
| created\_at | TIMESTAMPTZ | Records when the session was created. |

### Table: `conversations`

| Field | Type | Purpose |
| --- | --- | --- |
| id | UUID | Unique identifier for each conversation. |
| conversation\_type | VARCHAR(20) | Defines the conversation type: `direct` or `group`. Defaults to `direct`. |
| direct\_user\_low\_id | UUID | References `users.id`; stores the first user ID in a direct conversation pair (lower UUID). |
| direct\_user\_high\_id | UUID | References `users.id`; stores the second user ID in a direct conversation pair (higher UUID). |
| created\_by | UUID | References `users.id`; identifies the user who created the conversation. |
| created\_at | TIMESTAMPTZ | Records when the conversation was created. |
| updated\_at | TIMESTAMPTZ | Records the last conversation update time. |


### Table: `conversation_members`

| Field | Type | Purpose |
| --- | --- | --- |
| id | UUID | Unique identifier for each conversation membership record. |
| conversation\_id | UUID | References `conversations.id`; identifies the conversation. |
| user\_id | UUID | References `users.id`; identifies the member participating in the conversation. |
| joined\_at | TIMESTAMPTZ | Records when the user joined the conversation. |


### Table: `messages`

| Field | Type | Purpose |
| --- | --- | --- |
| id | UUID | Unique identifier for each message. |
| conversation\_id | UUID | References `conversations.id`; identifies the conversation containing the message. |
| sender\_id | UUID | References `users.id`; identifies the user who sent the message. |
| client\_message\_id | UUID | Client-generated message identifier used to prevent duplicate message submissions. |
| content | TEXT | Stores the message content. Must not be empty and cannot exceed 10,000 characters. |
| created\_at | TIMESTAMPTZ | Records when the message was created. |