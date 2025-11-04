# Story 1.3: GraphQL API Foundation & WebSocket Setup

Status: ready-for-dev

## Story

As a developer,
I want GraphQL API layer with WebSocket support,
So that clients can query data and receive real-time updates.

## Acceptance Criteria

1. Mercurius GraphQL server configured (code-first approach per config)
2. GraphQL Playground enabled for development
3. WebSocket server configured for real-time messaging
4. Basic Query and Mutation types created
5. GraphQL schema auto-generated from TypeScript types
6. Error handling middleware implemented
7. Request logging configured
8. CORS configured for frontend origin
9. API reachable at `/graphql` endpoint

## Tasks / Subtasks

- [ ] Configure Mercurius GraphQL server (AC: 1, 5)
  - [ ] Install @nestjs/mercurius dependencies (already installed in Story 1.2)
  - [ ] Configure GraphQLModule in app.module.ts with code-first approach
  - [ ] Set up Mercurius adapter with Fastify
  - [ ] Configure schema auto-generation from decorators
  - [ ] Enable GraphQL Playground for development

- [ ] Create basic resolvers (AC: 4)
  - [ ] Create AppResolver with test query
  - [ ] Implement basic Query type with hello query
  - [ ] Verify GraphQL schema generation from entities (User, Session, Contact)
  - [ ] Test queries in GraphQL Playground

- [ ] Configure WebSocket server (AC: 3)
  - [ ] Switch from Express to Fastify adapter (required for WebSocket)
  - [ ] Install @nestjs/websockets and @nestjs/platform-socket.io
  - [ ] Create WebSocket gateway foundation
  - [ ] Configure WebSocket connection handling
  - [ ] Set up basic connection/disconnection events

- [ ] Implement error handling (AC: 6)
  - [ ] Create global exception filter
  - [ ] Handle GraphQL errors with proper error codes
  - [ ] Handle WebSocket errors gracefully
  - [ ] Return structured error responses

- [ ] Configure request logging (AC: 7)
  - [ ] Install winston for structured logging
  - [ ] Configure logger module
  - [ ] Log all GraphQL operations (query/mutation names, execution time)
  - [ ] Log WebSocket connections/disconnections
  - [ ] Add correlation IDs for request tracing

- [ ] Configure CORS and security (AC: 8)
  - [ ] Install helmet for security headers
  - [ ] Configure CORS to allow frontend origin only
  - [ ] Set up CSP headers
  - [ ] Configure rate limiting foundation

- [ ] Test and verify (AC: 1-9)
  - [ ] Verify GraphQL Playground accessible at http://localhost:4000/graphql
  - [ ] Test hello query returns response
  - [ ] Verify schema includes User, Session, Contact types
  - [ ] Test WebSocket connection from client
  - [ ] Verify CORS allows frontend origin
  - [ ] Test error handling with invalid queries
  - [ ] Verify logging captures requests
  - [ ] Run backend build successfully
  - [ ] Commit changes

## Dev Notes

### Learnings from Previous Story

**From Story 1-2-database-schema-migration-system (Status: review)**

- **New Entities Created**:
  - `backend/src/entities/user.entity.ts` - User entity with @ObjectType and @Field decorators
  - `backend/src/entities/session.entity.ts` - Session entity with GraphQL decorators
  - `backend/src/entities/contact.entity.ts` - Contact entity with GraphQL decorators
  - All entities have both TypeORM and GraphQL decorators (ready for schema generation)

- **Dependencies Installed**:
  - @nestjs/graphql, @nestjs/mercurius, graphql, mercurius (already available)
  - @nestjs/typeorm, typeorm, pg (database layer ready)
  - @nestjs/terminus (health checks)

- **Architectural Decisions**:
  - TypeORM module already registered in app.module.ts
  - Database connection configured with retry logic
  - Health check pattern established (/health/db)

- **Key Files to Modify**:
  - `backend/src/app.module.ts` - Add GraphQLModule configuration
  - `backend/src/main.ts` - Switch to Fastify adapter for WebSocket support

- **Technical Patterns**:
  - Code-first approach: GraphQL schema auto-generated from @ObjectType decorators
  - Entities already decorated with @Field - schema generation will be automatic

[Source: docs/stories/1-2-database-schema-migration-system.md#Dev-Agent-Record]

### Architecture Alignment

**From epic-1-context.md:**

**GraphQL Configuration:**
- Mercurius GraphQL server (30% faster than Apollo)
- Code-first approach (schema generated from TypeScript decorators)
- Fastify HTTP server (required by Mercurius)
- GraphQL Playground enabled in development only
- Endpoint: /graphql

**WebSocket Configuration:**
- Fastify WebSocket integration
- Foundation for real-time messaging (Epic 2)
- Connection authentication (will be added in Story 1.4)
- Event-driven architecture

**From architecture.md:**

**Fastify vs Express:**
- Mercurius requires Fastify (not Express)
- Must switch NestJS platform from @nestjs/platform-express to @nestjs/platform-fastify
- Update main.ts: `NestFactory.create<NestFastifyApplication>(AppModule, new FastifyAdapter())`

**GraphQL Module Configuration:**
```typescript
GraphQLModule.forRoot<MercuriusDriverConfig>({
  driver: MercuriusDriver,
  graphiql: process.env.NODE_ENV === 'development',
  autoSchemaFile: true, // Code-first
  sortSchema: true,
})
```

### Dependencies to Install

Most dependencies already installed in Story 1.2:
- ✅ @nestjs/graphql
- ✅ @nestjs/mercurius
- ✅ graphql
- ✅ mercurius

New dependencies needed:
```json
{
  "dependencies": {
    "@nestjs/platform-fastify": "^11.0.0", // Already installed in Story 1.1
    "@fastify/static": "^8.0.0",
    "@nestjs/websockets": "^11.0.0",
    "@nestjs/platform-socket.io": "^11.0.0",
    "winston": "^3.11.0",
    "helmet": "^7.1.0"
  }
}
```

### Key Technical Decisions

**1. Switch to Fastify Adapter:**
- Current: NestFactory.create(AppModule) uses Express by default
- Required: NestFactory.create<NestFastifyApplication>(AppModule, new FastifyAdapter())
- Impact: Enables Mercurius and WebSocket support

**2. Code-First GraphQL:**
- Schema auto-generated from @ObjectType entities
- Entities already have @Field decorators (Story 1.2)
- autoSchemaFile: true generates schema.gql automatically

**3. WebSocket Foundation:**
- Basic gateway for connection handling
- Authentication will be added in Story 1.4
- Real-time events will be implemented in Epic 2

### CORS Configuration

**Allowed Origins:**
- Development: http://localhost:3000 (frontend dev server)
- Production: Will be configured via environment variable

**CORS Options:**
```typescript
app.enableCors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
})
```

### Logging Strategy

**Winston Configuration:**
- Structured JSON logs
- Log levels: error, warn, info, debug
- Development: Console transport with colorization
- Production: File transport with rotation

**What to Log:**
- GraphQL operation names and execution time
- WebSocket connections/disconnections
- Error details with stack traces
- Request correlation IDs

### Testing Standards

- Unit tests for resolvers
- Integration tests for GraphQL queries/mutations
- WebSocket connection tests
- CORS tests
- Error handling tests

### Success Criteria

- GraphQL Playground accessible at http://localhost:4000/graphql
- Can query User, Session, Contact types
- Test mutation works
- WebSocket connection successful
- CORS allows frontend requests
- Proper error responses
- Logging captures all operations

### References

- [Source: docs/epic-1-context.md#APIs-and-Interfaces]
- [Source: docs/architecture.md#Technology-Stack-Details]
- [Source: docs/architecture.md#ADR-001-Why-Mercurius-over-Apollo]
- [Source: docs/architecture.md#Integration-Points]
- [Source: docs/epics.md#Story-1.3]

## Dev Agent Record

### Context Reference

- docs/stories/1-3-graphql-api-foundation-websocket-setup.context.xml

### Agent Model Used

Claude Sonnet 4.5 (claude-sonnet-4-5-20250929)

### Debug Log References

<!-- Will be populated during implementation -->

### Completion Notes List

<!-- Will be populated after story completion -->

### File List

<!-- Will be populated after story completion -->
