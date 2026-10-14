export interface GalleryImage {
  url: string;
  alt: string;
  caption?: string;
}

export interface ApproachStep {
  step: string;
  title: string;
  description: string;
}

export interface MetricItem {
  label: string;
  value: string;
}

export interface CaseStudy {
  id: string;
  slug: string;
  project: string;
  shortTitle: string;
  title: string;
  eyebrow: string;
  client: string;
  type: "Product Concept" | "Internal Project" | "Experimental Work";
  industry: string;
  year: string;
  status: string;
  featured: boolean;
  heroImage: string;
  thumbnail?: string;
  githubUrl?: string;
  summary: string;
  challenge: string;
  context: string;
  approach: ApproachStep[];
  strategy: string;
  design: string;
  development: string;
  launch: string;
  outcome: string;
  metrics: MetricItem[];
  gallery: GalleryImage[];
  technology: string[];
  services: string[]; // Slugs of related services
  metaTitle: string;
  metaDescription: string;
}

export const CASE_STUDIES_DATA: CaseStudy[] = [
  {
    id: "collage-app",
    slug: "collage-app",
    project: "CollageApp",
    shortTitle: "CollageApp Visual Canvas",
    title: "Interactive web canvas & multi-layered visual composition engine",
    eyebrow: "PRODUCT CONCEPT • MEDIA TECH",
    client: "AlphaFlask Labs",
    type: "Product Concept",
    industry: "Media & Creative Tech",
    year: "2026",
    status: "Functional Browser Prototype",
    featured: true,
    heroImage: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1600&q=85",
    thumbnail: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
    githubUrl: "https://github.com/Mohmmadmehdi21/CollageApp",
    summary: "Interactive canvas and visual composition prototype built for modern web browsers without heavy desktop dependencies.",
    challenge:
      "Creators and designers frequently need fast, low-latency web tools to assemble multi-layered visual compositions, mood boards, and grid layouts directly in the browser without installing bulky desktop applications.",
    context:
      "CollageApp was initiated as an internal product concept at AlphaFlask to test browser-native HTML5 Canvas rendering algorithms and real-time DOM composition telemetry.",
    approach: [
      { step: "01", title: "Problem Hypothesis", description: "Identified key friction points in browser-based image manipulation and canvas performance." },
      { step: "02", title: "Canvas Architecture", description: "Designed an event-driven render loop capable of 60 FPS layer transformations." },
      { step: "03", title: "UI & Grid Design", description: "Crafted a minimalist visual workspace with snapping grids and layer ordering controls." },
      { step: "04", title: "Prototype Development", description: "Built the web application prototype using React, TypeScript, and custom Canvas API bindings." },
    ],
    strategy:
      "The product strategy focused strictly on core layer manipulation: scaling, rotation, opacity, and grid snapping. By eliminating unnecessary complex filters from the MVP, we maintained sub-16ms render frame times.",
    design:
      "The user interface adopts a dark, distraction-free workspace palette with high-contrast active bounds, intuitive drag handles, and lightweight layer telemetry panels.",
    development:
      "Engineered with React and TypeScript, leveraging HTML5 Canvas 2D Context for rendering. State management is optimized using immutable layer nodes to enable instant undo/redo stacks.",
    launch:
      "Deployed as a web-based prototype environment hosted on modern CDN infrastructure for interactive testing and feature benchmarking.",
    outcome:
      "Functional product prototype developed to prove browser-native canvas rendering capabilities and interactive layer layout algorithms.",
    metrics: [
      { label: "Status", value: "Functional Prototype" },
      { label: "Target Platform", value: "Browser Canvas" },
      { label: "Frame Rate", value: "60 FPS Target" },
    ],
    gallery: [
      {
        url: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80",
        alt: "CollageApp Canvas Interface Prototype",
        caption: "Main interactive canvas workspace featuring layer controls and real-time grid alignment.",
      },
      {
        url: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=1200&q=80",
        alt: "UI Layer Hierarchy & Controls",
        caption: "Minimalist layer management panel designed for low cognitive load.",
      },
    ],
    technology: ["TypeScript", "React", "HTML5 Canvas API", "Tailwind CSS"],
    services: ["strategy-validation", "product-design", "product-development"],
    metaTitle: "CollageApp — Product Concept | AlphaFlask",
    metaDescription: "Explore CollageApp, an interactive web canvas and multi-layered visual composition prototype built by AlphaFlask.",
  },
  {
    id: "expense-tracker",
    slug: "expense-tracker",
    project: "ExpenseTracker",
    shortTitle: "ExpenseTracker Dashboard",
    title: "Internal financial management & cash flow telemetry application",
    eyebrow: "INTERNAL PROJECT • FINTECH",
    client: "AlphaFlask Internal",
    type: "Internal Project",
    industry: "FinTech / Productivity",
    year: "2026",
    status: "Active Internal Tool",
    featured: false,
    heroImage: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1600&q=85",
    thumbnail: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=800&q=80",
    githubUrl: "https://github.com/Mohmmadmehdi21/ExpenseTracker",
    summary: "Internal cash flow and recurring subscription tracking application built for early-stage operational transparency.",
    challenge:
      "Managing recurring SaaS vendor subscriptions, project hardware expenses, and cash burn across early-stage initiatives requires transparent, real-time category visualization.",
    context:
      "Built as an internal operational tool at AlphaFlask to centralize team expenditure logs, recurring billing schedules, and monthly budget summary charts.",
    approach: [
      { step: "01", title: "Internal Requirements", description: "Mapped recurring subscription items, vendor tags, and monthly burn rate parameters." },
      { step: "02", title: "Database & Schema", description: "Architected clean relational data schemas for transactions, categories, and audit trails." },
      { step: "03", title: "Dashboard UX", description: "Designed low-friction data entry forms and real-time expense category distribution charts." },
      { step: "04", title: "Fullstack Engineering", description: "Implemented using Next.js App Router, Server Components, and Recharts telemetry." },
    ],
    strategy:
      "Focused on speed-of-entry and immediate visibility into recurring monthly commitments versus variable project expenditures.",
    design:
      "Clean, high-contrast dashboard layout utilizing AlphaFlask's warm beige and charcoal palette, clear typography headers, and responsive chart visualizations.",
    development:
      "Developed using Next.js 14 App Router and TypeScript. Form validation and entry processing execute via Next Server Actions with Recharts for responsive SVG visualization.",
    launch:
      "Deployed internally for operational cash flow tracking and recurring expense management.",
    outcome:
      "Internal financial management application successfully deployed to streamline vendor budget tracking and monthly cash flow visibility.",
    metrics: [
      { label: "Status", value: "Internal Active Tool" },
      { label: "Architecture", value: "Next.js App Router" },
      { label: "Data Telemetry", value: "Real-time Charts" },
    ],
    gallery: [
      {
        url: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1200&q=80",
        alt: "ExpenseTracker Dashboard Overview",
        caption: "Main executive dashboard displaying recurring expenses and burn rate telemetry.",
      },
      {
        url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
        alt: "Category Expense Breakdown Chart",
        caption: "Categorized breakdown visualization for recurring software subscriptions.",
      },
    ],
    technology: ["Next.js 14", "TypeScript", "Tailwind CSS", "Recharts"],
    services: ["product-design", "product-development"],
    metaTitle: "ExpenseTracker — Internal Project | AlphaFlask",
    metaDescription: "Explore ExpenseTracker, an internal financial management and cash flow application developed by AlphaFlask.",
  },
  {
    id: "medisim-bio",
    slug: "medisim-bio",
    project: "MediSimBio",
    shortTitle: "MediSimBio Interface",
    title: "Interactive web simulation & bio-telemetry visualization portal",
    eyebrow: "EXPERIMENTAL WORK • HEALTHTECH",
    client: "AlphaFlask Research Concept",
    type: "Experimental Work",
    industry: "HealthTech / Simulation",
    year: "2025",
    status: "Experimental Research Prototype",
    featured: false,
    heroImage: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=85",
    thumbnail: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
    githubUrl: "https://github.com/Mohmmadmehdi21/medisimbio",
    summary: "Interactive web simulation interface designed for bio-telemetry parameter visualization and interactive data modeling.",
    challenge:
      "Visualizing complex mathematical parameters and dynamic bio-telemetry data in standard web interfaces without causing browser render lag.",
    context:
      "MediSimBio was developed as an experimental research project to explore interactive SVG data charts, real-time slider controls, and high-density telemetry layouts.",
    approach: [
      { step: "01", title: "Domain Exploration", description: "Researched bio-telemetry parameter formats and dynamic charting requirements." },
      { step: "02", title: "Data Viz Architecture", description: "Tested D3.js and SVG rendering layers for reactive slider updates." },
      { step: "03", title: "High-Contrast UI", description: "Crafted a clinical dark-mode dashboard interface for complex data sets." },
    ],
    strategy:
      "Explored how parameter inputs (dosage, rate, threshold) can dynamically update visual charts in real time with zero latency.",
    design:
      "Clinical, high-contrast dark visual system emphasizing data legibility, structured control sliders, and clear telemetry status indicators.",
    development:
      "Built with React, TypeScript, D3.js data binding, and Tailwind CSS layout utilities.",
    launch:
      "Internal research environment created for testing browser data visualization algorithms.",
    outcome:
      "Experimental simulation interface created to prove dynamic parameter modeling and high-density data rendering in web environments.",
    metrics: [
      { label: "Status", value: "Experimental Work" },
      { label: "Focus Area", value: "Bio-Telemetry Viz" },
      { label: "Render Engine", value: "SVG / D3.js" },
    ],
    gallery: [
      {
        url: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
        alt: "MediSimBio Simulation Interface",
        caption: "Clinical simulation control interface displaying real-time telemetry charts.",
      },
      {
        url: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80",
        alt: "Telemetry Parameter Controls",
        caption: "Interactive parameter adjustments for biological simulation modeling.",
      },
    ],
    technology: ["React", "TypeScript", "D3.js", "Tailwind CSS"],
    services: ["strategy-validation", "product-development"],
    metaTitle: "MediSimBio — Experimental Work | AlphaFlask",
    metaDescription: "Explore MediSimBio, an experimental bio-telemetry visualization portal built by AlphaFlask.",
  },
];

/* Data Access Helper Functions */
export function getCaseStudies(): CaseStudy[] {
  return CASE_STUDIES_DATA;
}

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES_DATA.find((study) => study.slug === slug);
}

export function getFeaturedCaseStudies(): CaseStudy[] {
  return CASE_STUDIES_DATA.filter((study) => study.featured);
}

export function getNextCaseStudy(currentSlug: string): CaseStudy | undefined {
  const currentIndex = CASE_STUDIES_DATA.findIndex((study) => study.slug === currentSlug);
  if (currentIndex === -1) return undefined;
  const nextIndex = (currentIndex + 1) % CASE_STUDIES_DATA.length;
  return CASE_STUDIES_DATA[nextIndex];
}
