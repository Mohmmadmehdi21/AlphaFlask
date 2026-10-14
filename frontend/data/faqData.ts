export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: "Stages & Fit" | "Scoping & Pricing" | "Build, Brand & Grow" | "IP & Legal" | "Process & Team";
  popular?: boolean;
}

export const FAQ_CATEGORIES = [
  "All",
  "Stages & Fit",
  "Scoping & Pricing",
  "Build, Brand & Grow",
  "IP & Legal",
  "Process & Team",
] as const;

export type FAQCategory = typeof FAQ_CATEGORIES[number];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: "stage-fit",
    category: "Stages & Fit",
    popular: true,
    question: "At what stage does AlphaFlask partner with founders?",
    answer: "AlphaFlask partners with idea-stage, pre-seed, seed, and early-revenue founders. Whether you have an unvalidated concept that requires customer research and scoping, a validated idea ready for fullstack MVP development, or a live product requiring funnel optimization and architectural scale, our execution pods adapt to your current stage."
  },
  {
    id: "idea-validation",
    category: "Stages & Fit",
    popular: true,
    question: "How does idea validation work at AlphaFlask?",
    answer: "During our Validate phase, we conduct customer problem validation, ICP (Ideal Customer Profile) mapping, competitor landscape audits, and lean MVP scope compression. We validate core user pain points and demand assumptions before writing production code, helping founders avoid capital-intensive false starts."
  },
  {
    id: "scope-decision",
    category: "Scoping & Pricing",
    popular: true,
    question: "How are project scope and roadmaps established?",
    answer: "Scope is established through initial discovery conversations and collaborative scoping sessions. We evaluate your business objectives, primary user journeys, technical requirements, and launch milestones to categorize features into Must-Have (MVP), Should-Have, and Future Backlog, establishing a realistic phased sprint roadmap."
  },
  {
    id: "build-brand-grow",
    category: "Build, Brand & Grow",
    popular: true,
    question: "How do Build, Brand, and Grow work together under one team?",
    answer: "Traditional agencies operate in isolated silos, causing handoff friction and fragmented decisions. At AlphaFlask, an integrated execution pod coordinates each discipline: brand positioning directly informs product UX and messaging; product development delivers clean production code with built-in analytics hooks; and growth strategy directly influences product activation and retention loops."
  },
  {
    id: "pricing-structure",
    category: "Scoping & Pricing",
    popular: true,
    question: "How is pricing determined for engagements? Are there fixed commitments?",
    answer: "Pricing depends on the scope, complexity and requirements of the project. Share your brief to discuss an appropriate engagement. We evaluate your product requirements and technical architecture during initial discovery, and provide a clear, transparent Statement of Work (SOW) with defined milestone deliverables before engagement commences."
  },
  {
    id: "ip-ownership",
    category: "IP & Legal",
    popular: true,
    question: "Who retains ownership of the code, designs, and intellectual property?",
    answer: "Upon completion of milestone terms, 100% full ownership of custom code repositories (GitHub), design systems (Figma), brand assets, and intellectual property is transferred directly to your company. AlphaFlask retains no proprietary vendor lock-in or residual IP claims. IP transfer terms are explicitly documented in each Statement of Work (SOW)."
  },
  {
    id: "discovery-call",
    category: "Process & Team",
    popular: true,
    question: "What happens during a discovery call? Is it a sales pitch?",
    answer: "A discovery call is a 30-minute introductory conversation with a senior partner. The goal is to understand your vision, target audience, technical requirements, timeline, and execution priorities to determine mutual fit. It is an informal, consultative session with zero high-pressure sales."
  },
  {
    id: "scope-changes",
    category: "Scoping & Pricing",
    question: "How are scope changes or shifting priorities managed during sprints?",
    answer: "We work in structured agile execution sprints. When customer feedback or market priorities shift, backlog items that have not yet entered active development can be reprioritized or swapped into upcoming sprints, maintaining velocity while respecting agreed commercial baselines."
  },
  {
    id: "backend-databases",
    category: "Build, Brand & Grow",
    question: "Does AlphaFlask build backend APIs, databases, and cloud infrastructure?",
    answer: "Yes. Our product engineering capabilities encompass fullstack development, including Next.js App Router, Node.js/TypeScript APIs, relational (PostgreSQL) and document database schemas, authentication systems, payment gateway integrations, and cloud hosting architecture."
  },
  {
    id: "communication-cadence",
    category: "Process & Team",
    question: "How does communication work between founders and the execution pod?",
    answer: "Communication is direct and transparent, without intermediary account managers. Founders collaborate directly with design and engineering leads via dedicated messaging channels (Slack/WhatsApp), async progress updates, and regular milestone demos."
  },
  {
    id: "sow-legal-terms",
    category: "IP & Legal",
    question: "What is covered in the Statement of Work (SOW) and legal agreement?",
    answer: "Every engagement begins with a formal SOW detailing exact deliverable specifications, sprint schedules, milestone payment structures, mutual confidentiality (NDA) clauses, intellectual property assignment, and post-launch support terms."
  },
  {
    id: "location-remote",
    category: "Process & Team",
    question: "Where is AlphaFlask located and how do remote pods operate?",
    answer: "AlphaFlask is headquartered in Kanpur, Uttar Pradesh, India. We work with ambitious founders across India and internationally through structured remote execution workflows, asynchronous documentation, and scheduled milestone demos."
  }
];
