# Technical Architecture Overview

## Real-Time Communication Platform

**Document Type:** Technical Architecture & Development Specification\
**Project Status:** Starting from Scratch\
**Architecture Version:** 1.0\
**Development Strategy:** Three-Phase Incremental Development

This document defines the technology stack, system architecture, application structure, module boundaries, and development conventions for the project.

It serves as the technical reference for all development agents. Agents should follow these decisions consistently and must not independently introduce alternative frameworks, databases, or architectural patterns.

---

# 1\. Architecture Decisions

## 1.1 Confirmed Technology Stack

| Layer | Technology | Responsibility |
| --- | --- | --- |
| Frontend | React + Vite | User interface |
| Language | TypeScript | Frontend and backend development |
| Styling | Plain CSS | Application styling |
| UI Components | shadcn/ui | Reusable interface components |
| Backend | Node.js + Express | API and business logic |
| Backend Architecture | Modular Monolith | Independent feature modules |
| API | REST API | Client-server communication |
| Real-Time | Socket.IO | Real-time communication |
| Database | PostgreSQL | Persistent application data |
| Database Access | Raw SQL | Queries and database operations |
| Cache | Redis | Introduced in Phase 3 |
| File Storage | Cloudflare R2 | Images and attachments |
| Authentication | Access Token + Refresh Token | User authentication |
| Repository | Monorepo | Frontend and backend together |
| Package Manager | npm | Dependency management |
| Containerization | Docker + Docker Compose | Development and deployment |
| Testing | Integration Testing | API and system validation |

## 1.2 Architectural Direction

The application will use a **Modular Monolith Architecture**.

This means:

- One backend application.
- One frontend application.
- One PostgreSQL database.
- Clearly separated backend business modules.
- One Socket.IO server handling real-time communication.
- Shared infrastructure where appropriate.

Each module owns its business logic and exposes clearly defined interfaces to other modules.

Avoid microservices during the initial development stages.

---

# 2\. High-Level System Architecture

The system consists of five primary layers.

```text
                    CLIENT LAYER
                          |
              React + Vite + TypeScript
                          |
                 REST API / Socket.IO
                          |
                    BACKEND LAYER
                          |
                 Node.js + Express
                          |
                 MODULAR MONOLITH
                          |
     +--------------------+--------------------+
     |                    |                    |
 Authentication       User Module         Friends Module
     |                    |                    |
 Conversation Module   Message Module     Community Module
     |                    |                    |
     +--------------------+--------------------+
                          |
                  DATA ACCESS LAYER
                          |
                  PostgreSQL Database
                          |
                  EXTERNAL SERVICES
                          |
               +----------+----------+
               |                     |
          Cloudflare R2          Redis
          File Storage       (Phase 3)
```

### Communication Responsibilities

| Communication | Technology | Purpose |
| --- | --- | --- |
| Frontend → Backend | REST API | Authentication, CRUD, data retrieval |
| Frontend ↔ Backend | Socket.IO | Real-time messaging and events |
| Backend → Database | Raw SQL | Persistent data operations |
| Backend → Storage | Cloudflare R2 | Upload and retrieve files |
| Backend ↔ Cache | Redis | Caching and real-time coordination in Phase 3 |

**Important:** REST and Socket.IO should share authentication and authorization rules. Socket.IO is not a separate security boundary.

---

# 3\. Monorepo Structure

Use **npm Workspaces** to manage frontend and backend inside one repository.

Recommended structure:

```text
realtime-chat/
│
├── apps/
│   │
│   ├── web/                       # React frontend
│   │   ├── public/
│   │   └── src/
│   │       ├── app/
│   │       │   ├── router/
│   │       │   ├── providers/
│   │       │   └── layouts/
│   │       │
│   │       ├── components/
│   │       │   ├── ui/
│   │       │   └── common/
│   │       │
│   │       ├── features/
│   │       │   ├── auth/
│   │       │   ├── users/
│   │       │   ├── friends/
│   │       │   ├── conversations/
│   │       │   ├── messages/
│   │       │   ├── communities/
│   │       │   └── settings/
│   │       │
│   │       ├── hooks/
│   │       ├── lib/
│   │       ├── services/
│   │       │   ├── api/
│   │       │   └── socket/
│   │       │
│   │       ├── stores/
│   │       ├── styles/
│   │       ├── types/
│   │       └── main.tsx
│   │
│   └── api/                       # Express backend
│       └── src/
│           ├── config/
│           ├── database/
│           │   ├── migrations/
│           │   ├── seeds/
│           │   └── connection.ts
│           │
│           ├── modules/
│           │   ├── auth/
│           │   ├── users/
│           │   ├── friends/
│           │   ├── conversations/
│           │   ├── messages/
│           │   ├── notifications/
│           │   ├── communities/
│           │   └── uploads/
│           │
│           ├── middleware/
│           ├── shared/
│           ├── socket/
│           ├── utils/
│           ├── app.ts
│           └── server.ts
│
├── packages/
│   └── shared/                    # Shared TypeScript contracts
│       └── src/
│           ├── types/
│           ├── schemas/
│           └── constants/
│
├── infrastructure/
│   ├── docker/
│   └── scripts/
│
├── docs/
│   ├── architecture/
│   ├── database/
│   ├── api/
│   └── development/
│
├── docker-compose.yml
├── package.json
├── package-lock.json
├── tsconfig.base.json
├── .env.example
├── .gitignore
└── README.md
```

### Folder Responsibilities

| Directory | Responsibility |
| --- | --- |
| `apps/web` | Frontend application |
| `apps/api` | Backend application |
| `packages/shared` | Shared types and contracts |
| `infrastructure` | Docker and infrastructure configurations |
| `docs` | Technical documentation |
| `database/migrations` | Database schema migrations |

### Frontend Feature Structure

Each feature should encapsulate its own components, hooks, services, and types.

Example:

```text
features/messages/
├── components/
│   ├── MessageList.tsx
│   ├── MessageItem.tsx
│   ├── MessageInput.tsx
│   └── MessageHeader.tsx
│
├── hooks/
│   └── useMessages.ts
│
├── services/
│   └── messageService.ts
│
├── types/
│   └── message.types.ts
│
└── index.ts
```

Avoid placing all application components inside a single global components directory.

---

# 4\. Backend Module Architecture

The backend uses independent business modules.

Each module should follow this internal structure:

```text
modules/messages/
│
├── message.routes.ts
├── message.controller.ts
├── message.service.ts
├── message.repository.ts
├── message.validation.ts
├── message.types.ts
└── index.ts
```

### Layer Responsibilities

| Layer | Responsibility |
| --- | --- |
| Routes | Define HTTP endpoints |
| Controller | Handle HTTP requests and responses |
| Service | Implement business logic |
| Repository | Execute database queries |
| Validation | Validate incoming data |
| Types | Define module-specific TypeScript types |

### Backend Modules

| Module | Responsibility |
| --- | --- |
| Auth | Registration, login, logout, token management |
| Users | Profiles, avatars, user search |
| Friends | Friend requests and friend lists |
| Conversations | Direct conversation management |
| Messages | Sending, receiving, and retrieving messages |
| Uploads | File upload and storage |
| Notifications | Notification management |
| Communities | Servers, channels, members, roles |
| Moderation | Blocking, reporting, moderation |

---

- Version APIs using `/api/v1`.

---

# 5\. Real-Time Communication Architecture

**Technology: Socket.IO**

The application will maintain one persistent Socket.IO connection per authenticated client.

All real-time features will use this connection.

### 5.1 Connection Architecture

```text
              React Application
                     |
                Socket Client
                     |
                Socket.IO
                     |
              Authentication
                     |
               Event Router
                     |
          +----------+----------+
          |          |          |
       Messages   Presence   Notifications
          |          |          |
          +----------+----------+
                     |
                  Services
                     |
                 PostgreSQL
```

### 5.2 Event Naming Convention

Use consistent event names:

**Client → Server**

| Event | Purpose |
| --- | --- |
| `message:send` | Send a message |
| `message:read` | Mark messages as read |
| `typing:start` | Start typing indicator |
| `typing:stop` | Stop typing indicator |

**Server → Client**

| Event | Purpose |
| --- | --- |
| `message:new` | New message received |
| `message:updated` | Message updated |
| `message:deleted` | Message deleted |
| `message:read` | Read receipt updated |
| `user:online` | User online |
| `user:offline` | User offline |
| `typing:update` | Typing status updated |
| `notification:new` | New notification |

### 5.3 Room Architecture

Use Socket.IO rooms to organize communication.

Recommended room naming:

```text
user:{userId}
conversation:{conversationId}
community:{communityId}
channel:{channelId}
```

Examples:

- User-specific notifications go to `user:{userId}`.
- Conversation messages go to `conversation:{conversationId}`.
- Community events go to the relevant community room.

Room membership must always be validated by the backend.

### 5.4 Message Delivery Flow

```text
User A
  |
  | message:send
  v
Socket.IO Server
  |
  v
Validate User & Conversation
  |
  v
Message Service
  |
  v
PostgreSQL
  |
  v
Persist Message
  |
  v
Emit message:new
  |
  v
Conversation Room
  |
  v
User B receives message
```

**Important architectural rules:**

- PostgreSQL is the source of truth for messages.
- A message must be persisted before broadcasting it as successfully sent.
- Every message should have a unique identifier.
- Use acknowledgments to confirm successful processing.
- Design message sending to handle retries without creating duplicates.
- Socket.IO events must validate permissions.
- REST API and WebSocket must share the same business rules.

---

# 6\. Frontend Architecture

### Frontend Libraries

| Purpose | Technology |
| --- | --- |
| Framework | React |
| Build Tool | Vite |
| Language | TypeScript |
| Routing | React Router |
| Server State | TanStack Query |
| UI Components | shadcn/ui |
| Styling | Plain CSS |
| Icons | Lucide React |
| Real-Time Client | Socket.IO Client |
| Form Management | React Hook Form |
| Validation | Zod |

### Important CSS Consideration

shadcn/ui normally uses Tailwind CSS.

Since the project specifies Plain CSS, there are two approaches:

- Use shadcn-compatible components and adapt their styling to CSS.
- Allow Tailwind only for shadcn components while keeping application styling in Plain CSS.

### Frontend State Management

Separate state into two categories:

- **Server state:** TanStack Query for API data.
- **Client state:** React Context or a lightweight state store for UI and application state.

Avoid storing the same data in multiple state management systems.

---

# 7\. Testing Architecture

The selected testing strategy is integration testing.

### Testing Priorities

| Area | Test Requirements |
| --- | --- |
| Authentication | Registration, login, logout, token refresh |
| Users | Profile updates and user search |
| Friends | Request, acceptance, rejection |
| Conversations | Creation and membership |
| Messages | Sending, receiving, persistence |
| WebSocket | Connection, events, reconnection |
| Database | Relationships and transactions |
| Authorization | Private resource access restrictions |