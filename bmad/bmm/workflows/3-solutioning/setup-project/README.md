# Setup Project Workflow (v7 - New)

## Overview

The Setup Project workflow is a **v7 autonomous scaffolding** system that generates complete, production-ready project structures with opinionated tech stack, environment configuration, and build verification. This workflow auto-chains from the architecture workflow, eliminating manual project setup and ensuring consistency across all BMM projects.

## Key Features

**v7 Autonomous Features:**
- **Complete Project Generation**: Frontend and backend structures with 25+ files
- **Zero Manual Setup**: No manual npm init, folder creation, or configuration
- **Environment Management**: Automatic .env file generation with database credentials
- **Build Verification**: Validates both frontend and backend build successfully
- **Git Initialization**: Sets up version control automatically
- **Migration Setup**: Generates initial database migrations
- **Template-Based**: Uses production-ready templates from `bmad/bmm/templates/`

**Tech Stack:**
- **Frontend**: React 18 + Vite 5 + TypeScript + styled-components + Apollo Client
- **Backend**: NestJS + Mercurius (GraphQL) + TypeORM + PostgreSQL (Neon)
- **Folder Structure**: Dual-folder (frontend/ and backend/ at project root)

## Usage

### Auto-Invoked (v7 Default)

```bash
# Architecture workflow automatically chains to setup-project
bmad architect architecture
# → Creates architecture.md
# → Auto-invokes setup-project
# → Generates complete project structure
```

### Manual Invocation

```bash
workflow setup-project
```

### Configuration

- **project_location**: User provides path where project should be created
- **tech_stack**: Loaded from `bmad/bmm/config.yaml`
- **templates**: Uses files from `bmad/bmm/templates/frontend/` and `backend/`

## Workflow Structure

### Files Included

```
setup-project/
├── workflow.yaml           # Configuration and metadata
├── instructions.md         # Step-by-step execution guide
├── checklist.md           # Validation criteria
└── README.md              # This file
```

## Workflow Process

### Phase 1: Location and Architecture (Step 1)

- **Load Architecture**: Reads architecture document for project context
- **Request Location**: Asks user where to create project folders
- **Validate Path**: Ensures location is accessible and writable
- **Create Root**: Creates project root directory if needed

### Phase 2: Frontend Scaffolding (Steps 2-3)

- **Generate Structure**: 15+ files including components, pages, routing
- **Package Configuration**: package.json with React 18, Vite 5, TypeScript
- **Apollo Setup**: GraphQL client configured for backend connection
- **Theme System**: styled-components with ThemeProvider
- **Build Config**: vite.config.ts, tsconfig.json, tsconfig.node.json
- **Environment**: .env and .env.example with VITE_API_URL

### Phase 3: Backend Scaffolding (Steps 4-5)

- **Generate Structure**: 10+ files including entities, resolvers, services
- **Package Configuration**: package.json with NestJS, Mercurius, TypeORM
- **Database Setup**: TypeORM config for PostgreSQL (Neon)
- **Example Code**: User entity/resolver/service as template
- **Build Config**: nest-cli.json, tsconfig.json, tsconfig.build.json
- **Environment**: .env and .env.example with DATABASE_URL

### Phase 4: Database Configuration (Step 6)

- **Request Credentials**: Asks for Neon PostgreSQL connection string
- **Update .env Files**: Sets DATABASE_URL in backend/.env
- **Connection Test**: Verifies database connection works
- **Migration Setup**: Configures TypeORM migrations

### Phase 5: Verification (Steps 7-8)

- **Install Dependencies**: Runs npm install in both frontend and backend
- **Frontend Build**: Validates React + Vite build succeeds
- **Backend Build**: Validates NestJS build succeeds
- **Initial Migration**: Generates and runs first migration
- **Git Init**: Initializes git repository with .gitignore

### Phase 6: Completion (Step 9)

- **Report Summary**: Lists all generated files and configurations
- **Next Steps Guidance**: Directs user to Phase 4 (sprint-planning)
- **Server Commands**: Provides npm run dev commands for testing

## Output

### Generated Project Structure

```
{project_location}/
├── frontend/                   # React + Vite + TypeScript
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── graphql/
│   │   └── theme/
│   ├── package.json
│   ├── vite.config.ts
│   └── .env
├── backend/                    # NestJS + Mercurius + TypeORM
│   ├── src/
│   │   ├── entities/
│   │   ├── resolvers/
│   │   ├── services/
│   │   └── main.ts
│   ├── migrations/
│   ├── package.json
│   ├── nest-cli.json
│   └── .env
├── .git/
└── .gitignore
```

**Total Files Created**: ~25 production-ready files
**Setup Time**: 5-15 minutes depending on npm install speed

## Requirements

- **Architecture Document**: Must exist at `{output_folder}/architecture.md`
- **Neon Database**: PostgreSQL connection string required
- **Node.js**: v18+ installed
- **npm**: v9+ installed
- **Git**: For version control initialization

## Best Practices

### Before Starting

1. **Complete Architecture**: Ensure architecture workflow has run and produced architecture.md
2. **Prepare Database**: Have Neon PostgreSQL database created and connection string ready
3. **Choose Location**: Decide where project should be created (outside BMad directory)

### During Execution

1. **Provide Valid Path**: Use absolute paths, ensure write permissions
2. **Keep Connection String**: Save Neon connection string securely
3. **Wait for npm install**: Let dependency installation complete fully

### After Completion

1. **Test Servers**: Verify both frontend and backend start successfully
2. **Check Database**: Confirm initial migration ran and database is accessible
3. **Commit Initial State**: git add . && git commit -m "Initial project setup"

## Troubleshooting

### Common Issues

**Issue**: npm install fails or times out

- **Solution**: Check internet connection, try running npm install manually
- **Check**: Ensure Node.js v18+ and npm v9+ are installed

**Issue**: Database connection fails

- **Solution**: Verify Neon connection string format and database is active
- **Check**: Test connection string with psql or database client

**Issue**: Build failures

- **Solution**: Check generated tsconfig.json and ensure all dependencies installed
- **Check**: Run npm run build manually to see detailed error messages

**Issue**: Permission denied creating project directory

- **Solution**: Choose location where you have write permissions
- **Check**: Try creating directory manually first to verify permissions

## Integration with BMM

**Auto-Chaining (v7)**:
- Architecture workflow automatically invokes setup-project after completion
- Seamless Phase 2 → Phase 3 transition
- No manual invocation needed in normal flow

**Manual Usage**:
- Can be run standalone if architecture already exists
- Useful for regenerating project structure

**Next Phase**:
- After setup-project completes, proceed to Phase 4 (sprint-planning)
- Project structure is ready for story implementation

## Version History

- **v7.0.0** - Initial release as part of v7 transformation
  - Autonomous project scaffolding
  - Auto-chaining from architecture
  - Template-based generation
  - Build verification
  - Environment management

## Support

For issues or questions:

- Review architecture workflow for prerequisite setup
- Check templates at `bmad/bmm/templates/` for customization
- Validate output using `checklist.md`
- Consult v7 transformation summary for full context

---

_Part of the BMad Method v7 - BMM (Method) Module - Autonomous Project Scaffolding_
