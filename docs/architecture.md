# AlphaFlask Platform Architecture

## Executive Positioning
AlphaFlask is a Startup Execution Partner focused on **Build • Brand • Grow**:
- **Validate** → **Build** → **Brand** → **Launch** → **Grow** → **Scale**
- *"From Idea to Traction — One Accountable Team"*

---

## Architecture Summary: Implemented vs. Planned

AlphaFlask cleanly distinguishes between its **active implemented architecture** and its **planned architectural evolution**:

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           CURRENT IMPLEMENTATION                            │
│                                                                             │
│  ┌───────────────────────────────────────────────────────────────────────┐  │
│  │                    Next.js 14 App Router (Fullstack)                  │  │
│  │  - React 18, TypeScript 5, Tailwind CSS, Framer Motion, Lucide       │  │
│  │  - Server & Client Components under frontend/                         │  │
│  │  - Path alias: @/* -> ./*                                             │  │
│  └───────────────────────────────────┬───────────────────────────────────┘  │
│                                      │                                      │
│                                      ▼                                      │
│  ┌───────────────────────────────────────────────────────────────────────┐  │
│  │                     Active Server-Side Route Handlers                 │  │
│  │  - POST /api/v1/contact (frontend/app/api/v1/contact/route.ts)        │  │
│  │  - Honeypot spam defense, payload validation & error handling         │  │
│  └───────────────────┬───────────────────────────────┬───────────────────┘  │
│                      │                               │                      │
│                      ▼                               ▼                      │
│  ┌───────────────────────────────────────┐ ┌─────────────────────────────┐  │
│  │      Neon Serverless Postgres         │ │       Resend Email API      │  │
│  │  - @neondatabase/serverless driver    │ │  - Internal lead alerts     │  │
│  │  - Table: public.alphaflask_leads     │ │  - Submitter confirmation   │  │
│  └───────────────────────────────────────┘ └─────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│                       PLANNED ARCHITECTURAL EVOLUTION                       │
│                                                                             │
│  ┌───────────────────────────────────────────────────────────────────────┐  │
│  │               Standalone NestJS Backend (backend/ directory)          │  │
│  │  - Reserved for future multi-tenant founder portals & background jobs │  │
│  │  - Modular NestJS 10 service architecture                             │  │
│  │  - Relational schema expansions via Prisma ORM or Drizzle             │  │
│  └───────────────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Directory & Monorepo Structure

```text
AlphaFlask/
│
├── frontend/                         # Active fullstack Next.js 14 application
│   ├── app/                          # Next.js App Router routes, layouts, and API handlers
│   │   ├── api/v1/contact/route.ts   # Contact intake route handler (validation & storage)
│   │   ├── (routes)/                 # Content routes: /work, /services, /packages, etc.
│   │   ├── layout.tsx                # App root layout with typography & metadata
│   │   └── globals.css               # Global CSS & Tailwind design tokens
│   ├── components/                   # Reusable UI components & Design Tokens
│   │   ├── brand/                    # Brand identity & logo components
│   │   ├── contact/                  # Contact form & workflow cards
│   │   ├── layout/                   # Header, footer, and navigation menus
│   │   ├── ui/                       # Design system primitives (Button, Container, Modal)
│   │   └── sections/                 # Shared content sections
│   ├── data/                         # Static content matrices & case study structures
│   ├── db/
│   │   └── migrations/               # Raw SQL migrations for PostgreSQL (public.alphaflask_leads)
│   ├── lib/                          # Shared libraries, utilities, and server logic
│   │   ├── api/                      # Client-side API fetch wrappers
│   │   ├── constants/                # Navigation items, brand data, SEO constants
│   │   ├── server/                   # Server-side lead persistence & Resend integration
│   │   └── utils/                    # Shared helper utilities (cn helper, formatting)
│   ├── public/                       # Static public assets
│   ├── scripts/                      # Developer scripts (migrate.js, test-e2e.js)
│   ├── package.json                  # Next.js dependencies and run scripts
│   ├── tsconfig.json                 # TypeScript configuration (@/* maps to ./*)
│   ├── .env.example                  # Environment variable reference template
│   └── .env.local                    # Local development secrets (ignored by Git)
│
├── backend/                          # Planned Standalone Backend (Scaffold)
│   ├── tsconfig.json                 # TypeScript baseline configuration
│   └── tsconfig.tsbuildinfo          # Buildinfo cache
│
├── docs/                             # Project documentation
│   ├── architecture.md               # Technical architecture & structural specifications
│   ├── setup-guide.md                # Developer onboarding & local setup instructions
│   └── backend-launch-setup.md       # Neon Postgres, Resend, and Calendly launch instructions
│
├── neon.ts                           # Neon project branch configuration
├── .gitignore                        # Root Git exclusion rules
└── README.md                         # Project overview & documentation index
```

---

## Technical Stack & Subsystems

### 1. Active Implemented Stack

#### Frontend Application
- **Framework**: Next.js 14.2 (App Router)
- **Language**: TypeScript 5+ (Strict mode enabled)
- **Styling**: Tailwind CSS 3.4 with custom AlphaFlask design tokens (`forest`, `sage`, `ivory`, `charcoal`, `beige`)
- **Animation & UI**: Framer Motion, Lucide React
- **Path Aliasing**: `@/*` mapped directly to `./*` inside `frontend/`

#### API & Backend Services (Active)
- **API Runtime**: Next.js Server-Side Route Handlers (`app/api/v1/contact/route.ts`)
- **Validation**: Strict server-side input sanitization, length boundaries, regex email check, enum whitelisting, and honeypot (`hp`) bot defense
- **Data Persistence**: Neon Serverless Postgres via `@neondatabase/serverless` connection pool
- **Schema & Migrations**: Raw SQL migration at `frontend/db/migrations/202610140001_create_alphaflask_leads.sql` executed with `frontend/scripts/migrate.js`
- **Email Notifications**: Resend REST API integration for administrative alerts and submitter confirmations
- **Scheduling**: Embedded Calendly scheduling integration on `/book-a-call`

---

### 2. Planned Architecture (Future Roadmap)

When platform capabilities expand beyond marketing and brief intake into authenticated founder portals, interactive scoping dashboards, and long-running execution workflows:
- **Framework**: Standalone NestJS 10 server residing in `backend/`
- **Data Layer**: Prisma ORM or Drizzle ORM connecting to PostgreSQL
- **Modules**: Authentication, multi-tenant portal management, notification queues, and analytics
- **Communication**: REST / GraphQL APIs consumed by frontend dashboard portals

*Note: The `backend/` directory currently contains only an initial TypeScript scaffold. Developers do not need to install or run a separate backend process for the current release.*

---

## Environment & Security Policies

1. **Environment Separation**:
   - `frontend/.env.local`: Contains all environment variables for local development.
   - Server-only variables (`DATABASE_URL`, `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `LEAD_NOTIFICATION_EMAIL`) must **never** be prefixed with `NEXT_PUBLIC_`.
   - Client-accessible variables (`NEXT_PUBLIC_CALENDLY_URL`) are safe for browser exposure.
2. **Secrets Protection**:
   - `.env`, `.env.local`, and any generated credentials are strictly ignored in `.gitignore`.
   - API route handlers execute strictly in Node.js server runtimes, preventing database credentials or API keys from ever leaking to client bundles.
