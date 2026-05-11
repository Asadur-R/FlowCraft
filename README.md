# FlowCraft: AI Workflow Automation Platform

FlowCraft is a powerful SaaS platform for building and automating AI-driven workflows.

## What is Docker and Why Are We Using It?

**Docker** is a platform that allows us to package applications and their dependencies into "containers". Think of a container as a lightweight, standalone, executable package of software that includes everything needed to run an application (code, runtime, system tools, system libraries, and settings).

In this project, we have two main Docker-related files:

1. **`docker-compose.yml`**: This file is used for **local development**. Instead of you having to manually install and configure PostgreSQL and Redis on your personal computer, this file tells Docker to spin up these databases for you in isolated containers. It ensures everyone on the team has the exact same database setup.
2. **`Dockerfile`**: This file contains instructions to build an image for the **FlowCraft Worker**. Our application uses BullMQ to process workflow executions in the background. While the Next.js app handles the frontend and API, the `Dockerfile` creates a separate container specifically to run `src/workers/index.ts` in production, ensuring background tasks run independently of the web server.

---

## 🛠️ Environment Variables Guide

Before running the application, you need to configure your environment variables. Copy `.env.example` to `.env` or `.env.local` and fill in the values.

### Database
- `DATABASE_URL`: The connection string for PostgreSQL.
  - **Local:** Use `postgresql://flowcraft:flowcraft@localhost:5432/flowcraft` (this matches the `docker-compose.yml` setup).
  - **Production:** Get this from your database provider (e.g., Supabase, Railway, Render).

### Redis
- `REDIS_URL`: The connection string for Redis, used by BullMQ for background job queues.
  - **Local:** Use `redis://localhost:6379` (this matches the `docker-compose.yml` setup).
  - **Production:** Get this from your Redis provider (e.g., Upstash, Redis Cloud).

### Authentication (NextAuth)
- `AUTH_SECRET`: A random 32-character string used to encrypt session tokens.
  - **How to get:** Run `openssl rand -base64 32` in your terminal and paste the result here.
- `AUTH_GITHUB_ID` & `AUTH_GITHUB_SECRET`: For GitHub OAuth login.
  - **How to get:** Go to GitHub -> Settings -> Developer settings -> OAuth Apps -> New OAuth App. Set the callback URL to `http://localhost:3000/api/auth/callback/github`.
- `AUTH_GOOGLE_ID` & `AUTH_GOOGLE_SECRET`: For Google OAuth login.
  - **How to get:** Go to Google Cloud Console -> APIs & Services -> Credentials -> Create Credentials -> OAuth client ID.

### AI Providers
- `OPENAI_API_KEY`: Required if using OpenAI for AI nodes.
  - **How to get:** Create an account at [platform.openai.com](https://platform.openai.com/api-keys) and generate an API key.
- `GROQ_API_KEY`: Alternative AI provider for faster/cheaper inference.
  - **How to get:** Create an account at [console.groq.com/keys](https://console.groq.com/keys).
- `AI_PROVIDER`: Choose which provider to use by default (`openai`, `groq`, or `mock`). Use `mock` for local development if you don't want to use real API credits.

### Application
- `NEXT_PUBLIC_APP_URL`: The base URL of your application (e.g., `http://localhost:3000` for local, or your actual domain in production).
- `NEXT_PUBLIC_APP_NAME`: The name displayed in the UI.

---

## 🚀 Step-by-Step Local Setup Guide

Follow these steps to run FlowCraft on your local machine:

### 1. Prerequisites
- Install **Node.js** (v20 or higher recommended)
- Install **Docker Desktop** (Make sure it is running)

### 2. Start the Databases
Open a terminal in the project root and run:
```bash
docker-compose up -d
```
This will download and start PostgreSQL and Redis in the background. You can verify they are running using the Docker Desktop app.

### 3. Install Dependencies
```bash
npm install
```

### 4. Setup Environment Variables
Create a `.env` file in the root directory by copying `.env.example`:
```bash
cp .env.example .env
```
Ensure `DATABASE_URL` and `REDIS_URL` are pointing to the local `localhost` endpoints provided in the example file.

### 5. Setup the Database Schema
Push the Prisma schema to your local PostgreSQL database:
```bash
npx prisma db push
```

### 6. Start the Application
You will need to run two separate processes for FlowCraft to work fully.

**Terminal 1: Start the Web App (Next.js)**
```bash
npm run dev
```

**Terminal 2: Start the Background Worker (BullMQ)**
Open a second terminal and run:
```bash
npx tsx src/workers/index.ts
```

The application is now accessible at [http://localhost:3000](http://localhost:3000).

---

## ☁️ Deployment Guide

When moving to production, you will deploy the Web App and the Worker separately.

1. **Database & Redis:** Host these on managed services like **Supabase** (Postgres) and **Upstash** (Redis). Add their connection strings to your production environment variables.
2. **Web App (Frontend & API):** Deploy the Next.js app to **Vercel** or **Netlify**. Connect your GitHub repository, and these platforms will automatically build and host the app.
3. **Background Worker:** The `Dockerfile` is used here. Deploy the worker to a service like **Railway**, **Render**, or **Fly.io**. These services will use the `Dockerfile` to build an image and run `src/workers/index.ts` continuously in the background to process workflow jobs.
