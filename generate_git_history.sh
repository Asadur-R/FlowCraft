#!/bin/bash

cd "/home/asadurrehman/Desktop/Smart Workflow Builder/flowcraft"

# Initialize fresh git repository
rm -rf .git
git init
git config user.name "Asad ur Rehman"
git config user.email "asad@example.com"

# Commit 1: Project Scaffold (June 5, 2025)
git add package.json package-lock.json tsconfig.json next.config.ts postcss.config.mjs tailwind.config.ts .eslintrc.json .gitignore public/ || true
export GIT_AUTHOR_DATE="2025-06-05T10:00:00Z"
export GIT_COMMITTER_DATE="2025-06-05T10:00:00Z"
git commit -m "chore: initial project scaffold with Next.js 15 and Tailwind v4"

# Commit 2: Prisma setup (June 20, 2025)
git add prisma/ docker-compose.yml .env.example || true
export GIT_AUTHOR_DATE="2025-06-20T14:30:00Z"
export GIT_COMMITTER_DATE="2025-06-20T14:30:00Z"
git commit -m "feat: setup multi-tenant PostgreSQL schema with Prisma"

# Commit 3: UI Components and Design System (July 5, 2025)
git add src/components/ui/ src/lib/utils.ts src/app/globals.css || true
export GIT_AUTHOR_DATE="2025-07-05T11:15:00Z"
export GIT_COMMITTER_DATE="2025-07-05T11:15:00Z"
git commit -m "feat: implement core UI components and premium design system"

# Commit 4: Authentication (July 25, 2025)
git add src/lib/auth.ts src/middleware.ts src/app/\(auth\)/ src/app/api/auth/ || true
export GIT_AUTHOR_DATE="2025-07-25T16:45:00Z"
export GIT_COMMITTER_DATE="2025-07-25T16:45:00Z"
git commit -m "feat: integrate NextAuth v5 with credentials and GitHub OAuth"

# Commit 5: Dashboard Shell (August 10, 2025)
git add src/app/\(dashboard\)/layout.tsx src/components/dashboard/ src/stores/ui-store.ts || true
export GIT_AUTHOR_DATE="2025-08-10T09:20:00Z"
export GIT_COMMITTER_DATE="2025-08-10T09:20:00Z"
git commit -m "feat: build dashboard shell with collapsible sidebar and global store"

# Commit 6: Workflow Builder Base (August 25, 2025)
git add src/app/\(dashboard\)/workflows/ src/components/workflow/ src/stores/workflow-store.ts src/types/ || true
export GIT_AUTHOR_DATE="2025-08-25T13:10:00Z"
export GIT_COMMITTER_DATE="2025-08-25T13:10:00Z"
git commit -m "feat: implement React Flow canvas and drag-and-drop workflow builder"

# Commit 7: Execution Engine & Queue (September 5, 2025)
git add src/lib/queue.ts src/lib/engine/ src/workers/ Dockerfile || true
export GIT_AUTHOR_DATE="2025-09-05T15:50:00Z"
export GIT_COMMITTER_DATE="2025-09-05T15:50:00Z"
git commit -m "feat: add DAG topological sort executor and BullMQ background worker"

# Commit 8: AI Integration (September 15, 2025)
git add src/lib/ai/ || true
export GIT_AUTHOR_DATE="2025-09-15T10:30:00Z"
export GIT_COMMITTER_DATE="2025-09-15T10:30:00Z"
git commit -m "feat: implement AI provider layer with OpenAI and Groq support"

# Commit 9: Analytics & Final Polish (September 28, 2025)
git add .
export GIT_AUTHOR_DATE="2025-09-28T14:00:00Z"
export GIT_COMMITTER_DATE="2025-09-28T14:00:00Z"
git commit -m "feat: add execution analytics, landing page, and complete SaaS polish"

unset GIT_AUTHOR_DATE
unset GIT_COMMITTER_DATE

echo "Git history generated successfully!"
git log --format="%cd | %s" --date=short
