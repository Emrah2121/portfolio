import { toolkit } from "@/data";
import { hasIcon, iconHex } from "./Icon";

const SKIP = new Set(["Instagram API", "WhatsApp Cloud API"]);

const TEXT: Record<string, { label: string; color: string }> = {
  OpenAI: { label: "OPENAI", color: "#111110" },
  Groq: { label: "GROQ", color: "#F55036" },
  pgvector: { label: "VECTOR", color: "#3BFF5B" },
  "Claude Code": { label: "CLAUDE", color: "#D97757" },
  BullMQ: { label: "QUEUE", color: "#FFE98A" },
};

export type KeyDef = { name: string; label?: string; color: string };

export const KEYS: KeyDef[] = toolkit
  .flatMap((g) => g.items)
  .filter((n) => !SKIP.has(n))
  .map((n) => {
    const t = TEXT[n];
    if (t || !hasIcon(n)) return { name: n, label: t?.label ?? n.toUpperCase(), color: t?.color ?? "#FFF4C2" };
    return { name: n, color: `#${iconHex(n)}` };
  });

export const AREAS = toolkit.length;
