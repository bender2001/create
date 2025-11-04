# Epic Technical Specification: Project Foundation & Authentication

Date: 2025-11-04
Author: BMad
Epic ID: 1
Status: Draft

---

## Overview

Epic 1 establishes the complete development infrastructure and user authentication system as the foundation for the telegram clone project. This epic delivers a production-ready backend API built with NestJS + Mercurius (GraphQL) + TypeORM, a PostgreSQL database layer with core entities (User, Session, Contact), and a React + Vite + TypeScript frontend scaffold. The authentication system implements phone-based user registration with SMS verification via Twilio, a unique username system for privacy-preserving discovery, comprehensive profile management with S3-compatible media storage, and multi-device session handling with JWT-based authentication. By completion, users can register accounts, create profiles with photos, discover contacts, and authenticate across multiple devices (web, desktop, mobile) simultaneously with secure session management and optional two-factor authentication (2FA).

This epic directly addresses PRD requirements FR001-FR006 (authentication & user management) and establishes the technical foundation required for all subsequent epics (messaging, groups, channels).

## Objectives and Scope

**In Scope:**
- Complete monorepo initialization with frontend/ and backend/ dual-folder structure
- NestJS backend with Mercurius GraphQL server (code-first), TypeORM (code-first migrations), PostgreSQL 16 database
- React + Vite frontend with TypeScript strict mode, Apollo Client, styled-components, React Router v6
- Phone number registration with SMS verification (Twilio integration, 10-minute code expiration, rate limiting)
- Username system (alphanumeric + underscore, 5-32 chars, globally unique)
- User profile management (displayName, bio, profilePhotoUrl with S3-compatible storage + image optimization)
- Contact discovery and synchronization (privacy-preserving phone number matching)
- Multi-device session management (JWT access tokens 15min + refresh tokens 30 days, per-device tracking)
- Two-factor authentication (TOTP-based with authenticator apps, backup codes, recovery flow)
- CI/CD pipeline (GitHub Actions: lint, test, build on PR)
- Development environment with Docker Compose (PostgreSQL, Redis)
- GraphQL API with WebSocket foundation for future real-time messaging
- Neon PostgreSQL database with auto-migration, retry logic (10 attempts per config)

**Out of Scope (Deferred to Later Epics):**
- Message entities and messaging functionality (Epic 2)
- Group and channel entities (Epic 3, Epic 4)
- Media processing pipelines beyond profile photos (Epic 6)
- Push notifications (Epic 7)
- Admin dashboard and self-hosting packages (Epic 8)
- Mobile-specific implementations (Epic 5 will build on web foundation)

## System Architecture Alignment

This epic aligns with the Decision Architecture document as follows:

**Backend Stack Alignment:**
- NestJS 10+ framework with TypeScript strict mode (decision: "Enterprise-grade, TypeScript-first")
- Fastify 4+ HTTP server (required by Mercurius, faster than Express)
- Mercurius GraphQL server (code-first approach, 30% faster than Apollo)
- TypeORM 0.3+ with code-first migrations (decorators for entity definitions)
- PostgreSQL 16 on Neon (managed PostgreSQL with auto-migration enabled per config)
- Passport JWT for authentication middleware (@nestjs/jwt, @nestjs/passport)
- Twilio SMS for phone verification (REST API v2)
- Helmet for security headers (CORS, XSS protection, CSP)
- Winston for structured JSON logging

**Frontend Stack Alignment:**
- React 18 with concurrent features
- Vite 5 for fast HMR (<200ms) and optimized builds
- TypeScript 5.x strict mode enabled
- styled-components v6 for CSS-in-JS (transient props with $ prefix)
- Apollo Client 3.x for GraphQL queries/mutations with caching
- React Router v6 for client-side routing
- date-fns for lightweight date manipulation
- lucide-react for tree-shakeable icons

**Infrastructure Alignment:**
- Project structure: Dual-folder monorepo (frontend/, backend/ as per config.yaml)
- Database: Neon PostgreSQL with connection pooling (max 20 connections), SSL in production
- Caching: Redis 7.x (ioredis client) for session storage and hot data
- Storage: S3-compatible API (Cloudflare R2) for profile photos with CDN delivery
- Development: Docker Compose for local PostgreSQL + Redis
- CI/CD: GitHub Actions for automated testing and builds

**Novel Patterns Introduced:**
- JWT refresh token rotation (security best practice: invalidate old token on refresh)
- Multi-device presence tracking (Redis counter per user for online status)
- Phone verification with rate limiting (3 SMS per phone per hour, 10-minute code expiration)

**Entities Created (Architecture Mapping):**
- `backend/entities/user.entity.ts` - User profile data (FR001-FR006)
- `backend/entities/session.entity.ts` - Multi-device session tracking (FR006)
- `backend/entities/contact.entity.ts` - Contact relationships (FR005)

**Modules Created:**
- `backend/modules/auth/` - Authentication resolver, service, guards, DTOs
- `backend/modules/users/` - User management resolver, service, DTOs
- `frontend/pages/auth/` - LoginPage, RegisterPage, VerifyPage
- `frontend/contexts/` - AuthContext for state management

## Detailed Design

### Services and Modules

| Module | Responsibility | Key Methods | Inputs/Outputs |
|--------|---------------|-------------|----------------|
| **backend/modules/auth/** | Authentication flows, JWT token management, SMS verification | `registerPhone()`, `verifyPhone()`, `login()`, `refreshToken()`, `enable2FA()`, `verify2FA()` | Input: phone numbers, SMS codes, TOTP tokens. Output: JWT access/refresh tokens, User objects |
| **backend/modules/users/** | User profile management, username system, contact discovery | `setUsername()`, `updateProfile()`, `uploadProfilePhoto()`, `syncContacts()`, `addContact()`, `removeContact()`, `getProfile()`, `searchByUsername()` | Input: profile data, contact lists, usernames. Output: User profiles, contact lists |
| **backend/modules/sessions/** | Multi-device session tracking, session revocation | `getActiveSessions()`, `revokeSession()`, `revokeAllOtherSessions()`, `updateSessionActivity()` | Input: session IDs, user IDs. Output: Session lists with device metadata |
| **backend/common/guards/** | Authentication guards, role-based access control | `JwtAuthGuard`, `RolesGuard`, `@CurrentUser()` decorator | Input: JWT tokens. Output: Authenticated user context |
| **frontend/contexts/AuthContext** | Client-side auth state management, token storage | `login()`, `logout()`, `refreshToken()`, `getCurrentUser()` | Input: credentials. Output: Auth state (user, isAuthenticated, loading) |
| **frontend/pages/auth/** | Registration, login, verification UI flows | RegisterPage, LoginPage, VerifyPage, ProfileSetupPage, TwoFactorSetupPage | Input: user interactions. Output: form submissions to GraphQL |
| **frontend/services/auth.service** | API integration for auth flows | `registerPhone()`, `verifyPhone()`, `login()`, `setUsername()` | Input: form data. Output: GraphQL mutation responses |

### Data Models and Contracts

**User Entity** (`backend/entities/user.entity.ts`):
```typescript
@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'phone_number', unique: true })
  phoneNumber: string; // E.164 format (+12345678900)

  @Column({ unique: true, nullable: true })
  username?: string; // 5-32 chars, alphanumeric + underscore

  @Column({ name: 'display_name' })
  displayName: string;

  @Column({ nullable: true })
  bio?: string; // Max 256 chars

  @Column({ name: 'profile_photo_url', nullable: true })
  profilePhotoUrl?: string; // CDN URL

  @Column({ name: 'two_fa_enabled', default: false })
  twoFaEnabled: boolean;

  @Column({ name: 'two_fa_secret', nullable: true })
  twoFaSecret?: string; // Encrypted TOTP secret

  @Column({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'updated_at' })
  updatedAt: Date;

  @Column({ name: 'last_seen', nullable: true })
  lastSeen?: Date;

  @OneToMany(() => Session, session => session.user, { cascade: true })
  sessions: Session[];
}
```

**Session Entity** (`backend/entities/session.entity.ts`):
```typescript
@Entity('sessions')
export class Session {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'user_id' })
  userId: string;

  @Column({ name: 'device_id' })
  deviceId: string; // Unique device identifier

  @Column({ type: 'enum', enum: ['web', 'ios', 'android', 'windows', 'macos', 'linux'] })
  platform: string;

  @Column({ name: 'refresh_token' })
  refreshToken: string; // Hashed refresh token

  @Column({ name: 'ip_address' })
  ipAddress: string;

  @Column({ name: 'user_agent', type: 'text' })
  userAgent: string;

  @Column({ name: 'last_active' })
  lastActive: Date;

  @Column({ name: 'expires_at' })
  expiresAt: Date; // 30 days from creation

  @Column({ name: 'created_at' })
  createdAt: Date;

  @ManyToOne(() => User, user => user.sessions, { onDelete: 'CASCADE' })
  user: User;
}
```

**Contact Entity** (`backend/entities/contact.entity.ts`):
```typescript
@Entity('contacts')
export class Contact {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'user_id' })
  userId: string; // Owner of contact list

  @Column({ name: 'contact_user_id' })
  contactUserId: string; // Referenced user

  @Column({ name: 'created_at' })
  createdAt: Date;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'contact_user_id' })
  contactUser: User;
}
```

**Verification Code (Redis)** - ephemeral storage:
```typescript
// Key: `verification:{phoneNumber}`
{
  code: string, // 6-digit random number
  expiresAt: number, // Unix timestamp (10 minutes from creation)
  attempts: number // Rate limiting counter
}
```

**Database Indexes:**
```sql
CREATE INDEX idx_users_phone_number ON users(phone_number);
CREATE INDEX idx_users_username ON users(username);
CREATE INDEX idx_sessions_user_id ON sessions(user_id);
CREATE INDEX idx_sessions_expires_at ON sessions(expires_at);
CREATE INDEX idx_contacts_user_id ON contacts(user_id);
CREATE INDEX idx_contacts_contact_user_id ON contacts(contact_user_id);
```

### APIs and Interfaces

**GraphQL Schema (Code-First Generated):**

**Types:**
```graphql
type User {
  id: ID!
  phoneNumber: String!
  username: String
  displayName: String!
  bio: String
  profilePhotoUrl: String
  twoFaEnabled: Boolean!
  createdAt: DateTime!
  lastSeen: DateTime
}

type Session {
  id: ID!
  deviceId: String!
  platform: String!
  ipAddress: String!
  userAgent: String!
  lastActive: DateTime!
  expiresAt: DateTime!
  createdAt: DateTime!
}

type AuthResponse {
  accessToken: String!
  refreshToken: String!
  user: User!
}

type RegisterResponse {
  success: Boolean!
  message: String!
  verificationToken: String
}
```

**Mutations:**
```graphql
type Mutation {
  # Phone Registration
  registerPhone(phoneNumber: String!): RegisterResponse!
  verifyPhone(phoneNumber: String!, code: String!): AuthResponse!

  # Authentication
  login(phoneNumber: String!, password: String!): AuthResponse!
  refreshToken(refreshToken: String!): AuthResponse!
  logout: Boolean!

  # User Profile
  setUsername(username: String!): User!
  updateProfile(input: UpdateProfileInput!): User!
  uploadProfilePhoto(file: Upload!): String! # Returns CDN URL

  # Contacts
  syncContacts(phoneNumbers: [String!]!): [User!]!
  addContact(userId: ID!): Boolean!
  removeContact(userId: ID!): Boolean!

  # Sessions
  revokeSession(sessionId: ID!): Boolean!
  revokeAllOtherSessions: Boolean!

  # 2FA
  enable2FA: TwoFactorSetupResponse!
  verify2FA(token: String!): Boolean!
  disable2FA(token: String!): Boolean!
}

input UpdateProfileInput {
  displayName: String
  bio: String
}

type TwoFactorSetupResponse {
  secret: String!
  qrCodeUrl: String!
  backupCodes: [String!]!
}
```

**Queries:**
```graphql
type Query {
  # User
  me: User!
  user(id: ID!): User
  getProfile(userId: ID!): User!
  searchByUsername(username: String!): User
  checkUsernameAvailability(username: String!): Boolean!

  # Contacts
  getContacts: [User!]!

  # Sessions
  getActiveSessions: [Session!]!
  getSessionDetails(sessionId: ID!): Session!
}
```

**Error Codes:**
```typescript
enum ErrorCode {
  PHONE_INVALID = 'PHONE_INVALID',
  CODE_EXPIRED = 'CODE_EXPIRED',
  CODE_INVALID = 'CODE_INVALID',
  USERNAME_TAKEN = 'USERNAME_TAKEN',
  USERNAME_INVALID = 'USERNAME_INVALID',
  RATE_LIMIT_EXCEEDED = 'RATE_LIMIT_EXCEEDED',
  UNAUTHORIZED = 'UNAUTHORIZED',
  TOKEN_EXPIRED = 'TOKEN_EXPIRED',
  TWO_FA_REQUIRED = 'TWO_FA_REQUIRED',
  TWO_FA_INVALID = 'TWO_FA_INVALID',
}
```

### Workflows and Sequencing

**Flow 1: Phone Registration & Verification**
```
User → Frontend → Backend → Twilio → Backend → Frontend → User

1. User enters phone number on RegisterPage
2. Frontend validates E.164 format
3. Frontend calls registerPhone(phoneNumber)
4. Backend generates 6-digit code, stores in Redis (10min TTL)
5. Backend calls Twilio API to send SMS
6. Backend returns success (does not reveal if phone exists for security)
7. User receives SMS with code
8. User enters code on VerifyPage
9. Frontend calls verifyPhone(phoneNumber, code)
10. Backend validates code from Redis
11. Backend creates User entity in PostgreSQL
12. Backend generates JWT access token (15min) + refresh token (30 days)
13. Backend creates Session entity with device metadata
14. Backend returns AuthResponse { accessToken, refreshToken, user }
15. Frontend stores tokens (httpOnly cookie for access, localStorage for refresh)
16. Frontend redirects to ProfileSetupPage
```

**Flow 2: Username Setup & Profile Creation**
```
User → Frontend → Backend → S3 → Backend → Frontend → User

1. User on ProfileSetupPage enters desired username
2. Frontend debounces input, calls checkUsernameAvailability(username)
3. Backend queries User table for existing username
4. Backend returns availability boolean
5. Frontend shows green checkmark or "taken" error
6. User enters displayName, bio
7. User selects profile photo from device
8. Frontend calls uploadProfilePhoto(file)
9. Backend receives upload, validates (max 5MB, image types only)
10. Backend resizes to 512x512 using Sharp.js
11. Backend uploads to S3-compatible storage (Cloudflare R2)
12. Backend returns CDN URL
13. Frontend calls setUsername(username) and updateProfile({ displayName, bio })
14. Backend validates username format (5-32 chars, alphanumeric + underscore)
15. Backend updates User entity with all profile data
16. Backend returns updated User object
17. Frontend redirects to main app (ContactSyncPage)
```

**Flow 3: Contact Discovery**
```
User → Frontend → Backend → PostgreSQL → Frontend → User

1. User on ContactSyncPage grants contact permission (mobile) or uploads contacts (web)
2. Frontend extracts phone numbers from device contacts
3. Frontend calls syncContacts(phoneNumbers: ['+12345678900', ...])
4. Backend receives array of phone numbers
5. Backend queries User table: WHERE phoneNumber IN (...)
6. Backend finds matching registered users
7. Backend creates Contact entities for matches (userId, contactUserId)
8. Backend returns array of matched User objects
9. Frontend displays "X contacts are using the app"
10. Frontend shows contact list with profile photos and usernames
11. User can click contact to start chat (deferred to Epic 2)
```

**Flow 4: Multi-Device Login**
```
Device B → Frontend → Backend → Redis → Backend → Frontend → Device B
                                ↓
                         Device A (WebSocket notification)

1. User opens app on Device B (e.g., desktop after already on mobile)
2. User enters phone number on LoginPage
3. Frontend calls login(phoneNumber, password)
   [Note: Password system not in Epic 1 scope, using SMS verification as auth]
4. Backend creates new Session entity for Device B
5. Backend generates new access + refresh tokens
6. Backend stores refresh token hash in Session
7. Backend increments Redis counter: online:{userId}
8. Backend publishes to Redis: user:{userId} → { type: 'newDeviceLogin', session }
9. Backend returns AuthResponse to Device B
10. Device A WebSocket receives notification: "New login on Windows Desktop"
11. Device A shows security alert notification
12. Both devices now authenticated simultaneously
```

**Flow 5: Two-Factor Authentication Setup**
```
User → Frontend → Backend → Frontend → Authenticator App → Frontend → Backend

1. User navigates to Settings → Security → Enable 2FA
2. Frontend calls enable2FA()
3. Backend generates random TOTP secret (base32 encoded)
4. Backend generates QR code URL containing: otpauth://totp/TelegramClone:{username}?secret={secret}
5. Backend generates 10 backup codes (random 8-character alphanumeric)
6. Backend stores secret (encrypted) and backup codes in database
7. Backend marks user.twoFaEnabled = false (pending verification)
8. Backend returns TwoFactorSetupResponse { secret, qrCodeUrl, backupCodes }
9. Frontend displays QR code
10. User scans QR with authenticator app (Google Authenticator, Authy, etc.)
11. User enters 6-digit TOTP token from app
12. Frontend calls verify2FA(token)
13. Backend validates token using speakeasy.verify()
14. If valid, backend updates user.twoFaEnabled = true
15. Backend returns success
16. Frontend shows "2FA enabled successfully" with backup codes
17. User saves backup codes in safe place

**Subsequent logins with 2FA:**
1. User completes phone verification
2. Backend checks user.twoFaEnabled === true
3. Backend returns error: TWO_FA_REQUIRED
4. Frontend shows 2FA token input
5. User enters TOTP token
6. Frontend calls verify2FA(token)
7. Backend validates token
8. If valid, backend completes login and returns tokens
```

## Non-Functional Requirements

### Performance

**Targets (from PRD NFR001):**
- **API Response Time:** GraphQL queries <50ms (p95), mutations <100ms (p95)
- **Database Query Performance:** User lookups <10ms with indexed queries
- **Initial Page Load:** <2 seconds on 4G connection (frontend bundle optimized)
- **Registration Flow:** Complete phone verification flow <30 seconds total (including SMS delivery)
- **Username Availability Check:** <200ms with debouncing (300ms debounce on frontend)
- **Profile Photo Upload:** <3 seconds for 5MB image (resize + S3 upload)
- **Contact Sync:** <500ms for 100 contacts (batch query with IN clause)

**Optimization Strategies:**
- Database indexes on all foreign keys and frequently queried fields (phone_number, username)
- Redis caching for session validation (avoid DB roundtrip on every request)
- Optimistic UI updates on frontend (show success immediately, rollback on error)
- Image compression with Sharp.js (reduce upload size by 70-80%)
- Connection pooling for PostgreSQL (max 20 connections as per config)
- GraphQL field selection optimization (only fetch requested fields)

### Security

**Authentication Security (NFR004 compliance):**
- **TLS 1.3:** All API communication encrypted (enforced in production)
- **JWT Tokens:**
  - Access tokens: 15-minute lifetime, signed with HS256
  - Refresh tokens: 30-day lifetime, hashed (bcrypt) in database, rotation on use
- **Password Hashing:** bcrypt with 10 rounds (for future password auth)
- **2FA:** TOTP-based (RFC 6238), secrets encrypted at rest using AES-256
- **Rate Limiting:**
  - SMS verification: 3 requests per phone per hour
  - Login attempts: 5 failures per IP per 15 minutes
  - GraphQL requests: 100 per minute per user (global throttler)
- **Input Validation:**
  - Phone numbers: E.164 format regex validation
  - Usernames: alphanumeric + underscore only, 5-32 chars
  - Profile bios: max 256 chars, sanitize HTML
  - File uploads: whitelist MIME types, max 5MB for photos
- **SQL Injection Prevention:** TypeORM parameterized queries (automatic)
- **XSS Prevention:** React automatic escaping + Helmet CSP headers
- **CORS:** Restricted to frontend domain only
- **Security Headers:** Helmet middleware (HSTS, noSniff, XSS filter, frame options)

**Privacy:**
- Phone numbers never exposed in API responses except to owner
- Contact sync only reveals matches (doesn't disclose non-users)
- User profiles public only if username is known
- Session IP addresses logged for security auditing only

### Reliability/Availability

**Targets (from PRD NFR003):**
- **API Uptime:** 99.9% SLA (8.76 hours downtime per year max)
- **Database Availability:** Neon PostgreSQL with automated failover (99.95% SLA)
- **Session Persistence:** 30-day refresh tokens allow recovery from temporary outages
- **Graceful Degradation:**
  - If Redis unavailable: sessions fall back to database (slower but functional)
  - If Twilio unavailable: queue SMS in database, retry with exponential backoff
  - If S3 unavailable: uploads fail gracefully with user-friendly error

**Error Handling:**
- **Database Retry Logic:** 10 attempts with exponential backoff (as per config)
- **Transaction Management:** TypeORM transactions for multi-step operations (user creation + session)
- **Idempotency:** Registration and session creation use upserts to handle retries
- **Backup Strategy:** Neon automatic daily backups with 7-day retention

**Monitoring:**
- Health check endpoints: `/health/db`, `/health/redis`, `/health/api`
- Automatic session cleanup cron job (remove expired sessions every 6 hours)
- Orphaned verification code cleanup (Redis TTL automatic)

### Observability

**Logging (Winston structured JSON logs):**
```typescript
logger.info('User registered', {
  userId: user.id,
  phoneNumber: user.phoneNumber.slice(-4), // Last 4 digits only
  registrationSource: 'web',
  timestamp: new Date().toISOString(),
});

logger.warn('Failed login attempt', {
  phoneNumber: phoneNumber.slice(-4),
  attemptNumber: 3,
  ip: request.ip,
  timestamp: new Date().toISOString(),
});

logger.error('SMS verification failed', {
  provider: 'Twilio',
  errorCode: 'INVALID_PHONE_NUMBER',
  phoneNumber: phoneNumber.slice(-4),
  timestamp: new Date().toISOString(),
});
```

**Metrics to Track:**
- User registrations per day
- SMS verification success rate
- Login success/failure rate
- 2FA enrollment rate
- Session duration average
- Profile photo upload success rate
- Contact sync usage frequency
- API endpoint latency (p50, p95, p99)
- Database query duration
- Error rates by endpoint

**Tracing:**
- Request correlation IDs for distributed tracing
- GraphQL operation names logged with execution time
- Database query logging in development (disabled in production)

**Alerts:**
- SMS delivery failure rate >10%
- Database connection pool exhausted
- API error rate >1%
- Login failure rate spike (potential attack)
- 2FA verification failure rate >20% (UX issue indicator)

## Dependencies and Integrations

### External Service Dependencies

| Service | Purpose | Version/API | Configuration | Failure Handling |
|---------|---------|-------------|---------------|------------------|
| **Twilio SMS** | Phone verification code delivery | REST API v2 | Account SID + Auth Token in env vars | Queue in database, retry with exponential backoff (max 3 attempts) |
| **Neon PostgreSQL** | Primary database | PostgreSQL 16 | Connection string with SSL, auto-migration enabled | 10 retry attempts with backoff, health check endpoint |
| **Redis** | Session cache, verification codes | Redis 7.x (ioredis client) | redis://localhost:6379 (dev), Redis Cloud (prod) | Graceful degradation to database for sessions |
| **Cloudflare R2** | Profile photo storage | S3-compatible API | Access key + secret key + bucket name | User-friendly error, allow retry |
| **Cloudflare CDN** | Profile photo delivery | Automatic with R2 | Custom domain: cdn.app.com | Browser caching for resilience |

### Backend Dependencies (package.json)

**Core Framework:**
```json
{
  "@nestjs/common": "^10.0.0",
  "@nestjs/core": "^10.0.0",
  "@nestjs/platform-fastify": "^10.0.0",
  "fastify": "^4.0.0"
}
```

**GraphQL & Database:**
```json
{
  "@nestjs/mercurius": "^12.0.0",
  "mercurius": "^13.0.0",
  "graphql": "^16.0.0",
  "@nestjs/typeorm": "^10.0.0",
  "typeorm": "^0.3.0",
  "pg": "^8.11.0"
}
```

**Authentication & Security:**
```json
{
  "@nestjs/jwt": "^10.0.0",
  "@nestjs/passport": "^10.0.0",
  "passport": "^0.7.0",
  "passport-jwt": "^4.0.1",
  "bcrypt": "^5.1.1",
  "speakeasy": "^2.0.0",
  "qrcode": "^1.5.3",
  "@nestjs/throttler": "^5.0.0",
  "helmet": "^7.1.0"
}
```

**External Integrations:**
```json
{
  "twilio": "^5.0.0",
  "@aws-sdk/client-s3": "^3.0.0",
  "ioredis": "^5.3.0",
  "sharp": "^0.33.0"
}
```

**Utilities:**
```json
{
  "winston": "^3.11.0",
  "date-fns": "^3.0.0",
  "class-validator": "^0.14.0",
  "class-transformer": "^0.5.1"
}
```

### Frontend Dependencies (package.json)

**Core Framework:**
```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "vite": "^5.0.0",
  "typescript": "^5.3.0"
}
```

**GraphQL & State:**
```json
{
  "@apollo/client": "^3.8.0",
  "graphql": "^16.8.0"
}
```

**UI & Styling:**
```json
{
  "styled-components": "^6.1.0",
  "react-router-dom": "^6.20.0",
  "lucide-react": "^0.300.0"
}
```

**Utilities:**
```json
{
  "date-fns": "^3.0.0",
  "react-hook-form": "^7.48.0",
  "zod": "^3.22.0"
}
```

### Integration Points

**Backend ↔ PostgreSQL:**
- Connection: TypeORM with connection pooling (max 20 connections)
- SSL: Required in production
- Migrations: Auto-run on application start (config.yaml: auto_migration: true)

**Backend ↔ Redis:**
- Connection: ioredis client
- Databases: DB 0 (sessions, cache), DB 1 (verification codes)
- Persistence: RDB snapshots every 6 hours

**Backend ↔ Twilio:**
- Authentication: Account SID + Auth Token (basic auth)
- Endpoint: https://api.twilio.com/2010-04-01/Accounts/{SID}/Messages.json
- Payload: `{ To: phoneNumber, From: twilioNumber, Body: code }`

**Frontend ↔ Backend:**
- GraphQL API: http://localhost:4000/graphql (dev), https://api.yourapp.com/graphql (prod)
- Authentication: Bearer token in Authorization header
- WebSocket: ws://localhost:4000 (dev), wss://api.yourapp.com (prod) - foundation only, active in Epic 2

## Acceptance Criteria (Authoritative)

This epic is considered complete when all 8 stories (1.1 through 1.8) meet their acceptance criteria. Key deliverables:

### Story 1.1: Project Repository & Development Infrastructure
✅ Monorepo structure with frontend/ and backend/ folders
✅ NestJS + TypeScript backend initialized
✅ React + Vite + TypeScript frontend initialized
✅ Git repository with CI/CD pipeline (GitHub Actions)
✅ Development documentation complete

### Story 1.2: Database Schema & Migration System
✅ Neon PostgreSQL database connected
✅ TypeORM configured with auto-migrations
✅ User, Session, Contact entities created
✅ Initial migration applied successfully
✅ Health check endpoint functional

### Story 1.3: GraphQL API Foundation & WebSocket Setup
✅ Mercurius GraphQL server running at /graphql
✅ GraphQL Playground accessible in dev mode
✅ WebSocket server configured (foundation for Epic 2)
✅ Error handling and logging middleware active

### Story 1.4: Phone Number Registration & SMS Verification
✅ registerPhone() mutation sends SMS via Twilio
✅ verifyPhone() mutation validates 6-digit code
✅ JWT tokens generated on successful verification
✅ Rate limiting enforced (3 SMS per hour)
✅ Frontend registration flow complete

### Story 1.5: Username System & Profile Creation
✅ setUsername() mutation with uniqueness validation
✅ updateProfile() mutation updates user data
✅ Profile photo upload to S3 with image optimization
✅ Username availability check with debouncing
✅ Frontend profile setup flow complete

### Story 1.6: Contact Discovery & Management
✅ syncContacts() mutation matches phone numbers
✅ Contact relationships created in database
✅ Frontend contact sync UI functional
✅ Privacy-preserving (no non-user disclosure)

### Story 1.7: Multi-Device Session Management
✅ Session creation with device metadata tracking
✅ JWT refresh token mechanism working
✅ getActiveSessions() query returns session list
✅ revokeSession() mutation logs out specific device
✅ Frontend sessions management UI complete

### Story 1.8: Two-Factor Authentication (2FA)
✅ enable2FA() generates TOTP secret + QR code
✅ verify2FA() validates TOTP tokens
✅ Backup codes generated and stored
✅ Login flow checks 2FA status
✅ Frontend 2FA setup and verification UI complete

### Epic-Level Acceptance
✅ All 8 stories completed and tested
✅ End-to-end user journey functional: register → verify → create profile → sync contacts → multi-device → enable 2FA
✅ No critical security vulnerabilities
✅ Performance targets met (API <100ms, page load <2s)
✅ Code review passed
✅ Deployed to staging environment

## Traceability Mapping

| Acceptance Criterion | Epic 1 Component | Test Type | Story Coverage |
|---------------------|------------------|-----------|----------------|
| **AC1:** User registration with phone + SMS | backend/modules/auth/ (registerPhone, verifyPhone) | Integration test (Twilio mock) | Story 1.4 |
| **AC2:** Unique username system | backend/modules/users/ (setUsername, checkAvailability) | Unit test + E2E | Story 1.5 |
| **AC3:** Profile creation with photo | backend/modules/users/ (updateProfile, uploadPhoto), Sharp.js, S3 | Integration test (S3 mock) | Story 1.5 |
| **AC4:** Contact discovery | backend/modules/users/ (syncContacts), contacts entity | Unit test + E2E | Story 1.6 |
| **AC5:** Multi-device authentication | backend/modules/auth/, sessions entity | Integration test | Story 1.7 |
| **AC6:** Session management across devices | backend/modules/sessions/ (getActive, revoke) | E2E test (multi-session) | Story 1.7 |
| **AC7:** Two-factor authentication | backend/modules/auth/ (enable2FA, verify2FA), speakeasy | Integration test (TOTP validation) | Story 1.8 |
| **AC8:** JWT token refresh flow | backend/modules/auth/ (refreshToken), JWT strategy | Unit test + integration | Story 1.7 |
| **NFR-Performance:** API <100ms | All resolvers, database indexes | Load test (k6/Artillery) | All stories |
| **NFR-Security:** TLS, rate limiting, validation | Helmet, throttler, validators | Security audit (OWASP check) | All stories |
| **NFR-Reliability:** 99.9% uptime, retry logic | Health checks, error handling | Chaos engineering (failover test) | Story 1.2 |

## Risks, Assumptions, Open Questions

### Risks

**Risk 1: SMS Delivery Reliability**
- **Description:** Twilio SMS delivery may fail or be delayed in certain regions/carriers
- **Impact:** HIGH - Blocks user registration
- **Mitigation:**
  - Implement retry logic with exponential backoff
  - Provide alternative verification method (email backup in future)
  - Monitor SMS delivery success rate, alert if <90%
  - Budget for SMS costs ($0.0075 per message)

**Risk 2: Username Squatting**
- **Description:** Malicious users could register valuable usernames at scale
- **Impact:** MEDIUM - Reduces available namespace, UX degradation
- **Mitigation:**
  - Rate limit account creation (5 per IP per day)
  - Implement reCAPTCHA on registration (future enhancement)
  - Reserve list of protected usernames (admin, support, etc.)

**Risk 3: JWT Token Security**
- **Description:** Short-lived access tokens with refresh rotation is complex to implement correctly
- **Impact:** HIGH - Authentication bypass if misconfigured
- **Mitigation:**
  - Use battle-tested @nestjs/jwt library
  - Refresh token rotation (invalidate old on use)
  - Refresh token family tracking to detect theft
  - Security audit before production

**Risk 4: S3 Storage Costs**
- **Description:** Profile photo storage could become expensive with scale
- **Impact:** MEDIUM - Budget overrun
- **Mitigation:**
  - Image compression (reduce size by 70-80%)
  - Lifecycle policies (delete old unused photos)
  - Cloudflare R2 zero egress fees (vs AWS S3)

### Assumptions

**Assumption 1:** Neon PostgreSQL auto-migration is reliable in production
- **Validation:** Test migration rollback scenarios in staging

**Assumption 2:** Users have access to SMS (no landline-only users)
- **Note:** May need email backup in future for edge cases

**Assumption 3:** 30-day refresh token lifetime is acceptable security tradeoff
- **Validation:** Security review to confirm

**Assumption 4:** E.164 phone format covers all target markets
- **Validation:** Test with USA, Canada phone numbers initially

**Assumption 5:** Redis single instance is sufficient for Epic 1 scale (<10K users)
- **Note:** Will need Redis Cluster for Epic 2+ (100K+ users)

### Open Questions

**Question 1:** Should we implement password-based login in addition to SMS?
- **Status:** DEFERRED - SMS-only for MVP, passwords in future enhancement
- **Decision:** Use SMS verification as primary auth for Epic 1

**Question 2:** What is the username reclaim policy (for inactive accounts)?
- **Status:** OPEN - Need product decision
- **Suggestion:** Reclaim after 12 months of inactivity

**Question 3:** Should 2FA be mandatory for all users or optional?
- **Status:** OPEN - Need product decision
- **Current:** Optional (user choice)
- **Alternative:** Mandatory for accounts with >X contacts or channels

**Question 4:** What is the profile photo size/quality tradeoff?
- **Status:** RESOLVED - 512x512 max, JPEG quality 85%, WebP where supported
- **Rationale:** Balance between quality and storage/bandwidth costs

**Question 5:** Should contact sync be automatic or manual?
- **Status:** RESOLVED - Manual opt-in for privacy (user initiates sync)
- **Rationale:** GDPR/privacy considerations

## Test Strategy Summary

### Test Levels

**Unit Tests (Jest):**
- **Backend:** All services, resolvers, guards, validators
- **Frontend:** React components (React Testing Library), hooks, utilities
- **Target Coverage:** 80% minimum, 90% for auth/security modules
- **Run Frequency:** On every commit (pre-commit hook)

**Integration Tests:**
- **Backend:** GraphQL resolvers → services → database (use test database)
- **Mocked External Services:** Twilio (use test SID), S3 (localstack), Redis (test instance)
- **Test Database:** PostgreSQL test instance with migrations
- **Key Flows:** Registration, login, profile creation, contact sync, 2FA setup
- **Run Frequency:** On PR creation

**End-to-End Tests (Playwright):**
- **User Journeys:**
  1. Complete registration flow (phone → SMS → verify → profile → contacts)
  2. Multi-device login (web + desktop simultaneously)
  3. 2FA enrollment and login with 2FA
  4. Session management (view sessions, revoke device)
- **Target:** 100% coverage of critical paths
- **Run Frequency:** Nightly on staging environment

**Performance Tests (k6):**
- **Load Scenarios:**
  - 100 concurrent registrations/minute
  - 1000 login requests/minute
  - 500 profile updates/minute
- **Metrics:** p95 latency <100ms for mutations, p95 <50ms for queries
- **Run Frequency:** Weekly on staging

**Security Tests:**
- **OWASP Top 10 Check:** Automated scan with OWASP ZAP
- **Penetration Testing:** Manual security audit before production
- **Checks:**
  - SQL injection attempts (TypeORM should prevent)
  - XSS attempts (React should escape)
  - CSRF with JWT (stateless tokens)
  - Rate limiting bypass attempts
  - JWT token manipulation
  - 2FA bypass attempts
- **Run Frequency:** Before each major release

### Test Data Strategy

**Test Users:**
- 10 pre-seeded test accounts with known credentials
- Username patterns: testuser1, testuser2, etc.
- Phone numbers: Twilio test numbers (+15005550001, etc.)

**Test Contacts:**
- Pre-populated contact lists (10, 50, 100 contacts)
- Mix of registered and non-registered phone numbers

**Test Media:**
- Sample profile photos (various sizes, formats)
- Edge cases: very small (1KB), very large (5MB), non-square aspect ratios

### CI/CD Pipeline Testing

**GitHub Actions Workflow:**
```yaml
test:
  runs-on: ubuntu-latest
  steps:
    - Checkout code
    - Install dependencies (npm install)
    - Lint (npm run lint)
    - Unit tests (npm run test:unit)
    - Integration tests (npm run test:integration)
    - Build (npm run build)
    - E2E tests (npm run test:e2e)
    - Report coverage to Codecov
    - Block merge if coverage <80% or tests fail
```

**Manual Testing Checklist:**
- [ ] Registration flow on web (Chrome, Firefox, Safari)
- [ ] Registration flow on mobile (iOS Safari, Android Chrome)
- [ ] Desktop app registration (Windows, macOS)
- [ ] Cross-device session sync
- [ ] 2FA setup with Google Authenticator
- [ ] 2FA login with backup code
- [ ] Profile photo upload (various formats and sizes)
- [ ] Contact sync with 100+ contacts
- [ ] Session revocation from one device affects other devices
- [ ] Username uniqueness edge cases (case sensitivity, special chars)

---

**Epic 1 Context Complete**
**Status:** Ready for story-level implementation
**Next Step:** Use `create-story` workflow to generate detailed implementation plans for Story 1.1-1.8
