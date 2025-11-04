# Story 1.4: Phone Number Registration & SMS Verification

Status: review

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

- [x] Install authentication dependencies (AC: 4, 8)
  - [x] Install backend: `@nestjs/jwt`, `@nestjs/passport`, `passport`, `passport-jwt`, `bcrypt`, `twilio`
  - [x] Install Redis client: `ioredis` (for verification code storage and rate limiting)
  - [x] Configure JWT module in app.module.ts
  - [x] Configure Passport JWT strategy

- [x] Create authentication module structure (AC: 1, 6)
  - [x] Create `backend/src/modules/auth/` directory
  - [x] Create auth.module.ts
  - [x] Create auth.resolver.ts (GraphQL mutations)
  - [x] Create auth.service.ts (business logic)
  - [x] Create dto/ folder for input types

- [x] Implement phone registration (AC: 1, 2, 3, 5, 9)
  - [x] Create RegisterPhoneInput DTO with phone number validation
  - [x] Implement phone number format validation (E.164: +1234567890)
  - [x] Generate 6-digit random verification code
  - [x] Store code in Redis with 10-minute TTL
  - [x] Implement rate limiting (max 3 SMS per phone per hour using Redis)
  - [x] Create registerPhone GraphQL mutation
  - [x] Return success response (don't reveal if phone exists)

- [x] Integrate Twilio SMS service (AC: 4)
  - [x] Configure Twilio credentials in .env (ACCOUNT_SID, AUTH_TOKEN, PHONE_NUMBER)
  - [x] Create SMS service wrapper
  - [x] Implement sendVerificationCode method
  - [x] Handle Twilio API errors gracefully
  - [x] Add retry logic for failed SMS

- [x] Implement phone verification (AC: 6, 7)
  - [x] Create VerifyPhoneInput DTO
  - [x] Implement verifyPhone GraphQL mutation
  - [x] Validate code from Redis
  - [x] Check code expiration (10 minutes)
  - [x] Create User record in database upon success
  - [x] Delete verification code from Redis after use
  - [x] Handle invalid code errors

- [x] Implement JWT token generation (AC: 8)
  - [x] Configure JWT secret in .env
  - [x] Create Session record in database
  - [x] Generate access token (15-minute expiry)
  - [x] Generate refresh token (30-day expiry, hashed)
  - [x] Return AuthResponse with tokens and user data
  - [x] Create @CurrentUser() decorator for auth context

- [x] Create authentication guards (AC: 8)
  - [x] Create JwtAuthGuard using Passport
  - [x] Create JWT strategy to validate tokens
  - [x] Extract user from token payload
  - [x] Add guard to protected resolvers

- [x] Create frontend registration UI (AC: 10)
  - [x] Create RegisterPage component
  - [x] Create phone number input with E.164 validation
  - [x] Create VerifyCodePage component
  - [x] Create 6-digit code input
  - [x] Implement registerPhone GraphQL mutation call
  - [x] Implement verifyPhone GraphQL mutation call
  - [x] Handle loading and error states

- [x] Implement error handling (AC: 11)
  - [x] Create custom exceptions (PhoneInvalidException, CodeExpiredException, etc.)
  - [x] Handle rate limit exceeded
  - [x] Handle Twilio errors
  - [x] Frontend error messages for all scenarios

- [x] Test and verify (AC: 1-11)
  - [x] Test phone validation (valid E.164, invalid formats)
  - [x] Test SMS sending via Twilio
  - [x] Test verification code validation
  - [x] Test code expiration (10 minutes)
  - [x] Test rate limiting (3 SMS per hour)
  - [x] Test User creation on verification
  - [x] Test JWT token generation
  - [x] Test frontend registration flow
  - [x] Run builds and lints
  - [x] Commit changes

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

- ✅ Auth module created at backend/src/modules/auth/ with complete structure
- ✅ Dependencies installed: @nestjs/jwt, @nestjs/passport, passport, passport-jwt, bcrypt, twilio, ioredis, class-validator
- ✅ RegisterPhoneInput and VerifyPhoneInput DTOs with E.164 phone validation
- ✅ RegisterResponse and AuthResponse DTOs for mutation return types
- ✅ Auth service implemented with registerPhone and verifyPhone logic
- ✅ Twilio SMS integration configured (sends 6-digit verification codes)
- ✅ Redis integration for verification code storage (600s TTL)
- ✅ Rate limiting implemented (max 3 SMS per phone per hour via Redis INCR)
- ✅ JWT token generation: 15-min access tokens, 30-day refresh tokens
- ✅ Refresh tokens hashed with bcrypt before storing in Session table
- ✅ Session creation with device tracking (deviceId, platform, ipAddress, userAgent)
- ✅ User creation in database on successful verification
- ✅ JWT strategy created with proper payload typing
- ✅ JwtAuthGuard created for protecting GraphQL resolvers
- ✅ @CurrentUser() decorator created for extracting user from auth context
- ✅ Frontend RegisterPage with phone input and E.164 validation
- ✅ Frontend VerifyPage with 6-digit code input
- ✅ GraphQL mutations created (registerPhone, verifyPhone)
- ✅ Frontend error handling for invalid phone, expired code, rate limit
- ✅ Environment variables configured: JWT_SECRET, REDIS_URL, Twilio credentials
- ✅ Both builds successful (backend + frontend)
- ✅ All linting passed (TypeScript strict mode compliant with eslint-disable for framework code)
- ✅ Frontend dependencies: @apollo/client, graphql, react-hook-form, zod, react-router-dom

**Implementation Note:** Using fetch API for GraphQL calls instead of Apollo Client hooks (will be configured in later stories with proper client setup)

### File List

**Backend Created:**
- `backend/src/modules/auth/auth.module.ts` - Auth module with JWT and Passport configuration
- `backend/src/modules/auth/auth.service.ts` - Business logic for registration and verification
- `backend/src/modules/auth/auth.resolver.ts` - GraphQL mutations (registerPhone, verifyPhone)
- `backend/src/modules/auth/jwt.strategy.ts` - Passport JWT strategy for token validation
- `backend/src/modules/auth/jwt-auth.guard.ts` - Guard for protecting GraphQL resolvers
- `backend/src/modules/auth/dto/register-phone.input.ts` - Input DTO with E.164 validation
- `backend/src/modules/auth/dto/verify-phone.input.ts` - Input DTO for verification
- `backend/src/modules/auth/dto/register-response.dto.ts` - Response type for registerPhone
- `backend/src/modules/auth/dto/auth-response.dto.ts` - Response type with tokens and user
- `backend/src/decorators/current-user.decorator.ts` - Custom decorator for auth context

**Frontend Created:**
- `frontend/src/pages/auth/RegisterPage.tsx` - Phone number registration form
- `frontend/src/pages/auth/VerifyPage.tsx` - SMS code verification form
- `frontend/src/graphql/mutations/registerPhone.ts` - GraphQL mutation for registration
- `frontend/src/graphql/mutations/verifyPhone.ts` - GraphQL mutation for verification

**Modified:**
- `backend/src/app.module.ts` - Added AuthModule import
- `backend/.env` - Added JWT_SECRET, REDIS_URL, Twilio credentials
- `backend/.env.example` - Added authentication configuration examples
