"use client";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { profile } from "@/data";

type Tok = [string, string];
const LINES: Tok[][] = [
  [["#c084fc", "Route"], ["#e5e7eb", "::"], ["#67e8f9", "post"], ["#e5e7eb", "("], ["#fcd34d", "'/api/orders'"], ["#e5e7eb", ", "], ["#c084fc", "OrderController"], ["#e5e7eb", "::"], ["#c084fc", "class"], ["#e5e7eb", ");"]],
  [],
  [["#6b7280", "// AI reply for an Instagram DM"]],
  [["#c084fc", "const "], ["#e5e7eb", "reply = "], ["#c084fc", "await "], ["#67e8f9", "assistant"], ["#e5e7eb", "."], ["#67e8f9", "answer"], ["#e5e7eb", "({"]],
  [["#e5e7eb", "  tenant, message, "], ["#f9a8d4", "rag"], ["#e5e7eb", ": "], ["#fcd34d", "true"]],
  [["#e5e7eb", "});"]],
  [],
  [["#34d399", "✓ "], ["#9ca3af", "201 Created · 38 ms · replied in 0.9 s"]],
];
const TOTAL = LINES.reduce((n, l) => n + l.reduce((m, t) => m + t[1].length, 0) + 1, 0);

function typeLines(n: number) {
  let left = n;
  return LINES.map((line) => {
    const parts: Tok[] = [];
    if (left <= 0) return { parts, caret: false };
    for (const [color, text] of line) {
      if (left <= 0) break;
      const part = text.slice(0, left);
      left -= part.length;
      parts.push([color, part]);
    }
    const caret = left <= 0;
    left -= 1;
    return { parts, caret };
  });
}

function CodeWindow() {
  const [n, setN] = useState(0);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let i = reduce ? TOTAL : 0;
    if (reduce) { const t = setTimeout(() => setN(TOTAL), 0); return () => clearTimeout(t); }
    const id = setInterval(() => {
      i += 1;
      setN(i);
      if (i >= TOTAL + 60) { i = 0; }
    }, 34);
    return () => clearInterval(id);
  }, []);

  const rendered = typeLines(n);
  return (
    <div className="glass glow relative overflow-hidden rounded-2xl">
      <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-white/40">~/projects/api</span>
      </div>
      <pre className="min-h-[248px] overflow-x-auto p-5 font-mono text-[13px] leading-7 sm:text-sm">
        {rendered.map(({ parts, caret }, li) => (
          <div key={li} className="whitespace-pre">
            {parts.map(([color, text], k) => <span key={k} style={{ color }}>{text}</span>)}
            {caret ? <span className="caret inline-block h-4 w-2 translate-y-0.5 bg-fuchsia-400" /> : null}
            {"​"}
          </div>
        ))}
      </pre>
    </div>
  );
}

const chips = [
  { t: "Laravel", c: "top-[-18px] left-6" },
  { t: "Node.js", c: "top-10 -right-5" },
  { t: "PostgreSQL", c: "-bottom-5 right-10" },
  { t: "OpenAI · Claude", c: "bottom-16 -left-8" },
];

export default function Hero() {
  const ease = [0.22, 1, 0.36, 1] as const;
  return (
    <section id="top" className="relative mx-auto grid min-h-[100svh] max-w-6xl items-center gap-14 px-5 pb-16 pt-28 md:px-8 lg:grid-cols-[1.1fr_1fr]">
      <div className="min-w-0">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}
          className="glass mb-7 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-white/70">
          <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" /><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" /></span>
          Available for new projects
        </motion.div>
        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.08, ease }} className="mb-3 text-xl text-white/60 md:text-2xl">
          Hi, I&apos;m {profile.name}
        </motion.p>
        <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.15, ease }}
          className="font-display text-[2.6rem] font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-[3.7rem]">
          Backend developer building <span className="text-grad">reliable APIs</span> &amp; <span className="text-grad">AI products</span>.
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3, ease }} className="mt-6 max-w-xl text-base leading-relaxed text-white/60 md:text-lg">
          {profile.stack}. I design the database and the API around the business logic, and ship it to production — from Laravel e-commerce platforms to an AI SaaS that answers Instagram and WhatsApp DMs.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.42, ease }} className="mt-9 flex flex-wrap gap-3">
          <a href="#contact" className="bg-grad rounded-full px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-fuchsia-600/30 transition hover:brightness-110">Hire me →</a>
          <a href="#work" className="glass rounded-full px-6 py-3 text-sm font-semibold text-white/90 transition hover:border-white/20">View my work</a>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.55 }} className="mt-10 flex items-center gap-5 text-sm text-white/50">
          <a href={profile.github} target="_blank" rel="noreferrer" className="transition hover:text-white">GitHub ↗</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="transition hover:text-white">LinkedIn ↗</a>
          <span>{profile.location}</span>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 30, rotate: 2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: 0.9, delay: 0.25, ease }} className="relative mx-auto w-full min-w-0 max-w-lg">
        <div className="bg-grad absolute -inset-6 -z-10 rounded-[2rem] opacity-25 blur-3xl" />
        <CodeWindow />
        {chips.map((ch, i) => (
          <span key={ch.t} className={`glass floaty absolute hidden rounded-full px-3.5 py-1.5 text-xs font-medium text-white/80 sm:block ${ch.c}`} style={{ animationDelay: `${i * 0.9}s` }}>
            {ch.t}
          </span>
        ))}
      </motion.div>

      <a href="#about" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-white/40 md:flex">
        Scroll
        <span className="h-8 w-[1px] bg-gradient-to-b from-white/40 to-transparent" />
      </a>
    </section>
  );
}
