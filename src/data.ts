export const profile = {
  name: "Amrah Aliyev",
  role: "Backend developer",
  location: "Baku, Azerbaijan",
  email: "developeremrah29@gmail.com",
  github: "https://github.com/Emrah2121",
  githubHandle: "Emrah2121",
  linkedin: "https://www.linkedin.com/in/emrah-aliyev/",
};

export const toolkit = [
  { title: "Back end", items: ["PHP", "Laravel", "Node.js", "TypeScript", "Fastify", "WordPress"] },
  { title: "AI", items: ["OpenAI", "Anthropic", "Gemini", "Groq", "pgvector"] },
  { title: "Data", items: ["MySQL", "PostgreSQL", "Redis", "BullMQ", "Prisma"] },
  { title: "Front end", items: ["React", "Next.js", "JavaScript", "Tailwind CSS", "Vite", "PWA"] },
  { title: "Integrations", items: ["Meta Graph API", "WhatsApp Cloud API", "Instagram API", "Telegram Bot API"] },
  { title: "Tools", items: ["Git", "GitLab", "Docker", "Linux", "nginx", "Vitest", "Postman", "Jira", "Claude Code"] },
];

export const services = [
  {
    title: "Laravel and Node.js APIs",
    text: "REST APIs with auth, roles and payment gateways, documented in Postman so the front-end team can work without waiting on me.",
    stack: ["Laravel", "Node.js", "Postman"],
  },
  {
    title: "AI assistants on your own data",
    text: "Chat assistants that answer from your catalog and documents (RAG on pgvector), with embedding and prompt caching to keep the API bill low.",
    stack: ["PostgreSQL", "Anthropic", "Gemini"],
  },
  {
    title: "Instagram and WhatsApp bots",
    text: "Bots on Meta's official Graph API: OAuth, webhooks, comment replies and handoff to a human operator.",
    stack: ["Meta Graph API", "Instagram", "WhatsApp"],
  },
  {
    title: "Speeding up slow apps",
    text: "Schema fixes, indexes, Redis caching and queues for apps that got slow as the data grew.",
    stack: ["MySQL", "Redis", "Docker"],
  },
];

export const experience = [
  {
    role: "Founder and full-stack developer",
    company: "Vision Chat",
    link: "https://visionchat.online",
    period: "2026 – now",
    points: [
      "Multi-tenant SaaS that answers Instagram and WhatsApp DMs with AI, built on Meta's official Graph APIs (OAuth, webhooks, comment automation, operator handoff).",
      "Node.js and TypeScript back end on Fastify, Prisma and PostgreSQL (pgvector, pg_trgm). BullMQ queues on Redis with fair scheduling per tenant.",
      "OpenAI, Anthropic, Gemini and Groq behind one interface. RAG over knowledge files and catalogs, embedding cache, prompt caching and conversation summaries to cut cost.",
      "Admin panel in React 19, Vite and Tailwind, installable as a PWA, with live updates over Server-Sent Events from Postgres LISTEN/NOTIFY.",
      "Tenant isolation, AES-256-GCM encrypted secrets, SSRF protection and a Vitest suite. Runs on a Linux VPS behind nginx with nightly encrypted backups.",
    ],
  },
  {
    role: "Backend developer",
    company: "GlobalSoft",
    period: "Jan 2025 – Sep 2026",
    points: [
      "Built and maintained production web applications in Laravel and PHP.",
      "Designed REST APIs for front ends and third-party integrations, tested and documented in Postman.",
      "Designed MySQL schemas, rewrote slow queries and added Redis caching.",
      "Built front ends in Next.js, React and Tailwind: multilingual sites, SEO and payment gateways.",
      "Shipped apps in Docker and worked in GitLab with code review.",
    ],
  },
];

export const projects = [
  { name: "Vision Chat", domain: "visionchat.online", url: "https://visionchat.online", logo: "/logos/visionchat.online.png", kind: "AI SaaS, my own product", text: "Answers a shop's Instagram, WhatsApp and website messages from its own catalog, day and night, and calls a person on the team when the bot can't help.", tags: ["Node.js", "TypeScript", "PostgreSQL", "Redis", "React"] },
  { name: "Avon Partner", domain: "avonpartner.az", url: "https://avonpartner.az", logo: "/logos/avonpartner.az.jpg", kind: "E-commerce", text: "Online store for Avon partners with catalog, campaigns, orders and payments.", tags: ["Laravel", "MySQL"] },
  { name: "Avon Retail CRM", domain: "retail.avon.net.az", url: "https://retail.avon.net.az", logo: "/logos/retail.avon.net.az.jpg", kind: "Internal CRM", text: "Wholesale sales CRM for Avon with order flow and reports.", tags: ["Laravel", "Redis"] },
  { name: "DTX Hospital", domain: "dtxhospital.gov.az", url: "https://dtxhospital.gov.az", logo: "/logos/dtxhospital.gov.az.png", kind: "Hospital website", text: "Official multilingual website of DTX Hospital.", tags: ["Laravel"] },
  { name: "Kendimiz", domain: "kendimiz.az", url: "https://kendimiz.az", logo: "/logos/kendimiz.az.png", kind: "E-commerce", text: "Online store for local farm products.", tags: ["Laravel"] },
  { name: "AFN Rent a Car", domain: "afnrentacar.az", url: "https://afnrentacar.az", logo: "/logos/afnrentacar.az.svg", kind: "Car rental", text: "Car and bus rental site in Azerbaijani, Russian and English.", tags: ["Laravel"] },
];

export const education = {
  degree: "Bachelor's in Information Technology",
  school: "Azerbaijan State Oil and Industry University",
  period: "2021 – 2025",
  cert: "Frontend development certificate, Code for Future",
  languages: "Azerbaijani (native), English (intermediate)",
};
