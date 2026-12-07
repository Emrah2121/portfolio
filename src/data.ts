export const profile = {
  name: "Amrah Aliyev",
  short: "AA",
  role: "Backend Developer",
  stack: "Laravel · Node.js / TypeScript · AI",
  location: "Baku, Azerbaijan",
  email: "developeremrah29@gmail.com",
  github: "https://github.com/Emrah2121",
  linkedin: "https://www.linkedin.com/in/emrah-aliyev/",
};

export const stats = [
  { value: "1.5+", label: "Years in commercial development" },
  { value: "6", label: "Production projects shipped" },
  { value: "4", label: "LLM providers integrated" },
  { value: "24/7", label: "AI SaaS running in production" },
];

export const toolkit = [
  { title: "Back end", items: ["PHP", "Laravel", "Node.js", "TypeScript", "Fastify", "WordPress", "REST APIs", "Webhooks", "Auth"] },
  { title: "AI & LLM", items: ["OpenAI", "Anthropic Claude", "Gemini", "Groq", "RAG", "pgvector", "Prompt caching"] },
  { title: "Databases", items: ["MySQL", "PostgreSQL", "Redis", "Prisma ORM", "Query optimization"] },
  { title: "Front end", items: ["React", "Next.js", "JavaScript", "Tailwind CSS", "Vite", "PWA"] },
  { title: "Integrations", items: ["Meta Graph API", "WhatsApp Cloud API", "Instagram API", "Payment gateways", "Telegram Bot API", "Web Push"] },
  { title: "DevOps & tools", items: ["Git", "GitLab", "Docker", "Linux", "nginx", "BullMQ", "SSE", "Vitest", "Postman", "Jira", "Claude Code"] },
];

export const services = [
  {
    title: "Backend & REST APIs",
    text: "Laravel and Node.js back ends with clean architecture, documented REST APIs, auth and role systems that front ends and partners can rely on.",
    included: ["API design & documentation", "Auth, roles & permissions", "Payment gateway integration"],
    icon: "api",
  },
  {
    title: "AI Assistants & LLM",
    text: "Production AI features: chat assistants, RAG over your own data, and cost control with embedding and prompt caching.",
    included: ["OpenAI, Claude, Gemini, Groq", "RAG with pgvector", "Instagram & WhatsApp bots"],
    icon: "ai",
  },
  {
    title: "Full-stack Web Apps",
    text: "E-commerce stores, CRMs and corporate sites with Next.js or React on top of a solid back end. Multilingual and SEO-ready.",
    included: ["E-commerce & CRM", "Multilingual (AZ / RU / EN)", "SEO & performance"],
    icon: "web",
  },
  {
    title: "Databases & Performance",
    text: "Schema design, slow-query fixes and caching layers so the app stays fast as the data grows.",
    included: ["MySQL & PostgreSQL design", "Redis caching & queues", "Docker & Linux deploys"],
    icon: "db",
  },
];

export const experience = [
  {
    role: "Founder & Full-stack Developer",
    company: "Vision Chat",
    link: "https://visionchat.online",
    period: "2026 — Present",
    points: [
      "Built a multi-tenant SaaS that answers Instagram and WhatsApp DMs with AI, directly on Meta's official Graph APIs (OAuth, webhooks, comment automation, operator handoff).",
      "Node.js / TypeScript back end with Fastify, Prisma and PostgreSQL (pgvector, pg_trgm); BullMQ queues on Redis with per-tenant fair scheduling.",
      "Integrated OpenAI, Anthropic, Gemini and Groq: RAG over knowledge files and catalogs, embedding cache, prompt caching and conversation summaries to cut AI cost.",
      "Real-time admin panel in React 19, Vite and Tailwind (installable PWA) with Server-Sent Events from Postgres LISTEN/NOTIFY.",
      "Tenant isolation, AES-256-GCM encrypted secrets, SSRF protection, Vitest suite; deploys to a Linux VPS with nginx and nightly encrypted backups.",
    ],
  },
  {
    role: "Backend Developer",
    company: "GlobalSoft",
    period: "Jan 2025 — Sep 2026",
    points: [
      "Developed and maintained production web applications in Laravel and PHP.",
      "Designed RESTful APIs for front-end clients and third-party integrations, tested and documented with Postman.",
      "Designed MySQL schemas, optimized queries and used Redis caching to improve performance.",
      "Built responsive UIs with Next.js, React and Tailwind; multilingual apps, SEO and payment gateways.",
      "Containerized apps with Docker; collaborated via Git and GitLab with code reviews.",
    ],
  },
];

export const projects = [
  { name: "Vision Chat", domain: "visionchat.online", url: "https://visionchat.online", kind: "AI SaaS", text: "AI assistant that answers Instagram and WhatsApp DMs in seconds, 24/7, for small businesses.", tags: ["Node.js", "TypeScript", "PostgreSQL", "LLM"], featured: true },
  { name: "Avon Partner", domain: "avonpartner.az", url: "https://avonpartner.az", kind: "E-commerce", text: "E-commerce platform for Avon partners with catalog, orders and payments.", tags: ["Laravel", "MySQL", "Payments"] },
  { name: "DTX Hospital", domain: "dtxhospital.gov.az", url: "https://dtxhospital.gov.az", kind: "Healthcare", text: "Official multilingual website of DTX Hospital.", tags: ["Laravel", "Multilingual", "SEO"] },
  { name: "Avon Retail CRM", domain: "retail.avon.net.az", url: "https://retail.avon.net.az", kind: "CRM", text: "Wholesale sales CRM for Avon with order flow and reporting.", tags: ["Laravel", "REST API", "Redis"] },
  { name: "Kendimiz", domain: "kendimiz.az", url: "https://kendimiz.az", kind: "E-commerce", text: "Online store for local farm products.", tags: ["Laravel", "E-commerce"] },
  { name: "AFN Rent a Car", domain: "afnrentacar.az", url: "https://afnrentacar.az", kind: "Booking", text: "Car rental website in Azerbaijani, Russian and English.", tags: ["Laravel", "AZ / RU / EN"] },
];

export const education = {
  degree: "Bachelor's in Information Technology",
  school: "Azerbaijan State Oil and Industry University",
  period: "2021 — 2025",
  cert: "Frontend Development Certificate — Code for Future",
};
