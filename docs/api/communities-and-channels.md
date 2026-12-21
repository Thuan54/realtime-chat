# Planned Communities and Channels API

These contracts cover Community, Text Channel, Create Community, Community
Settings, Member Management, and Invite Management pages.

## Shared community types

```ts
interface Community {
  id: string;
  name: string;
  description: string | null;
  iconUrl: string | null;
  ownerId: string;
  createdAt: string;
}

interface Channel {
  id: string;
  communityId: string;
  name: string;
  topic: string | null;
  position: number;
  createdAt: string;
}
```

## `POST /api/v1/communities`

Creates a community and adds the current user as owner.

### Request

Authentication is required.

```json
{
  "name": "My Community",
  "description": "A place for friends",
  "iconUrl": null
}
```

| Field | Type | Required | Constraints |
|---|---|---:|---|
| `name` | string | Yes | Trimmed, 2–100 characters. |
| `description` | string/null | No | Maximum 500 characters. |
| `iconUrl` | string/null | No | Valid URL, maximum 2048 characters. |

### Success response

Status: `201 Created`

```json
{
  "success": true,
  "data": {
    "community": {
      "id": "b55c8e8d-68cf-45ba-9f98-cbd3e8da31bf",
      "name": "My Community",
      "description": "A place for friends",
      "iconUrl": null,
      "ownerId": "5cf95b3f-f443-4d2f-9fbe-3ccf083d7d14",
      "createdAt": "2026-12-21T07:19:36.906Z"
    }
  }
}
```

## `GET /api/v1/communities/:communityId`

Returns community details and the current user's membership.

### Request

Authentication is required.

| Parameter | Location | Required | Constraints |
|---|---|---:|---|
| `communityId` | path | Yes | Valid UUID. |

### Success response

Status: `200 OK`

```json
{
  "success": true,
  "data": {
    "community": {
      "id": "b55c8e8d-68cf-45ba-9f98-cbd3e8da31bf",
      "name": "My Community",
      "description": "A place for friends",
      "iconUrl": null,
      "ownerId": "5cf95b3f-f443-4d2f-9fbe-3ccf083d7d14",
      "createdAt": "2026-12-21T07:19:36.906Z"
    },
    "membership": {
      "role": "owner",
      "joinedAt": "2026-12-21T07:19:36.906Z"
    }
  }
}
```

### Errors

| Status | Meaning |
|---|---|
| `403 Forbidden` | Current user is not a member. |
| `404 Not Found` | Community does not exist. |

## `PATCH /api/v1/communities/:communityId`

Updates community settings.

### Request

Authentication and community administrator permission are required.

```json
{
  "name": "Updated Community",
  "description": "Updated description",
  "iconUrl": null
}
```

All fields are optional. The same constraints as community creation apply.

### Success response

Status: `200 OK`

```json
{
  "success": true,
  "data": {
    "community": {
      "id": "b55c8e8d-68cf-45ba-9f98-cbd3e8da31bf",
      "name": "Updated Community",
      "description": "Updated description",
      "iconUrl": null,
      "ownerId": "5cf95b3f-f443-4d2f-9fbe-3ccf083d7d14",
      "createdAt": "2026-12-21T07:19:36.906Z"
    }
  }
}
```

### Errors

| Status | Meaning |
|---|---|
| `403 Forbidden` | Current user cannot manage community settings. |
| `404 Not Found` | Community does not exist. |

## `GET /api/v1/communities/:communityId/channels`

Lists channels in a community.

### Request

Authentication and community membership are required.

| Parameter | Location | Required | Constraints |
|---|---|---:|---|
| `communityId` | path | Yes | Valid UUID. |

### Success response

Status: `200 OK`

```json
{
  "success": true,
  "data": {
    "channels": [
      {
        "id": "7a6fd283-b6d1-45af-a7ea-f51744c4abfd",
        "communityId": "b55c8e8d-68cf-45ba-9f98-cbd3e8da31bf",
        "name": "general",
        "topic": "General discussion",
        "position": 0,
        "createdAt": "2026-12-21T07:19:36.906Z"
      }
    ]
  }
}
```

## `POST /api/v1/communities/:communityId/channels`

Creates a text channel.

### Request

Authentication and channel-management permission are required.

```json
{
  "name": "general",
  "topic": "General discussion"
}
```

| Field | Type | Required | Constraints |
|---|---|---:|---|
| `name` | string | Yes | Trimmed, 1–100 characters, unique within the community. |
| `topic` | string/null | No | Maximum 500 characters. |

### Success response

Status: `201 Created`

```json
{
  "success": true,
  "data": {
    "channel": {
      "id": "7a6fd283-b6d1-45af-a7ea-f51744c4abfd",
      "communityId": "b55c8e8d-68cf-45ba-9f98-cbd3e8da31bf",
      "name": "general",
      "topic": "General discussion",
      "position": 0,
      "createdAt": "2026-12-21T07:19:36.906Z"
    }
  }
}
```

### Errors

| Status | Meaning |
|---|---|
| `409 Conflict` | Channel name already exists in the community. |

## `GET /api/v1/communities/:communityId/members`

Lists community members.

### Request

Authentication and membership are required.

| Parameter | Location | Required | Constraints |
|---|---|---:|---|
| `communityId` | path | Yes | Valid UUID. |
| `cursor` | query | No | Opaque cursor. |
| `limit` | query | No | Integer 1–100; defaults to 50. |

### Success response

Status: `200 OK`

```json
{
  "success": true,
  "data": {
    "members": [
      {
        "user": {
          "id": "a7656f95-47d2-4ec3-95ee-7256d595b617",
          "username": "friend_user",
          "displayName": "Friend User",
          "avatarUrl": null
        },
        "role": "member",
        "joinedAt": "2026-12-21T07:19:36.906Z"
      }
    ],
    "nextCursor": null
  }
}
```

## `PATCH /api/v1/communities/:communityId/members/:userId`

Changes a member's role.

### Request

Authentication and member-management permission are required.

```json
{
  "role": "moderator"
}
```

| Field | Type | Required | Constraints |
|---|---|---:|---|
| `role` | string | Yes | One of `member`, `moderator`, or `admin`. |

### Success response

Status: `200 OK`

```json
{
  "success": true,
  "data": {
    "member": {
      "userId": "a7656f95-47d2-4ec3-95ee-7256d595b617",
      "role": "moderator"
    }
  }
}
```

## `DELETE /api/v1/communities/:communityId/members/:userId`

Removes a member from a community.

### Request

Authentication and member-management permission are required.

No request body is required.

### Success response

Status: `200 OK`

```json
{
  "success": true,
  "message": "Member removed"
}
```

## `POST /api/v1/communities/:communityId/invites`

Creates an invitation.

### Request

Authentication and invite-management permission are required.

```json
{
  "maxUses": 10,
  "expiresAt": "2026-12-28T07:19:36.906Z"
}
```

| Field | Type | Required | Constraints |
|---|---|---:|---|
| `maxUses` | integer/null | No | 1–1000; `null` means unlimited. |
| `expiresAt` | string/null | No | Future ISO 8601 datetime; `null` means no expiration. |

### Success response

Status: `201 Created`

```json
{
  "success": true,
  "data": {
    "invite": {
      "code": "ABC123",
      "maxUses": 10,
      "uses": 0,
      "expiresAt": "2026-12-28T07:19:36.906Z",
      "createdAt": "2026-12-21T07:19:36.906Z"
    }
  }
}
```

## `GET /api/v1/communities/:communityId/invites`

Lists active invitations.

### Request

Authentication and invite-management permission are required.

No request body or query parameters are required.

### Success response

Status: `200 OK`

```json
{
  "success": true,
  "data": {
    "invites": [
      {
        "code": "ABC123",
        "maxUses": 10,
        "uses": 0,
        "expiresAt": "2026-12-28T07:19:36.906Z",
        "createdAt": "2026-12-21T07:19:36.906Z"
      }
    ]
  }
}
```

## `DELETE /api/v1/communities/:communityId/invites/:code`

Revokes an invitation.

### Request

Authentication and invite-management permission are required.

No request body is required.

### Success response

Status: `200 OK`

```json
{
  "success": true,
  "message": "Invite revoked"
}
```
