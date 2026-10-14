export interface IndustryChallenge {
  number: string;
  title: string;
  whyItMatters: string;
  solutionNeeded: string;
}

export interface IndustryCapability {
  title: string;
  description: string;
  pillar: "BUILD" | "BRAND" | "GROW";
  serviceSlug?: string;
}

export interface Industry {
  id: string;
  slug: string;
  number: string;
  name: string;
  shortName: string;
  eyebrow: string;
  headline: string;
  tagline: string;
  description: string;
  problem: string;
  challenges: IndustryChallenge[];
  capabilities: IndustryCapability[];
  relevantServiceSlugs: string[];
  selectedWorkSlugs: string[];
  keyChallenges: string[];
  ourApproach: string[];
  image: string;
  metaTitle: string;
  metaDescription: string;
}

export const INDUSTRIES_DATA: Industry[] = [
  {
    id: "b2b-saas",
    slug: "b2b-saas",
    number: "01",
    name: "B2B SaaS",
    shortName: "B2B SaaS",
    eyebrow: "B2B SAAS PRACTICE",
    headline: "Build Software People Understand, Adopt and Keep Using.",
    tagline: "Build products people understand, adopt and keep using.",
    description: "Designing and building B2B subscription software focused on rapid user onboarding, permission controls, dashboard analytics, and clean multi-tenant architecture.",
    problem:
      "B2B SaaS software often suffers from unclear product positioning, complex multi-step workflows, difficult user onboarding, and competing stakeholder needs. Without crisp product design and engineering, feature bloat leads to trial drop-off.",
    challenges: [
      {
        number: "01",
        title: "POSITIONING & VALUE CLARITY",
        whyItMatters: "B2B buyers evaluate multiple software tools simultaneously.",
        solutionNeeded: "Messaging and digital experience must state core ROI within seconds.",
      },
      {
        number: "02",
        title: "ONBOARDING FRICTION & CHURN",
        whyItMatters: "Dense onboarding steps cause users to abandon trial environments.",
        solutionNeeded: "Persona-driven self-serve flows designed to reach early time-to-value.",
      },
      {
        number: "03",
        title: "ARCHITECTURAL VELOCITY",
        whyItMatters: "Legacy or brittle codebases slow down sprint feature releases.",
        solutionNeeded: "Modular Next.js component design and event-driven API middleware.",
      },
      {
        number: "04",
        title: "ROLE MANAGEMENT & SECURITY",
        whyItMatters: "Enterprise software requires role-based permission schemas.",
        solutionNeeded: "Scalable authentication, tenant isolation, and audit trail architecture.",
      },
    ],
    capabilities: [
      {
        title: "Validate & Define Scope",
        description: "Define ICP requirements, core feature priorities, and a focused MVP scope.",
        pillar: "BUILD",
        serviceSlug: "strategy-validation",
      },
      {
        title: "Design Frictionless UX",
        description: "Create clear workflows, tokenized UI design systems, and dashboard interfaces.",
        pillar: "BUILD",
        serviceSlug: "product-design",
      },
      {
        title: "Engineer Scalable Systems",
        description: "Develop performant web applications, APIs, multi-tenant databases, and authentication.",
        pillar: "BUILD",
        serviceSlug: "product-development",
      },
      {
        title: "Position & Brand",
        description: "Clarify value proposition, digital brand presence, and high-converting marketing sites.",
        pillar: "BRAND",
        serviceSlug: "brand-experience",
      },
      {
        title: "Growth & Retention",
        description: "Instrument conversion telemetry, SEO engineering, and activation funnels.",
        pillar: "GROW",
        serviceSlug: "growth-marketing",
      },
    ],
    relevantServiceSlugs: [
      "strategy-validation",
      "product-design",
      "product-development",
      "brand-experience",
      "growth-marketing",
    ],
    selectedWorkSlugs: ["expense-tracker"],
    keyChallenges: [
      "Onboarding friction leading to trial drop-off",
      "Architectural debt slowing down feature velocity",
      "Role-based access & multi-tenant security needs",
    ],
    ourApproach: [
      "Persona-driven self-serve onboarding flows",
      "Modular Next.js component & state design",
      "Clean API middleware built for scalability",
    ],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    metaTitle: "AlphaFlask for B2B SaaS | Product, Brand & Growth",
    metaDescription: "Build B2B SaaS applications people understand, adopt, and keep using with AlphaFlask's integrated strategy, product design, engineering, and growth pod.",
  },
  {
    id: "d2c",
    slug: "d2c",
    number: "02",
    name: "D2C",
    shortName: "D2C Brands",
    eyebrow: "D2C & COMMERCE PRACTICE",
    headline: "Connect Brand, Commerce and Customer Experience into One Journey.",
    tagline: "Connect brand, commerce and customer experience into one journey.",
    description: "Crafting high-converting visual brand identities, digital storefronts, and seamless mobile purchasing experiences for modern consumer brands.",
    problem:
      "Consumer brands face fierce online competition, rising customer acquisition costs, checkout drop-off, and fragmented brand messaging between marketing ads and digital storefronts.",
    challenges: [
      {
        number: "01",
        title: "BRAND DIFFERENTIATION",
        whyItMatters: "Crowded markets make commodity products look identical without distinct visual storytelling.",
        solutionNeeded: "Editorial digital brand positioning, distinct visual identity systems, and authority.",
      },
      {
        number: "02",
        title: "CHECKOUT & MOBILE LATENCY",
        whyItMatters: "Mobile load delays directly degrade conversion rates.",
        solutionNeeded: "Performant, responsive storefront layouts optimized for sub-second page loads.",
      },
      {
        number: "03",
        title: "ACQUISITION ECONOMICS",
        whyItMatters: "High paid ad costs require high customer lifetime value and retention.",
        solutionNeeded: "Integrated email workflows, landing page CRO, and lifecycle retention touchpoints.",
      },
    ],
    capabilities: [
      {
        title: "Market & ICP Research",
        description: "Analyze consumer segments, competitor positioning, and offer architecture.",
        pillar: "BUILD",
        serviceSlug: "strategy-validation",
      },
      {
        title: "Brand Strategy & Identity",
        description: "Craft distinct visual guidelines, logo assets, messaging, and digital identity.",
        pillar: "BRAND",
        serviceSlug: "brand-experience",
      },
      {
        title: "Storefront Engineering",
        description: "Develop fast, responsive e-commerce web applications and custom payment integrations.",
        pillar: "BUILD",
        serviceSlug: "product-development",
      },
      {
        title: "Acquisition & CRO",
        description: "Optimize ad creative, SEO infrastructure, landing page funnels, and analytics.",
        pillar: "GROW",
        serviceSlug: "growth-marketing",
      },
    ],
    relevantServiceSlugs: [
      "strategy-validation",
      "brand-experience",
      "product-development",
      "growth-marketing",
    ],
    selectedWorkSlugs: ["collage-app"],
    keyChallenges: [
      "Fierce online competition for customer attention",
      "Checkout drop-off and mobile page latency",
      "Disjointed brand story between ads and website",
    ],
    ourApproach: [
      "Editorial digital brand positioning & messaging",
      "Performant storefront layouts optimized for mobile conversion",
      "Integrated lifecycle email & messaging touchpoints",
    ],
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80",
    metaTitle: "AlphaFlask for D2C | Product, Brand & Growth",
    metaDescription: "Connect brand identity, storefront engineering, and customer acquisition for D2C consumer brands with AlphaFlask.",
  },
  {
    id: "edtech",
    slug: "edtech",
    number: "03",
    name: "EdTech / SkillTech",
    shortName: "EdTech",
    eyebrow: "EDTECH & SKILLTECH PRACTICE",
    headline: "Turn Complex Learning Experiences into Products People Can Actually Use.",
    tagline: "Turn complex learning experiences into products people can actually use.",
    description: "Creating engaging micro-learning platforms, assessment portals, and skill tracking systems for modern educational platforms.",
    problem:
      "Educational software often suffers from low learner completion rates, complex administrative workflows, varying end-user device constraints, and fragmented progress telemetry.",
    challenges: [
      {
        number: "01",
        title: "LEARNER ENGAGEMENT DECAY",
        whyItMatters: "Passive course structures lead to rapid drop-off in user activity.",
        solutionNeeded: "Micro-learning modules with active feedback loops and visual progress tracking.",
      },
      {
        number: "02",
        title: "DIVERSE DEVICE HARDWARE",
        whyItMatters: "Learners access platforms across desktop, mobile, and low-bandwidth networks.",
        solutionNeeded: "Responsive web asset optimization for low-latency loading on all devices.",
      },
      {
        number: "03",
        title: "PROGRESS TELEMETRY",
        whyItMatters: "Instructors and administrators need instant visibility into student outcomes.",
        solutionNeeded: "Structured assessment dashboards, telemetry reports, and clean data modeling.",
      },
    ],
    capabilities: [
      {
        title: "Curriculum & UX Discovery",
        description: "Map student journeys, learning milestones, and feature prioritization.",
        pillar: "BUILD",
        serviceSlug: "strategy-validation",
      },
      {
        title: "Learning Interface Design",
        description: "Create accessible UX wireframes, video player layouts, and quiz design systems.",
        pillar: "BUILD",
        serviceSlug: "product-design",
      },
      {
        title: "Platform Development",
        description: "Engineer performant web platforms, API endpoints, and database progress logging.",
        pillar: "BUILD",
        serviceSlug: "product-development",
      },
      {
        title: "Traction & SEO",
        description: "Drive student acquisition, technical SEO, and organic growth funnels.",
        pillar: "GROW",
        serviceSlug: "growth-marketing",
      },
    ],
    relevantServiceSlugs: [
      "strategy-validation",
      "product-design",
      "product-development",
      "growth-marketing",
    ],
    selectedWorkSlugs: ["collage-app"],
    keyChallenges: [
      "Low learner completion rates and engagement decay",
      "Varying device hardware & internet bandwidth",
      "Fragmented progress telemetry and scoring workflows",
    ],
    ourApproach: [
      "Micro-learning interfaces with visual milestone tracking",
      "Responsive web asset optimization for low-latency loading",
      "Structured instructor and learner dashboard analytics",
    ],
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80",
    metaTitle: "AlphaFlask for EdTech & SkillTech | Product, Brand & Growth",
    metaDescription: "Design and build micro-learning platforms, assessment portals, and skill tracking telemetry applications with AlphaFlask.",
  },
  {
    id: "marketplace",
    slug: "marketplace",
    number: "04",
    name: "Marketplaces / Hyperlocal",
    shortName: "Marketplaces",
    eyebrow: "MARKETPLACE & HYPERLOCAL PRACTICE",
    headline: "Design the Systems and Trust Mechanisms That Connect Both Sides of the Market.",
    tagline: "Design the systems, experiences and trust mechanisms that connect both sides of the market.",
    description: "Building transaction portals, search & discovery flows, and scheduling interfaces for two-sided platforms and hyperlocal services.",
    problem:
      "Two-sided marketplaces face cold-start onboarding bottlenecks, complex search and discovery parameters, multi-party transaction trust friction, and scheduling operational overhead.",
    challenges: [
      {
        number: "01",
        title: "COLD-START ONBOARDING",
        whyItMatters: "Suppliers and buyers require different value prompts to register and stay active.",
        solutionNeeded: "Tailored multi-persona onboarding flows and verification pipelines.",
      },
      {
        number: "02",
        title: "DISCOVERY & SEARCH FRICTION",
        whyItMatters: "Slow search filters make finding verified options frustrating.",
        solutionNeeded: "Fast, structured search indexes, location filters, and clear listings.",
      },
      {
        number: "03",
        title: "TRANSACTION TRUST",
        whyItMatters: "Unclear booking terms or payment ledgers break multi-party trust.",
        solutionNeeded: "Transparent booking, automated messaging, reviews, and secure escrow flows.",
      },
    ],
    capabilities: [
      {
        title: "Marketplace Model Validation",
        description: "Analyze buyer/seller dynamics, take-rate economics, and MVP feature scope.",
        pillar: "BUILD",
        serviceSlug: "strategy-validation",
      },
      {
        title: "Multi-Persona UI Design",
        description: "Design distinct user flows for buyers, sellers, and admin moderation teams.",
        pillar: "BUILD",
        serviceSlug: "product-design",
      },
      {
        title: "Transaction & Search Tech",
        description: "Engineer real-time booking engines, search indexes, API integrations, and ledgers.",
        pillar: "BUILD",
        serviceSlug: "product-development",
      },
      {
        title: "Dual-Sided Acquisition",
        description: "Build acquisition loops for both supply and demand sides of the market.",
        pillar: "GROW",
        serviceSlug: "growth-marketing",
      },
    ],
    relevantServiceSlugs: [
      "strategy-validation",
      "product-design",
      "product-development",
      "growth-marketing",
    ],
    selectedWorkSlugs: ["expense-tracker"],
    keyChallenges: [
      "Cold-start problem balancing demand and supply side",
      "Complex search, filtering, and booking flows",
      "Trust & verification mechanisms between parties",
    ],
    ourApproach: [
      "Frictionless onboarding for both supply and demand personas",
      "Fast, structured search & localized discovery interfaces",
      "Transparent booking, messaging, and review systems",
    ],
    image: "https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&w=1200&q=80",
    metaTitle: "AlphaFlask for Marketplaces | Product, Brand & Growth",
    metaDescription: "Architect search, booking, trust, and multi-persona onboarding flows for two-sided platforms and hyperlocal services with AlphaFlask.",
  },
];

/* Data Access Helper Functions */
export function getIndustries(): Industry[] {
  return INDUSTRIES_DATA;
}

export function getIndustryBySlug(slug: string): Industry | undefined {
  // Support both "marketplace" and legacy "marketplaces" slug lookup
  const normalizedSlug = slug === "marketplaces" ? "marketplace" : slug;
  return INDUSTRIES_DATA.find((ind) => ind.slug === normalizedSlug);
}

export function getNextIndustry(currentSlug: string): Industry | undefined {
  const normalizedSlug = currentSlug === "marketplaces" ? "marketplace" : currentSlug;
  const currentIndex = INDUSTRIES_DATA.findIndex((ind) => ind.slug === normalizedSlug);
  if (currentIndex === -1) return undefined;
  const nextIndex = (currentIndex + 1) % INDUSTRIES_DATA.length;
  return INDUSTRIES_DATA[nextIndex];
}
