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
    id: "sliss",
    slug: "sliss",
    project: "SLISS",
    shortTitle: "SLISS Student ERP Portal",
    title: "Student ERP portal bringing academic information and campus services into a unified experience",
    eyebrow: "INTERNAL PROJECT • EDTECH",
    client: "ABES Institute of Technology Context",
    type: "Internal Project",
    industry: "Education Technology",
    year: "2025",
    status: "In Development",
    featured: true,
    heroImage: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1600&q=85",
    thumbnail: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
    summary: "A student-focused ERP portal designed to bring essential academic information and campus services into a unified digital experience.",
    challenge:
      "Students often need to access academic updates, schedules, attendance information and campus services through separate workflows. SLISS explores how these experiences can be organized within a single student-focused portal.",
    context:
      "SLISS is a student ERP portal concept focused on bringing academic information and essential campus services into a more unified digital experience. The project context includes areas such as attendance, timetable, bulletin, library, hostel, feedback and examination results. The availability and implementation status of each module must be verified against the actual project.",
    approach: [
      {
        step: "01",
        title: "Academic Information",
        description:
          "Identify the core academic information students need to access, including announcements, timetables, attendance and examination results.",
      },
      {
        step: "02",
        title: "Module Structure",
        description:
          "Organize student-facing functions into distinct modules with clear navigation and consistent interaction patterns.",
      },
      {
        step: "03",
        title: "Student Experience",
        description:
          "Structure the interface around readable academic information, predictable navigation and accessible interactions.",
      },
      {
        step: "04",
        title: "Application Implementation",
        description:
          "Implement and verify the portal using the technologies and application architecture present in the actual SLISS source code.",
      },
    ],
    strategy:
      "The project brings student-facing academic information and campus services into a structured portal experience. The final scope should reflect only the modules confirmed in the actual implementation.",
    design:
      "The experience should help students locate important information through clear navigation, readable content and consistent page patterns. Describe specific UI behavior only when it exists in the implementation.",
    development:
      "The technical architecture should be described using the actual SLISS source code, verified dependencies, available API integrations and configured data sources.",
    launch:
      "Initial application scaffold initialized and configured in Flutter and Dart, with module implementations under active development and verification.",
    outcome:
      "SLISS is a student ERP portal project intended to organize academic information and campus services. Its current implementation status and completed modules must be established from the available source code.",
    metrics: [
      { label: "Project Type", value: "Internal Project" },
      { label: "Target Platform", value: "Cross-Platform (Flutter)" },
      { label: "Development Status", value: "In Development" },
    ],
    gallery: [],
    technology: ["Flutter", "Dart"],
    services: ["strategy-validation", "product-design", "product-development"],
    metaTitle: "SLISS — Student ERP Portal | AlphaFlask",
    metaDescription: "Explore SLISS, a student-focused ERP portal designed to bring essential academic information and campus services into a unified digital experience.",
  },
  {
    id: "expense-tracker",
    slug: "expense-tracker",
    project: "ExpenseTracker",
    shortTitle: "ExpenseTracker Mobile App",
    title: "Cross-platform mobile application for personal expense tracking, budget management & receipt scanning",
    eyebrow: "MOBILE APPLICATION • FINTECH",
    client: "Personal Project / Open Source",
    type: "Product Concept",
    industry: "FinTech / Personal Finance",
    year: "2026",
    status: "Working Mobile Application",
    featured: false,
    heroImage: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1600&q=85",
    thumbnail: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=800&q=80",
    githubUrl: "https://github.com/Mohmmadmehdi21/ExpenseTracker",
    summary: "Flutter-based personal expense management application for tracking transactions, monitoring category budgets, scanning receipts with OCR, and visualizing spending patterns.",
    challenge:
      "Individuals often struggle to maintain consistent financial records when logging transactions requires tedious manual entry and spending insights remain scattered across fragmented payment methods.",
    context:
      "ExpenseTracker was developed as a cross-platform mobile application combining daily transaction entry, category-level budgeting, automated camera receipt scanning, and on-device analytics.",
    approach: [
      { step: "01", title: "Requirements & Planning", description: "Defined user workflows for quick expense entry, category-based budgeting, monthly income tracking, and receipt scanning." },
      { step: "02", title: "Data Models & Persistence", description: "Structured Cloud Firestore collections for real-time transaction records, user preferences, dynamic currency settings, and budget limits." },
      { step: "03", title: "Mobile UI & Experience", description: "Crafted a Material 3 mobile interface with custom dark/light themes, dynamic currency switching, and intuitive bottom navigation." },
      { step: "04", title: "Flutter Integration", description: "Implemented the mobile application using Flutter and Dart, integrating Firebase Authentication, Google ML Kit OCR, and fl_chart visualizations." },
    ],
    strategy:
      "The product strategy prioritizes low-friction logging and immediate financial clarity. By providing quick category selection, dynamic currency configuration (INR, USD, EUR, GBP, AED), and on-device receipt scanning, the app simplifies daily personal expense discipline.",
    design:
      "The mobile interface adopts Flutter Material 3 with adaptive light and dark themes, high-contrast category badges, interactive modal dialogs for setting income and limits, and clear typography for effortless scanning.",
    development:
      "Built with Flutter and Dart using Firebase Authentication for secure access and Cloud Firestore for real-time cloud data synchronization. Implemented Google ML Kit for on-device receipt text recognition, fl_chart for spending breakdown charts, and dedicated services for PDF and Excel export generation.",
    launch:
      "Packaged and verified as a cross-platform mobile codebase featuring complete transaction CRUD flows, receipt OCR scanning, and native document export.",
    outcome:
      "Working mobile expense management application providing real-time transaction tracking, automated receipt scanning, category budget monitoring, and native PDF/Excel report generation.",
    metrics: [
      { label: "Platform", value: "Flutter Mobile (iOS & Android)" },
      { label: "Backend", value: "Firebase & Cloud Firestore" },
      { label: "Analytics", value: "Interactive Charts (fl_chart)" },
    ],
    gallery: [
      {
        url: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1200&q=80",
        alt: "ExpenseTracker Financial Overview",
        caption: "Mobile financial tracking interface displaying recent expenses, income targets, and balance calculations.",
      },
      {
        url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
        alt: "Spending Analytics & Category Breakdown",
        caption: "Visual category distribution and monthly expense breakdown charts powered by fl_chart.",
      },
    ],
    technology: ["Flutter", "Dart", "Firebase Auth", "Cloud Firestore", "fl_chart", "Google ML Kit", "Provider"],
    services: ["product-design", "product-development"],
    metaTitle: "ExpenseTracker — Mobile Expense Application | AlphaFlask",
    metaDescription: "Explore ExpenseTracker, a Flutter and Firebase mobile application for personal expense tracking, receipt OCR scanning, and spending analytics.",
  },
  {
    id: "medisim-bio",
    slug: "medisim-bio",
    project: "MediSimbio",
    shortTitle: "MediSimbio Healthcare Platform",
    title: "Connected healthcare platform unifying patient identity, longitudinal health records & coordinated care",
    eyebrow: "HEALTHCARE PLATFORM • DIGITAL HEALTH",
    client: "MediSimbio Platform Concept",
    type: "Product Concept",
    industry: "HealthTech / Digital Health",
    year: "2025",
    status: "Mobile Application Prototype",
    featured: false,
    heroImage: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=85",
    thumbnail: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
    githubUrl: "https://github.com/Mohmmadmehdi21/medisimbio",
    summary:
      "A patient-facing healthcare application engineered with Flutter and Dart, focused on verifiable patient identity, longitudinal medical records, consent-driven provider access, and emergency care workflows.",
    challenge:
      "Patients face fragmented healthcare journeys where clinical records, prescriptions, and diagnostic reports remain trapped in isolated provider silos. In emergencies or routine consultations, the absence of an accessible longitudinal health history and verifiable patient identity delays treatment and increases risk.",
    context:
      "MediSimbio is designed as a patient-centered healthcare platform connecting individuals with verified healthcare participants. Built around a unique alphanumeric Med ID, the application provides structured management for prescriptions, lab reports, doctor consultations, time-bounded consent-driven record sharing, and policy-governed emergency QR access.",
    approach: [
      {
        step: "01",
        title: "Healthcare Domain & Requirements",
        description:
          "Identified core requirements for patient identity continuity, longitudinal record organization, consent-governed data sharing, and rapid emergency responder access.",
      },
      {
        step: "02",
        title: "Patient Identity & Data Architecture",
        description:
          "Designed structured models for unique Med ID generation (MD-XXXX-XXXX), emergency health profiles, prescriptions, lab reports, and scoped access grants.",
      },
      {
        step: "03",
        title: "Mobile Interface & Patient Flows",
        description:
          "Crafted accessible Flutter screens for onboarding, multi-method authentication (Email, Google, Phone OTP), health records, appointment booking, and emergency care.",
      },
      {
        step: "04",
        title: "Application Architecture & Firebase",
        description:
          "Implemented Flutter client services connecting to Firebase Authentication and Cloud Firestore for real-time document synchronization, status tracking, and QR encoding.",
      },
    ],
    strategy:
      "The product strategy centers on establishing patient ownership over clinical records and medical identity. By assigning a persistent Med ID and providing transparent, time-bounded consent controls, MediSimbio bridges the gap between disconnected clinics, diagnostic labs, and emergency first responders while keeping patient authorization at the center.",
    design:
      "The mobile experience utilizes Material 3 with a calming healthcare color palette (primary medical teal #0B7A6E on light background #F8FCFA) and clean Inter typography. Key user flows feature structured onboarding slides, clear Med ID identity cards with QR displays, categorized record feeds, intuitive appointment scheduling, and high-visibility emergency action prompts.",
    development:
      "Engineered with Flutter and Dart, integrating Firebase Authentication for email/password, Google Sign-In, and phone OTP verification. Cloud Firestore serves as the reactive database layer, structuring user profiles, scoped consent records, appointments, and medical record subcollections. The client integrates qr_flutter for emergency token rendering and SharedPreferences for persistent local device preferences.",
    launch:
      "Mobile application prototype built and validated across core patient journeys, featuring working authentication, Med ID generation, health record feeds, appointment flows, and emergency care simulation.",
    outcome:
      "MediSimbio establishes a functional mobile prototype demonstrating patient identity management via Med ID, structured health record viewing, granular consent control, and policy-governed emergency access. Modules such as lab diagnostics booking and full hospital discovery remain marked as planned integrations in the ecosystem roadmap.",
    metrics: [
      { label: "Status", value: "Mobile Prototype" },
      { label: "Focus Area", value: "Patient Identity & Records" },
      { label: "Core Architecture", value: "Flutter / Firebase" },
    ],
    gallery: [
      {
        url: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
        alt: "MediSimbio Connected Healthcare Platform",
        caption: "Mobile healthcare application unifying patient identity, digital health records, and coordinated care access.",
      },
      {
        url: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80",
        alt: "Patient Health Information & Care Access",
        caption: "Patient-centered interface for Med ID profile management, consent-driven record access, and appointment scheduling.",
      },
    ],
    technology: ["Flutter", "Dart", "Firebase Auth", "Cloud Firestore", "Google Sign-In", "qr_flutter", "SharedPreferences"],
    services: ["strategy-validation", "product-development"],
    metaTitle: "MediSimbio — Connected Healthcare Platform | AlphaFlask",
    metaDescription:
      "Explore MediSimbio, a patient-facing Flutter and Firebase mobile healthcare platform unifying patient identity, longitudinal health records, and emergency workflows.",
  },
];

/* Data Access Helper Functions */
export function getCaseStudies(): CaseStudy[] {
  return CASE_STUDIES_DATA;
}

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  if (slug === "collage-app") {
    return CASE_STUDIES_DATA.find((study) => study.slug === "sliss");
  }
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
