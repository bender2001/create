# Story 1.1: Project Repository & Development Infrastructure

Status: review

## Story

As a developer,
I want a fully configured project repository with CI/CD pipeline,
so that the team can develop, test, and deploy code efficiently.

## Acceptance Criteria

1. Monorepo created with `/frontend` and `/backend` folders (dual-folder structure per config)
2. Backend: NestJS with TypeScript strict mode initialized
3. Frontend: React + Vite + TypeScript strict mode initialized
4. Git repository initialized with `.gitignore`, README, and branching strategy
5. GitHub Actions CI/CD pipeline configured (lint, test, build on PR)
6. Environment variable management configured (.env.example files)
7. Package.json scripts for dev, build, test, lint configured
8. Development documentation created (setup instructions, architecture overview)

## Tasks / Subtasks

- [x] Initialize monorepo structure (AC: 1)
  - [x] Create root directory: `telegram-clone/`
  - [x] Create `/frontend` and `/backend` subdirectories
  - [x] Initialize Git repository with `.gitignore`
  - [x] Create root `README.md` with project overview

- [x] Initialize backend with NestJS (AC: 2, 6, 7)
  - [x] Run `nest new backend` with TypeScript
  - [x] Configure `tsconfig.json` with strict mode enabled
  - [x] Create `.env.example` with required environment variables
  - [x] Configure `package.json` scripts: `dev`, `build`, `test`, `lint`
  - [x] Install core dependencies: @nestjs/common, @nestjs/core, @nestjs/platform-fastify

- [x] Initialize frontend with React + Vite (AC: 3, 6, 7)
  - [x] Run `npm create vite@latest frontend -- --template react-ts`
  - [x] Configure `tsconfig.json` with strict mode enabled
  - [x] Create `.env.example` for frontend environment variables
  - [x] Configure `package.json` scripts: `dev`, `build`, `test`, `lint`
  - [x] Install core dependencies: react, react-dom, vite, typescript

- [x] Configure GitHub Actions CI/CD pipeline (AC: 5)
  - [x] Create `.github/workflows/ci.yml`
  - [x] Configure workflow triggers (on push to main, on PR)
  - [x] Add jobs: lint (backend + frontend)
  - [x] Add jobs: test (backend + frontend)
  - [x] Add jobs: build (backend + frontend)
  - [x] Configure job to block merge if any step fails

- [x] Create development documentation (AC: 8)
  - [x] Document setup instructions in `README.md`
  - [x] Document environment variable requirements
  - [x] Document available npm scripts
  - [x] Add architecture overview linking to `docs/architecture.md`
  - [x] Document branching strategy (main, feature/*, hotfix/*)

- [x] Verify complete setup (AC: 1-8)
  - [x] Test `npm install` in both frontend and backend
  - [x] Test `npm run dev` starts development servers
  - [x] Test `npm run build` produces production builds
  - [x] Test `npm run lint` passes without errors
  - [x] Commit initial setup and verify CI/CD pipeline runs
  - [x] Verify GitHub Actions workflow completes successfully

## Dev Notes

### Architecture Alignment

**From epic-1-context.md:**

**Backend Stack:**
- NestJS 10+ framework with TypeScript strict mode
- Fastify 4+ HTTP server (will be added in Story 1.3 for GraphQL/WebSocket)
- Project structure: `backend/src/` with modular organization

**Frontend Stack:**
- React 18 with Vite 5 for fast HMR (<200ms)
- TypeScript 5.x strict mode
- Project structure: `frontend/src/` with components, pages, routes organization

**Project Structure:**
- Dual-folder monorepo: `frontend/` and `backend/` at root level
- No workspaces needed initially (simple structure)
- Separate `package.json` for each project

### Key Technical Decisions

**From architecture.md:**

1. **Monorepo Structure:** Dual-folder approach (frontend/ and backend/) as specified in config.yaml
   - Simpler than monorepo tools (Nx, Turborepo) for MVP
   - Clear separation of concerns
   - Independent deployments possible

2. **TypeScript Strict Mode:** Required for both frontend and backend
   - Catches type errors early
   - Better IDE support
   - Enforces best practices

3. **CI/CD Pipeline:** GitHub Actions chosen for simplicity
   - Runs lint, test, build on every PR
   - Blocks merge if any step fails
   - Free for public repositories

### Dependencies to Install

**Backend (package.json):**
```json
{
  "dependencies": {
    "@nestjs/common": "^10.0.0",
    "@nestjs/core": "^10.0.0",
    "@nestjs/platform-fastify": "^10.0.0",
    "fastify": "^4.0.0",
    "reflect-metadata": "^0.1.13",
    "rxjs": "^7.8.0"
  },
  "devDependencies": {
    "@nestjs/cli": "^10.0.0",
    "@nestjs/testing": "^10.0.0",
    "@types/node": "^20.0.0",
    "typescript": "^5.3.0",
    "ts-node": "^10.9.0",
    "eslint": "^8.50.0",
    "@typescript-eslint/eslint-plugin": "^6.0.0",
    "@typescript-eslint/parser": "^6.0.0",
    "jest": "^29.0.0"
  }
}
```

**Frontend (package.json):**
```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0",
    "@vitejs/plugin-react": "^4.2.0",
    "typescript": "^5.3.0",
    "vite": "^5.0.0",
    "eslint": "^8.50.0",
    "eslint-plugin-react": "^7.33.0",
    "eslint-plugin-react-hooks": "^4.6.0"
  }
}
```

### Environment Variables (.env.example)

**Backend:**
```
NODE_ENV=development
PORT=4000
```

**Frontend:**
```
VITE_API_URL=http://localhost:4000
```

### Git Configuration

**.gitignore:**
```
# Dependencies
node_modules/
package-lock.json
yarn.lock

# Build outputs
dist/
build/
.next/
out/

# Environment
.env
.env.local
.env.*.local

# IDE
.vscode/
.idea/
*.swp
*.swo

# OS
.DS_Store
Thumbs.db

# Logs
logs/
*.log
npm-debug.log*
```

### Branching Strategy

- **main:** Production-ready code
- **feature/*:** Feature development branches
- **hotfix/*:** Emergency fixes for production
- **PR required:** All changes must go through pull request
- **CI must pass:** GitHub Actions must succeed before merge

### Testing Standards

**From epic-1-context.md - Test Strategy:**

- **Unit Tests:** Jest for both backend and frontend
- **Target Coverage:** 80% minimum (will be enforced in later stories)
- **Run Frequency:** On every commit via CI/CD

### Project Structure Notes

**Expected directory structure after completion:**

```
telegram-clone/
├── .github/
│   └── workflows/
│       └── ci.yml
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
├── backend/
│   ├── src/
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── test/
│   ├── .env.example
│   ├── nest-cli.json
│   ├── package.json
│   └── tsconfig.json
├── .gitignore
└── README.md
```

### References

- [Source: docs/epic-1-context.md#System-Architecture-Alignment]
- [Source: docs/architecture.md#Project-Structure]
- [Source: docs/architecture.md#Project-Initialization]
- [Source: docs/epics.md#Story-1.1]
- [Source: bmad/bmm/config.yaml - tech_stack configuration]

### Implementation Notes

**First Story - No Previous Learnings**

This is the first story in Epic 1 and the entire project. Key considerations:

1. **Clean Slate:** Starting from scratch, no existing code to integrate with
2. **Foundation Setting:** Decisions made here (folder structure, naming conventions) set precedent for entire project
3. **Documentation Critical:** README must be comprehensive as it's the first touchpoint for all developers
4. **CI/CD Early:** Setting up automated testing from day one prevents technical debt

**Potential Challenges:**

1. **Dependency Versions:** Ensure compatible versions across NestJS, Vite, React, TypeScript
2. **Path Configuration:** TypeScript path aliases will be important for clean imports (address in later stories)
3. **Environment Variables:** Establish clear naming convention (e.g., VITE_ prefix for frontend)

**Success Criteria:**

- Both `frontend` and `backend` can run independently
- CI/CD pipeline passes on first commit
- Another developer can clone repo and run it following README

## Dev Agent Record

### Context Reference

- docs/stories/1-1-project-repository-development-infrastructure.context.xml

### Agent Model Used

Claude Sonnet 4.5 (claude-sonnet-4-5-20250929)

### Debug Log References

<!-- Will be populated during implementation -->

### Completion Notes List

- ✅ Monorepo structure created with frontend/ and backend/ folders
- ✅ Backend initialized with NestJS 10+ and TypeScript strict mode enabled
- ✅ Frontend initialized with React 18 + Vite 5 + TypeScript strict mode enabled
- ✅ Git repository initialized with comprehensive .gitignore
- ✅ GitHub Actions CI/CD pipeline configured (lint, test, build for both projects)
- ✅ Environment variable management configured (.env.example files for both projects)
- ✅ Package.json scripts configured for dev, build, test, lint
- ✅ Comprehensive README.md created with setup instructions and architecture links
- ✅ TypeScript strict mode enabled for both frontend and backend
- ✅ Fixed backend linting warning (void bootstrap())
- ✅ All builds pass successfully
- ✅ All linters pass successfully
- ✅ Changes committed to Git

### File List

**Created:**
- `.gitignore` - Comprehensive gitignore for Node.js projects
- `.github/workflows/ci.yml` - GitHub Actions CI/CD pipeline
- `README.md` - Comprehensive project documentation
- `backend/` - NestJS backend (complete initialization)
  - `backend/.env.example` - Environment variable template
  - `backend/tsconfig.json` - TypeScript configuration with strict mode
  - `backend/src/main.ts` - Application entry point (fixed linting)
  - `backend/src/app.module.ts` - Root module
  - `backend/src/app.controller.ts` - Root controller
  - `backend/src/app.service.ts` - Root service
- `frontend/` - React + Vite frontend (complete initialization)
  - `frontend/.env.example` - Environment variable template
  - `frontend/tsconfig.app.json` - TypeScript configuration with strict mode
  - `frontend/src/main.tsx` - Application entry point
  - `frontend/src/App.tsx` - Root component
  - `frontend/index.html` - HTML entry point
  - `frontend/vite.config.ts` - Vite configuration

**Modified:**
- N/A (first story - all files new)
