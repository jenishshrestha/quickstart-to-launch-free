# QuickStart Free

A production-ready Next.js starter with authentication, database, and feature-driven architecture — designed for founders, developers, and AI agents.

## Tech Stack

| Layer      | Technology                         |
| ---------- | ---------------------------------- |
| Framework  | Next.js 16 (App Router)            |
| Runtime    | Bun (strictly enforced)            |
| Styling    | Tailwind CSS 4                     |
| ORM        | Drizzle (PostgreSQL)               |
| Auth       | Better Auth (GitHub + Credentials) |
| Testing    | Bun Test (native)                  |
| Linting    | Biome + Husky + Commitlint         |
| Deployment | Docker (multi-stage, standalone)   |

## Project Structure

```
src/
├── app/              # Routes & Layouts (Next.js App Router)
├── features/         # Isolated Business Domains
│   ├── auth/         #   → Login, Signup, Forgot Password
│   ├── dashboard/    #   → Metrics, Recent Users
│   ├── settings/     #   → Profile, Appearance
│   └── users/        #   → CRUD, Data Table
├── shared/           # Global Shared Core
│   ├── components/   #   → UI (Shadcn), Layouts, Loaders
│   ├── lib/          #   → Auth, DB, Utils
│   ├── hooks/        #   → Shared React Hooks
│   ├── providers/    #   → Session, Theme, Query
│   └── stores/       #   → Zustand Global State
└── dal/              # Data Access Layer (DB Orchestration)
```

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) v1.3+
- [PostgreSQL](https://www.postgresql.org/) (local or [Neon](https://neon.tech) free tier)

### 1. Clone & Install

```bash
git clone https://github.com/jenishshrestha/quickstart-to-ship-free.git
cd quickstart-to-ship-free
bun install
```

### 2. Configure Environment

```bash
cp .env.example .env
```

Fill in the required values:

```env
# Database (pick one)
DATABASE_URL=postgresql://user:pass@localhost:5432/mydb       # Local
DATABASE_URL=postgresql://user:pass@ep-xxx.neon.tech/db       # Neon

# Auth (required)
BETTER_AUTH_SECRET=         # Run: openssl rand -base64 32
BETTER_AUTH_URL=http://localhost:3000

# Social Login (optional)
GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=
```

### 3. Setup Database

```bash
bun run db:push        # Push schema to database
bun run db:seed        # Seed with sample data (optional)
```

### 4. Launch

```bash
bun dev                # Start dev server → http://localhost:3000
```

## Available Scripts

### Development

| Script              | Description                  |
| ------------------- | ---------------------------- |
| `bun dev`           | Start development server     |
| `bun run build`     | Create production build      |
| `bun run start`     | Start production server      |
| `bun run typecheck` | Run TypeScript type checking |

### Code Quality

| Script           | Description              |
| ---------------- | ------------------------ |
| `bun run lint`   | Lint with Biome          |
| `bun run format` | Format with Biome        |
| `bun run check`  | Lint + Format (auto-fix) |

### Database

| Script                | Description                    |
| --------------------- | ------------------------------ |
| `bun run db:push`     | Push schema to database        |
| `bun run db:generate` | Generate migration files       |
| `bun run db:migrate`  | Run pending migrations         |
| `bun run db:studio`   | Open Drizzle Studio (GUI)      |
| `bun run db:seed`     | Seed database with sample data |

### Testing

| Script               | Description             |
| -------------------- | ----------------------- |
| `bun test`           | Run all tests           |
| `bun run test:watch` | Run tests in watch mode |

### Docker

| Script                 | Description                |
| ---------------------- | -------------------------- |
| `bun run docker:build` | Build production image     |
| `bun run docker:up`    | Start container (detached) |
| `bun run docker:down`  | Stop container             |
| `bun run docker:logs`  | Tail container logs        |

## Docker Deployment

The project includes an optimized multi-stage Dockerfile:

```bash
# Build & run
bun run docker:build
bun run docker:up

# Visit http://localhost:3000
```

**Image specs**: ~347.95MB, Node 22 Alpine, non-root user, healthcheck enabled, npm/yarn removed for security.

## The QuickStart Ecosystem

QuickStart is a tiered ecosystem designed to grow with your business:

1. **QuickStart Free (OSS)** — The architectural foundation. ← _You are here_
2. **QuickStart Pro** (Coming Soon) — Ready-to-use premium components and features.
3. **QuickStart Enterprise** (Coming Soon) — High-scalable monorepo architecture for organization.

---

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fjenishshrestha%2Fquickstart-to-ship-free&env=DATABASE_URL,BETTER_AUTH_SECRET,BETTER_AUTH_URL,NEXT_PUBLIC_BETTER_AUTH_URL&envDescription=Required%20environment%20variables%20for%20QuickStart&project-name=quickstart&repository-name=quickstart)
