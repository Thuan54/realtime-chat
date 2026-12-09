# Direct Messages API

## Overview

Direct Messages allow authenticated users to communicate privately.

Phase 1 uses REST APIs.

Real-time communication will be implemented in a later phase.

## Base URL

All endpoints use the existing API base URL.

Example:

/api/v1

## Authentication

All endpoints require authentication.

The authenticated user is identified through the existing
authentication middleware and session.

## 1. Conversations

### GET /conversations

Get all conversations belonging to the authenticated user.

Response:

{
  "success": true,
  "data": {
    "conversations": [
      {
        "id": "conversation-uuid",
        "type": "direct",
        "participant": {
          "id": "user-uuid",
          "username": "john",
          "displayName": "John",
          "avatarUrl": null,
          "status": "online"
        },
        "lastMessage": {
          "id": "message-uuid",
          "content": "Hello!",
          "senderId": "user-uuid",
          "createdAt": "2026-12-09T08:00:00Z"
        },
        "updatedAt": "2026-12-09T08:00:00Z"
      }
    ]
  }
}

### POST /conversations

Create a direct conversation or retrieve an existing
conversation between the authenticated user and recipient.

Request:

{
  "recipientId": "user-uuid"
}

Response:

{
  "success": true,
  "data": {
    "conversation": {
      "id": "conversation-uuid",
      "type": "direct",
      "participant": {
        "id": "user-uuid",
        "username": "john",
        "displayName": "John",
        "avatarUrl": null,
        "status": "online"
      },
      "lastMessage": null,
      "updatedAt": "2026-12-09T08:00:00Z"
    }
  }
}

### GET /conversations/:conversationId

Get conversation details.

Response:

{
  "success": true,
  "data": {
    "conversation": {}
  }
}

## 2. Messages

### GET /conversations/:conversationId/messages

Get messages belonging to a conversation.

Response:

{
  "success": true,
  "data": {
    "messages": [
      {
        "id": "message-uuid",
        "conversationId": "conversation-uuid",
        "senderId": "user-uuid",
        "clientMessageId": null,
        "content": "Hello!",
        "createdAt": "2026-12-09T08:00:00Z",
        "sender": {
          "id": "user-uuid",
          "username": "john",
          "displayName": "John",
          "avatarUrl": null
        }
      }
    ]
  }
}

### POST /conversations/:conversationId/messages

Send a message.

Request:

{
  "clientMessageId": "uuid",
  "content": "Hello!"
}

Response:

{
  "success": true,
  "data": {
    "message": {
      "id": "message-uuid",
      "conversationId": "conversation-uuid",
      "senderId": "user-uuid",
      "clientMessageId": "uuid",
      "content": "Hello!",
      "createdAt": "2026-12-09T08:00:00Z",
      "sender": {
        "id": "user-uuid",
        "username": "john",
        "displayName": "John",
        "avatarUrl": null
      }
    }
  }
}

## 3. Error responses

All endpoints should follow the existing API error response format.

Examples:

- 400: Invalid request.
- 401: Authentication required.
- 403: User is not a conversation member.
- 404: Conversation or recipient not found.
- 500: Internal server error.

## 4. Phase 1 limitations

The following features are intentionally excluded:

- WebSocket communication.
- Typing indicators.
- Read receipts.
- Message reactions.
- Message editing.
- Message deletion.
- File attachments.
- Group conversations.
- Message pagination.

## 5. Future improvements

- Cursor-based message pagination.
- Real-time message delivery.
- Online presence synchronization.
- Message delivery status.
- Group conversations.
