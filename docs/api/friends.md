# Friends API

Every endpoint in this document requires authentication via the HTTP-only
`session_id` cookie.

## Shared types

```ts
interface Friend {
  id: string;
  username: string;
  displayName: string | null;
  avatarUrl: string | null;
  bio: string | null;
  friendshipId: string;
  friendsSince: string; // ISO 8601 timestamp
}

interface FriendRequest {
  id: string;
  user: {
    id: string;
    username: string;
    displayName: string | null;
    avatarUrl: string | null;
  };
  createdAt: string; // ISO 8601 timestamp
}
```

---

## `GET /api/v1/friends`

Lists accepted friends ordered by username.

### Request

No request body or query parameters are required.

### Success response

Status: `200 OK`

```json
{
  "success": true,
  "data": {
    "friends": [
      {
        "id": "a7656f95-47d2-4ec3-95ee-7256d595b617",
        "username": "friend_user",
        "displayName": "Friend User",
        "avatarUrl": null,
        "bio": "Hello",
        "friendshipId": "149453e9-ea4a-4d17-9030-93e08a2e52f4",
        "friendsSince": "2026-12-21T07:19:36.906Z"
      }
    ]
  }
}
```

---

## `GET /api/v1/friends/search`

Searches active users by username or display name.

### Request

| Parameter | Location | Required | Constraints |
|---|---|---:|---|
| `q` | query | Yes | Trimmed string, 2–30 characters. |

Example:

```http
GET /api/v1/friends/search?q=friend
```

The current user is excluded. Results are ordered by username and capped at 20.

### Success response

Status: `200 OK`

```json
{
  "success": true,
  "data": {
    "users": [
      {
        "id": "a7656f95-47d2-4ec3-95ee-7256d595b617",
        "username": "friend_user",
        "displayName": "Friend User",
        "avatarUrl": null,
        "bio": "Hello"
      }
    ]
  }
}
```

### Errors

| Status | Meaning |
|---:|---|
| `400 Bad Request` | Missing query or query outside the 2–30 character range. |

---

## `POST /api/v1/friends/requests`

Sends a friend request.

### Request

```json
{
  "userId": "a7656f95-47d2-4ec3-95ee-7256d595b617"
}
```

| Field | Type | Required | Constraints |
|---|---|---:|---|
| `userId` | string | Yes | Valid UUID of the target user. |

### Success response

Status: `201 Created`

```json
{
  "success": true,
  "data": {
    "request": {
      "id": "149453e9-ea4a-4d17-9030-93e08a2e52f4",
      "createdAt": "2026-12-21T07:19:36.906Z"
    }
  },
  "message": "Friend request sent successfully"
}
```

### Errors

| Status | Meaning |
|---:|---|
| `400 Bad Request` | Invalid target UUID or target is the current user. |
| `404 Not Found` | Target user does not exist or is inactive/deleted. |
| `409 Conflict` | Users are already friends or a pending request already exists. |

---

## `GET /api/v1/friends/requests/incoming`

Lists pending requests received by the current user.

### Request

No request body or query parameters are required.

### Success response

Status: `200 OK`

```json
{
  "success": true,
  "data": {
    "requests": [
      {
        "id": "149453e9-ea4a-4d17-9030-93e08a2e52f4",
        "user": {
          "id": "a7656f95-47d2-4ec3-95ee-7256d595b617",
          "username": "friend_user",
          "displayName": "Friend User",
          "avatarUrl": null
        },
        "createdAt": "2026-12-21T07:19:36.906Z"
      }
    ]
  }
}
```

---

## `GET /api/v1/friends/requests/outgoing`

Lists pending requests sent by the current user.

### Request

No request body or query parameters are required.

### Success response

Status: `200 OK`

```json
{
  "success": true,
  "data": {
    "requests": [
      {
        "id": "149453e9-ea4a-4d17-9030-93e08a2e52f4",
        "user": {
          "id": "a7656f95-47d2-4ec3-95ee-7256d595b617",
          "username": "friend_user",
          "displayName": "Friend User",
          "avatarUrl": null
        },
        "createdAt": "2026-12-21T07:19:36.906Z"
      }
    ]
  }
}
```

---

## `PATCH /api/v1/friends/requests/:requestId/accept`

Accepts an incoming pending request.

### Request

| Parameter | Location | Required | Constraints |
|---|---|---:|---|
| `requestId` | path | Yes | Valid UUID. |

No request body is required.

### Success response

Status: `200 OK`

```json
{
  "success": true,
  "message": "Friend request accepted successfully"
}
```

### Errors

| Status | Meaning |
|---:|---|
| `400 Bad Request` | Invalid request UUID. |
| `404 Not Found` | Request does not exist, is not addressed to the current user, or is already processed. |

---

## `PATCH /api/v1/friends/requests/:requestId/reject`

Rejects an incoming pending request.

### Request

| Parameter | Location | Required | Constraints |
|---|---|---:|---|
| `requestId` | path | Yes | Valid UUID. |

No request body is required.

### Success response

Status: `200 OK`

```json
{
  "success": true,
  "message": "Friend request rejected successfully"
}
```

### Errors

| Status | Meaning |
|---:|---|
| `400 Bad Request` | Invalid request UUID. |
| `404 Not Found` | Request does not exist, is not addressed to the current user, or is already processed. |

---

## `DELETE /api/v1/friends/:friendId`

Removes an accepted friendship.

### Request

| Parameter | Location | Required | Constraints |
|---|---|---:|---|
| `friendId` | path | Yes | Valid UUID and not the current user's ID. |

No request body is required.

### Success response

Status: `200 OK`

```json
{
  "success": true,
  "message": "Friend removed successfully"
}
```

### Errors

| Status | Meaning |
|---:|---|
| `400 Bad Request` | Invalid friend UUID or the current user's ID. |
| `404 Not Found` | Accepted friendship does not exist. |
