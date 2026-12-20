export type ProjectStatus =
  | "deployed"
  | "in-development"
  | "portfolio"
  | "maintained"
  | "design";

export const statusLabels: Record<ProjectStatus, string> = {
  deployed: "Deployed",
  "in-development": "In development",
  portfolio: "Portfolio project",
  maintained: "Deployed and maintained",
  design: "Design contribution",
};

export interface CaseStudy {
  problem: string;
  solution: string;
  contribution?: string;
  /** "What it does" feature list. */
  features?: string[];
  decisions: string[];
  challenges?: string[];
  implemented?: string[];
  planned?: string[];
}

export interface Project {
  slug: string;
  title: string;
  tier: "featured" | "additional";
  category: string;
  summary: string;
  tags: string[];
  /** Path under /public. */
  image?: string;
  /** Small badge on the image, used when the image is a design rather than the running product. */
  imageLabel?: string;
  /** Backend/code-only project: show a neutral tile instead of a missing screenshot. */
  noUi?: boolean;
  status: ProjectStatus;
  statusNote: string;
  liveUrl?: string;
  repoUrl?: string;
  caseStudy?: CaseStudy;
}

export const projects: Project[] = [
  {
    slug: "chartbrief",
    title: "ChartBrief",
    tier: "featured",
    category: "AI-powered application · Full-stack",
    summary:
      "An AI-assisted chart analysis and market briefing app. AI extracts information from chart screenshots, application code computes the market structure, and the AI only writes the explanation.",
    tags: ["Next.js", "TypeScript", "React", "MongoDB", "Zod", "Google Gemini"],
    image: "/projects/chartbrief.webp",
    status: "deployed",
    statusNote:
      "Deployed on Vercel. The public demo uses static sample data; the full app is access-protected to limit API costs and protect personal data, and a walkthrough is available on request. Not financial advice and not a trading platform.",
    liveUrl: "https://chartbrief-delta.vercel.app/demo",
    repoUrl: "https://github.com/andile593/chartbrief",
    caseStudy: {
      problem:
        "Discretionary traders mark swing highs and lows across several timeframes, then try to reconcile that structure with the day's economic releases. The process is slow and easy to rationalise.",
      solution:
        "Users upload chart screenshots. A vision model extracts the symbol, timeframe, last price and marked swings. Plain TypeScript then labels the structure and computes bias, levels and invalidation. Extracted prices are cross-checked against independent data, economic context is added, and a language model writes the brief from those fixed inputs. Each analysis is saved to a MongoDB-backed journal.",
      contribution:
        "Designed and built the application end to end as a personal learning and portfolio project.",
      decisions: [
        "The model explains; code decides. Price levels, bias and trade direction are computed deterministically and passed to the model as read-only input.",
        "Model output is validated with Zod. If a response is malformed, the app falls back to a code-generated summary instead of failing.",
        "Human in the loop: extracted prices and swings are editable before analysis, and mismatched chart labels are flagged.",
        "Access control is layered: a proxy protects the app and each sensitive API route also checks authentication itself, failing closed in production.",
      ],
      challenges: [
        "Chart extraction runs in parallel with a small worker pool, automatic retries and friendly errors for quota and timeout failures.",
      ],
    },
  },
  {
    slug: "flaws",
    title: "FLAWS",
    tier: "featured",
    category: "E-commerce · Full-stack",
    summary:
      "A custom e-commerce platform for the FLAWS clothing brand: branded storefront, cart and checkout with local payment gateways, courier shipment tracking, a launch waitlist and a custom admin panel for catalogue, inventory and orders.",
    tags: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
      "Supabase",
      "PayFast",
      "Paystack",
      "The Courier Guy",
    ],
    image: "/projects/flaws.webp",
    status: "deployed",
    statusNote:
      "Live at flawswrldwide.com and taking orders through the FLAWS Extra range, with the main collection coming soon. A pre-launch waitlist has captured 142 early-access signups. The frontend (Vercel) and backend (Railway) are separate repositories, and the platform is receiving ongoing feature improvements.",
    liveUrl: "https://www.flawswrldwide.com/",
    caseStudy: {
      problem:
        "Off-the-shelf e-commerce platforms are generic by design. FLAWS needed a platform that matched the brand's aesthetic and gave full ownership of the storefront experience, inventory management and customer data, without the constraints of third-party platforms such as Shopify.",
      solution:
        "A custom storefront and REST API, paired with an internal admin panel that gives the FLAWS team control over the whole operation.",
      features: [
        "Storefront with product listings, collections and individual product pages",
        "Cart and checkout with order placement and confirmation, paid through PayFast or Paystack",
        "Shipment creation and tracking through The Courier Guy API",
        "Customer accounts with registration, login and sessions",
        "Pre-launch waitlist for upcoming drops and collections",
        "Admin dashboard: revenue and order analytics, product and collection catalogue management, inventory with low-stock and out-of-stock alerts, order management from pending to fulfilment, customer overview, homepage content management and an activity log",
      ],
      decisions: [
        "Decoupled architecture: a React and TypeScript frontend on Vercel and a Node.js, Express and TypeScript API on Railway, so each can change independently.",
        "The API is organised into services for auth, products and collections, cart and orders, inventory, the admin dashboard, and waitlist and content.",
        "Two local payment gateways (PayFast and Paystack) to suit South African customers, and The Courier Guy for local shipping.",
        "Stock is tracked per product variant, with an all-variants overview to support restocking decisions.",
        "Role-based access: admins get full platform access; customers get the storefront, cart, checkout and order history.",
        "Data is stored in PostgreSQL on Supabase, accessed through Prisma.",
      ],
    },
  },
  {
    slug: "techcare",
    title: "TechCare",
    tier: "featured",
    category: "Backend engineering · API development",
    summary:
      "A multi-tenant clinical dashboard backend, built around tenant data isolation, auditability and reliable database operations.",
    tags: ["Node.js", "TypeScript", "Express", "PostgreSQL", "Prisma", "Docker", "GitHub Actions"],
    noUi: true,
    status: "in-development",
    statusNote:
      "In development. Only the items listed as implemented are built; authentication and the remaining tenant-isolation work are planned. The API is not deployed yet, and the deploy step of the CD pipeline is intentionally not wired to a host.",
    repoUrl: "https://github.com/andile593/TechCare",
    caseStudy: {
      problem:
        "A clinical dashboard handles patient health data for several organisations. Data must be isolated per tenant, every change must be traceable, and records referenced by history must never silently disappear.",
      solution:
        "A feature-sliced Express and TypeScript API on PostgreSQL via Prisma, with every user and patient scoped to an organisation from the first migration.",
      contribution: "Designing and building the API, database schema and CI/CD pipeline.",
      decisions: [
        "Multi-tenant from day one, because retrofitting isolation after data exists is far more expensive.",
        "A dedicated audit-log table and recorded-by fields on records, so who changed what and when is always answerable.",
        "Soft deletes on users and patients so health history is never hard-deleted.",
        "Vitals stored in one typed table, so adding a new vital sign is a data row rather than a migration.",
        "Strict TypeScript, with Zod validating both environment variables and request payloads.",
      ],
      implemented: [
        "Organisation-scoped data model for users and patients",
        "Audit-log table and recorded-by fields",
        "Soft-delete handling",
        "Typed vitals model",
        "Zod-validated configuration and request payloads",
        "Health-check module and test setup",
        "CI: lint, format check, typecheck, migrations against an ephemeral Postgres, tests with coverage and a build",
        "CD: versioned Docker image published to GitHub Container Registry",
      ],
      planned: [
        "Authentication with JWT access and refresh tokens and role-based middleware",
        "Automatic organisation scoping through a Prisma Client Extension",
        "Deployment to a hosting provider",
      ],
      challenges: [
        "Known limitation: tenant isolation is currently enforced by convention, with every query filtering by organisation. The planned fix is a Prisma Client Extension once auth and session middleware land.",
      ],
    },
  },
  {
    slug: "edugate",
    title: "EduGate",
    tier: "additional",
    category: ".NET · Backend · Education technology",
    summary:
      "A location-based school discovery and online registration platform for South Africa. In development as my main C#/.NET project.",
    tags: ["C#", ".NET 10", "ASP.NET Core", "EF Core", "SQL Server", "NetTopologySuite", "xUnit"],
    image: "/projects/edugate.webp",
    imageLabel: "Mobile app design concept",
    status: "in-development",
    statusNote:
      "In development. Only the items listed as implemented are built and tested; everything else is design work. The mobile screens shown are design concepts, and the client app is not built yet.",
    repoUrl: "https://github.com/andile593/EduGate",
    caseStudy: {
      problem:
        "Parents and learners deal with a fragmented process: visiting school websites one by one, submitting paper applications and having no visibility afterwards.",
      solution:
        "One system for discovering nearby schools, applying digitally and tracking each application.",
      decisions: [
        "Clean Architecture: Domain, Application, Infrastructure and API layers, with dependencies pointing inwards.",
        "The application status is a state machine enforced in the domain, so invalid transitions are impossible rather than merely validated at the API.",
        "Seat capacity is protected with optimistic concurrency (a row version), so two simultaneous accepts of the last seat cannot both succeed.",
      ],
      implemented: [
        "Geometry helpers with orientation normalisation",
        "Application state machine with exhaustive transition tests",
        "School and grade model with strict capacity",
        "EF Core persistence on SQL Server with migrations, spatial index and check constraints",
        "Optimistic concurrency, proven by a Testcontainers race test",
        "Persisted applications and status history",
        "Accept-application use case",
      ],
      planned: [
        "Identity, JWT and refresh-token rotation",
        "Resource-based authorisation and tenant isolation",
        "Learner profiles and consent",
        "Catchment zones and assessment",
        "Location search",
        "Document uploads and notifications",
        ".NET MAUI Android client",
        "Azure deployment",
      ],
    },
  },
  {
    slug: "securepulse",
    title: "SecurePulse",
    tier: "additional",
    category: "Security operations · Full-stack",
    summary:
      "A security operations platform for monitoring alarms, dispatches and incident logs, with live alarm updates pushed to the dashboard over WebSockets.",
    tags: ["React", "TypeScript", "Vite", "Node.js", "Express", "Prisma", "Supabase", "Socket.io", "JWT"],
    image: "/projects/securepulse.webp",
    imageLabel: "Dashboard design",
    status: "deployed",
    statusNote:
      "Deployed, with the API on Railway and the frontend on Vercel. A demo login is available for recruiters on request. The screenshot shows the dashboard design.",
    repoUrl: "https://github.com/andile593/SecurePulse",
    caseStudy: {
      problem:
        "Security firms managing several sites rely on manual control-room workflows: call logging, patrols and incident tracking.",
      solution:
        "A single dashboard that surfaces alarms and operational activity in real time, backed by a REST API.",
      decisions: [
        "A Socket.io server pushes live alarm updates so the dashboard refreshes without manual reloading.",
        "JWT-authenticated REST routes for clients, alarms, OB logs, sites, guards, vehicles, dispatches, users and roles.",
        "Prisma as the data layer, on a Supabase-hosted PostgreSQL database.",
      ],
      implemented: [
        "JWT authentication and a recruiter-friendly demo login",
        "Protected REST API across the resources above",
        "Live socket updates for alarms",
        "Dashboard with stat cards, an auto-refreshing alarm list and a Critical Events sidebar",
        "Simulate Alarm button for demonstrations",
        "Collapsible navigation covering Dashboard, Call Activity, OB Feed and Dispatch Manager",
      ],
      challenges: [
        "Resolved production login and socket issues, and build errors, after deployment.",
      ],
    },
  },
  {
    slug: "sparkles-sphere",
    title: "Sparkles Sphere",
    tier: "additional",
    category: "E-commerce · Full-stack",
    summary:
      "A server-rendered e-commerce site for residential and commercial cleaning services, with customer accounts, online payments and email notifications.",
    tags: ["Node.js", "Express", "EJS", "MongoDB", "Mongoose", "JWT", "PayFast", "Nodemailer"],
    image: "/projects/sparkles-sphere.webp",
    status: "maintained",
    statusNote:
      "First deployed on 13 December 2023 and maintained and updated until 15 October 2025. Hosted on Render with MongoDB Atlas.",
    repoUrl: "https://github.com/andile593/Sparkles-Sphere-website-",
  },
  {
    slug: "zimba-moves",
    title: "Zimba Moves",
    tier: "additional",
    category: "Marketplace · Full-stack",
    summary:
      "A marketplace connecting customers who need relocation services with verified moving companies across South Africa, from quote request to booking confirmation and post-move reviews.",
    tags: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "JWT", "RBAC"],
    image: "/projects/zimba-moves.png",
    status: "portfolio",
    statusNote: "I built the entire application. The repository lives in a shared GitHub organisation.",
    repoUrl: "https://github.com/Embakh-Solutions/Zimba-Moves",
  },
  {
    slug: "whatsapp-shift-reporting",
    title: "WhatsApp Shift Reporting Tool",
    tier: "additional",
    category: "Python · Automation",
    summary:
      "A Python automation that captures screenshots from an operational monitoring system and sends them to a WhatsApp group on a schedule.",
    tags: ["Python", "Automation", "WhatsApp Web"],
    noUi: true,
    status: "portfolio",
    statusNote: "Code-only utility built to remove a repetitive shift-handover task.",
    repoUrl: "https://github.com/andile593/WhatsApp-Shift-Reporting-Tool",
  },
  {
    slug: "khuphi",
    title: "Khuphi",
    tier: "additional",
    category: "Collaborative web project · UI design",
    summary:
      "A collaborative website project built with other developers, where my contribution was the design.",
    tags: ["UI design"],
    status: "design",
    statusNote: "Design contribution only.",
  },
];

export const featuredProjects = projects.filter((p) => p.tier === "featured");
export const additionalProjects = projects.filter((p) => p.tier === "additional");
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);