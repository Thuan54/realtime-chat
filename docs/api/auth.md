# Authentication API

Authentication is cookie-based. Login and registration create an HTTP-only
`session_id` cookie. Protected endpoints read that cookie; clients do not
send a bearer token.

## Shared user object

The `user` object returned by authentication endpoints has this shape:

```ts
{
  id: string;             // UUID
  email: string;
  username: string;
  displayName: string | null;
  avatarUrl: string | null;
  bio: string | null;
  createdAt: string;      // ISO 8601 timestamp
}
```

---

## `POST /api/v1/auth/register`

Creates an account and starts a session.

### Request

No authentication is required.

```json
{
  "email": "user@example.com",
  "username": "new_user",
  "password": "password123"
}
```

| Field | Type | Required | Constraints |
|---|---|---:|---|
| `email` | string | Yes | Valid email, trimmed, maximum 255 characters. Stored lowercase. |
| `username` | string | Yes | Trimmed, 3–30 characters. |
| `password` | string | Yes | 8–72 characters. |

The response sets:

```http
Set-Cookie: session_id=<token>; HttpOnly; Path=/; SameSite=Lax
```

The cookie is `Secure` and uses `SameSite=None` in production. Registration
creates a non-persistent session.

### Success response

Status: `201 Created`

```json
{
  "success": true,
  "data": {
    "user": {
      "id": "5cf95b3f-f443-4d2f-9fbe-3ccf083d7d14",
      "email": "user@example.com",
      "username": "new_user",
      "displayName": "new_user",
      "avatarUrl": null,
      "bio": null,
      "createdAt": "2026-12-21T07:19:36.906Z"
    }
  },
  "message": "Account created successfully"
}
```

### Errors

| Status | Meaning |
|---:|---|
| `400 Bad Request` | First validation error, such as an invalid email or short password. |
| `409 Conflict` | Email or username is already registered. |
| `500 Internal Server Error` | Unexpected server/database error. |

---

## `POST /api/v1/auth/login`

Authenticates a user and starts a session.

### Request

No authentication is required.

```json
{
  "email": "user@example.com",
  "password": "password123",
  "rememberMe": true
}
```

| Field | Type | Required | Constraints |
|---|---|---:|---|
| `email` | string | Yes | Valid email, trimmed, maximum 255 characters. Stored lowercase. |
| `password` | string | Yes | Minimum 1 character. |
| `rememberMe` | boolean | No | Defaults to `false`. When `true`, the session cookie receives a longer expiration. |

The response sets the `session_id` cookie with the same cookie attributes as
registration. A remembered session has `Max-Age` set to 30 days; a normal
session has `Max-Age` omitted and lasts for 24 hours on the server.

### Success response

Status: `200 OK`

```json
{
  "success": true,
  "data": {
    "user": {
      "id": "5cf95b3f-f443-4d2f-9fbe-3ccf083d7d14",
      "email": "user@example.com",
      "username": "new_user",
      "displayName": "new_user",
      "avatarUrl": null,
      "bio": null,
      "createdAt": "2026-12-21T07:19:36.906Z"
    }
  },
  "message": "Login successful"
}
```

### Errors

| Status | Meaning |
|---:|---|
| `400 Bad Request` | First request validation error. |
| `401 Unauthorized` | Invalid email or password. |
| `500 Internal Server Error` | Unexpected server/database error. |

---

## `GET /api/v1/auth/me`

Returns the user associated with the current session.

### Request

Authentication is required. Send the `session_id` cookie.

No request body or query parameters are required.

### Success response

Status: `200 OK`

```json
{
  "success": true,
  "data": {
    "user": {
      "id": "5cf95b3f-f443-4d2f-9fbe-3ccf083d7d14",
      "email": "user@example.com",
      "username": "new_user",
      "displayName": "new_user",
      "avatarUrl": null,
      "bio": null,
      "createdAt": "2026-12-21T07:19:36.906Z"
    }
  }
}
```

### Errors

| Status | Meaning |
|---:|---|
| `401 Unauthorized` | Missing, expired, invalid, or revoked session; or the user account is unavailable. |
| `500 Internal Server Error` | Unexpected server/database error. |

---

## `POST /api/v1/auth/logout`

Revokes the current session and clears the `session_id` cookie.

### Request

Authentication is required. Send the `session_id` cookie.

No request body is required.

### Success response

Status: `200 OK`

```json
{
  "success": true,
  "message": "Logout successful"
}
```

The response clears the session cookie.

### Errors

| Status | Meaning |
|---:|---|
| `401 Unauthorized` | Missing, expired, invalid, or revoked session. |
| `500 Internal Server Error` | Unexpected server/database error. |
