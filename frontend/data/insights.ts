export interface Author {
  name: "Mohd Mehdi" | "Ashgar Abbas";
  role: "Technology + Product" | "Business + Sales";
}

export interface Insight {
  id: string;
  slug: string;
  category: "Product" | "Design" | "Technology" | "Growth" | "Founder Strategy";
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  author: Author;
  image?: string;
  featured?: boolean;
  draft?: boolean;
  relatedSlugs?: string[];
}

export const INSIGHTS_DATA: Insight[] = [
  {
    id: "validate-startup-idea-2026",
    slug: "validate-startup-idea-2026",
    category: "Founder Strategy",
    title: "How to validate your startup idea before writing code",
    excerpt:
      "Why building a complete application before validating the core pain hypothesis is the primary point of failure for early-stage founders.",
    content: `Building software has never been faster, yet early-stage failure rates remain unchanged. The bottleneck for early-stage ventures is rarely technical velocity—it is strategic clarity.

### The Misconception of the "Quick MVP"

Many founders define an Minimum Viable Product as a feature-incomplete version of their dream application. In reality, a validation phase should test the core value hypothesis long before committing to complex backend architecture.

1. **Uncover High-Pain Workarounds:** Focus on workflows target users currently manage through fragile manual spreadsheets or workarounds.
2. **Isolate the Single Core Interaction:** Identify the one feature without which the product delivers zero standalone value.
3. **Measure True Commitment:** Early demand is validated by skin-in-the-game commitment—pre-orders, letters of intent, or active user onboarding—not complimentary newsletter signups.

### Moving from Hypothesis to Execution

When founders skip the discovery step, engineering effort is wasted optimizing features nobody wanted. By forcing validation upfront, engineering sprints can focus entirely on proven user demand.`,
    date: "09 Oct 2026",
    readTime: "5 min read",
    author: {
      name: "Ashgar Abbas",
      role: "Business + Sales",
    },
    image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1200&q=80",
    featured: true,
    relatedSlugs: ["mvp-scoping-without-bloat", "growth-telemetry-for-startups"],
  },
  {
    id: "mvp-scoping-without-bloat",
    slug: "mvp-scoping-without-bloat",
    category: "Product",
    title: "How to scope an MVP without building the wrong product",
    excerpt:
      "A practical framework for stripping non-essential features, defining true user value, and shipping fast without sacrificing quality.",
    content: `Feature bloat is the silent killer of early-stage startups. When every proposed feature feels "critical," launch dates slip by months and learning velocity drops to zero.

### The Scope Compression Matrix

To prevent scope creep, every feature request must pass through three diagnostic filters:

- **Is it required for the core user loop?** If removing the feature still allows the primary transaction to complete, defer it.
- **Can it be handled manually on day one?** Concierge operations in the back-end are completely acceptable for early validation.
- **Does it generate telemetry data?** If a feature doesn't provide feedback on user intent, it doesn't belong in v1.0.

### Engineering for Speed and Maintainability

Scoping down does not mean writing disposable code. It means writing clean, modular code around a tightly defined product surface area.`,
    date: "28 Sep 2026",
    readTime: "6 min read",
    author: {
      name: "Mohd Mehdi",
      role: "Technology + Product",
    },
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
    featured: false,
    relatedSlugs: ["validate-startup-idea-2026", "design-systems-that-scale"],
  },
  {
    id: "design-systems-that-scale",
    slug: "design-systems-that-scale",
    category: "Design",
    title: "Building design systems that survive early expansion",
    excerpt:
      "How tokenized visual systems prevent design debt, align Figma with code, and ensure UI consistency across web and mobile platforms.",
    content: `As product features expand, visual and code consistency breaks down without a unified token strategy. Designers create new shades of grey, engineers duplicate component states, and technical debt compounds.

### Tokens Over Ad-hoc Utilities

By formalizing color palettes, spacing hierarchies, and component typography into centralized CSS variables and Tailwind tokens, design and engineering operate on a single source of truth.

- **Centralized Foundation:** Modify brand colors or component radius in one configuration file and propagate changes across the entire product.
- **Component Integrity:** Interactive states (hover, active, disabled) behave predictably across desktop, tablet, and mobile breakpoints.
- **Speed to Market:** New views are assembled from pre-tested design components rather than designed from scratch.`,
    date: "14 Sep 2026",
    readTime: "4 min read",
    author: {
      name: "Mohd Mehdi",
      role: "Technology + Product",
    },
    image: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=1200&q=80",
    featured: false,
    relatedSlugs: ["nextjs-app-router-architecture", "mvp-scoping-without-bloat"],
  },
  {
    id: "nextjs-app-router-architecture",
    slug: "nextjs-app-router-architecture",
    category: "Technology",
    title: "Next.js App Router patterns for performant web applications",
    excerpt:
      "Lessons learned structuring Server Components, clean API abstraction layers, and caching strategies for fast initial page loads.",
    content: `The React Server Components model in Next.js shifts rendering to the server by default, streaming lightweight HTML directly to client browsers while preserving interactive client capabilities where needed.

### Key Architectural Standards

1. **Keep Client Boundaries at the Leaves:** Only wrap interactive UI elements (like modals, toggles, or animations) with 'use client'. Keep parent layout structures as Server Components.
2. **Decouple API Fetching:** Isolate data access logic into dedicated API modules so UI components remain focused purely on presentation.
3. **Optimize Static Route Generation:** Pre-render static paths during build time to achieve sub-100ms response times globally.`,
    date: "02 Sep 2026",
    readTime: "6 min read",
    author: {
      name: "Mohd Mehdi",
      role: "Technology + Product",
    },
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
    featured: false,
    relatedSlugs: ["design-systems-that-scale", "growth-telemetry-for-startups"],
  },
  {
    id: "growth-telemetry-for-startups",
    slug: "growth-telemetry-for-startups",
    category: "Growth",
    title: "What founders should actually measure after launch",
    excerpt:
      "Why vanity metrics mislead early teams, and how to track true activation, retention, and funnel conversion.",
    content: `Pageviews and raw signup numbers can hide a broken retention leaky bucket. If users sign up but never complete the core activation milestone, acquisition spend is wasted.

### Measuring What Drives Retention

- **Core Activation Milestone:** Identify the exact action in your product that correlates with 30-day retention.
- **Funnel Drop-off Telemetry:** Track drop-off between landing page visit, signup completion, and first key output.
- **Feedback Loops:** Pair quantitative event telemetry with qualitative user interviews to understand *why* users bounce.`,
    date: "20 Aug 2026",
    readTime: "5 min read",
    author: {
      name: "Ashgar Abbas",
      role: "Business + Sales",
    },
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    featured: false,
    relatedSlugs: ["validate-startup-idea-2026", "mvp-scoping-without-bloat"],
  },
];
