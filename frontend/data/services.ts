export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface RelatedServiceRef {
  slug: string;
  title: string;
  pillar: "BUILD" | "BRAND" | "GROW";
  shortDescription: string;
}

export interface Service {
  id: string;
  slug: string;
  pillar: "BUILD" | "BRAND" | "GROW";
  pillarDescription: string;
  number: string;
  title: string;
  eyebrow: string;
  shortDescription: string;
  description: string;
  problemStatement: string;
  capabilities: string[];
  deliverables: string[];
  process: ProcessStep[];
  idealFor: string[];
  relatedServiceSlugs: string[];
  technologies?: string[];
  outcome: string;
  image: string;
  tags: string[];
  metaTitle: string;
  metaDescription: string;
}

export const SERVICES_DATA: Service[] = [
  {
    id: "strategy-validation",
    slug: "strategy-validation",
    pillar: "BUILD",
    pillarDescription: "Turn validated ideas into real products.",
    number: "01",
    title: "Strategy & Validation",
    eyebrow: "BUILD • PRODUCT STRATEGY",
    shortDescription: "Validate problem-solution fit, define MVP scope, and create an accurate execution roadmap before writing code.",
    description: "Before committing engineering hours, we validate problem-solution fit, analyze market positioning, and define an exact MVP scope that optimizes capital efficiency and speed.",
    problemStatement:
      "Founders frequently waste capital and engineering cycles building features target users do not need or want. Strategy & Validation replaces unverified assumptions with structured research, ICP mapping, and a prioritized MVP scope.",
    capabilities: [
      "Problem discovery",
      "User discovery",
      "Market research",
      "Competitor research",
      "ICP definition",
      "Persona development",
      "Customer journeys",
      "Feature prioritization",
      "MVP scope",
      "Product roadmap",
      "Analytics planning",
    ],
    deliverables: [
      "Opportunity Map",
      "Research Findings Report",
      "ICP & Persona Profiles",
      "User Journey Maps",
      "MVP Scope & Feature Matrix",
      "Prioritized Feature Backlog",
      "Product Execution Roadmap",
      "Analytics & Telemetry Plan",
    ],
    process: [
      { step: "01", title: "Problem Discovery", description: "Deep-dive into founder vision, market pain points, and current user workarounds." },
      { step: "02", title: "User & Market Research", description: "Analyze competitor landscapes, target ICP dynamics, and industry benchmarks." },
      { step: "03", title: "Validation & ICP Mapping", description: "Validate problem-solution hypotheses and formalize customer persona journeys." },
      { step: "04", title: "MVP Scope & Prioritization", description: "Isolate essential core features to eliminate scope creep and optimize budget." },
      { step: "05", title: "Roadmap & Telemetry", description: "Define sprint execution milestones, deliverable targets, and analytics metrics." },
    ],
    idealFor: [
      "Pre-seed founders needing to validate a concept before initial development",
      "Seed-stage startups preparing for product redesign or major feature expansion",
      "Founders seeking capital efficiency and clear technical prioritization",
    ],
    relatedServiceSlugs: ["product-design", "product-development"],
    outcome: "Clear MVP scope and roadmap that eliminates feature creep before code is written.",
    image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1200&q=80",
    tags: ["Market Research", "MVP Scope", "Roadmap"],
    metaTitle: "AlphaFlask — Strategy & Validation",
    metaDescription: "Validate startup hypotheses, discover target user pain points, and define an exact MVP scope and product execution roadmap with AlphaFlask.",
  },
  {
    id: "product-design",
    slug: "product-design",
    pillar: "BUILD",
    pillarDescription: "Turn validated ideas into real products.",
    number: "02",
    title: "Product Design",
    eyebrow: "BUILD • UX & UI ARCHITECTURE",
    shortDescription: "Turn validated requirements into intuitive user flows, UI design systems, and responsive interactive prototypes.",
    description: "We craft seamless web and mobile product experiences. Our tokenized design systems ensure consistent UI patterns, low cognitive load, and smooth developer handoff.",
    problemStatement:
      "Cluttered interfaces, confusing onboarding flows, and inconsistent UI components lead to high user drop-off. Product Design creates intuitive, human-centric interfaces built on tokenized visual systems.",
    capabilities: [
      "UX research",
      "Information architecture",
      "User flows",
      "Wireframes",
      "Prototypes",
      "UI design",
      "Design systems",
      "Responsive design",
      "Interaction design",
      "Product experience",
    ],
    deliverables: [
      "User Flow & Wireframe Specs",
      "High-Fidelity UI Screen Designs",
      "Interactive Motion Prototype",
      "Tokenized Visual Design System",
      "Responsive Desktop & Mobile Specs",
      "Accessibility & Component Audit",
      "Developer Handoff Documentation",
    ],
    process: [
      { step: "01", title: "UX Discovery & Research", description: "Audit user journeys, information architecture, and core interaction tasks." },
      { step: "02", title: "Information Architecture", description: "Map intuitive navigation schemas and wireframe key user flows." },
      { step: "03", title: "Wireframing & Prototyping", description: "Build interactive prototypes to test usability before visual styling." },
      { step: "04", title: "UI & Token System Design", description: "Establish tokenized typography, color palettes, spacing, and micro-interactions." },
      { step: "05", title: "Developer Handoff", description: "Package Figma tokens and specs for seamless engineering implementation." },
    ],
    idealFor: [
      "Founders transitioning from wireframes or raw concepts to production UI",
      "Existing products experiencing high user friction or low onboarding conversion",
      "Startups needing a scalable design system for web and mobile platforms",
    ],
    relatedServiceSlugs: ["strategy-validation", "product-development"],
    outcome: "High-fidelity, tested design systems and clickable prototypes ready for production engineering.",
    image: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=1200&q=80",
    tags: ["UX Research", "UI Design", "Design Systems"],
    metaTitle: "AlphaFlask — Product Design",
    metaDescription: "Craft intuitive user experiences, wireframes, high-fidelity UI screens, and tokenized design systems for web and mobile apps with AlphaFlask.",
  },
  {
    id: "product-development",
    slug: "product-development",
    pillar: "BUILD",
    pillarDescription: "Turn validated ideas into real products.",
    number: "03",
    title: "Product Development",
    eyebrow: "BUILD • FULLSTACK ENGINEERING",
    shortDescription: "Build performant fullstack web applications, mobile apps, scalable backend APIs, and secure database infrastructure.",
    description: "We engineer production-ready web and mobile applications using Next.js, Node.js, TypeScript, and modern cloud infrastructure designed for reliability, security, and velocity.",
    problemStatement:
      "Brittle codebases, slow page performance, and monolithic architectural debt hinder feature releases and crash under scale. Product Development delivers modern, production-grade cloud software.",
    capabilities: [
      "Web applications",
      "Mobile applications",
      "Backend/API development",
      "Database architecture",
      "Authentication",
      "Role management",
      "Integrations",
      "Analytics",
      "Deployment",
      "Maintenance",
    ],
    deliverables: [
      "Working Production MVP",
      "Next.js Fullstack Web Application",
      "React Native Mobile App (where applicable)",
      "RESTful API & GraphQL Infrastructure",
      "Database Architecture & Schema Migrations",
      "Role-Based Authentication & Security",
      "CI/CD Cloud Deployment Pipeline",
      "Telemetry & Analytics Integration",
    ],
    process: [
      { step: "01", title: "System Architecture", description: "Define cloud infrastructure, database schema, API contracts, and security models." },
      { step: "02", title: "Sprint Engineering", description: "Develop clean, componentized React/Next.js code and backend services in execution sprints." },
      { step: "03", title: "API & Data Integration", description: "Connect third-party payment, authentication, and database services." },
      { step: "04", title: "Quality & Security Audit", description: "Execute automated unit tests, cross-browser audits, and load tests." },
      { step: "05", title: "Deployment & Support", description: "Deploy to production cloud infrastructure with continuous monitoring." },
    ],
    idealFor: [
      "Startups needing a dedicated senior engineering team to ship an MVP",
      "Companies upgrading legacy codebases to modern Next.js App Router architecture",
      "Founders building complex SaaS applications, APIs, or cross-platform web apps",
    ],
    technologies: [
      "Next.js 14",
      "React 18",
      "TypeScript",
      "Node.js",
      "Tailwind CSS",
      "PostgreSQL",
      "Prisma",
      "Redis",
      "REST & GraphQL",
      "Vercel & AWS",
    ],
    relatedServiceSlugs: ["strategy-validation", "product-design", "brand-experience"],
    outcome: "Robust, tested codebase deployed on reliable cloud infrastructure with CI/CD automation.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
    tags: ["Web Apps", "Mobile Apps", "APIs & Databases"],
    metaTitle: "AlphaFlask — Product Development",
    metaDescription: "Engineer scalable Next.js web applications, APIs, databases, and production cloud infrastructure with AlphaFlask's accountable engineering team.",
  },
  {
    id: "brand-experience",
    slug: "brand-experience",
    pillar: "BRAND",
    pillarDescription: "Build a credible identity and digital experience around the product.",
    number: "04",
    title: "Brand & Experience",
    eyebrow: "BRAND • IDENTITY & MARKETING SITES",
    shortDescription: "Build distinct visual brand identities, positioning, pitch decks, and high-converting digital web experiences.",
    description: "A strong technical product requires a compelling brand identity. We craft distinct visual systems, guidelines, and interactive digital marketing sites that establish authority and market trust.",
    problemStatement:
      "A great product with weak positioning or generic visuals fails to build trust with customers and investors. Brand & Experience establishes market credibility, clear messaging, and distinctive design.",
    capabilities: [
      "Brand strategy",
      "Positioning",
      "Messaging",
      "Logo",
      "Visual identity",
      "Typography",
      "Color system",
      "Brand guidelines",
      "Website design",
      "Landing pages",
      "Pitch decks",
      "Social creatives",
      "Digital brand experience",
    ],
    deliverables: [
      "Brand Positioning & Messaging Playbook",
      "Logo System & Vector Master Assets",
      "Visual Identity Guidelines (Typography, Color, Grid)",
      "High-Converting Marketing Website",
      "Landing Page Templates",
      "Investor Pitch Deck Collateral",
      "Social Media & Digital Brand Kits",
    ],
    process: [
      { step: "01", title: "Brand Positioning", description: "Uncover core value props, market differentiation, and messaging pillars." },
      { step: "02", title: "Identity Exploration", description: "Design logo concepts, color systems, typography pairs, and visual motifs." },
      { step: "03", title: "System Formalization", description: "Compile comprehensive brand guidelines and reusable digital asset kits." },
      { step: "04", title: "Digital Experience", description: "Build performance marketing websites, landing pages, and pitch decks." },
      { step: "05", title: "Market Rollout", description: "Deploy brand assets across digital touchpoints and product collateral." },
    ],
    idealFor: [
      "Early-stage startups preparing to launch publicly or raise investor capital",
      "Products undergoing a strategic repositioning to reach enterprise buyers",
      "Founders seeking cohesive visual alignment across product and marketing",
    ],
    relatedServiceSlugs: ["product-development", "growth-marketing"],
    outcome: "Cohesive brand identity and market presence that builds immediate founder credibility.",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80",
    tags: ["Brand Strategy", "Visual Identity", "Marketing Sites"],
    metaTitle: "AlphaFlask — Brand & Experience",
    metaDescription: "Create distinct visual identities, brand strategy, pitch decks, and high-converting marketing websites with AlphaFlask.",
  },
  {
    id: "growth-marketing",
    slug: "growth-marketing",
    pillar: "GROW",
    pillarDescription: "Turn launched products into measurable traction.",
    number: "05",
    title: "Growth & Marketing",
    eyebrow: "GROW • TRACTION & CONVERSION",
    shortDescription: "Drive customer acquisition, technical SEO, conversion rate optimization (CRO), and analytics telemetry.",
    description: "Post-launch scale requires sustainable engine creation. We align product funnels with targeted acquisition channels, analytics telemetry, and continuous CRO experiments.",
    problemStatement:
      "Launching a product is only step one. Without structured acquisition channels, analytics tracking, and continuous CRO, visitor traffic fails to translate into retained active users. Growth & Marketing builds repeatable traction loops.",
    capabilities: [
      "Growth strategy",
      "Meta Ads",
      "Google Ads",
      "SEO",
      "Content",
      "Email",
      "WhatsApp",
      "CRO",
      "Landing-page optimization",
      "Analytics",
      "Reporting",
      "Influencer support",
      "Partnerships",
    ],
    deliverables: [
      "Growth Telemetry & Analytics Dashboard",
      "Technical SEO Infrastructure & Audit",
      "Conversion Rate Optimization (CRO) Roadmap",
      "Performance Marketing Collateral & Ads",
      "Lifecycle Email & Messaging Workflows",
      "Monthly Traction & Experimentation Reports",
    ],
    process: [
      { step: "01", title: "Funnel & Analytics Audit", description: "Instrument analytics events, track drop-offs, and map current conversion baselines." },
      { step: "02", title: "Acquisition Setup", description: "Launch technical SEO improvements, paid ad campaigns, and landing page variants." },
      { step: "03", title: "Conversion Optimization", description: "Run structured A/B tests on signup flows, headlines, and CTAs." },
      { step: "04", title: "Lifecycle Activation", description: "Automate onboarding email sequences and user retention campaigns." },
      { step: "05", title: "Scale & Iteration", description: "Double down on high-performing channels based on empirical telemetry." },
    ],
    idealFor: [
      "Post-launch startups needing repeatable customer acquisition channels",
      "Products with traffic that struggle to convert visitors into active users",
      "Founders seeking empirical growth experimentation without agency fluff",
    ],
    relatedServiceSlugs: ["brand-experience", "product-development"],
    outcome: "Optimized acquisition funnels and analytics telemetry driving sustainable user traction.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    tags: ["SEO & Ads", "Funnel CRO", "Analytics Telemetry"],
    metaTitle: "AlphaFlask — Growth & Marketing",
    metaDescription: "Accelerate user acquisition, technical SEO, conversion rate optimization, and growth analytics with AlphaFlask.",
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return SERVICES_DATA.find((s) => s.slug === slug);
}

export function getRelatedServices(service: Service): Service[] {
  return service.relatedServiceSlugs
    .map((slug) => getServiceBySlug(slug))
    .filter((s): s is Service => s !== undefined);
}

export function getServicesByPillar(pillar: "BUILD" | "BRAND" | "GROW"): Service[] {
  return SERVICES_DATA.filter((s) => s.pillar === pillar);
}
