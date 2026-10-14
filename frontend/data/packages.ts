export interface PackageItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  tagline: string;
  targetCustomer: string;
  indicativePriceRange: string;
  priceNote: string;
  engagementStyle: string;
  summary: string;
  includedFeatures: string[];
  expectedDeliverables: string[];
  ctaText: string;
  ctaHref: string;
  featured?: boolean;
}

export const PACKAGES_DATA: PackageItem[] = [
  {
    id: "validate",
    slug: "validate",
    number: "01",
    title: "Validate",
    tagline: "Idea-Stage Validation & Scope Definition",
    targetCustomer: "Idea-Stage & Pre-Validation Founders",
    indicativePriceRange: "Scope-dependent",
    priceNote: "Pricing depends on the scope, complexity and requirements of the project. Share your brief to discuss an appropriate engagement.",
    engagementStyle: "Discovery & Validation Sprint",
    summary:
      "Problem, customer, and competitor research, ICP definition, MVP scope compression, and technical execution roadmap before writing code.",
    includedFeatures: [
      "Customer problem hypothesis & interview framework",
      "ICP (Ideal Customer Profile) & target persona mapping",
      "Competitor landscape & positioning analysis",
      "Core MVP scope compression (stripping non-essentials)",
      "Technical architecture & sprint roadmap recommendation",
    ],
    expectedDeliverables: [
      "Opportunity & Validation Map",
      "Defined ICP & Customer Persona Document",
      "Compressed MVP Scope Specification",
      "Technical Architecture & Sprint Roadmap",
    ],
    ctaText: "Start Validation Brief",
    ctaHref: "/contact?package=validate",
    featured: false,
  },
  {
    id: "mvp-launch",
    slug: "mvp-launch",
    number: "02",
    title: "MVP Launch",
    tagline: "From Validated Idea to Market-Ready Launch",
    targetCustomer: "Validated-Idea Founders",
    indicativePriceRange: "Custom proposal based on scope",
    priceNote: "Pricing depends on the scope, complexity and requirements of the project. Share your brief to discuss an appropriate engagement.",
    engagementStyle: "Milestone-Based Pod",
    summary:
      "Discovery, core brand identity, high-conversion marketing landing page, fullstack MVP web product build, telemetry setup, and launch support.",
    includedFeatures: [
      "Technical discovery & database/API schema architecture",
      "Core visual identity system, brand tokens & logo direction",
      "Responsive marketing landing page built on Next.js",
      "Fullstack web application MVP development",
      "Analytics telemetry & event conversion setup",
      "Production deployment & initial launch support",
    ],
    expectedDeliverables: [
      "Brand Identity System & Asset Tokens",
      "Production Web Application (Working Codebase)",
      "High-Conversion Marketing Website",
      "Telemetry & Analytics Setup",
    ],
    ctaText: "Scope MVP Launch",
    ctaHref: "/contact?package=mvp-launch",
    featured: true,
  },
  {
    id: "traction",
    slug: "traction",
    number: "03",
    title: "Traction",
    tagline: "Post-Launch Optimization & Growth Funnels",
    targetCustomer: "Founders with Live MVP",
    indicativePriceRange: "Sprint-based scope",
    priceNote: "Pricing depends on the scope, complexity and requirements of the project. Share your brief to discuss an appropriate engagement.",
    engagementStyle: "Monthly Execution Sprints",
    summary:
      "Product & UX audit, acquisition funnel refinement, onboarding activation optimization, retention experiments, and telemetry optimization.",
    includedFeatures: [
      "UX heuristic audit & drop-off friction analysis",
      "User activation & onboarding flow redesign",
      "Growth experiment backlog (acquisition & retention)",
      "Telemetry & event tracking audit",
      "Performance & visual consistency optimization",
    ],
    expectedDeliverables: [
      "UX Audit & Friction Analysis Report",
      "Optimized Onboarding & Activation Flow",
      "Prioritized Growth Experiment Backlog",
      "Telemetry & Funnel Performance Insights",
    ],
    ctaText: "Request Growth Audit",
    ctaHref: "/contact?package=traction",
    featured: false,
  },
  {
    id: "scale",
    slug: "scale",
    number: "04",
    title: "Scale",
    tagline: "Dedicated External Product & Growth Pod",
    targetCustomer: "Seed & Early-Revenue Startups",
    indicativePriceRange: "Custom pod proposal",
    priceNote: "Pricing depends on the scope, complexity and requirements of the project. Share your brief to discuss an appropriate engagement.",
    engagementStyle: "Dedicated External Pod (Build • Brand • Grow)",
    summary:
      "Long-term external execution pod covering continuous product development, design systems, brand evolution, and growth marketing.",
    includedFeatures: [
      "Dedicated fullstack engineering & feature iteration sprints",
      "Scalable design system expansion & UI component library",
      "Ongoing brand assets, pitch materials & visual evolution",
      "Systematic growth experimentation & funnel optimization",
      "Direct founder-to-founder strategic alignment meetings",
    ],
    expectedDeliverables: [
      "Continuous Production Feature Releases",
      "Maintained & Expanding Design Tokens System",
      "Monthly Growth Experiment Results & Telemetry",
      "Ongoing Strategic Execution Support",
    ],
    ctaText: "Discuss Dedicated Pod",
    ctaHref: "/contact?package=scale",
    featured: false,
  },
];
