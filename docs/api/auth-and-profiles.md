# Planned Authentication and Profiles API

These endpoints are proposed additions for the Forgot Password and User Profile
pages.

## `POST /api/v1/auth/forgot-password`

Starts a password reset flow. Always returns a generic success response so the
caller cannot determine whether an email address is registered.

### Request

No authentication is required.

```json
{
  "email": "user@example.com"
}
```

| Field | Type | Required | Constraints |
|---|---|---:|---|
| `email` | string | Yes | Valid email, trimmed, maximum 255 characters. |

### Success response

Status: `202 Accepted`

```json
{
  "success": true,
  "message": "If an account exists, password reset instructions have been sent"
}
```

### Errors

| Status | Meaning |
|---:|---|
| `400 Bad Request` | Invalid email. |
| `429 Too Many Requests` | Reset requests exceed the rate limit. |

## `POST /api/v1/auth/reset-password`

Completes the reset flow using a one-time token. This endpoint is required by
the forgot-password flow but is not a separate page in the plan.

### Request

No authentication is required.

```json
{
  "token": "one-time-reset-token",
  "password": "new-password123"
}
```

| Field | Type | Required | Constraints |
|---|---|---:|---|
| `token` | string | Yes | Non-empty one-time reset token. |
| `password` | string | Yes | 8–72 characters. |

### Success response

Status: `200 OK`

```json
{
  "success": true,
  "message": "Password reset successfully"
}
```

### Errors

| Status | Meaning |
|---:|---|
| `400 Bad Request` | Invalid password or malformed token. |
| `401 Unauthorized` | Token is expired, revoked, or already used. |

## `GET /api/v1/users/:userId`

Returns a public user profile.

### Request

Authentication is required.

| Parameter | Location | Required | Constraints |
|---|---|---:|---|
| `userId` | path | Yes | Valid UUID. |

No request body or query parameters are required.

### Success response

Status: `200 OK`

```json
{
  "success": true,
  "data": {
    "user": {
      "id": "a7656f95-47d2-4ec3-95ee-7256d595b617",
      "username": "friend_user",
      "displayName": "Friend User",
      "avatarUrl": null,
      "bio": "Hello",
      "createdAt": "2026-12-21T07:19:36.906Z",
      "relationship": "friend"
    }
  }
}
```

`relationship` is one of `self`, `friend`, `incoming-request`,
`outgoing-request`, `blocked`, or `none`.

### Errors

| Status | Meaning |
|---|---|
| `404 Not Found` | User does not exist or is unavailable. |

## `PATCH /api/v1/users/me/profile`

Updates the current user's profile. This contract is used by Profile Settings.

### Request

Authentication is required.

```json
{
  "displayName": "New Name",
  "avatarUrl": "https://cdn.example.com/avatar.png",
  "bio": "Hello"
}
```

All fields are optional. A field set to `null` clears it.

| Field | Type | Required | Constraints |
|---|---|---:|---|
| `displayName` | string/null | No | 1–50 characters. |
| `avatarUrl` | string/null | No | Valid URL, maximum 2048 characters. |
| `bio` | string/null | No | Maximum 500 characters. |

### Success response

Status: `200 OK`

```json
{
  "success": true,
  "data": {
    "user": {
      "id": "5cf95b3f-f443-4d2f-9fbe-3ccf083d7d14",
      "username": "new_user",
      "displayName": "New Name",
      "avatarUrl": "https://cdn.example.com/avatar.png",
      "bio": "Hello"
    }
  }
}
```

### Errors

| Status | Meaning |
|---|---|
| `400 Bad Request` | Invalid or oversized field. |
