# Direct Messages API

All endpoints require authentication.

Authentication uses the existing session cookie.

Base path: `/api/conversations`

## 1. Get Conversations

GET `/conversations`

Returns the authenticated user's direct conversations.

### Response

Status: 200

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

## 2. Create Conversation

POST `/conversations`

Creates a direct conversation or returns an existing one.

Only accepted friends can create conversations.

### Request

{
  "userId": "user-uuid"
}

### Response

Status: 201

{
  "success": true,
  "data": {
    "conversation": {
      "id": "conversation-uuid"
    }
  }
}

## 3. Get Messages

GET `/conversations/:conversationId/messages`

Returns messages in chronological order.

### Query parameters

- limit: Number of messages (default: 50, maximum: 100).
- before: ISO 8601 timestamp for pagination.

### Response

Status: 200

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
    "nextCursor": null
  }
}

## 4. Send Message

POST `/conversations/:conversationId/messages`

Sends a message.

### Request

{
  "content": "Hello!",
  "clientMessageId": "optional-uuid"
}

`clientMessageId` is optional and can be used to prevent duplicate
messages when retrying requests.

### Response

Status: 201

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

## Error responses

- 400: Invalid request data.
- 401: Authentication required.
- 403: Users are not accepted friends.
- 404: Conversation or resource not found.
- 500: Internal server error.

## Notes

- All endpoints require authentication.
- Users can only access conversations they belong to.
- Users can only send messages to conversations they belong to.
- Direct conversations are unique per user pair.
- Messages are stored in PostgreSQL.
- Real-time delivery through WebSockets will be implemented later.
