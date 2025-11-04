# Setup Project - Autonomous Project Scaffolding Instructions

<critical>The workflow execution engine is governed by: {project-root}/bmad/core/tasks/workflow.xml</critical>
<critical>You MUST have already loaded and processed: {project-root}/bmad/bmm/workflows/3-solutioning/setup-project/workflow.yaml</critical>
<critical>This workflow generates a COMPLETE production-ready project structure</critical>
<critical>Communicate all responses in {communication_language}</critical>

<workflow>

<step n="1" goal="Determine project location and load architecture">
<action>Load the architecture document from: {architecture_file}</action>
<action>Extract project name from architecture or PRD</action>

<ask>Where should I create the project?

Please provide the full path where the frontend/ and backend/ folders should be created.
Example: C:\Users\{user_name}\Desktop\my-projects\{project_name}

Note: This should be OUTSIDE your current BMad installation directory.</ask>

<action>Store the provided path as {project_location}</action>
<action>Validate that {project_location} is accessible and writable</action>
<action>Create {project_location} directory if it doesn't exist</action>
</step>

<step n="2" goal="Generate frontend structure with React + Vite + TypeScript">
<action>Load tech stack configuration from {tech_stack}</action>

<action>Create frontend folder structure at {project_location}/frontend/:

```
frontend/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   └── Layout/
│   │       ├── Layout.tsx
│   │       └── Layout.styles.ts
│   ├── pages/
│   │   └── Home.tsx
│   ├── routes/
│   │   └── index.tsx
│   ├── graphql/
│   │   ├── client.ts
│   │   ├── queries/
│   │   └── mutations/
│   ├── theme/
│   │   └── theme.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── vite-env.d.ts
├── .env.example
├── .env
├── .gitignore
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
└── README.md
```
</action>

<action>Generate package.json with dependencies:
- react ^18.3.0
- react-dom ^18.3.0
- react-router-dom ^6.23.0
- styled-components ^6.1.0
- @apollo/client ^3.9.0
- graphql ^16.8.0
- lucide-react ^0.index.html379.0

DevDependencies:
- @vitejs/plugin-react ^4.2.0
- vite ^5.2.0
- typescript ^5.4.0
- @types/react ^18.3.0
- @types/react-dom ^18.3.0
- @types/styled-components ^5.1.0
</action>

<action>Generate tsconfig.json with strict mode:
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "noImplicitAny": true,
    "noImplicitThis": true,
    "strictNullChecks": true,
    "types": ["vite/client"]
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

CRITICAL: Ensure "noImplicitAny": true to enforce no `any` types.
</action>

<action>Generate vite.config.ts with React plugin</action>
<action>Generate main.tsx with React Router setup</action>
<action>Generate App.tsx with styled-components ThemeProvider</action>
<action>Generate theme.ts with base theme configuration</action>
<action>Generate graphql/client.ts with Apollo Client setup (placeholder endpoint)</action>
<action>Generate Layout component with styled-components</action>
<action>Generate Home page component</action>
<action>Generate routes/index.tsx with React Router configuration</action>
<action>Generate .gitignore with node_modules, dist, .env</action>
<action>Generate README.md with project info and setup instructions</action>

<action>Report: Frontend structure created at {project_location}/frontend/</action>
</step>

<step n="3" goal="Generate backend structure with NestJS + Mercurius + TypeORM">
<action>Create backend folder structure at {project_location}/backend/:

```
backend/
├── src/
│   ├── entities/
│   │   └── User.entity.ts
│   ├── resolvers/
│   │   └── User.resolver.ts
│   ├── services/
│   │   └── User.service.ts
│   ├── decorators/
│   │   └── (empty, ready for custom decorators)
│   ├── enums/
│   │   └── (empty, ready for enums)
│   ├── config/
│   │   ├── database.config.ts
│   │   └── graphql.config.ts
│   ├── migrations/
│   │   └── (will be generated)
│   ├── app.module.ts
│   └── main.ts
├── .env.example
├── .env
├── .gitignore
├── nest-cli.json
├── package.json
├── tsconfig.json
├── tsconfig.build.json
└── README.md
```
</action>

<action>Generate package.json with dependencies:
- @nestjs/core ^10.3.0
- @nestjs/common ^10.3.0
- @nestjs/platform-fastify ^10.3.0
- @nestjs/graphql ^12.1.0
- @nestjs/mercurius ^12.1.0
- mercurius ^14.1.0
- graphql ^16.8.0
- @nestjs/typeorm ^10.0.0
- typeorm ^0.3.20
- pg ^8.11.0
- reflect-metadata ^0.2.0
- rxjs ^7.8.0

DevDependencies:
- @nestjs/cli ^10.3.0
- @nestjs/schematics ^10.1.0
- typescript ^5.4.0
- @types/node ^20.12.0
- ts-node ^10.9.0
</action>

<action>Generate tsconfig.json with strict mode:
```json
{
  "compilerOptions": {
    "module": "commonjs",
    "declaration": true,
    "removeComments": true,
    "emitDecoratorMetadata": true,
    "experimentalDecorators": true,
    "allowSyntheticDefaultImports": true,
    "target": "ES2021",
    "sourceMap": true,
    "outDir": "./dist",
    "baseUrl": "./",
    "incremental": true,
    "skipLibCheck": true,
    "strictNullChecks": true,
    "noImplicitAny": true,
    "strictBindCallApply": true,
    "forceConsistentCasingInFileNames": true,
    "noFallthroughCasesInSwitch": true,
    "strict": true
  }
}
```

CRITICAL: Ensure "noImplicitAny": true and "strict": true.
</action>

<action>Generate nest-cli.json with standard NestJS configuration</action>
<action>Generate main.ts with Fastify + Mercurius setup</action>
<action>Generate app.module.ts with TypeORM and Mercurius GraphQL configuration (code-first)</action>
<action>Generate database.config.ts (placeholder for connection)</action>
<action>Generate graphql.config.ts with Mercurius options</action>

<action>Generate User.entity.ts as example:
```typescript
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { ObjectType, Field, ID } from '@nestjs/graphql';

@ObjectType()
@Entity('users')
export class User {
  @Field(() => ID)
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Field()
  @Column({ unique: true })
  email: string;

  @Field()
  @Column()
  name: string;

  @Column()
  password: string;  // Not exposed in GraphQL

  @Field()
  @CreateDateColumn()
  createdAt: Date;

  @Field()
  @UpdateDateColumn()
  updatedAt: Date;
}
```
</action>

<action>Generate User.resolver.ts with basic query</action>
<action>Generate User.service.ts with TypeORM repository injection</action>
<action>Generate .gitignore with node_modules, dist, .env</action>
<action>Generate README.md with project info</action>

<action>Report: Backend structure created at {project_location}/backend/</action>
</step>

<step n="4" goal="Configure environment variables and database connection">
<ask>Please provide your Neon PostgreSQL connection string:

Format: postgresql://user:password@ep-xxx-xxx.region.aws.neon.tech/dbname?sslmode=require

This will be stored in both:
- {project_location}/backend/.env
- {project_location}/backend/.env.example (with placeholder)</ask>

<action>Store the provided connection string as {neon_connection_string}</action>

<action>Create {project_location}/backend/.env with:
```
DATABASE_URL={neon_connection_string}
NODE_ENV=development
PORT=4000
GRAPHQL_PATH=/graphql
```
</action>

<action>Create {project_location}/backend/.env.example with:
```
DATABASE_URL=postgresql://user:password@host/database?sslmode=require
NODE_ENV=development
PORT=4000
GRAPHQL_PATH=/graphql
```
</action>

<action>Create {project_location}/frontend/.env with:
```
VITE_API_URL=http://localhost:4000/graphql
```
</action>

<action>Create {project_location}/frontend/.env.example with:
```
VITE_API_URL=http://localhost:4000/graphql
```
</action>

<action>Update frontend graphql/client.ts to use VITE_API_URL from env</action>
<action>Update backend database.config.ts to use DATABASE_URL from env</action>

<action>Report: Environment files created and configured</action>
</step>

<step n="5" goal="Install dependencies and verify setup">
<action>Install frontend dependencies:
```bash
cd {project_location}/frontend
npm install
```

Wait for completion. If fails, analyze error and retry up to 3 times.
</action>

<action>Install backend dependencies:
```bash
cd {project_location}/backend
npm install
```

Wait for completion. If fails, analyze error and retry up to 3 times.
</action>

<action>Report: All dependencies installed successfully</action>
</step>

<step n="6" goal="Verify database connection and run initial migration">
<action>Test database connection by attempting TypeORM connection:
```bash
cd {project_location}/backend
npx typeorm query "SELECT 1"
```

If fails:
- Analyze error message
- Check if connection string is correct
- Verify Neon database is accessible
- Alert user and provide guidance
</action>

<action>Generate initial migration:
```bash
cd {project_location}/backend
npm run typeorm migration:generate -- -n InitialSetup
```

If no changes detected, that's OK (entities already match schema).
</action>

<action>Run migrations:
```bash
cd {project_location}/backend
npm run typeorm migration:run
```

If fails, analyze error and retry up to 3 times.
</action>

<action>Report: Database connected and initial schema created</action>
</step>

<step n="7" goal="Run initial builds to verify everything works">
<action>Build backend:
```bash
cd {project_location}/backend
npm run build
```

If fails, analyze TypeScript errors and alert user.
</action>

<action>Build frontend:
```bash
cd {project_location}/frontend
npm run build
```

If fails, analyze TypeScript errors and alert user.
</action>

<action>Report: Both frontend and backend build successfully</action>
</step>

<step n="8" goal="Create tech-stack.xml reference file in project">
<action>Create {project_location}/tech-stack.xml with complete tech stack specification from {tech_stack_template}</action>

<action>This file will be referenced by:
- epic-tech-context workflow
- story-context workflow
- dev-story workflow
</action>
</step>

<step n="9" goal="Initialize git repositories">
<action>Initialize git in project root:
```bash
cd {project_location}
git init
git add .
git commit -m "Initial project setup with React + NestJS stack"
```
</action>

<action>Report: Git repository initialized with initial commit</action>
</step>

<step n="10" goal="Report completion and next steps">
<action>Display completion summary:

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Project Setup Complete! 🎉

**Project Location:** {project_location}

**Frontend (React + Vite + TypeScript):**
- ✅ Folder structure created
- ✅ Dependencies installed
- ✅ Build verified
- ✅ Apollo Client configured
- ✅ Styled-components theme setup
- ✅ React Router configured

**Backend (NestJS + Mercurius + TypeORM):**
- ✅ Folder structure created
- ✅ Dependencies installed
- ✅ Build verified
- ✅ Database connected (Neon PostgreSQL)
- ✅ Initial migration run
- ✅ GraphQL code-first configured
- ✅ Example User entity created

**Next Steps:**
1. Review the generated code in {project_location}
2. Start backend: `cd backend && npm run start:dev`
3. Start frontend: `cd frontend && npm run dev`
4. Continue to Phase 4: `bmad sm execute-epic 1`

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
</action>

<action>Update workflow status file to mark Phase 3 complete</action>
</step>

</workflow>
