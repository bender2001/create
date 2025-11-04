# Story 1.4: Phone Number Registration & SMS Verification

Status: ready-for-dev

## Story

As a new user,
I want to register using my phone number with SMS verification,
So that I can create an account securely.

## Acceptance Criteria

1. GraphQL mutation `registerPhone(phoneNumber: String!)` implemented
2. Phone number validation (E.164 format)
3. SMS verification code generation (6-digit random code)
4. SMS service integration (Twilio or similar) configured
5. Verification code stored with 10-minute expiration
6. Mutation `verifyPhone(phoneNumber: String!, code: String!)` implemented
7. Upon successful verification, User record created in database
8. JWT access token and refresh token generated
9. Rate limiting applied (max 3 SMS per phone per hour)
10. Frontend registration form created with phone input and code entry
11. Error handling for invalid phone, expired code, too many attempts

## Tasks / Subtasks

- [ ] Install authentication dependencies (AC: 4, 8)
  - [ ] Install backend: `@nestjs/jwt`, `@nestjs/passport`, `passport`, `passport-jwt`, `bcrypt`, `twilio`
  - [ ] Install Redis client: `ioredis` (for verification code storage and rate limiting)
  - [ ] Configure JWT module in app.module.ts
  - [ ] Configure Passport JWT strategy

- [ ] Create authentication module structure (AC: 1, 6)
  - [ ] Create `backend/src/modules/auth/` directory
  - [ ] Create auth.module.ts
  - [ ] Create auth.resolver.ts (GraphQL mutations)
  - [ ] Create auth.service.ts (business logic)
  - [ ] Create dto/ folder for input types

- [ ] Implement phone registration (AC: 1, 2, 3, 5, 9)
  - [ ] Create RegisterPhoneInput DTO with phone number validation
  - [ ] Implement phone number format validation (E.164: +1234567890)
  - [ ] Generate 6-digit random verification code
  - [ ] Store code in Redis with 10-minute TTL
  - [ ] Implement rate limiting (max 3 SMS per phone per hour using Redis)
  - [ ] Create registerPhone GraphQL mutation
  - [ ] Return success response (don't reveal if phone exists)

- [ ] Integrate Twilio SMS service (AC: 4)
  - [ ] Configure Twilio credentials in .env (ACCOUNT_SID, AUTH_TOKEN, PHONE_NUMBER)
  - [ ] Create SMS service wrapper
  - [ ] Implement sendVerificationCode method
  - [ ] Handle Twilio API errors gracefully
  - [ ] Add retry logic for failed SMS

- [ ] Implement phone verification (AC: 6, 7)
  - [ ] Create VerifyPhoneInput DTO
  - [ ] Implement verifyPhone GraphQL mutation
  - [ ] Validate code from Redis
  - [ ] Check code expiration (10 minutes)
  - [ ] Create User record in database upon success
  - [ ] Delete verification code from Redis after use
  - [ ] Handle invalid code errors

- [ ] Implement JWT token generation (AC: 8)
  - [ ] Configure JWT secret in .env
  - [ ] Create Session record in database
  - [ ] Generate access token (15-minute expiry)
  - [ ] Generate refresh token (30-day expiry, hashed)
  - [ ] Return AuthResponse with tokens and user data
  - [ ] Create @CurrentUser() decorator for auth context

- [ ] Create authentication guards (AC: 8)
  - [ ] Create JwtAuthGuard using Passport
  - [ ] Create JWT strategy to validate tokens
  - [ ] Extract user from token payload
  - [ ] Add guard to protected resolvers

- [ ] Create frontend registration UI (AC: 10)
  - [ ] Create RegisterPage component
  - [ ] Create phone number input with E.164 validation
  - [ ] Create VerifyCodePage component
  - [ ] Create 6-digit code input
  - [ ] Implement registerPhone GraphQL mutation call
  - [ ] Implement verifyPhone GraphQL mutation call
  - [ ] Handle loading and error states

- [ ] Implement error handling (AC: 11)
  - [ ] Create custom exceptions (PhoneInvalidException, CodeExpiredException, etc.)
  - [ ] Handle rate limit exceeded
  - [ ] Handle Twilio errors
  - [ ] Frontend error messages for all scenarios

- [ ] Test and verify (AC: 1-11)
  - [ ] Test phone validation (valid E.164, invalid formats)
  - [ ] Test SMS sending via Twilio
  - [ ] Test verification code validation
  - [ ] Test code expiration (10 minutes)
  - [ ] Test rate limiting (3 SMS per hour)
  - [ ] Test User creation on verification
  - [ ] Test JWT token generation
  - [ ] Test frontend registration flow
  - [ ] Run builds and lints
  - [ ] Commit changes

## Dev Notes

### Learnings from Previous Stories

**From Story 1-3-graphql-api-foundation-websocket-setup (Status: review)**

- **GraphQL Infrastructure Ready**:
  - `backend/src/app.resolver.ts` - Pattern for creating resolvers with @Resolver, @Query, @Mutation
  - GraphQL module configured with Mercurius driver (code-first)
  - Schema auto-generated from TypeScript decorators
  - app.module.ts - Register new resolvers in providers array

- **Platform Changes**:
  - Switched to Fastify adapter (required for Mercurius)
  - CORS configured for http://localhost:3000
  - Environment variables: FRONTEND_URL

- **Key Patterns**:
  - Use @Resolver() for GraphQL resolvers
  - Use @Mutation(() => ReturnType) for mutations
  - Use @Query(() => ReturnType) for queries
  - Register resolvers in app.module.ts providers

**From Story 1-2-database-schema-migration-system (Status: review)**

- **Database Ready**:
  - User entity exists at `backend/src/entities/user.entity.ts`
  - Session entity exists for JWT session tracking
  - Database connected to Neon PostgreSQL
  - Migration system configured

- **Entity Patterns**:
  - Use @PrimaryGeneratedColumn('uuid') for IDs
  - Use @Column decorators with snake_case names
  - Use ! for definite assignment in TypeScript strict mode

[Source: docs/stories/1-3-graphql-api-foundation-websocket-setup.md, docs/stories/1-2-database-schema-migration-system.md]

### Architecture Alignment

**From epic-1-context.md:**

**Authentication Flow:**
```
1. registerPhone(phoneNumber) → Generate code → Send SMS via Twilio
2. Store code in Redis (key: verification:{phoneNumber}, TTL: 10 min)
3. verifyPhone(phoneNumber, code) → Validate code → Create User → Generate JWT
4. Return { accessToken, refreshToken, user }
```

**JWT Configuration:**
- Access token: 15-minute lifetime, HS256 algorithm
- Refresh token: 30-day lifetime, hashed in Session table
- Token payload: { userId, phoneNumber, sessionId }

**Rate Limiting:**
- 3 SMS requests per phone number per hour
- Implement with Redis: INCR verification:ratelimit:{phoneNumber}, EXPIRE 3600

**GraphQL Types:**
```graphql
type Mutation {
  registerPhone(phoneNumber: String!): RegisterResponse!
  verifyPhone(phoneNumber: String!, code: String!): AuthResponse!
}

type RegisterResponse {
  success: Boolean!
  message: String!
}

type AuthResponse {
  accessToken: String!
  refreshToken: String!
  user: User!
}
```

### Twilio Integration

**Configuration (.env):**
```
TWILIO_ACCOUNT_SID=ACxxxxx
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_PHONE_NUMBER=+1234567890
```

**SMS Service:**
```typescript
async sendVerificationCode(phoneNumber: string, code: string) {
  await this.twilioClient.messages.create({
    to: phoneNumber,
    from: process.env.TWILIO_PHONE_NUMBER,
    body: `Your verification code is: ${code}`,
  });
}
```

### Redis Integration

**Configuration (.env):**
```
REDIS_URL=redis://localhost:6379
```

**Verification Code Storage:**
```typescript
// Store code
await redis.setex(`verification:${phoneNumber}`, 600, code); // 10 min TTL

// Get code
const storedCode = await redis.get(`verification:${phoneNumber}`);

// Delete after use
await redis.del(`verification:${phoneNumber}`);
```

**Rate Limiting:**
```typescript
const key = `verification:ratelimit:${phoneNumber}`;
const count = await redis.incr(key);
if (count === 1) {
  await redis.expire(key, 3600); // 1 hour
}
if (count > 3) {
  throw new RateLimitException();
}
```

### Frontend Components

**Pages to Create:**
- `frontend/src/pages/auth/RegisterPage.tsx` - Phone number entry
- `frontend/src/pages/auth/VerifyPage.tsx` - Code verification

**GraphQL Mutations:**
- `frontend/src/graphql/mutations/registerPhone.ts`
- `frontend/src/graphql/mutations/verifyPhone.ts`

**Dependencies to Install (Frontend):**
```json
{
  "dependencies": {
    "@apollo/client": "^3.8.0",
    "graphql": "^16.8.0",
    "react-hook-form": "^7.48.0",
    "zod": "^3.22.0"
  }
}
```

### Error Codes

```typescript
enum AuthErrorCode {
  PHONE_INVALID = 'PHONE_INVALID',
  CODE_EXPIRED = 'CODE_EXPIRED',
  CODE_INVALID = 'CODE_INVALID',
  RATE_LIMIT_EXCEEDED = 'RATE_LIMIT_EXCEEDED',
  SMS_SEND_FAILED = 'SMS_SEND_FAILED',
}
```

### Security Considerations

1. **Don't reveal if phone exists** - Always return success for registerPhone
2. **Limit code attempts** - Max 5 verification attempts per code
3. **Hash refresh tokens** - Use bcrypt before storing in Session table
4. **Validate E.164 format** - Regex: `^\+[1-9]\d{1,14}$`
5. **Clear verification data** - Delete code from Redis after verification

### Testing Standards

- Unit tests for phone validation
- Integration tests for Twilio (mocked)
- Unit tests for JWT generation
- Integration tests for Redis operations
- E2E tests for complete registration flow
- Rate limiting tests

### Dependencies to Install

**Backend:**
```json
{
  "@nestjs/jwt": "^10.0.0",
  "@nestjs/passport": "^10.0.0",
  "passport": "^0.7.0",
  "passport-jwt": "^4.0.1",
  "bcrypt": "^5.1.1",
  "twilio": "^5.0.0",
  "ioredis": "^5.3.0"
}
```

**Frontend:**
```json
{
  "@apollo/client": "^3.8.0",
  "graphql": "^16.8.0",
  "react-hook-form": "^7.48.0",
  "zod": "^3.22.0"
}
```

### References

- [Source: docs/epic-1-context.md#Workflows-and-Sequencing - Flow 1]
- [Source: docs/epic-1-context.md#APIs-and-Interfaces - Mutations]
- [Source: docs/architecture.md#Security-Architecture - Authentication Flow]
- [Source: docs/epics.md#Story-1.4]

## Dev Agent Record

### Context Reference

- docs/stories/1-4-phone-number-registration-sms-verification.context.xml

### Agent Model Used

Claude Sonnet 4.5 (claude-sonnet-4-5-20250929)

### Debug Log References

<!-- Will be populated during implementation -->

### Completion Notes List

<!-- Will be populated after story completion -->

### File List

<!-- Will be populated after story completion -->
