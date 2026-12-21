# Health API

## `GET /api/v1/health`

Checks API and database availability. This endpoint is public.

### Request

No request body, query parameters, or authentication are required.

### Success response

Status: `200 OK`

```json
{
  "success": true,
  "data": {
    "status": "healthy",
    "services": {
      "api": "healthy",
      "database": "healthy"
    },
    "timestamp": "2026-12-21T07:19:36.906Z"
  }
}
```

### Unhealthy response

Status: `503 Service Unavailable`

```json
{
  "success": false,
  "data": {
    "status": "unhealthy",
    "services": {
      "api": "healthy",
      "database": "unhealthy"
    },
    "timestamp": "2026-12-21T07:19:36.906Z"
  }
}
```

The `api` service is reported as healthy whenever this route can respond.
