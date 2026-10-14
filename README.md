# AlphaFlask — Startup Execution Partner

AlphaFlask is a Startup Execution Platform engineered for ambitious founders. Core positioning:
- **Build • Brand • Grow**
- **Validate → Build → Brand → Launch → Grow → Scale**
- *"From Idea to Traction — One Accountable Team"*

---

## Architecture Overview

AlphaFlask is currently implemented as a unified fullstack application built on **Next.js 14 (App Router)**:
- **Frontend Web Application**: Next.js 14 App Router, TypeScript, Tailwind CSS, Framer Motion, and Lucide React.
- **Active Backend & API Layer**: Server-side Next.js Route Handlers located at `frontend/app/api/v1/contact/route.ts`.
- **Durable Persistence**: Neon Serverless Postgres (`@neondatabase/serverless`) storing contact and lead submissions in `public.alphaflask_leads`.
- **Email Notifications**: Resend API sending internal lead alerts and founder acknowledgment notifications.
- **Discovery Call Scheduling**: Integrated Calendly booking via embedded scheduler on `/book-a-call`.
- **Planned Architecture**: The `backend/` directory is reserved as a TypeScript scaffold for future standalone microservices (e.g., NestJS 10 API server for authenticated client dashboards and background job queues).

---

## Repository Structure

```text
AlphaFlask/
│
├── frontend/                         # Fullstack Next.js 14 Web Application & API
│   ├── app/                          # Next.js App Router pages, layouts & API handlers
│   │   ├── api/v1/contact/route.ts   # Active contact & lead intake Route Handler
│   │   ├── (routes)/                 # Public routes: /about, /contact, /work, /services, etc.
│   │   ├── layout.tsx                # Root layout with shared header & footer
│   │   └── globals.css               # Global styles & Tailwind directives
│   ├── components/                   # Reusable UI components & design system tokens
│   │   ├── brand/                    # Brand identity & logo components
│   │   ├── contact/                  # Contact page interactive forms & brief intake
│   │   ├── layout/                   # Header, footer, navigation & mobile menu
│   │   ├── ui/                       # Shared design system components (Button, Modal, etc.)
│   │   └── sections/                 # Marketing sections & case study highlights
│   ├── data/                         # Static content matrices & case study data
│   ├── db/
│   │   └── migrations/               # SQL migrations (alphaflask_leads table schema)
│   ├── lib/                          # Shared utilities, constants, and server helpers
│   │   ├── api/                      # Client-side API request functions
│   │   ├── constants/                # Navigation, brand & SEO metadata constants
│   │   ├── server/                   # Server-side lead persistence & notification logic
│   │   └── utils/                    # Shared utility functions (class merging, etc.)
│   ├── public/                       # Static public assets (icons, images)
│   ├── scripts/                      # Developer utility scripts (migrate.js, test-e2e.js)
│   ├── package.json                  # Frontend dependencies & Next.js scripts
│   ├── tsconfig.json                 # TypeScript configuration (@/* alias mapped to ./*)
│   ├── .env.example                  # Template for required environment variables
│   └── .env.local                    # Local secrets (ignored by Git)
│
├── backend/                          # Planned Standalone Backend (Future Roadmap)
│   ├── tsconfig.json                 # Initial TypeScript scaffold
│   └── tsconfig.tsbuildinfo          # TypeScript build cache
│
├── docs/                             # Platform architecture & setup guides
│   ├── architecture.md               # Implemented vs. planned architecture specifications
│   ├── setup-guide.md                # Local development & developer onboarding guide
│   └── backend-launch-setup.md       # Neon Postgres, Resend, and Calendly launch guide
│
├── neon.ts                           # Neon project branch configuration
├── .gitignore                        # Root Git exclusion rules
└── README.md                         # Project overview & documentation index
```

---

## Quickstart Guide

### 1. Local Development (`frontend/`)

All active features, UI routes, and API endpoints run directly within the `frontend/` directory.

```bash
# Navigate to the frontend directory
cd frontend

# Install dependencies
npm install

# Configure environment variables
cp .env.example .env.local

# Start the Next.js development server
npm run dev
```

The application will be accessible at `http://localhost:3000` (or `http://localhost:3001` if port 3000 is occupied).

The active contact submission API is available at `POST /api/v1/contact`.

---

## Environment Configuration

Configure `frontend/.env.local` using the keys defined in `frontend/.env.example`:

| Variable | Scope | Purpose |
| :--- | :--- | :--- |
| `DATABASE_URL` | Server-side | Neon pooled Postgres connection string |
| `RESEND_API_KEY` | Server-side | Resend API key for transactional emails |
| `RESEND_FROM_EMAIL` | Server-side | Verified sender email address |
| `LEAD_NOTIFICATION_EMAIL` | Server-side | Recipient email for internal brief notifications |
| `NEXT_PUBLIC_CALENDLY_URL` | Client & Server | Public Calendly event URL for discovery calls |

*Note: Server-side secrets are never prefixed with `NEXT_PUBLIC_` and are never exposed to the browser.*

---

## Verification & Build Commands

Execute these scripts from within the `frontend/` directory:

```bash
cd frontend

# Type check without emitting files
npx tsc --noEmit

# Lint check using ESLint Next.js configuration
npm run lint

# Production build
npm run build

# Run database schema migration on Neon Postgres
node scripts/migrate.js

# Run end-to-end API & Neon Postgres verification
node scripts/test-e2e.js
```

---

## Documentation Index

Refer to the [`docs/`](./docs) directory for technical guides:

- [`docs/architecture.md`](./docs/architecture.md): Complete architecture specification, differentiating implemented Next.js primitives from planned NestJS microservices.
- [`docs/setup-guide.md`](./docs/setup-guide.md): Developer onboarding instructions, environment setup, and verification workflows.
- [`docs/backend-launch-setup.md`](./docs/backend-launch-setup.md): Detailed configuration for Neon Serverless Postgres, Resend notifications, and Calendly embeds.
