# FlowCraft — AI Workflow Automation Builder

FlowCraft is a multi-tenant SaaS for building automated workflows on a visual canvas. You drag trigger, action and AI nodes onto a graph, connect them, and FlowCraft runs the workflow in a background worker with retries, versioning and per-node execution logs.

## Features

- **Visual builder** — drag-and-drop canvas built on React Flow
- **Triggers** — manual, webhook and schedule
- **Actions** — HTTP request, send email, transform data, condition, delay
- **AI nodes** — summarize, generate and classify, backed by OpenAI or Groq (or a mock provider for local work)
- **Async execution** — runs are queued in BullMQ on Redis and processed by a separate worker, with exponential-backoff retries
- **Run monitoring** — every run and node execution is recorded with status, input and output
- **Versioning** — each saved workflow keeps its version history
- **Multi-tenant workspaces** — workspaces, members and role-based access
- **Auth** — NextAuth v5 with credentials, GitHub and Google
- **Templates, analytics and API keys**

## Architecture

```
Next.js app (UI + API routes) ──enqueue──▶ Redis / BullMQ ──▶ Worker (src/workers)
        │                                                        │
        └──────────────── PostgreSQL (Prisma) ◀──────────────────┘
```

The web app and the worker deploy separately. The `Dockerfile` builds the worker image; `docker-compose.yml` starts PostgreSQL and Redis for local development.

Data model: `User`, `Workspace`, `WorkspaceMember`, `Project`, `Workflow`, `WorkflowVersion`, `WorkflowRun`, `NodeExecution`, `ApiKey`.

## Tech Stack

| Area | Technology |
|------|------------|
| App | Next.js (App Router), React, TypeScript, Tailwind CSS |
| Canvas | React Flow (`@xyflow/react`) |
| State & data | Zustand, TanStack Query, Zod |
| Database | PostgreSQL, Prisma |
| Queue | BullMQ, Redis (ioredis) |
| Auth | NextAuth v5 |
| AI | OpenAI SDK (OpenAI or Groq) |
| Charts | Recharts |

## Running Locally

Requires Node.js 20+ and Docker.

```bash
docker-compose up -d          # PostgreSQL + Redis
npm install
cp .env.example .env          # fill in the values below
npm run db:push
npm run dev                   # web app on http://localhost:3000
npm run worker:dev            # background worker, in a second terminal
```

### Environment variables

| Variable | Purpose |
|----------|---------|
| `DATABASE_URL` | PostgreSQL connection string (local: `postgresql://flowcraft:flowcraft@localhost:5432/flowcraft`) |
| `REDIS_URL` | Redis connection string (local: `redis://localhost:6379`) |
| `AUTH_SECRET` | Session encryption key (`openssl rand -base64 32`) |
| `AUTH_GITHUB_ID`, `AUTH_GITHUB_SECRET` | GitHub OAuth |
| `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET` | Google OAuth |
| `AI_PROVIDER` | `openai`, `groq` or `mock` |
| `OPENAI_API_KEY`, `GROQ_API_KEY` | AI provider keys |
| `NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_APP_NAME` | App URL and display name |

## Deployment

- **Web app:** Vercel
- **Worker:** Railway, Render or Fly.io, using the `Dockerfile`
- **Database and Redis:** managed services such as Supabase/Neon and Upstash
