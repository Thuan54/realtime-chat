# Planned Notifications and Settings API

These contracts cover Notifications, User Settings, Profile Settings,
Privacy & Safety, Notifications Settings, and Appearance Settings.

## `GET /api/v1/notifications`

Lists notifications newest first.

### Request

Authentication is required.

| Parameter | Location | Required | Constraints |
|---|---|---:|---|
| `cursor` | query | No | Opaque cursor. |
| `limit` | query | No | Integer 1–100; defaults to 50. |
| `unreadOnly` | query | No | Boolean; defaults to `false`. |

### Success response

Status: `200 OK`

```json
{
  "success": true,
  "data": {
    "notifications": [
      {
        "id": "7522fa15-4646-4d24-afc4-2e57be2ee18c",
        "type": "friend_request",
        "title": "New friend request",
        "body": "friend_user sent you a friend request",
        "data": {
          "requestId": "149453e9-ea4a-4d17-9030-93e08a2e52f4"
        },
        "readAt": null,
        "createdAt": "2026-12-21T07:19:36.906Z"
      }
    ],
    "nextCursor": null
  }
}
```

## `PATCH /api/v1/notifications/:notificationId/read`

Marks one notification as read.

### Request

Authentication is required.

No request body is required.

### Success response

Status: `200 OK`

```json
{
  "success": true,
  "data": {
    "notification": {
      "id": "7522fa15-4646-4d24-afc4-2e57be2ee18c",
      "readAt": "2026-12-21T07:20:00.000Z"
    }
  }
}
```

## `POST /api/v1/notifications/read-all`

Marks all current-user notifications as read.

### Request

Authentication is required.

No request body is required.

### Success response

Status: `200 OK`

```json
{
  "success": true,
  "data": {
    "updatedCount": 3
  }
}
```

## `GET /api/v1/users/me/settings`

Returns all settings for the current user.

### Request

Authentication is required.

No request body or query parameters are required.

### Success response

Status: `200 OK`

```json
{
  "success": true,
  "data": {
    "settings": {
      "privacy": {
        "allowDirectMessagesFrom": "friends",
        "showOnlineStatus": true
      },
      "notifications": {
        "mentions": true,
        "friendRequests": true,
        "push": false
      },
      "appearance": {
        "theme": "dark",
        "compactMode": false
      }
    }
  }
}
```

## `PATCH /api/v1/users/me/settings/:section`

Updates one settings section.

### Request

Authentication is required.

| Parameter | Location | Required | Constraints |
|---|---|---:|---|
| `section` | path | Yes | One of `privacy`, `notifications`, or `appearance`. |

Example for privacy:

```json
{
  "allowDirectMessagesFrom": "friends",
  "showOnlineStatus": false
}
```

The body is a section-specific object. Unknown fields are rejected.

### Success response

Status: `200 OK`

```json
{
  "success": true,
  "data": {
    "settings": {
      "privacy": {
        "allowDirectMessagesFrom": "friends",
        "showOnlineStatus": false
      }
    }
  }
}
```

### Errors

| Status | Meaning |
|---|---|
| `400 Bad Request` | Invalid section or settings value. |

## `PATCH /api/v1/users/me/account`

Updates account settings such as email or password.

### Request

Authentication is required.

```json
{
  "email": "new@example.com",
  "currentPassword": "password123",
  "newPassword": "new-password123"
}
```

All fields are optional. `currentPassword` is required when changing email or
password. `newPassword` is 8–72 characters.

### Success response

Status: `200 OK`

```json
{
  "success": true,
  "data": {
    "user": {
      "id": "5cf95b3f-f443-4d2f-9fbe-3ccf083d7d14",
      "email": "new@example.com"
    }
  }
}
```

### Errors

| Status | Meaning |
|---|---|
| `400 Bad Request` | Invalid account field or missing current password. |
| `401 Unauthorized` | Current password is incorrect. |
| `409 Conflict` | Email is already registered. |
