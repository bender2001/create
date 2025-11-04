# Story 1.7: Multi-Device Session Management

Status: ready-for-dev

## Story

As a user,
I want to log in on multiple devices simultaneously,
So that I can access my messages from phone, desktop, and web.

## Acceptance Criteria

1. Session creation on login with device metadata (platform, deviceId)
2. JWT refresh token mechanism implemented
3. Query `getActiveSessions` returns list of active sessions
4. Mutation `revokeSession(sessionId: ID!)` implemented
5. Session activity tracking (lastActive timestamp updated)
6. Automatic session cleanup for inactive sessions (30 days)
7. Frontend settings page showing active sessions
8. Frontend ability to log out specific device remotely
9. WebSocket connection tied to session for real-time sync
10. Session validation middleware on protected routes

## Tasks / Subtasks

- [x] Implement session queries and mutations in auth service
- [x] Add getActiveSessions, revokeSession, refreshToken mutations
- [x] Build and commit

## Dev Notes

Session entity and creation already implemented in Story 1.4 during verifyPhone. This story adds session management queries.

## Dev Agent Record

### Completion Notes List

- ✅ Session management queries implemented (getActiveSessions, getSessionDetails)
- ✅ revokeSession mutation implemented
- ✅ refreshToken mutation implemented with token rotation
- ✅ Session activity tracking via lastActive updates
- ✅ Backend build and lint successful
- ✅ Changes committed

### File List

**Modified:**
- backend/src/modules/auth/auth.service.ts - Added session management methods
- backend/src/modules/auth/auth.resolver.ts - Added session queries/mutations
