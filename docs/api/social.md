# Planned Social and Message Requests API

These contracts cover Message Requests and Blocked Users.

## `GET /api/v1/message-requests`

Lists incoming message requests.

### Request

Authentication is required.

| Parameter | Location | Required | Constraints |
|---|---|---:|---|
| `cursor` | query | No | Opaque cursor. |
| `limit` | query | No | Integer 1–100; defaults to 50. |

### Success response

Status: `200 OK`

```json
{
  "success": true,
  "data": {
    "requests": [
      {
        "id": "8fd44728-9eb6-4dd7-ad7a-67a25bda63d1",
        "sender": {
          "id": "a7656f95-47d2-4ec3-95ee-7256d595b617",
          "username": "sender_user",
          "displayName": "Sender User",
          "avatarUrl": null
        },
        "preview": "Hello",
        "createdAt": "2026-12-21T07:19:36.906Z"
      }
    ],
    "nextCursor": null
  }
}
```

## `POST /api/v1/message-requests/:requestId/accept`

Accepts a request and creates or returns the direct conversation.

### Request

Authentication is required.

No request body is required.

### Success response

Status: `200 OK`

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
|---|---|
| `404 Not Found` | Request does not exist or is not addressed to the current user. |

## `POST /api/v1/message-requests/:requestId/reject`

Rejects a message request.

### Request

Authentication is required.

No request body is required.

### Success response

Status: `200 OK`

```json
{
  "success": true,
  "message": "Message request rejected"
}
```

## `GET /api/v1/blocked-users`

Lists users blocked by the current user.

### Request

Authentication is required.

No request body or query parameters are required.

### Success response

Status: `200 OK`

```json
{
  "success": true,
  "data": {
    "users": [
      {
        "id": "a7656f95-47d2-4ec3-95ee-7256d595b617",
        "username": "blocked_user",
        "displayName": "Blocked User",
        "avatarUrl": null,
        "blockedAt": "2026-12-21T07:19:36.906Z"
      }
    ]
  }
}
```

## `POST /api/v1/blocked-users`

Blocks a user.

### Request

Authentication is required.

```json
{
  "userId": "a7656f95-47d2-4ec3-95ee-7256d595b617"
}
```

| Field | Type | Required | Constraints |
|---|---|---:|---|
| `userId` | string | Yes | Valid UUID and not the current user's ID. |

### Success response

Status: `201 Created`

```json
{
  "success": true,
  "data": {
    "block": {
      "userId": "a7656f95-47d2-4ec3-95ee-7256d595b617",
      "blockedAt": "2026-12-21T07:19:36.906Z"
    }
  }
}
```

### Errors

| Status | Meaning |
|---|---|
| `400 Bad Request` | Invalid user UUID or target is the current user. |
| `404 Not Found` | Target user does not exist. |
| `409 Conflict` | User is already blocked. |

## `DELETE /api/v1/blocked-users/:userId`

Unblocks a user.

### Request

Authentication is required.

No request body is required.

### Success response

Status: `200 OK`

```json
{
  "success": true,
  "message": "User unblocked"
}
```

### Errors

| Status | Meaning |
|---|---|
| `404 Not Found` | Block does not exist. |
