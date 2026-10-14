# AlphaFlask Setup & Development Guide

## Prerequisites
- **Node.js**: v18.0.0 or higher (v20+ recommended)
- **Package Manager**: npm v9+

---

## 1. Local Development Setup (`frontend/`)

AlphaFlask is structured as a unified fullstack Next.js 14 App Router application. All frontend pages, design system components, and backend API route handlers are housed within the `frontend/` directory.

### Step 1: Install Dependencies
```bash
cd frontend
npm install
```

### Step 2: Configure Environment Variables
Copy the environment template:
```bash
cp .env.example .env.local
```

Fill in your actual development credentials in `frontend/.env.local`:
```ini
# Neon Postgres pooled connection string (server-side only)
DATABASE_URL=postgresql://user:password@ep-sample-pooler.region.aws.neon.tech/neondb?sslmode=require

# Resend transactional email credentials
RESEND_API_KEY=re_your_api_key_here
RESEND_FROM_EMAIL=AlphaFlask <onboarding@yourdomain.com>
LEAD_NOTIFICATION_EMAIL=alphaflaskinfo@gmail.com

# Public Calendly event URL for discovery calls
NEXT_PUBLIC_CALENDLY_URL=https://calendly.com/your-org/30min
```

### Step 3: Run Database Migrations
Initialize the `public.alphaflask_leads` table in your Neon Postgres database:
```bash
node scripts/migrate.js
```

### Step 4: Start the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) (or `http://localhost:3001` if port 3000 is occupied) in your browser.

---

## 2. Verification & Quality Assurance

Run these checks within the `frontend/` directory to ensure complete codebase integrity:

```bash
cd frontend

# TypeScript type check (strict mode)
npx tsc --noEmit

# ESLint code style and Next.js rule verification
npm run lint

# Production build compilation & static page generation
npm run build

# End-to-end API route and Neon Postgres persistence test
node scripts/test-e2e.js
```

---

## 3. Backend Architecture Status (`backend/`)

The root `backend/` directory is reserved as an initial TypeScript configuration scaffold for future standalone microservices (e.g., NestJS 10 API for authenticated multi-tenant founder dashboards).

**Important Notes for Developers:**
- You do **not** need to run `cd backend` or start a separate backend server for the current launch.
- The active API for contact brief intake is served directly by the Next.js server route at `POST /api/v1/contact`.
- All lead persistence is handled server-side through `@neondatabase/serverless` connected to Neon Postgres.

For additional information on production deployment, refer to [`docs/backend-launch-setup.md`](./backend-launch-setup.md).
