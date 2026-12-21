# API Errors

## Authentication

Protected endpoints require the HTTP-only `session_id` cookie.

The server validates that the cookie:

- Exists and is a string
- Matches an active session
- Has not been revoked
- Has not expired
- Belongs to an active, non-deleted user

Missing or invalid authentication returns:

```json
{
  "success": false,
  "error": {
    "message": "Authentication required"
  }
}
```

Possible authentication messages include:

- `Authentication required`
- `Session expired or invalid`
- `User account not found`

## Standard error envelope

Operational errors use this shape:

```json
{
  "success": false,
  "error": {
    "message": "Error description"
  }
}
```

In development, `error.stack` may also be included for a server error.

## Status codes

| Status | Meaning |
|---:|---|
| `400 Bad Request` | Request validation failed or the operation is invalid. |
| `401 Unauthorized` | Authentication is missing or invalid. |
| `403 Forbidden` | Authenticated user is not allowed to perform the operation. |
| `404 Not Found` | Route, resource, or accessible relationship was not found. |
| `409 Conflict` | Resource state conflicts with the requested operation. |
| `500 Internal Server Error` | Unexpected server or database error. |
| `503 Service Unavailable` | Health check reports the database unavailable. |

## Route not found

An unknown route returns `404 Not Found`:

```json
{
  "success": false,
  "error": {
    "message": "Route not found: GET /api/v1/unknown"
  }
}
```

## Unexpected server errors

An unexpected non-operational error returns `500` with a generic message:

```json
{
  "success": false,
  "error": {
    "message": "Internal server error"
  }
}
```
