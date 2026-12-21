# Direct Messages API

Direct Messages provide authenticated REST endpoints for private
conversations and messages. Real-time delivery is not included in this API.

## Base URL

The API prefix is configurable. It defaults to:

```text
/api/v1
```

All endpoint paths below are relative to that prefix.

Base path: `/api/conversations`

Every endpoint requires authentication through the existing HTTP-only session
cookie. A bearer token is not used.

## 1. Get conversations

```http
GET /api/v1/conversations
```

Returns the authenticated user's direct conversations, ordered by latest
activity.

### Request

No request body or query parameters are required.

### Response

Status: `200 OK`

```json
{
  "success": true,
  "data": {
    "conversations": [
      {
        "id": "conversation-uuid",
        "type": "direct",
        "recipient": {
          "id": "user-uuid",
          "username": "john",
          "displayName": "John",
          "avatarUrl": null
        },
        "lastMessage": {
          "id": "message-uuid",
          "content": "Hello!",
          "senderId": "user-uuid",
          "createdAt": "2026-12-09T10:00:00.000Z"
        },
        "createdAt": "2026-12-09T09:00:00.000Z",
        "updatedAt": "2026-12-09T10:00:00.000Z"
      }
    ]
  }
}
```

`lastMessage` is `null` when the conversation has no messages.

## 2. Create or find a conversation

```http
POST /api/v1/conversations
```

Creates a direct conversation with an accepted friend, or returns the existing
conversation between the two users.

### Request

```json
{
  "userId": "user-uuid"
}
```

| Field | Type | Required | Constraints |
|---|---|---:|---|
| `userId` | string | Yes | Valid UUID for the target user. |

The target user must be an accepted friend and cannot be the authenticated
user.

### Response

Status: `201 Created`

```json
{
  "success": true,
  "data": {
    "conversation": {
      "id": "conversation-uuid"
    }
  }
}
```

The endpoint returns the existing conversation ID when a direct conversation
already exists for the user pair.

### Errors

| Status | Meaning |
|---:|---|
| `400 Bad Request` | Invalid user UUID or target is the authenticated user. |
| `403 Forbidden` | Target user is not an accepted friend. |

## 3. Get messages

```http
GET /api/v1/conversations/:conversationId/messages
```

Returns messages in chronological order.

### Request

| Parameter | Location | Required | Constraints |
|---|---|---:|---|
| `conversationId` | path | Yes | Valid UUID. |
| `before` | query | No | ISO 8601 datetime. Returns messages created before this timestamp. |
| `limit` | query | No | Integer from 1 to 100. Defaults to 50. |

Example:

```http
GET /api/v1/conversations/conversation-uuid/messages?before=2026-12-09T10:00:00.000Z&limit=50
```

### Response

Status: `200 OK`

```json
{
  "success": true,
  "data": {
    "messages": [
      {
        "id": "message-uuid",
        "conversationId": "conversation-uuid",
        "sender": {
          "id": "user-uuid",
          "username": "john",
          "displayName": "John",
          "avatarUrl": null
        },
        "content": "Hello!",
        "createdAt": "2026-12-09T10:00:00.000Z"
      }
    ],
    "nextCursor": "2026-12-09T10:00:00.000Z"
  }
}
```

`nextCursor` is:

- The oldest returned message's `createdAt` when the number of returned
  messages equals `limit`.
- `null` when fewer than `limit` messages are returned.

Pass `nextCursor` as `before` to request the next page.

### Errors

| Status | Meaning |
|---:|---|
| `400 Bad Request` | Invalid conversation UUID, datetime, or limit. |
| `404 Not Found` | Conversation does not exist or the user is not a member. |

## 4. Send a message

```http
POST /api/v1/conversations/:conversationId/messages
```

Sends a message to a conversation.

### Request

| Parameter | Location | Required | Constraints |
|---|---|---:|---|
| `conversationId` | path | Yes | Valid UUID. |

```json
{
  "content": "Hello!",
  "clientMessageId": "client-message-uuid"
}
```

| Field | Type | Required | Constraints |
|---|---|---:|---|
| `content` | string | Yes | Trimmed, 1–10,000 characters. |
| `clientMessageId` | string | No | Valid UUID. Used to prevent duplicate messages on retries. |

When the same sender reuses `clientMessageId`, the existing message is
returned instead of creating a duplicate.

### Response

Status: `201 Created`

```json
{
  "success": true,
  "data": {
    "message": {
      "id": "message-uuid",
      "conversationId": "conversation-uuid",
      "sender": {
        "id": "user-uuid",
        "username": "john",
        "displayName": "John",
        "avatarUrl": null
      },
      "content": "Hello!",
      "createdAt": "2026-12-09T10:00:00.000Z"
    }
  }
}
```

### Errors

| Status | Meaning |
|---:|---|
| `400 Bad Request` | Invalid conversation UUID, empty/oversized content, or invalid client message UUID. |
| `404 Not Found` | Conversation does not exist or the user is not a member. |

## Common errors

All endpoints use the standard error envelope:

```json
{
  "success": false,
  "error": {
    "message": "Error description"
  }
}
```

| Status | Meaning |
|---:|---|
| `400 Bad Request` | Request validation failed or the operation is invalid. |
| `401 Unauthorized` | Authentication is missing or invalid. |
| `403 Forbidden` | The authenticated user cannot perform the operation. |
| `404 Not Found` | Conversation or resource was not found. |
| `500 Internal Server Error` | Unexpected server or database error. |

## Notes

- Every endpoint requires authentication.
- Users can only access conversations they belong to.
- Users can only send messages to conversations they belong to.
- Direct conversations are unique per accepted-friend user pair.
- Message pagination uses `before` and `limit`.
- Messages are stored in PostgreSQL.
- Real-time delivery through WebSockets is not included in this phase.
