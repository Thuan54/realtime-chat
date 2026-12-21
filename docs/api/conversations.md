# Conversations and Messages API

Every endpoint in this document requires authentication via the HTTP-only
`session_id` cookie.

## Shared types

```ts
interface ConversationUser {
  id: string;
  username: string;
  displayName: string | null;
  avatarUrl: string | null;
}

interface Conversation {
  id: string;
  type: "direct" | "group";
  recipient: ConversationUser;
  lastMessage: {
    id: string;
    content: string;
    senderId: string;
    createdAt: string;
  } | null;
  createdAt: string;
  updatedAt: string;
}

interface Message {
  id: string;
  conversationId: string;
  sender: ConversationUser;
  content: string;
  createdAt: string;
}
```

---

## `GET /api/v1/conversations`

Lists direct conversations for the current user, ordered by latest activity.

### Request

No request body or query parameters are required.

### Success response

Status: `200 OK`

```json
{
  "success": true,
  "data": {
    "conversations": [
      {
        "id": "d2eb02c9-7eba-4b28-95ca-31f0ea694859",
        "type": "direct",
        "recipient": {
          "id": "a7656f95-47d2-4ec3-95ee-7256d595b617",
          "username": "friend_user",
          "displayName": "Friend User",
          "avatarUrl": null
        },
        "lastMessage": {
          "id": "1f7c040c-0fbe-44d5-b97a-6e8d7a2177f0",
          "content": "Hello",
          "senderId": "a7656f95-47d2-4ec3-95ee-7256d595b617",
          "createdAt": "2026-12-21T07:19:36.906Z"
        },
        "createdAt": "2026-12-21T07:10:00.000Z",
        "updatedAt": "2026-12-21T07:19:36.906Z"
      }
    ]
  }
}
```

---

## `POST /api/v1/conversations`

Creates a direct conversation with an accepted friend, or returns the existing
conversation between the two users.

### Request

```json
{
  "userId": "a7656f95-47d2-4ec3-95ee-7256d595b617"
}
```

| Field | Type | Required | Constraints |
|---|---|---:|---|
| `userId` | string | Yes | Valid UUID of the target accepted friend. |

### Success response

Status: `201 Created`

```json
{
  "success": true,
  "data": {
    "conversation": {
      "id": "d2eb02c9-7eba-4b28-95ca-31f0ea694859"
    }
  }
}
```

### Errors

| Status | Meaning |
|---:|---|
| `400 Bad Request` | Invalid target UUID or target is the current user. |
| `403 Forbidden` | Target user is not an accepted friend. |

---

## `GET /api/v1/conversations/:conversationId/messages`

Lists messages in a conversation in chronological order.

### Request

| Parameter | Location | Required | Constraints |
|---|---|---:|---|
| `conversationId` | path | Yes | Valid UUID. |
| `before` | query | No | ISO 8601 datetime. Returns messages created before this timestamp. |
| `limit` | query | No | Integer from 1 to 100. Defaults to 50. |

Example:

```http
GET /api/v1/conversations/d2eb02c9-7eba-4b28-95ca-31f0ea694859/messages?before=2026-12-21T07:19:36.906Z&limit=50
```

### Success response

Status: `200 OK`

```json
{
  "success": true,
  "data": {
    "messages": [
      {
        "id": "1f7c040c-0fbe-44d5-b97a-6e8d7a2177f0",
        "conversationId": "d2eb02c9-7eba-4b28-95ca-31f0ea694859",
        "sender": {
          "id": "a7656f95-47d2-4ec3-95ee-7256d595b617",
          "username": "friend_user",
          "displayName": "Friend User",
          "avatarUrl": null
        },
        "content": "Hello",
        "createdAt": "2026-12-21T07:19:36.906Z"
      }
    ],
    "nextCursor": "2026-12-21T07:19:36.906Z"
  }
}
```

`nextCursor` is:

- The oldest returned message's `createdAt` when the number of returned
  messages equals `limit`.
- `null` when fewer than `limit` messages are returned.

To request the next page, pass the returned `nextCursor` as `before`.

### Errors

| Status | Meaning |
|---:|---|
| `400 Bad Request` | Invalid conversation UUID, invalid datetime, or limit outside 1–100. |
| `404 Not Found` | Conversation does not exist or current user is not a member. |

---

## `POST /api/v1/conversations/:conversationId/messages`

Sends a message in a conversation.

### Request

| Parameter | Location | Required | Constraints |
|---|---|---:|---|
| `conversationId` | path | Yes | Valid UUID. |

```json
{
  "content": "Hello",
  "clientMessageId": "6c01f97d-3ffd-4bb7-8d84-388f689e8bb1"
}
```

| Field | Type | Required | Constraints |
|---|---|---:|---|
| `content` | string | Yes | Trimmed, 1–10,000 characters. |
| `clientMessageId` | string | No | Valid UUID. Used for idempotency by the current sender. |

When the same sender reuses `clientMessageId`, the existing message is
returned instead of creating a duplicate.

### Success response

Status: `201 Created`

```json
{
  "success": true,
  "data": {
    "message": {
      "id": "1f7c040c-0fbe-44d5-b97a-6e8d7a2177f0",
      "conversationId": "d2eb02c9-7eba-4b28-95ca-31f0ea694859",
      "sender": {
        "id": "5cf95b3f-f443-4d2f-9fbe-3ccf083d7d14",
        "username": "new_user",
        "displayName": "new_user",
        "avatarUrl": null
      },
      "content": "Hello",
      "createdAt": "2026-12-21T07:19:36.906Z"
    }
  }
}
```

### Errors

| Status | Meaning |
|---:|---|
| `400 Bad Request` | Invalid conversation UUID, empty/oversized content, or invalid client message UUID. |
| `404 Not Found` | Conversation does not exist or current user is not a member. |
