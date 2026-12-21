# Planned Search, Messages, and Moderation API

These contracts cover Search, Edit Message, and moderation behavior.

## `GET /api/v1/search`

Searches messages, users, and communities.

### Request

Authentication is required.

| Parameter | Location | Required | Constraints |
|---|---|---:|---|
| `q` | query | Yes | Trimmed, 2–100 characters. |
| `type` | query | No | One of `messages`, `users`, `communities`, or `all`; defaults to `all`. |
| `cursor` | query | No | Opaque cursor. |
| `limit` | query | No | Integer 1–100; defaults to 20. |

Example:

```http
GET /api/v1/search?q=hello&type=messages&limit=20
```

### Success response

Status: `200 OK`

```json
{
  "success": true,
  "data": {
    "results": {
      "messages": [
        {
          "id": "1f7c040c-0fbe-44d5-b97a-6e8d7a2177f0",
          "content": "Hello",
          "conversationId": "d2eb02c9-7eba-4b28-95ca-31f0ea694859",
          "createdAt": "2026-12-21T07:19:36.906Z"
        }
      ],
      "users": [],
      "communities": []
    },
    "nextCursor": null
  }
}
```

Results are restricted to resources the current user can access.

### Errors

| Status | Meaning |
|---|---|
| `400 Bad Request` | Invalid query, type, or pagination value. |

## `PATCH /api/v1/messages/:messageId`

Edits a message created by the current user.

### Request

Authentication is required.

```json
{
  "content": "Edited message"
}
```

| Field | Type | Required | Constraints |
|---|---|---:|---|
| `content` | string | Yes | Trimmed, 1–10,000 characters. |

### Success response

Status: `200 OK`

```json
{
  "success": true,
  "data": {
    "message": {
      "id": "1f7c040c-0fbe-44d5-b97a-6e8d7a2177f0",
      "content": "Edited message",
      "editedAt": "2026-12-21T07:20:00.000Z"
    }
  }
}
```

### Errors

| Status | Meaning |
|---|---|
| `403 Forbidden` | Current user did not create the message. |
| `404 Not Found` | Message does not exist or is inaccessible. |

## `DELETE /api/v1/messages/:messageId`

Deletes a message. This is a moderation-compatible contract for user or
administrator deletion.

### Request

Authentication is required.

No request body is required.

### Success response

Status: `200 OK`

```json
{
  "success": true,
  "message": "Message deleted"
}
```

### Errors

| Status | Meaning |
|---|---|
| `403 Forbidden` | Current user cannot delete the message. |
| `404 Not Found` | Message does not exist or is inaccessible. |

## `POST /api/v1/moderation/reports`

Reports abusive content.

### Request

Authentication is required.

```json
{
  "targetType": "message",
  "targetId": "1f7c040c-0fbe-44d5-b97a-6e8d7a2177f0",
  "reason": "spam",
  "details": "Repeated unsolicited advertisement"
}
```

| Field | Type | Required | Constraints |
|---|---|---:|---|
| `targetType` | string | Yes | One of `message`, `user`, or `community`. |
| `targetId` | string | Yes | Valid UUID. |
| `reason` | string | Yes | One of `spam`, `harassment`, `hate`, `inappropriate`, or `other`. |
| `details` | string | No | Maximum 1000 characters. |

### Success response

Status: `201 Created`

```json
{
  "success": true,
  "data": {
    "report": {
      "id": "8fb8099f-ae5d-4504-a047-a1395b8f2d8d",
      "createdAt": "2026-12-21T07:19:36.906Z"
    }
  }
}
```

### Errors

| Status | Meaning |
|---|---|
| `400 Bad Request` | Invalid target, reason, or details. |
| `404 Not Found` | Target does not exist or is inaccessible. |
