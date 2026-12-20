// Single source of truth for portfolio content.
// Update this file to change copy anywhere on the site — no component edits needed.

export const profile = {
  name: "Abdulrasaq Taofeeq Olarewaju",
  handle: "Olareign",
  subjectId: "SUBJ-0x88",
  positioning: "Backend-leaning full-stack engineer · 4+ yrs · Node.js, TypeScript, NestJS",
  location: "Ilorin, Kwara State, Nigeria",
  cvUrl: "/cv.pdf",
  /** Dosinex — the CV builder the "personalize for a role" CTA sends visitors to. */
  cvBuilderUrl: "https://dosinex.com",
};

export const contact = {
  email: "abdulrasaqolarewaju88@gmail.com",
  phone: "+234 706 978 6151",
  linkedin: "https://linkedin.com/in/abdulrasaq-taofeeq-olarewaju",
  github: "https://github.com/olareign",
};

export type TimelineTrack = "tobams" | "pacifylabs" | "contract";

export interface TimelineEntry {
  id: string;
  track: TimelineTrack;
  org: string;
  role: string;
  startYear: number;
  endYear: number | "present";
  /** Shown in place of the year range when the CV gives months. */
  period?: string;
  location: string;
  bullets: string[];
  /** Ids from `projects` that belong to this role. */
  projectIds?: string[];
}

export const timeline: TimelineEntry[] = [
  {
    id: "tobams",
    track: "tobams",
    org: "Tobams Group (UK)",
    role: "Development Team Lead",
    startYear: 2023,
    endYear: "present",
    location: "Remote",
    bullets: [
      "Lead a cross-functional team of 10+ engineers on a three-repository product spanning two domains on a shared API: sprint planning, pull-request reviews, mentoring, release ownership and production incident resolution.",
      "Nexus: engineered the platform statistics pipeline, processing 10,000+ records with MongoDB aggregation, and BullMQ-scheduled daily admin email reports; stress-tested the platform ahead of a large intern onboarding event.",
      "RLK & RLM: built backend services and AI/LLM integrations for learning platforms on sustainability, leadership and entrepreneurship; contributed to Rareeat and the company LMS, and led the frontend team on the Tobams Group website.",
      "Designed technical hiring assessments, scoring rubrics and structured reviews for ~75 backend intern applicants; delivered payment-gateway market research and platform evaluations to the CEO; drafting the team's SLA and incident severity framework.",
    ],
    projectIds: ["nexus", "rlk", "rlm", "rareeat", "tobams-lms", "tobams-website"],
  },
  {
    id: "pacifylabs-fullstack",
    track: "pacifylabs",
    org: "Pacifylabs Technologies Limited",
    role: "Full Stack Developer",
    startYear: 2023,
    endYear: "present",
    location: "Ilorin / Remote",
    bullets: [
      "SafePick: lead the build of a child pickup authorization platform: NestJS API, PostgreSQL with Prisma, Redis and BullMQ, Next.js PWAs for parents, delegates and school gates, real-time events over Socket.io, and FCM and Twilio alerts.",
      "SCIMS, two live products: scims.app, an all-in-one POS, inventory and analytics platform for retail, restaurant, pharmacy and service businesses (10k+ products), and scims.store, inventory and sales for Nigerian phone and gadget dealers; built backend and frontend features, stock tracking, notifications and payment integrations.",
      "Built end to end the Rakuxon platform and the Rakuxon City (real estate), TrustBridge (UK immigration) and Ablin Limited (UK GRC advisory) sites, each with a custom Next.js admin dashboard in place of a plugin CMS.",
      "Shipped features on Rakuxon Care, Rakuxon Path, Àjọ (savings and rotating-group app, web and admin) and AI as a Staff (AI social media and sales agents); QA tester on EduMimi and tester and technical reviewer on KudiPot.",
      "Implemented JWT auth and RBAC, Paystack, Stripe and PayPal payments, and transactional email, including an SMTP relay microservice to bypass a host's outbound mail restriction; optimised MongoDB and PostgreSQL indexing and queries.",
    ],
    projectIds: [
      "safepick",
      "scims",
      "d-scims",
      "rakuxon-city",
      "trustbridge",
      "ablin",
      "rakuxon-path",
      "rakuxon-care",
      "ajo",
      "ai-staff",
      "edumimi",
      "kudipot",
    ],
  },
  {
    id: "pacifylabs-pm",
    track: "pacifylabs",
    org: "Pacifylabs Technologies Limited",
    role: "Project Manager, Office Administrator & Technical Tutor",
    startYear: 2023,
    endYear: "present",
    location: "Ilorin",
    bullets: [
      "Plan projects and sprints, run market research and product evaluation before launch, and report progress to management across the product suite.",
      "Run office operations, contracts, job postings and recruitment; managed the company's social media pages for about six months, writing campaign copy and design briefs.",
      "Teach JavaScript and backend fundamentals to 20+ learners, supervise their projects and run code reviews.",
    ],
  },
  {
    id: "mobile-mechanics",
    track: "contract",
    org: "Mobile Mechanics",
    role: "Backend Developer (Contract)",
    startYear: 2025,
    endYear: 2025,
    location: "Remote",
    bullets: [
      "Built the backend for a platform that connects car owners with nearby mechanics: geolocation matching of mechanics to car owners, cron and background jobs, car-service and mechanic modules, file uploads and structured logging; wrote the technical proposal and system requirements.",
    ],
    projectIds: ["mobile-mechanics"],
  },
  {
    id: "e-consult",
    track: "contract",
    org: "E-Consult · Edata platform",
    role: "JavaScript Developer (Contract)",
    startYear: 2025,
    endYear: 2025,
    location: "Remote",
    bullets: [
      "Designed and built the UI and client logic for NIN slip and ID card generation, letting users pay for and print their NIN on the platform, plus merchant and personal account dashboard views.",
    ],
    projectIds: ["edata"],
  },
  {
    id: "pacifylabs-intern",
    track: "pacifylabs",
    org: "Pacifylabs Technologies Limited",
    role: "Website Developer Intern (NYSC)",
    startYear: 2022,
    endYear: 2023,
    period: "2022 — 03/2023",
    location: "Ilorin",
    bullets: [
      "Built frontend and backend features for MedCare with mobile-responsive UIs; ran pre-production testing on a startup product, fixed bugs and wrote technical reports.",
    ],
  },
];

export const timelineRange = { start: 2022, end: 2026 } as const;

/** PRIMARY: his own product, owned end-to-end. LEAD: built and led for an employer or client. */
export type ProjectTag = "PRIMARY" | "LEAD" | "CONTRIBUTOR";

export interface Project {
  id: string;
  name: string;
  tag: ProjectTag;
  employer: "Tobams Group" | "Pacifylabs" | "Independent";
  platform?: string;
  type: string;
  stack: string[];
  status: "LIVE" | "IN PROGRESS" | "SHIPPED";
  ai?: boolean;
  description: string;
  url?: string;
  /** Path under /public to a project logo/mark. Falls back to an initials monogram when absent. */
  logo?: string;
  /** Path under /public to a screenshot shown in the case file. */
  preview?: string;
  /** What the subject did on it, in one line. Shown in the case file. */
  role: string;
  /** Concrete, verifiable outcomes for the case file. Leave out rather than pad. */
  highlights?: string[];
}

export const projects: Project[] = [
  {
    id: "safepick",
    name: "SafePick",
    tag: "LEAD",
    role: "Leading the project for Pacifylabs — architecture, backend and frontend",
    highlights: [
      "NestJS API on PostgreSQL with Prisma, Redis and BullMQ.",
      "Next.js PWAs for parents, delegates and school gates, with real-time events over Socket.io and FCM and Twilio alerts.",
    ],
    employer: "Pacifylabs",
    logo: "/logos/pacifylabs.png",
    type: "Child pickup authorization platform",
    stack: ["NestJS", "PostgreSQL", "Prisma", "Redis", "BullMQ", "Next.js", "Socket.io"],
    status: "IN PROGRESS",
    description:
      "Leading the build for Pacifylabs: a platform that verifies who is allowed to pick up a child, so schools and guardians cut the risk of a child going home with the wrong person.",
  },
  {
    id: "dosinex",
    name: "Dosinex",
    tag: "PRIMARY",
    role: "Founder — product, backend and frontend",
    employer: "Independent",
    logo: "/logos/dosinex.png",
    type: "Portfolio & CV platform",
    stack: ["Next.js", "NestJS", "PostgreSQL", "Neon", "Redis"],
    status: "LIVE",
    ai: true,
    url: "https://dosinex.com",
    description:
      "Gives anyone with work to show a public profile, a CV people can download in the layout they choose, AI tailoring of that CV to a specific job, and an inbox for enquiries.",
    highlights: [
      "Own product, live at dosinex.com and open to every profession.",
      "AI tailors a CV to a job description without inventing experience.",
      "Next up: an AI interview agent on a Python FastAPI service.",
    ],
  },
  {
    id: "system-design-studio",
    name: "System Design Studio",
    tag: "PRIMARY",
    role: "Founder — product and engineering",
    employer: "Independent",
    type: "AI edtech platform for system design practice",
    stack: ["FastAPI", "Python", "Next.js", "React Flow"],
    status: "IN PROGRESS",
    ai: true,
    description:
      "A canvas where learners compose service architectures and get them scored against set requirements, with async mock interviews.",
  },
  {
    id: "ask-the-constitution",
    name: "Ask the Constitution",
    tag: "PRIMARY",
    role: "Builder — AI engineering showcase",
    employer: "Independent",
    type: "Q&A app on Nigeria's Constitution",
    stack: ["Python", "FastAPI", "RAG", "n8n"],
    status: "IN PROGRESS",
    ai: true,
    description:
      "Answers questions on Nigeria's Constitution with retrieval-augmented generation, plus an n8n Telegram bot. Built in Python as an AI engineering showcase.",
  },
  {
    id: "nexus",
    name: "Nexus",
    tag: "CONTRIBUTOR",
    role: "Contributor — statistics pipeline, reporting and load testing",
    highlights: [
      "Statistics pipeline processing 10,000+ records with MongoDB aggregation pipelines.",
      "BullMQ-scheduled daily admin email reports.",
      "Stress-tested the platform ahead of a large intern onboarding event.",
    ],
    employer: "Tobams Group",
    platform: "nexus.tobamsgroup.com",
    logo: "/logos/tobams-group-icon.png",
    type: "Analytics pipeline & admin platform",
    stack: ["Next.js", "NestJS", "MongoDB", "BullMQ"],
    status: "LIVE",
    ai: true,
    description:
      "Engineered the platform statistics pipeline, processing 10k+ records with MongoDB aggregation, and BullMQ-scheduled daily admin email reports.",
  },
  {
    id: "rlk",
    name: "RLK",
    tag: "CONTRIBUTOR",
    role: "Contributor — backend services and AI/LLM integration",
    employer: "Tobams Group",
    logo: "/logos/tobams-group-icon.png",
    type: "AI-integrated learning platform",
    stack: ["Node.js", "AI/LLM integration"],
    status: "IN PROGRESS",
    ai: true,
    description:
      "Built backend services and AI/LLM integrations for a learning platform on sustainability, leadership and entrepreneurship.",
  },
  {
    id: "rlm",
    name: "RLM",
    tag: "CONTRIBUTOR",
    role: "Contributor — backend services and AI/LLM integration",
    employer: "Tobams Group",
    logo: "/logos/tobams-group-icon.png",
    type: "AI-integrated learning platform",
    stack: ["Node.js", "AI/LLM integration"],
    status: "IN PROGRESS",
    ai: true,
    description:
      "Built backend services and AI/LLM integrations for a sister learning platform on sustainability, leadership and entrepreneurship.",
  },
  {
    id: "rareeat",
    name: "Rareeat",
    tag: "CONTRIBUTOR",
    role: "Contributor — product engineering",
    employer: "Tobams Group",
    logo: "/logos/tobams-group-icon.png",
    type: "Product platform",
    stack: ["React", "MongoDB", "Redis"],
    status: "LIVE",
    ai: true,
    description: "Contributed to product engineering across the Tobams Group platform.",
  },
  {
    id: "tobams-lms",
    name: "Tobams LMS",
    tag: "CONTRIBUTOR",
    role: "Contributor",
    employer: "Tobams Group",
    logo: "/logos/tobams-group-icon.png",
    type: "Company learning management system",
    stack: ["Node.js"],
    status: "LIVE",
    description: "Contributed to the company's learning management system.",
  },
  {
    id: "tobams-website",
    name: "Tobams Group website",
    tag: "LEAD",
    role: "Led the frontend team",
    employer: "Tobams Group",
    logo: "/logos/tobams-group-icon.png",
    type: "Company website",
    stack: ["React", "Next.js"],
    status: "LIVE",
    description: "Led the frontend team that built the Tobams Group website.",
  },
  {
    id: "scims",
    name: "SCIMS",
    tag: "CONTRIBUTOR",
    role: "Contributor — backend and frontend features",
    highlights: [
      "All-in-one POS, inventory and analytics for retail, restaurant, pharmacy and service businesses, handling 10,000+ products.",
      "Stock tracking, notifications and payment integrations.",
    ],
    employer: "Pacifylabs",
    logo: "/logos/pacifylabs.png",
    type: "POS, inventory & analytics platform (scims.app)",
    stack: ["Node.js", "PostgreSQL", "React"],
    status: "LIVE",
    description:
      "scims.app: an all-in-one POS, inventory and analytics platform for retail, restaurant, pharmacy and service businesses, handling 10k+ products.",
  },
  {
    id: "d-scims",
    name: "SCIMS Store",
    tag: "CONTRIBUTOR",
    role: "Contributor — fullstack",
    employer: "Pacifylabs",
    logo: "/logos/d-scims.png",
    type: "Inventory & sales for phone and gadget dealers (scims.store)",
    stack: ["NestJS", "PostgreSQL", "BullMQ", "Next.js"],
    status: "LIVE",
    url: "https://i.scims.app",
    description:
      "scims.store: inventory, sales, credit ledger and device history for Nigerian phone and gadget dealers, as an installable PWA on a multi-tenant stack.",
  },
  {
    id: "rakuxon-city",
    name: "Rakuxon City",
    tag: "LEAD",
    role: "Built end to end — site and custom Next.js admin dashboard",
    employer: "Pacifylabs",
    logo: "/logos/rakuxon-city.png",
    type: "Real estate site (Nigeria)",
    stack: ["Next.js", "TypeScript"],
    status: "IN PROGRESS",
    description:
      "Real estate site running two tracks under one brand — land sold direct to buyers and completed or in-build homes — plus a gated investor lane, managed from a custom admin dashboard instead of a plugin CMS.",
  },
  {
    id: "trustbridge",
    name: "TrustBridge",
    tag: "LEAD",
    role: "Built end to end — site and custom Next.js admin dashboard",
    employer: "Pacifylabs",
    logo: "/logos/trustbridge.png",
    type: "Immigration services website (UK)",
    stack: ["Next.js", "TypeScript"],
    status: "IN PROGRESS",
    description:
      "Client website for a UK immigration services firm, built to a full PRD and design system, with a custom admin dashboard instead of a plugin CMS.",
  },
  {
    id: "ablin",
    name: "Ablin",
    tag: "LEAD",
    role: "Built end to end — site and custom Next.js admin dashboard",
    employer: "Pacifylabs",
    logo: "/logos/ablin.png",
    type: "GRC advisory website (UK)",
    stack: ["Next.js", "TypeScript"],
    status: "IN PROGRESS",
    description:
      "Site for a UK governance, risk and compliance advisory firm, with a server-side contact flow and a custom admin dashboard instead of a plugin CMS.",
  },
  {
    id: "rakuxon-path",
    name: "Rakuxon Path",
    tag: "CONTRIBUTOR",
    role: "Contributor — university catalogue and public site",
    employer: "Pacifylabs",
    logo: "/logos/rakuxon-path.png",
    type: "Study-abroad recruitment platform",
    stack: ["NestJS", "PostgreSQL", "Next.js"],
    status: "LIVE",
    url: "https://rakuxon.com",
    description:
      "Multi-tenant study-abroad recruitment platform. Built the university catalogue and the public site on a shared NestJS API.",
  },
  {
    id: "rakuxon-care",
    name: "Rakuxon Care",
    tag: "CONTRIBUTOR",
    role: "Contributor — features",
    employer: "Pacifylabs",
    logo: "/logos/rakuxon-care.png",
    type: "Marketing & enquiry site (UK care sector)",
    stack: ["Node.js", "PostgreSQL", "React"],
    status: "LIVE",
    description:
      "Dual-audience marketing and enquiry site covering home-care services and B2B care-business enablement.",
  },
  {
    id: "ajo",
    name: "Àjọ",
    tag: "CONTRIBUTOR",
    role: "Contributor — fullstack, web and admin",
    employer: "Pacifylabs",
    logo: "/logos/ajo.png",
    type: "Savings & rotating-group (èsúsú) app",
    stack: ["NestJS", "PostgreSQL", "Next.js"],
    status: "IN PROGRESS",
    description:
      "Mobile-first savings app for people at home and in the diaspora: solo savings plans and rotating èsúsú groups, with a ledger, KYC, and cross-currency contributions.",
  },
  {
    id: "ai-staff",
    name: "AI as a Staff",
    tag: "CONTRIBUTOR",
    role: "Contributor — fullstack",
    employer: "Pacifylabs",
    logo: "/logos/pacifylabs.png",
    type: "AI workforce SaaS",
    stack: ["NestJS", "PostgreSQL", "BullMQ", "Next.js", "Claude"],
    status: "IN PROGRESS",
    ai: true,
    description:
      "SaaS where businesses hire AI social media and sales agents that do real work inside limits the business sets.",
  },
  {
    id: "edumimi",
    name: "EduMimi",
    tag: "CONTRIBUTOR",
    role: "QA tester",
    employer: "Pacifylabs",
    logo: "/logos/pacifylabs.png",
    type: "Tutoring & school-management platform",
    stack: ["Node.js", "Next.js"],
    status: "LIVE",
    description: "QA tester for a tutoring, courses and school-management platform.",
  },
  {
    id: "kudipot",
    name: "KudiPot",
    tag: "CONTRIBUTOR",
    role: "Tester and technical reviewer",
    employer: "Pacifylabs",
    logo: "/logos/pacifylabs.png",
    type: "Fintech wallet & bill-payment platform",
    stack: ["Node.js"],
    status: "SHIPPED",
    description:
      "Tester and technical reviewer for wallet-funding and automated airtime, data, and bill-payment flows, focused on transaction reliability.",
  },
  {
    id: "mobile-mechanics",
    name: "Mobile Mechanics",
    tag: "LEAD",
    role: "Contract backend developer (2025)",
    employer: "Independent",
    type: "Platform connecting car owners with nearby mechanics",
    stack: ["Node.js", "Cron jobs", "Geolocation"],
    status: "SHIPPED",
    description:
      "Built the backend: geolocation matching of mechanics to car owners, cron and background jobs, car-service and mechanic modules, file uploads and structured logging. Also wrote the technical proposal and system requirements.",
  },
  {
    id: "edata",
    name: "E-Consult · Edata",
    tag: "CONTRIBUTOR",
    role: "Contract JavaScript developer (2025)",
    employer: "Independent",
    type: "NIN slip & ID card platform",
    stack: ["JavaScript"],
    status: "SHIPPED",
    description:
      "Designed and built the UI and client logic for NIN slip and ID card generation, letting users pay for and print their NIN, plus merchant and personal dashboard views.",
  },
  {
    id: "gts-platform",
    name: "GTS Platform",
    tag: "LEAD",
    role: "Wrote the PRD, sprint plan and build rules",
    employer: "Independent",
    type: "Multi-tenant retail system for a Nigerian retail brand",
    stack: ["Next.js", "Supabase", "Paystack"],
    status: "SHIPPED",
    description:
      "Wrote the PRD and 14 sprint contracts across 12 sprints, and set the build rules: Next.js 15, Supabase with row-level security, Paystack webhooks as the only order confirmation, money in kobo, multi-location stock.",
  },
  {
    id: "owambe-space",
    name: "Owambe Space",
    tag: "LEAD",
    role: "Built the waitlist backend",
    employer: "Independent",
    type: "Event venue marketplace",
    stack: ["NestJS", "PostgreSQL", "TypeORM"],
    status: "SHIPPED",
    description:
      "Built the waitlist API from scratch with consistent response envelopes, strict input security and handoff docs.",
  },
  {
    id: "lawluxe-nails",
    name: "Lawluxe Nails",
    tag: "LEAD",
    role: "Built the site",
    employer: "Independent",
    type: "Salon website with booking and a press-on nail shop",
    stack: ["Next.js"],
    status: "SHIPPED",
    description: "Next.js site with service pricing, online booking, a nail-art gallery and an online shop.",
  },
  {
    id: "projectvault",
    name: "ProjectVault",
    tag: "LEAD",
    role: "Built the app",
    employer: "Independent",
    type: "Research and thesis repository for university departments",
    stack: ["Next.js"],
    status: "SHIPPED",
    description: "Next.js app for departments to store and find student research securely.",
  },
];

export interface StackGroup {
  label: string;
  items: string[];
}

export const stack: StackGroup[] = [
  { label: "Languages", items: ["TypeScript", "JavaScript (ES6+)", "SQL", "Python", "C#", "Go (basics)", "HTML", "CSS"] },
  {
    label: "Backend & APIs",
    items: ["Node.js", "NestJS", "Express", "REST APIs", "Swagger / OpenAPI", "JWT Auth & RBAC", "Socket.io", "FastAPI", "ASP.NET Core"],
  },
  {
    label: "Data & Queues",
    items: ["PostgreSQL", "MongoDB", "Redis", "BullMQ", "Cron jobs", "Prisma", "TypeORM", "Mongoose", "Supabase", "Neon"],
  },
  { label: "Frontend", items: ["React", "Next.js (App Router)", "Tailwind CSS", "shadcn/ui", "PWAs", "React Flow"] },
  {
    label: "Payments & Services",
    items: ["Paystack", "Stripe", "PayPal", "Twilio", "Firebase Cloud Messaging", "Cloudinary", "Geolocation", "SMTP email"],
  },
  {
    label: "Cloud & Delivery",
    items: ["AWS S3", "Vercel", "Render", "Cloudflare", "Git & GitHub flow", "Git-based CI/CD", "pnpm & Turborepo"],
  },
  { label: "AI & Tooling", items: ["LLM integration", "RAG", "n8n automations", "Claude Code"] },
];

export interface Stat {
  value: string;
  label: string;
}

const liveProjectCount = projects.filter((p) => p.status !== "IN PROGRESS").length;

// Project counts are derived from the list above so they can't drift from it.
export const stats: Stat[] = [
  { value: "4+", label: "years experience" },
  { value: String(projects.length), label: "products worked on" },
  { value: String(liveProjectCount), label: "live or shipped" },
  { value: "10k+", label: "records processed (Nexus)" },
  { value: "20+", label: "learners mentored" },
];

export interface Certification {
  name: string;
  issuer: string;
  year: number;
  /** PDF under /public. Certificates without a file show as plain text. */
  fileUrl?: string;
}

export const certifications: Certification[] = [
  { name: "Project Management (Level 7 Diploma)", issuer: "CPD", year: 2024, fileUrl: "/certificates/project-management.pdf" },
  { name: "Leadership Certificate", issuer: "CPD", year: 2024, fileUrl: "/certificates/leadership.pdf" },
  { name: "Strategic Planning", issuer: "CPD", year: 2024, fileUrl: "/certificates/strategic-planning.pdf" },
  { name: "Introduction to Career Skills in Software Development", issuer: "DevCareer Academy", year: 2023 },
  { name: "Web Development Certification", issuer: "freeCodeCamp", year: 2022 },
  { name: "Basic First Aid Certificate", issuer: "NYSC", year: 2022 },
];

export const bio = {
  paragraphs: [
    "Olareign is a backend-leaning full-stack engineer with 4+ years across the full software development lifecycle. He studied Chemistry at university, taught himself software engineering, and now builds scalable, production-grade systems on Node.js, TypeScript and NestJS, with PostgreSQL, MongoDB and Redis, and React and Next.js on the client.",
    "Since 2023 he has been Development Team Lead at Tobams Group (UK, remote), leading a cross-functional team of 10+ engineers on a three-repo product spanning two domains on a shared API: sprint planning, pull-request reviews, mentoring, release ownership and production incident resolution. He engineered the Nexus statistics pipeline (10,000+ records through MongoDB aggregation, with BullMQ-scheduled daily admin reports), stress-tested the platform ahead of a large intern onboarding, and built backend services and AI/LLM integrations for the RLK and RLM learning platforms. He also designed hiring assessments for about 75 backend intern applicants and is drafting the team's SLA and incident severity framework.",
    "At Pacifylabs he started in 2022 as a website developer intern during his NYSC year and has been a full stack developer since 2023. He leads the SafePick build, works on SCIMS (scims.app and scims.store), built the Rakuxon platform and the Rakuxon City, TrustBridge and Ablin sites end to end with custom admin dashboards, and has shipped features on Rakuxon Care, Rakuxon Path, Àjọ and AI as a Staff.",
    "Across that work he has implemented JWT auth and RBAC, Paystack, Stripe and PayPal payments, and transactional email, including an SMTP relay microservice built to get around a host's outbound mail restriction, and tuned MongoDB and PostgreSQL indexes and queries.",
    "He also brings the parts of the job that aren't just code: at Pacifylabs he plans projects and sprints, runs market research and product evaluation, runs office operations and recruitment, and teaches JavaScript and backend fundamentals to 20+ learners. In 2025 he took contract work too, building the backend for Mobile Mechanics and the NIN slip and ID card flow for E-Consult's Edata platform.",
    "Outside his roles he runs Olareign, his own imprint for engineering books and technical consulting, and builds Dosinex and System Design Studio. He is growing into AI engineering with Python and FastAPI, starting with Ask the Constitution, a retrieval-augmented Q&A app on Nigeria's Constitution.",
  ],
  education: "B.Sc. (Hons) Chemistry, Ekiti State University, Ado-Ekiti, Nigeria (2016–2022).",
};

export interface Book {
  title: string;
  subtitle: string;
  meta: string;
  cover: string;
  /** External sales page (e.g. Selar) — clicking the cover redirects here. */
  salesUrl?: string;
}

const SELAR_STORE_URL = "https://selar.com/4f67n6cq4u";

export const books: Book[] = [
  {
    title: "The Server Side of Next.js",
    subtitle: "From Route Handlers to Production Backends",
    meta: "TypeScript · PostgreSQL & Prisma · APIs, auth, caching — junior to senior",
    cover: "/books/nextjs-server-side.png",
    salesUrl: SELAR_STORE_URL,
  },
  {
    title: "React to Engineer",
    subtitle: "Build Production Frontends with React and Next.js",
    meta: "TypeScript throughout · Junior to senior, one project at a time",
    cover: "/books/react-to-engineer.png",
    salesUrl: SELAR_STORE_URL,
  },
  {
    title: "Python Before AI",
    subtitle: "Nine Projects to Build the Foundation Every AI Engineer Needs",
    meta: "Modern, typed Python 3.13 · From Go to AI-ready code",
    cover: "/books/python-before-ai.png",
    salesUrl: SELAR_STORE_URL,
  },
];

export interface Article {
  title: string;
  url: string;
  publication?: string;
  date?: string;
}

// Add real published pieces here — title/url required. Leave empty to hide the section.
export const articles: Article[] = [];

export const hud = {
  status: "ANALYZING",
};
