import {
  siHtml5, siBootstrap,
  siAnthropic, siClaude, siDocker, siFastify, siGit, siGithub, siGitlab, siGmail, siGooglegemini,
  siInstagram, siJavascript, siJira, siLaravel, siLinux, siMeta, siMysql, siNextdotjs, siNginx,
  siNodedotjs, siPhp, siPostgresql, siPostman, siPrisma, siPwa, siReact, siRedis, siTailwindcss,
  siTelegram, siTypescript, siVite, siVitest, siWhatsapp, siWordpress,
} from "simple-icons";

type SI = { path: string; hex: string; title: string };

const MAP: Record<string, SI> = {
  "Laravel": siLaravel, "PHP": siPhp, "Node.js": siNodedotjs, "TypeScript": siTypescript,
  "Fastify": siFastify, "WordPress": siWordpress, "Anthropic": siAnthropic, "Claude": siClaude,
  "Claude Code": siClaude, "Gemini": siGooglegemini, "MySQL": siMysql, "PostgreSQL": siPostgresql,
  "pgvector": siPostgresql, "Redis": siRedis, "BullMQ": siRedis, "Prisma": siPrisma, "React": siReact,
  "Next.js": siNextdotjs, "Tailwind CSS": siTailwindcss, "Vite": siVite, "Meta Graph API": siMeta,
  "WhatsApp": siWhatsapp, "WhatsApp Cloud API": siWhatsapp, "Instagram": siInstagram,
  "Instagram API": siInstagram, "Telegram Bot API": siTelegram, "Git": siGit, "GitLab": siGitlab,
  "Docker": siDocker, "Linux": siLinux, "nginx": siNginx, "Postman": siPostman, "Jira": siJira,
  "Vitest": siVitest, "JavaScript": siJavascript, "PWA": siPwa, "GitHub": siGithub, "Gmail": siGmail,
  "HTML": siHtml5, "Bootstrap": siBootstrap,
};

// Marks simple-icons no longer ships: LinkedIn, and the classic CSS3 shield.
const EXTRA: Record<string, { hex: string; node: React.ReactNode }> = {
  CSS: {
    hex: "1572B6",
    node: <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.09 4.413L5.41 4.41l.213 2.622 10.125.002-.255 2.716h-6.64l.24 2.573h6.182l-.366 3.523-2.91.804-2.956-.81-.188-2.11h-2.61l.29 3.855L12 19.288l5.373-1.53L18.59 4.414z" />,
  },
  LinkedIn: {
    hex: "0A66C2",
    node: <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />,
  },
};

export function hasIcon(name: string) {
  return name in MAP || name in EXTRA;
}

export default function Icon({ name, className = "h-4 w-4", mono = false }: { name: string; className?: string; mono?: boolean }) {
  const si = MAP[name];
  const ex = EXTRA[name];
  if (!si && !ex) return null;
  const hex = si ? si.hex : ex.hex;
  // Near-black marks (Next.js, Fastify, Anthropic, GitHub...) follow the text colour so they stay visible in dark mode.
  const n = parseInt(hex, 16);
  const lum = 0.2126 * (n >> 16) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255);
  const color = mono || lum < 60 ? "currentColor" : `#${hex}`;
  return (
    <svg viewBox="0 0 24 24" className={className} fill={color} role="img" aria-label={name}>
      {si ? <path d={si.path} /> : ex.node}
    </svg>
  );
}
