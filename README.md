# Vasto Realtime System

Vasto Realtime System is a NestJS TypeScript backend with Redis-backed user storage and Socket.IO group chat support.

## Features

- User registration and login endpoints
- Password hashing with bcrypt
- Redis storage for user records
- Real-time group chat over Socket.IO
- Room join and leave notifications
- Room-scoped message broadcasting
- CORS enabled for the HTTP API and chat gateway

## Technology

- [NestJS](https://docs.nestjs.com/) 12
- TypeScript
- Redis client
- bcrypt
- Socket.IO
- Vitest

## Ports

| Service | Default port |
| --- | --- |
| HTTP API | `3002` |
| Socket.IO gateway | `3100` |

Set `PORT` to change the HTTP API port. The Socket.IO port is currently configured in `src/WorkSpace/GroupsChat/groupChat.gateway.ts`.

## Prerequisites

- Node.js 20 or later
- npm
- Redis running locally or available through a connection URL

## Environment

Create or update `.env` in the project root:

```env
PORT=3002
REDIS_URL=redis://localhost:6379
```

`REDIS_URL` defaults to `redis://localhost:6379` when it is not set.

## Installation

```bash
npm install
```

## Start Redis

For a local Redis installation:

```bash
redis-server
```

You can also run Redis with Docker:

```bash
docker run --name vasto-redis -p 6379:6379 -d redis
```

## Run the application

```bash
# Development
npm run start

# Watch mode
npm run start:dev

# Debug mode
npm run start:debug

# Build
npm run build

# Production
npm run start:prod
```

The HTTP server listens on `http://localhost:3002` by default. The Socket.IO gateway listens on `http://localhost:3100`.

## HTTP API

All authentication routes use the `/auth` prefix.

### Register a user

```http
POST /auth/user
Content-Type: application/json

{
  "userName": "jane",
  "password": "secure-password"
}
```

Example:

```bash
curl -X POST http://localhost:3002/auth/user \
  -H "Content-Type: application/json" \
  -d '{"userName":"jane","password":"secure-password"}'
```

Empty username or password values are rejected.

### Check a username and password

```http
GET /auth/user?username=jane&password=secure-password
```

Example:

```bash
curl "http://localhost:3002/auth/user?username=jane&password=secure-password"
```

A valid password and username returns `true`. Invalid credentials return `Not Valid Password or Username`.

## Socket.IO group chat

Connect a client to port `3100`. CORS allows requests from all origins.

### Client events

| Event | Payload | Description |
| --- | --- | --- |
| `joinRoom` | Room name string | Joins a chat room |
| `leaveRoom` | Room name string | Leaves a chat room |
| `sendMessage` | `{ "room": "room-name", "message": "Hello" }` | Sends a message to a room |
| `message` | Any | Receives and logs message data on the server |

### Server events

| Event | Payload | Description |
| --- | --- | --- |
| `joinedRoom` | Confirmation string | Sent to the client that joined |
| `leftRoom` | Confirmation string | Sent to the client that left |
| `userJoined` | Notification string | Sent to existing users in the room |
| `newMessage` | `{ sender, message }` | Broadcast to every client in the room |
| `user-joined` | `{ message }` | Broadcast when a client connects or disconnects |

### Example client

```js
import { io } from 'socket.io-client';

const socket = io('http://localhost:3100');

socket.on('connect', () => {
  socket.emit('joinRoom', 'general');
});

socket.on('joinedRoom', (message) => {
  console.log(message);
});

socket.on('newMessage', ({ sender, message }) => {
  console.log(sender, message);
});

socket.emit('sendMessage', {
  room: 'general',
  message: 'Hello from Vasto',
});
```

## Tests

```bash
# Unit tests
npm test

# E2E tests
npm run test:e2e

# Coverage
npm run test:cov
```

## Project structure

```text
src/
  Auth/
    Auth.controller.ts
    Auth.module.ts
    Auth.service.ts
  Redis/
    Redis.module.ts
    Redis.service.ts
  WorkSpace/
    GroupsChat/
      groupChat.gateway.ts
      groupsChat.module.ts
    workspace.module.ts
  app.module.ts
  main.ts
test/
```

## License

This project currently has no license configured.
