# Trello Task Management Backend

A robust NestJS backend for a Trello-like task management application with PostgreSQL and Prisma ORM.

## Features

- User authentication with JWT
- Project management with team collaboration
- Task organization with status tracking
- Priority levels and labels
- Comments and activity tracking
- File attachments support
- Role-based access control

## Prerequisites

- Node.js (v18+)
- Docker and Docker Compose (optional)
- PostgreSQL (v15+) if not using Docker

## Installation

### Using Docker Compose (Recommended)

1. Clone the repository
2. Copy environment variables:
   \`\`\`bash
   cp .env.example .env
   \`\`\`

3. Start services:
   \`\`\`bash
   docker-compose up
   \`\`\`

4. Run migrations:
   \`\`\`bash
   docker-compose exec api npm run prisma:migrate:prod
   \`\`\`

5. Seed database (optional):
   \`\`\`bash
   docker-compose exec api npm run prisma:seed
   \`\`\`

### Local Development

1. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

2. Set up environment variables:
   \`\`\`bash
   cp .env.example .env
   \`\`\`

3. Update DATABASE_URL in .env to point to your PostgreSQL instance

4. Run migrations:
   \`\`\`bash
   npm run prisma:migrate dev --name init
   \`\`\`

5. Generate Prisma Client:
   \`\`\`bash
   npm run prisma:generate
   \`\`\`

6. Start development server:
   \`\`\`bash
   npm run dev
   \`\`\`

The API will be available at \`http://localhost:3001\`

## Available Scripts

- \`npm run dev\` - Start development server with hot reload
- \`npm run build\` - Build for production
- \`npm run prod\` - Run production build
- \`npm run prisma:generate\` - Generate Prisma Client
- \`npm run prisma:migrate\` - Create and run migrations
- \`npm run prisma:studio\` - Open Prisma Studio
- \`npm run prisma:seed\` - Seed database with demo data
- \`npm test\` - Run tests
- \`npm run lint\` - Run ESLint

## Project Structure

\`\`\`
src/
├── main.ts              # Application entry point
├── app.module.ts        # Root module
├── modules/
│   ├── auth/           # Authentication module
│   ├── users/          # Users module
│   ├── projects/       # Projects module
│   └── tasks/          # Tasks module
├── prisma/             # Prisma service and module
└── common/             # Shared utilities
\`\`\`

## API Endpoints

### Authentication
- \`POST /auth/register\` - Register new user
- \`POST /auth/login\` - Login user

### Projects
- \`GET /projects\` - Get all user projects
- \`POST /projects\` - Create new project
- \`GET /projects/:id\` - Get project details
- \`PUT /projects/:id\` - Update project
- \`DELETE /projects/:id\` - Delete project
- \`POST /projects/:id/members/:userId\` - Add team member
- \`DELETE /projects/:id/members/:userId\` - Remove team member

### Tasks
- \`GET /tasks/project/:projectId\` - Get project tasks
- \`POST /tasks/project/:projectId\` - Create task
- \`GET /tasks/:id\` - Get task details
- \`PUT /tasks/:id\` - Update task
- \`DELETE /tasks/:id\` - Delete task
- \`POST /tasks/:id/comments\` - Add comment
- \`POST /tasks/:id/labels/:labelId\` - Add label

## Database Schema

The application uses Prisma with PostgreSQL. Key entities:

- **User** - User accounts with authentication
- **Project** - Projects with owner and members
- **Task** - Tasks within projects with status and priority
- **TaskAssignee** - Task assignments to users
- **Comment** - Task comments for discussions
- **Activity** - Activity tracking for audit logs
- **Label** - Task labels for categorization
- **Attachment** - File attachments for tasks

## Environment Variables

\`\`\`
DATABASE_URL=postgresql://user:password@localhost:5432/trello_db
JWT_SECRET=your-secret-key
JWT_EXPIRATION=24h
PORT=3001
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
\`\`\`

## Testing

\`\`\`bash
npm test
npm run test:watch
npm run test:cov
\`\`\`

## Deployment

The application can be deployed to any Node.js hosting platform. For Vercel or similar platforms, ensure:

1. PostgreSQL database is set up
2. Environment variables are configured
3. Build command: \`npm run build\`
4. Start command: \`npm run prod\`

## License

MIT
