# Story 1.2: Database Schema & Migration System

Status: ready-for-dev

## Story

As a developer,
I want a PostgreSQL database with core schema and migration system,
So that we can store user data and manage schema changes reliably.

## Acceptance Criteria

1. Neon PostgreSQL database provisioned and connected
2. TypeORM configured with auto-migrations enabled
3. Core entities created: User, Session, Contact
4. User entity includes: id, phoneNumber, username, displayName, bio, profilePhotoUrl, createdAt, updatedAt
5. Session entity includes: id, userId, deviceId, platform, lastActive, createdAt
6. Contact entity includes: userId, contactUserId, createdAt
7. Initial migration generated and successfully applied
8. Database connection health check endpoint implemented (`/health/db`)
9. Retry logic configured (10 retries per config)

## Tasks / Subtasks

- [ ] Install TypeORM and PostgreSQL dependencies (AC: 2)
  - [ ] Install backend dependencies: `@nestjs/typeorm`, `typeorm`, `pg`
  - [ ] Configure TypeORM module in `app.module.ts`
  - [ ] Set up database configuration with retry logic

- [ ] Create User entity (AC: 3, 4)
  - [ ] Create `backend/src/entities/user.entity.ts`
  - [ ] Add TypeORM decorators: @Entity, @PrimaryGeneratedColumn, @Column
  - [ ] Add GraphQL decorators: @ObjectType, @Field
  - [ ] Define fields: id (UUID), phoneNumber, username, displayName, bio, profilePhotoUrl
  - [ ] Add timestamps: createdAt, updatedAt with @CreateDateColumn, @UpdateDateColumn
  - [ ] Add relationships: @OneToMany for sessions

- [ ] Create Session entity (AC: 3, 5)
  - [ ] Create `backend/src/entities/session.entity.ts`
  - [ ] Add TypeORM and GraphQL decorators
  - [ ] Define fields: id, userId, deviceId, platform (enum), lastActive, createdAt
  - [ ] Add refreshToken field (hashed)
  - [ ] Add expiresAt field for session expiry
  - [ ] Add relationship: @ManyToOne to User with cascade delete

- [ ] Create Contact entity (AC: 3, 6)
  - [ ] Create `backend/src/entities/contact.entity.ts`
  - [ ] Add TypeORM and GraphQL decorators
  - [ ] Define fields: id, userId, contactUserId, createdAt
  - [ ] Add relationships: @ManyToOne to User for both userId and contactUserId

- [ ] Configure TypeORM with Neon PostgreSQL (AC: 1, 2)
  - [ ] Add DATABASE_URL to `.env` and `.env.example`
  - [ ] Configure TypeORM module with auto-migrations
  - [ ] Set up connection pooling (max 20 connections)
  - [ ] Enable SSL for production
  - [ ] Configure retry logic (10 attempts with exponential backoff)

- [ ] Generate and run initial migration (AC: 7)
  - [ ] Configure migration scripts in `package.json`
  - [ ] Generate migration: `npm run migration:generate -- -n InitialSchema`
  - [ ] Review generated migration SQL
  - [ ] Run migration: `npm run migration:run`
  - [ ] Verify tables created in database

- [ ] Create database indexes for performance (AC: 3)
  - [ ] Add index on users.phone_number (unique)
  - [ ] Add index on users.username (unique)
  - [ ] Add index on sessions.user_id
  - [ ] Add index on sessions.expires_at
  - [ ] Add index on contacts.user_id
  - [ ] Add index on contacts.contact_user_id

- [ ] Implement health check endpoint (AC: 8)
  - [ ] Install `@nestjs/terminus` for health checks
  - [ ] Create `backend/src/health/health.controller.ts`
  - [ ] Implement `/health/db` endpoint
  - [ ] Check database connection status
  - [ ] Return 200 OK if connected, 503 if not

- [ ] Test and verify (AC: 1-9)
  - [ ] Test database connection on startup
  - [ ] Test migration generation and execution
  - [ ] Verify entities are properly mapped
  - [ ] Test health check endpoint
  - [ ] Verify retry logic with connection failures
  - [ ] Run backend build successfully
  - [ ] Commit changes

## Dev Notes

### Learnings from Previous Story

**From Story 1-1-project-repository-development-infrastructure (Status: review)**

- **New Files Created**:
  - Backend infrastructure at `backend/` with NestJS initialized
  - `backend/src/app.module.ts` - Root module where we'll register TypeORM
  - `backend/src/main.ts` - Application entry point
  - `backend/.env.example` - Template for environment variables
  - `backend/tsconfig.json` - TypeScript strict mode already enabled

- **Architectural Decisions**:
  - TypeScript strict mode enabled - NO `any` or `unknown` types allowed
  - NestJS module architecture - Register TypeORM in `app.module.ts`
  - Environment variable management via `.env` files

- **Testing Setup**:
  - Jest configured for unit tests
  - Package.json scripts ready: `npm run test`

- **Key Patterns to Follow**:
  - Use `@nestjs/*` decorators for dependency injection
  - Import and register modules in `app.module.ts`
  - Use TypeScript interfaces for type safety

[Source: docs/stories/1-1-project-repository-development-infrastructure.md#Dev-Agent-Record]

### Architecture Alignment

**From epic-1-context.md:**

**Database Configuration:**
- PostgreSQL 16 on Neon (managed PostgreSQL)
- TypeORM 0.3+ with code-first migrations
- Auto-migration enabled per config.yaml
- Connection pooling: max 20 connections
- Retry logic: 10 attempts with exponential backoff
- SSL required in production

**Entity Structure:**
All entities must follow this pattern:
```typescript
@Entity('table_name')
@ObjectType()
export class EntityName {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  // ... other fields with both TypeORM and GraphQL decorators
}
```

**Naming Conventions:**
- Tables: snake_case, plural (users, sessions, contacts)
- Columns: snake_case, singular (phone_number, created_at)
- Entity files: kebab-case (user.entity.ts)
- Entity classes: PascalCase (User, Session, Contact)

### TypeORM Configuration

**Connection Options:**
```typescript
TypeOrmModule.forRootAsync({
  useFactory: () => ({
    type: 'postgres',
    url: process.env.DATABASE_URL,
    entities: [User, Session, Contact],
    synchronize: false, // Use migrations in production
    autoLoadEntities: true,
    ssl: process.env.NODE_ENV === 'production',
    extra: {
      max: 20, // Connection pool size
      connectionTimeoutMillis: 10000,
    },
    retryAttempts: 10,
    retryDelay: 3000,
  }),
}),
```

### Entity Relationships

**User ↔ Session:**
- One User has many Sessions (one-to-many)
- Session belongs to one User (many-to-one)
- Cascade delete: When user deleted, sessions deleted

**User ↔ Contact:**
- One User has many Contacts (contacts list)
- Contact references two Users (userId and contactUserId)
- Both are many-to-one relationships to User

### Migration Strategy

**From architecture.md:**

1. **Generate Migration**: After creating/modifying entities
   ```bash
   npm run migration:generate -- -n MigrationName
   ```

2. **Review Migration**: Always review generated SQL before running

3. **Run Migration**: Apply to database
   ```bash
   npm run migration:run
   ```

4. **Rollback if Needed**:
   ```bash
   npm run migration:revert
   ```

### Database Indexes

**Performance-Critical Indexes (from epic-1-context.md):**

```sql
-- Users
CREATE INDEX idx_users_phone_number ON users(phone_number);
CREATE INDEX idx_users_username ON users(username);

-- Sessions
CREATE INDEX idx_sessions_user_id ON sessions(user_id);
CREATE INDEX idx_sessions_expires_at ON sessions(expires_at);

-- Contacts
CREATE INDEX idx_contacts_user_id ON contacts(user_id);
CREATE INDEX idx_contacts_contact_user_id ON contacts(contact_user_id);
```

TypeORM will generate these automatically if we use `@Index()` decorators.

### Environment Variables

**DATABASE_URL format** (Neon PostgreSQL):
```
postgresql://[user]:[password]@[host]/[database]?sslmode=require
```

Example:
```
DATABASE_URL=postgresql://user:pass@ep-cool-forest-123456.us-east-2.aws.neon.tech/telegram_clone?sslmode=require
```

### Health Check Implementation

**From architecture.md - Monitoring:**

Health check endpoint at `/health/db` should:
1. Attempt database query (SELECT 1)
2. Return 200 OK with `{ status: 'ok', database: 'up' }` if success
3. Return 503 Service Unavailable with error if failure
4. Used by monitoring systems and load balancers

### Testing Standards

**From epic-1-context.md:**

- Unit tests for each entity (validate decorators, relationships)
- Integration tests for database connection and migrations
- Test migration rollback functionality
- Test health check endpoint responses

### Dependencies to Install

```json
{
  "dependencies": {
    "@nestjs/typeorm": "^10.0.0",
    "typeorm": "^0.3.17",
    "pg": "^8.11.0",
    "@nestjs/terminus": "^10.2.0"
  }
}
```

### Potential Challenges

1. **Neon PostgreSQL Connection**: Requires SSL in production, ensure connection string includes `?sslmode=require`
2. **UUID Generation**: PostgreSQL needs uuid-ossp extension enabled (Neon has this by default)
3. **Migration Timing**: Don't run migrations in parallel, ensure sequential execution
4. **Entity Decorators**: Both TypeORM (@Entity, @Column) and GraphQL (@ObjectType, @Field) required for each entity
5. **Relationship Cascading**: Be careful with cascade options, only use where appropriate (e.g., sessions should cascade delete with user)

### Success Criteria

- Database connection successful on backend startup
- All 3 entities (User, Session, Contact) created and mapped
- Initial migration generated and applied
- Health check endpoint returns 200 OK
- Backend builds without TypeScript errors
- No `any` or `unknown` types used

## Dev Agent Record

### Context Reference

- docs/stories/1-2-database-schema-migration-system.context.xml

### Agent Model Used

Claude Sonnet 4.5 (claude-sonnet-4-5-20250929)

### Debug Log References

<!-- Will be populated during implementation -->

### Completion Notes List

<!-- Will be populated after story completion -->

### File List

<!-- Will be populated after story completion -->
