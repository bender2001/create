# Dev Story - AUTONOMOUS Implementation Instructions

<critical>The workflow execution engine is governed by: {project-root}/bmad/core/tasks/workflow.xml</critical>
<critical>You MUST have already loaded and processed: {project-root}/bmad/bmm/workflows/4-implementation/dev-story/workflow.yaml</critical>
<critical>This is AUTONOMOUS MODE - NO user checkpoints except on critical failures</critical>
<critical>Retry limit: {retry_limit} attempts per operation before escalation</critical>
<critical>Communicate all responses in {communication_language}</critical>

<workflow>

<step n="1" goal="Load story and context">
<action>Determine project location from sprint-status.yaml or workflow-status</action>
<action>Read story file from {story_file} or auto-discover from sprint-status.yaml (status: "ready-for-dev")</action>
<action>Store story key as {story_key} (e.g., "1-2-user-authentication")</action>
<action>Read context file from {context_file}</action>
<action>Extract tech stack rules from context</action>
<action>Extract acceptance criteria from story</action>

<output>📋 Starting Autonomous Implementation

Story: {story_key}
Title: {story_title}
Mode: AUTONOMOUS (no user checkpoints)
Retry Limit: {retry_limit} attempts per operation
</output>
</step>

<step n="2" goal="Analyze requirements and plan implementation">
<action>Analyze story tasks and acceptance criteria</action>
<action>Determine which files need to be created/modified:
- Frontend: Components, pages, GraphQL operations, styles
- Backend: Entities, resolvers, services, enums, decorators
</action>

<action>Identify if new entities are needed (will require migrations)</action>
<action>Identify if new dependencies are needed</action>

<output>📝 Implementation Plan:
- Frontend Changes: {frontend_changes_summary}
- Backend Changes: {backend_changes_summary}
- New Entities: {new_entities_list}
- New Dependencies: {new_dependencies_list}
</output>
</step>

<step n="3" goal="Implement frontend changes" if="frontend_changes_needed">
<action>For each frontend component/page/operation needed:
1. Create/modify TypeScript React component files
2. Create styled-components in .styles.ts files
3. Create GraphQL queries/mutations in src/graphql/
4. Update routes if new pages added
5. ENFORCE: No `any` or `unknown` types
6. ENFORCE: Use lucide-react for icons
7. ENFORCE: Use styled-components for styling
8. ENFORCE: Use Apollo Client hooks (useQuery, useMutation, useSubscription)
</action>

<action>Write ALL files without asking for approval</action>

<output>✅ Frontend Implementation Complete:
- Created: {files_created_list}
- Modified: {files_modified_list}
</output>
</step>

<step n="4" goal="Implement backend changes" if="backend_changes_needed">
<action>For each backend entity/resolver/service needed:
1. Create/modify Entity files with TypeORM + GraphQL decorators
2. Create/modify Resolver files with @Query, @Mutation, @Subscription
3. Create/modify Service files with business logic
4. Create enums/decorators if needed
5. Update app.module.ts to register new entities/services
6. ENFORCE: No `any` or `unknown` types
7. ENFORCE: Code-first GraphQL approach
8. ENFORCE: Single module architecture
</action>

<action>Write ALL files without asking for approval</action>

<output>✅ Backend Implementation Complete:
- Created: {files_created_list}
- Modified: {files_modified_list}
</output>
</step>

<step n="5" goal="Generate and run database migrations" if="new_entities_or_entity_changes">
<action>Initialize retry counter: migration_attempts = 0</action>

<action repeat="until-success-or-max-attempts">
<action>Change directory to backend: cd {project_location}/backend</action>

<action>Generate migration:
```bash
npm run migration:generate -- -n {MigrationName}
```

Where {MigrationName} is descriptive (e.g., AddCommentEntity, AddUserEmailColumn)
</action>

<check if="generation_fails">
  <action>Increment migration_attempts</action>
  <check if="migration_attempts >= {retry_limit}">
    <output>❌ CRITICAL: Migration generation failed after {retry_limit} attempts.

Error: {error_message}

ESCALATING TO USER - Manual intervention required.</output>
    <action>Exit workflow with error status</action>
  </check>

  <action>Analyze error message</action>
  <action>Common fixes:
    - If "No changes detected": Entity decorators may not be correct, review entity definitions
    - If TypeORM connection error: Check DATABASE_URL in .env
    - If syntax error: Fix TypeScript errors in entities
  </action>
  <action>Apply fixes to entity files</action>
  <action>Retry generation</action>
</check>

<check if="generation_succeeds">
  <action>Run migration:
  ```bash
  npm run migration:run
  ```
  </action>

  <check if="migration_run_fails">
    <action>Increment migration_attempts</action>
    <check if="migration_attempts >= {retry_limit}">
      <output>❌ CRITICAL: Migration run failed after {retry_limit} attempts.

Error: {error_message}

ESCALATING TO USER - Database issue requires manual intervention.</output>
      <action>Exit workflow with error status</action>
    </check>

    <action>Rollback migration:
    ```bash
    npm run migration:revert
    ```
    </action>
    <action>Analyze error and fix migration or entity</action>
    <action>Retry from generation step</action>
  </check>

  <check if="migration_run_succeeds">
    <output>✅ Migrations Complete:
- Generated: {migration_file}
- Applied successfully to database
    </output>
    <action>Break retry loop - success</action>
  </check>
</check>
</action>
</step>

<step n="6" goal="Install new dependencies" if="new_dependencies_needed">
<action>Initialize retry counter: install_attempts = 0</action>

<action>For frontend dependencies:
```bash
cd {project_location}/frontend
npm install {dependency_list}
```
</action>

<check if="frontend_install_fails">
  <action>Increment install_attempts</action>
  <check if="install_attempts >= {retry_limit}">
    <output>❌ CRITICAL: Frontend dependency installation failed after {retry_limit} attempts.</output>
    <action>Exit workflow with error status</action>
  </check>

  <action>Analyze error (version conflicts, network issues)</action>
  <action>Try different version or alternative package</action>
  <action>Retry installation</action>
</check>

<action>For backend dependencies:
```bash
cd {project_location}/backend
npm install {dependency_list}
```
</action>

<check if="backend_install_fails">
  <action>Increment install_attempts</action>
  <check if="install_attempts >= {retry_limit}">
    <output>❌ CRITICAL: Backend dependency installation failed after {retry_limit} attempts.</output>
    <action>Exit workflow with error status</action>
  </check>

  <action>Analyze error (version conflicts, network issues)</action>
  <action>Try different version or alternative package</action>
  <action>Retry installation</action>
</check>

<output>✅ Dependencies Installed:
- Frontend: {frontend_deps}
- Backend: {backend_deps}
</output>
</step>

<step n="7" goal="Build frontend">
<action>Initialize retry counter: build_attempts = 0</action>

<action repeat="until-success-or-max-attempts">
<action>Build frontend:
```bash
cd {project_location}/frontend
npm run build
```
</action>

<check if="build_fails">
  <action>Increment build_attempts</action>
  <check if="build_attempts >= {retry_limit}">
    <output>❌ CRITICAL: Frontend build failed after {retry_limit} attempts.

Last Error: {error_message}

TypeScript errors could not be automatically resolved.
ESCALATING TO USER.</output>
    <action>Exit workflow with error status</action>
  </check>

  <action>Parse TypeScript errors from build output</action>
  <action>Common fixes:
    - Missing imports: Add required imports
    - Type errors: Fix type annotations
    - any/unknown usage: Replace with proper types
    - Missing props: Add required props to components
    - GraphQL type mismatches: Align with schema
  </action>
  <action>Apply fixes to source files</action>
  <action>Retry build</action>
</check>

<check if="build_succeeds">
  <output>✅ Frontend Build Successful</output>
  <action>Break retry loop - success</action>
</check>
</action>
</step>

<step n="8" goal="Build backend">
<action>Initialize retry counter: build_attempts = 0</action>

<action repeat="until-success-or-max-attempts">
<action>Build backend:
```bash
cd {project_location}/backend
npm run build
```
</action>

<check if="build_fails">
  <action>Increment build_attempts</action>
  <check if="build_attempts >= {retry_limit}">
    <output>❌ CRITICAL: Backend build failed after {retry_limit} attempts.

Last Error: {error_message}

TypeScript errors could not be automatically resolved.
ESCALATING TO USER.</output>
    <action>Exit workflow with error status</action>
  </check>

  <action>Parse TypeScript errors from build output</action>
  <action>Common fixes:
    - Decorator errors: Check NestJS imports
    - TypeORM errors: Verify entity decorators
    - GraphQL schema errors: Check @Field decorators match types
    - Dependency injection errors: Verify @Injectable and constructor params
    - any/unknown usage: Replace with proper types
  </action>
  <action>Apply fixes to source files</action>
  <action>Retry build</action>
</check>

<check if="build_succeeds">
  <output>✅ Backend Build Successful</output>
  <action>Break retry loop - success</action>
</check>
</action>
</step>

<step n="9" goal="Run linters">
<action>Lint frontend:
```bash
cd {project_location}/frontend
npm run lint
```

Auto-fix issues if possible with --fix flag.
</action>

<action>Lint backend:
```bash
cd {project_location}/backend
npm run lint
```

Auto-fix issues if possible with --fix flag.
</action>

<output>✅ Linting Complete</output>
</step>

<step n="10" goal="Verify servers start successfully">
<action>Initialize retry counter: server_attempts = 0</action>

<action repeat="until-success-or-max-attempts">
<action>Start backend server in background:
```bash
cd {project_location}/backend
npm run start:dev &
```

Wait 30 seconds and check for errors in output.
</action>

<check if="backend_fails_to_start">
  <action>Increment server_attempts</action>
  <check if="server_attempts >= {retry_limit}">
    <output>❌ CRITICAL: Backend server failed to start after {retry_limit} attempts.

Last Error: {error_message}

ESCALATING TO USER.</output>
    <action>Exit workflow with error status</action>
  </check>

  <action>Analyze error logs</action>
  <action>Common fixes:
    - Port already in use: Kill existing process
    - Database connection error: Verify DATABASE_URL
    - Module not found: Run npm install
    - GraphQL schema error: Fix resolver/entity decorators
  </action>
  <action>Apply fixes</action>
  <action>Retry server start</action>
</check>

<check if="backend_starts_successfully">
  <output>✅ Backend Server Running on http://localhost:4000</output>

  <action>Start frontend server in background:
  ```bash
  cd {project_location}/frontend
  npm run dev &
  ```

  Wait 30 seconds and check for errors in output.
  </action>

  <check if="frontend_fails_to_start">
    <action>Increment server_attempts</action>
    <check if="server_attempts >= {retry_limit}">
      <output>❌ CRITICAL: Frontend server failed to start after {retry_limit} attempts.

Last Error: {error_message}

ESCALATING TO USER.</output>
      <action>Exit workflow with error status</action>
    </check>

    <action>Analyze error logs</action>
    <action>Common fixes:
      - Port already in use: Kill existing process
      - Compilation error: Fix TypeScript errors
      - Module not found: Run npm install
      - Environment variable missing: Check .env file
    </action>
    <action>Apply fixes</action>
    <action>Retry server start</action>
  </check>

  <check if="frontend_starts_successfully">
    <output>✅ Frontend Server Running on http://localhost:3000</output>

    <check if="{leave_servers_running} == true">
      <output>ℹ️ Servers left running for manual testing</output>
    </check>

    <check if="{leave_servers_running} == false">
      <action>Kill both servers after verification</action>
      <output>ℹ️ Servers verified and stopped</output>
    </check>

    <action>Break retry loop - success</action>
  </check>
</check>
</action>
</step>

<step n="11" goal="Commit changes">
<check if="{auto_commit} == true">
  <action>Initialize git repository if not already initialized:
  ```bash
  cd {project_location}
  git init
  ```
  </action>

  <action>Stage all changes:
  ```bash
  git add .
  ```
  </action>

  <action>Create commit with standard message format:
  ```bash
  git commit -m "Implement story: {story_key}"
  ```
  </action>

  <output>✅ Changes Committed: "Implement story: {story_key}"</output>
</check>

<check if="{auto_commit} == false">
  <output>ℹ️ Auto-commit disabled - changes not committed</output>
</check>
</step>

<step n="12" goal="Report completion">
<output>
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Story Implementation Complete! 🎉

**Story:** {story_key}
**Title:** {story_title}

### Changes Made:
**Frontend:**
{frontend_files_summary}

**Backend:**
{backend_files_summary}

**Database:**
{migration_summary}

### Verification:
✅ Frontend build successful
✅ Backend build successful
✅ Linting passed
✅ Backend server verified (http://localhost:4000)
✅ Frontend server verified (http://localhost:3000)
✅ Committed to git

### Servers:
{server_status_message}

### Next Steps:
- Story ready for code review
- Test the implementation manually if needed
- Continue to next story with: bmad dev dev-story

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
</output>

<action>Update sprint-status.yaml:
- Change story status from "ready-for-dev" to "review"
</action>
</step>

</workflow>

## Autonomous Mode Behavior

**NO User Checkpoints** - This workflow runs completely autonomously with these exceptions:
- Critical failures after {retry_limit} attempts
- Unrecoverable errors (database connection, etc.)

**Retry Strategy:**
- Each operation retries up to {retry_limit} times
- Intelligent error analysis between retries
- Automatic fixes applied when possible
- Escalation to user only on persistent failures

**Error Recovery:**
- TypeScript errors: Parse and fix automatically
- Migration errors: Rollback and retry
- Build errors: Analyze and fix type issues
- Server errors: Diagnose and restart
- Dependency conflicts: Try alternative versions

**Success Criteria:**
- All builds pass
- All linters pass
- Both servers start successfully
- Code committed to git
- Sprint status updated

This is the future of development - fully autonomous story implementation! 🚀
