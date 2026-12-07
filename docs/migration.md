# Database Design Decisions

## 001 — Users

**File:** `001_create_users.sql`

**Purpose:** Manage user identity and authentication credentials.

### Design Decisions

- Use UUID as the primary identifier.
- Store email addresses in lowercase.
- Enforce case-insensitive username uniqueness.
- Store passwords as secure hashes, never plaintext.
- Support account soft deletion.
- Track account creation and modification timestamps.
- Support account activation and deactivation.

### Constraints

- Email must be unique among non-deleted accounts.
- Username must be between 3 and 30 characters.
- Username can contain letters, numbers, and underscores.
- Deleted accounts should not prevent new users from reusing their email or username.

---

## 002 — User Profiles

**File:** `002_create_user_profiles.sql`

**Purpose:** Separate public-facing user information from authentication data.

### Design Decisions

- Maintain a one-to-one relationship between users and profiles.
- Use the user's ID as the profile identifier.
- Store display name, avatar URL, and biography.
- Store avatar images in Cloudflare R2.
- Store only the avatar URL in PostgreSQL.
- Automatically create a profile during registration.

### Constraints

- Every profile must belong to an existing user.
- Deleting a user should automatically delete their profile.
- Profile information must remain separate from authentication credentials.

---

## 003 — Refresh Tokens

**File:** `003_create_refresh_tokens.sql`

**Purpose:** Manage authenticated sessions and refresh token revocation.

### Design Decisions

- Support multiple authenticated sessions per user.
- Store only hashed refresh tokens.
- Track token expiration.
- Support token revocation.
- Support refresh token rotation.
- Maintain relationships between replaced and replacement tokens.

### Constraints

- Never store raw refresh tokens in the database.
- Every refresh token must belong to an existing user.
- Expired or revoked tokens cannot be used.
- Logging out should revoke the corresponding session.
- Users should be able to maintain multiple independent sessions.

---

## 004 — Friendships

**File:** `004_create_friendships.sql`

**Purpose:** Manage friend requests and accepted friendships.

### Design Decisions

- Represent each relationship using one database record.
- Track the requester and addressee separately.
- Support three relationship states:
  - `pending`
  - `accepted`
  - `rejected`
- Treat friendship uniqueness as direction-independent.
- Allow users to retrieve their relationships regardless of request direction.

### Constraints

- Users cannot send friend requests to themselves.
- Duplicate relationships must be prevented.
- Rejected requests should reuse the existing relationship record when sent again.
- Only the request recipient can accept or reject a pending request.

### Example

User A sends a friend request to User B.

- Requester: User A
- Addressee: User B
- Status: Pending

After acceptance, the same relationship becomes accepted.

Both users can retrieve each other through this record.

---

## 005 — Conversations

**File:** `005_create_conversations.sql`

**Purpose:** Store conversation metadata and support direct messaging.

### Design Decisions

- Support direct and group conversation types.
- Use UUID as the conversation identifier.
- Store two canonical user identifiers for direct conversations.
- Normalize user ordering to prevent duplicate direct conversations.
- Track conversation creation and modification timestamps.
- Keep conversation metadata separate from messages and members.

### Constraints

- A direct conversation must contain exactly two designated users.
- Direct conversations must not be duplicated.
- Group conversations must not use direct conversation user identifiers.
- Both direct conversation participants must reference existing users.

### Future Compatibility

The conversation model should support future group messaging without requiring a fundamental redesign.

---

## 006 — Conversation Members

**File:** `006_create_conversation_members.sql`

**Purpose:** Manage relationships between users and conversations.

### Design Decisions

- Use a many-to-many relationship between users and conversations.
- Track when users join conversations.
- Prevent duplicate membership records.
- Allow users to participate in multiple conversations.
- Keep membership management separate from conversation metadata.

### Constraints

- Every membership must reference an existing conversation.
- Every membership must reference an existing user.
- A user cannot join the same conversation twice.
- Direct conversations must contain exactly their two designated participants.
- Additional members must not be allowed in direct conversations.

### Transaction Requirements

Creating a direct conversation and its two membership records must happen inside a single database transaction.

---

## 007 — Messages

**File:** `007_create_messages.sql`

**Purpose:** Store persistent text messages inside conversations.

### Design Decisions

- Every message belongs to one conversation.
- Every message has one sender.
- Store message content as text.
- Use UUID identifiers for messages.
- Support client-generated message identifiers.
- Support idempotent message submission.
- Use cursor-based pagination for message history.
- Preserve messages across authenticated sessions.

### Constraints

- Message content cannot be empty.
- Maximum message length is 10,000 characters.
- The sender must be a member of the conversation.
- Duplicate client message identifiers must be prevented per sender.
- Messages must not be broadcast before their database transaction succeeds.

### Performance Considerations

- Optimize message retrieval by conversation.
- Support descending chronological history queries.
- Avoid offset-based pagination for large message histories.
- Keep message persistence independent of Socket.IO connections.

---

# 5\. Required Transaction Rules

### A. User Registration

All registration-related operations must execute atomically.

1. Create the user.
2. Create the user profile.
3. Create the initial refresh token.
4. Commit the transaction.

If any operation fails, roll back everything.

### B. Accept Friend Request

1. Find the friendship.
2. Validate that the current user is the recipient.
3. Validate that the request is pending.
4. Update the relationship status.
5. Commit the transaction.

### C. Create Direct Conversation

1. Validate that the friendship is accepted.
2. Normalize user identifier ordering.
3. Check whether the conversation already exists.
4. Create the conversation if necessary.
5. Create both membership records.
6. Commit the transaction.

If another request creates the same conversation concurrently, retrieve the existing conversation.

### D. Send Message

1. Validate conversation membership.
2. Check the client-generated message identifier.
3. Insert the message.
4. Update the conversation's modification timestamp.
5. Commit the transaction.
6. Broadcast the message through Socket.IO.

Never broadcast before successful database persistence.
