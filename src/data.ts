export const profile = {
  name: "Amrah Aliyev",
  role: "Backend developer",
  location: "Baku, Azerbaijan",
  email: "developeremrah29@gmail.com",
  github: "https://github.com/Emrah2121",
  githubHandle: "Emrah2121",
  linkedin: "https://www.linkedin.com/in/amrah-aliyev/",
};

export const toolkit = [
  { title: "Back end", items: ["PHP", "Laravel", "Node.js", "TypeScript", "Fastify", "WordPress"] },
  { title: "AI", items: ["OpenAI", "Anthropic", "Gemini", "Groq", "pgvector"] },
  { title: "Data", items: ["MySQL", "PostgreSQL", "Redis", "BullMQ", "Prisma"] },
  { title: "Front end", items: ["HTML", "CSS", "React", "Next.js", "JavaScript", "Tailwind CSS", "Vite", "PWA"] },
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
  { name: "Vision Chat", domain: "visionchat.online", points: ["Answers Instagram, WhatsApp and website messages", "Replies from the shop's own catalog, day and night", "Calls a person on the team when it can't help"], color: "#0066ff", url: "https://visionchat.online", logo: "/logos/visionchat.online.png", kind: "AI SaaS", text: "AI assistant that answers a shop's Instagram, WhatsApp and website messages from its own catalog, day and night, and calls a person on the team when it can't help.", tags: ["Node.js", "TypeScript", "PostgreSQL", "Redis", "React", "HTML", "CSS"] },
  { name: "Avon Partner", domain: "avonpartner.az", points: ["Product catalog and seasonal campaigns", "Orders and online payments for partners", "Laravel back end on MySQL"], color: "#e4007c", url: "https://avonpartner.az", logo: "/logos/avonpartner.az.jpg", kind: "E-commerce", text: "Online store for Avon partners with catalog, campaigns, orders and payments.", tags: ["Laravel", "MySQL", "HTML", "CSS"] },
  { name: "Avon Retail CRM", domain: "retail.avon.net.az", points: ["Wholesale order flow for the sales team", "Sales reports", "Laravel with Redis"], color: "#ff5a8a", url: "https://retail.avon.net.az", logo: "/logos/retail.avon.net.az.jpg", kind: "Internal CRM", text: "Wholesale sales CRM for Avon with order flow and reports.", tags: ["Laravel", "Redis", "HTML", "CSS"] },
  { name: "DTX Hospital", domain: "dtxhospital.gov.az", points: ["Official site of a state hospital", "Multilingual content", "Built on Laravel"], color: "#2d8fd6", url: "https://dtxhospital.gov.az", logo: "/logos/dtxhospital.gov.az.png", kind: "Hospital website", text: "Official multilingual website of DTX Hospital.", tags: ["Laravel", "HTML", "CSS"] },
  { name: "Kendimiz", domain: "kendimiz.az", points: ["Online store for local farm products", "Catalog and orders", "Built on Laravel"], color: "#3aa845", url: "https://kendimiz.az", logo: "/logos/kendimiz.az.png", kind: "E-commerce", text: "Online store for local farm products.", tags: ["Laravel", "HTML", "CSS"] },
  { name: "AFN Rent a Car", domain: "afnrentacar.az", points: ["Car and bus rental catalog", "Azerbaijani, Russian and English", "Built on Laravel"], color: "#f57c1f", url: "https://afnrentacar.az", logo: "/logos/afnrentacar.az.svg", kind: "Car rental", text: "Car and bus rental site in Azerbaijani, Russian and English.", tags: ["Laravel", "HTML", "CSS"] },
];

export const education = {
  degree: "Bachelor's in Information Technology",
  school: "Azerbaijan State Oil and Industry University",
  period: "2021 – 2025",
  cert: "Frontend development certificate, Code for Future",
  languages: "Azerbaijani (native), English (intermediate)",
};
