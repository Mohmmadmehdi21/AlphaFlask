export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface DetailedJourneyStep {
  number: string;
  stage: string;
  title: string;
  purpose: string;
  whatHappens: string[];
  founderClarity: string;
  deliverable: string;
  timeline: string;
}

export interface OperatingPrinciple {
  title: string;
  description: string;
  iconName: string;
}

export interface SprintCadenceItem {
  phase: string;
  title: string;
  description: string;
}

// Preserve existing homepage process steps for backward compatibility
export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    description: "Understand the founder, business, customer, market and problem.",
    deliverable: "Opportunity Map",
  },
  {
    number: "02",
    title: "Define",
    description: "Validate the opportunity, identify the ICP, prioritize the MVP and establish the roadmap.",
    deliverable: "MVP Scope + Roadmap",
  },
  {
    number: "03",
    title: "Design",
    description: "Create user flows, UX, UI, brand direction and product experience.",
    deliverable: "Prototype + Design System",
  },
  {
    number: "04",
    title: "Build",
    description: "Develop, integrate, test and prepare the product for launch.",
    deliverable: "Working Product",
  },
  {
    number: "05",
    title: "Launch",
    description: "Deploy the product, establish analytics and support initial go-to-market.",
    deliverable: "Launch + Analytics Setup",
  },
  {
    number: "06",
    title: "Grow",
    description: "Run experiments, optimize the funnel and build repeatable growth systems.",
    deliverable: "Growth Experiments + Insights",
  },
];

// Complete 8-Step Customer Journey specified for Phase 3
export const CUSTOMER_JOURNEY_STEPS: DetailedJourneyStep[] = [
  {
    number: "01",
    stage: "INITIAL ALIGNMENT",
    title: "Discovery Call",
    purpose: "Evaluate mutual execution fit, founder vision, current stage, and immediate technical requirements without high-pressure sales.",
    whatHappens: [
      "30-minute structured video conversation with an execution partner.",
      "Review founder goals, current traction, budget frame, and launch timeline.",
      "Initial assessment of whether AlphaFlask capabilities match your startup stage.",
      "Clear guidance on the immediate next steps or alternative execution pathways."
    ],
    founderClarity: "Complete clarity on fit, stage alignment, and whether AlphaFlask is the right execution partner for your startup.",
    deliverable: "Pre-qualification & Execution Fit Summary",
    timeline: "30 Mins"
  },
  {
    number: "02",
    stage: "SCOPING & STRATEGY",
    title: "Deep Dive Workshop",
    purpose: "Uncover problem architecture, target audience (ICP), risk factors, technical feasibility, and core feature priorities.",
    whatHappens: [
      "Collaborative strategy session breaking down founder vision into execution blocks.",
      "ICP identification, competitor mapping, and user journey flow definition.",
      "Feature prioritization framework: Must-Have (MVP) vs Should-Have vs Future Backlog.",
      "Tech stack evaluation (Next.js, Node, Cloud Services, DB schema requirements)."
    ],
    founderClarity: "A crystal-clear blueprint of what needs to be built first to achieve market validation without burning excess capital.",
    deliverable: "Scoping Document & MVP Architecture Outline",
    timeline: "3 - 5 Days"
  },
  {
    number: "03",
    stage: "COMMERCIAL TRANSPARENCY",
    title: "Proposal + Commercials",
    purpose: "Provide a transparent, milestone-based execution proposal with indicative pricing ranges, sprint roadmaps, and formal SOW.",
    whatHappens: [
      "Itemized breakdown of scope, milestone timelines, and sprint commitments.",
      "Transparent commercial proposal aligned with productized package standards.",
      "Formalization of IP transfer, confidentiality (NDA), and milestone acceptance terms.",
      "Clear definition of any scope caveats to be confirmed prior to contract sign-off."
    ],
    founderClarity: "Zero hidden costs or ambiguous promises; complete visibility into costs, deliverables, timelines, and legal ownership.",
    deliverable: "Transparent SOW & Phased Milestone Proposal",
    timeline: "2 - 3 Days"
  },
  {
    number: "04",
    stage: "POD INITIALIZATION",
    title: "Kickoff & Onboarding",
    purpose: "Rapidly assemble dedicated execution pod, configure technical environments, establish async communication, and set up the initial sprint backlog.",
    whatHappens: [
      "Introduction to your dedicated execution team (Product Lead, Lead Dev, UX Lead).",
      "Setup of shared communication channels (Slack/WhatsApp) and repository access (GitHub/Figma).",
      "Backlog grooming and finalization of Sprint 1 user stories.",
      "Establishing weekly sync schedules and async status report cadence."
    ],
    founderClarity: "Immediate access to a operational pod ready to write production code and design assets from Day 1.",
    deliverable: "Active Workspace Access & Initialized Sprint 1 Backlog",
    timeline: "Day 1"
  },
  {
    number: "05",
    stage: "PREDICTABLE EXECUTION",
    title: "Two-Week Execution Sprints",
    purpose: "Deliver tangible, production-grade working software increments and brand assets in predictable 14-day agile cycles.",
    whatHappens: [
      "Day 1 sprint planning & commit to 14-day deliverable scope.",
      "Focused build & design execution with daily async updates.",
      "Continuous internal QA, unit testing, and design review.",
      "Day 13 live sprint demo showcasing working software features for founder sign-off."
    ],
    founderClarity: "Regular, measurable proof of progress every 2 weeks—no black-box delays or month-long radio silences.",
    deliverable: "Functional Software Increments & Bi-Weekly Demo Sign-off",
    timeline: "2-Week Cycles"
  },
  {
    number: "06",
    stage: "STRATEGIC GOVERNANCE",
    title: "Monthly Review",
    purpose: "Evaluate high-level execution velocity, review budget alignment, track key product metrics, and recalibrate upcoming roadmap priorities.",
    whatHappens: [
      "Executive review of completed vs planned milestones.",
      "Velocity check and backlog prioritization for upcoming sprints.",
      "Review of technical debt, user feedback, or market shift adaptations.",
      "Budget and timeline alignment check."
    ],
    founderClarity: "High-level strategic control over product direction and resource allocation as your startup evolves.",
    deliverable: "Monthly Execution Scorecard & Refined Roadmap",
    timeline: "Every 30 Days"
  },
  {
    number: "07",
    stage: "POST-LAUNCH STABILITY",
    title: "Optimization & Tuning",
    purpose: "Ensure post-launch product stability, monitor conversion funnels, collect telemetry, and perform technical/UX enhancements.",
    whatHappens: [
      "Production monitoring, error tracking, and performance tuning.",
      "Initial user session telemetry and conversion funnel analysis.",
      "Rapid turnaround on immediate post-launch UX friction points.",
      "Analytics verification and conversion tracking calibration."
    ],
    founderClarity: "Confidence that your product remains performant, bug-free, and optimized for user activation after going live.",
    deliverable: "Optimization Telemetry Report & Funnel Audit",
    timeline: "2 - 4 Weeks Post-Launch"
  },
  {
    number: "08",
    stage: "SCALE & PARTNERSHIP",
    title: "Renewal / Expansion",
    purpose: "Transition seamlessly into long-term growth experiments, pod scaling, or continuous feature expansion based on market traction.",
    whatHappens: [
      "Evaluation of traction metrics and post-launch roadmap requirements.",
      "Structuring long-term Growth Pod engagement for user acquisition & retention.",
      "Pod scaling or scope expansion based on funding status or revenue growth.",
      "Transition options for in-house engineering handoff if founder builds internal team."
    ],
    founderClarity: "Flexible long-term partnership options that scale up or down as your funding and execution demands change.",
    deliverable: "Tailored Growth Proposal & Scale Pod Architecture",
    timeline: "Ongoing / Flexible"
  }
];

export const OPERATING_PRINCIPLES: OperatingPrinciple[] = [
  {
    title: "Phased Risk Reduction",
    description: "We validate assumptions and define core MVP scope before building heavy production code, protecting founder capital.",
    iconName: "ShieldCheck"
  },
  {
    title: "Single Accountable Pod",
    description: "Designers, engineers, and growth strategists work in one unified team—eliminating agency friction and handoff delays.",
    iconName: "Users"
  },
  {
    title: "Direct Founder Access",
    description: "Zero account manager middleman relay games. Work directly with execution leads who build your product.",
    iconName: "MessageSquare"
  },
  {
    title: "Production-Grade Engineering",
    description: "Modular Next.js/TypeScript codebases built for scalability, maintainability, and clean eventual internal handoff.",
    iconName: "Code2"
  }
];

export const SPRINT_CADENCE: SprintCadenceItem[] = [
  {
    phase: "Day 1",
    title: "Sprint Planning & Commitment",
    description: "Review backlog items, lock down 14-day sprint goals, and assign execution tasks across the pod."
  },
  {
    phase: "Days 2 - 12",
    title: "Build, Design & Quality Assurance",
    description: "Active development, UX prototyping, async daily check-ins, and continuous integration testing."
  },
  {
    phase: "Day 13",
    title: "Live Sprint Demo & Review",
    description: "Interactive walkthrough of working software increments and design assets with the founder."
  },
  {
    phase: "Day 14",
    title: "Retrospective & Next Backlog Prep",
    description: "Assess sprint velocity, incorporate founder feedback, and prepare backlog for the next 2-week cycle."
  }
];
