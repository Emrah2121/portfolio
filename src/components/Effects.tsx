"use client";
import { useEffect, useRef, useState } from "react";

export function RevealObserver() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      }),
      { rootMargin: "0px 0px -10% 0px", threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}

export function ScrollTop() {
  const [show, setShow] = useState(false);
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      setShow(scrollY > 600);
      setP(max > 0 ? scrollY / max : 0);
    };
    const first = requestAnimationFrame(on);
    addEventListener("scroll", on, { passive: true });
    return () => { cancelAnimationFrame(first); removeEventListener("scroll", on); };
  }, []);
  return (
    <button
      aria-label="Back to top"
      onClick={() => scrollTo({ top: 0, behavior: "smooth" })}
      className={`pbtn pbtn-dark fixed bottom-6 right-6 z-50 !p-0 transition-all duration-300 ${show ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}
    >
      <span className="relative grid h-12 w-12 place-items-center overflow-hidden">
        <span className="absolute inset-x-0 bottom-0 bg-lime/25" style={{ height: `${p * 100}%` }} />
        <svg viewBox="0 0 24 24" className="relative h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="square"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
      </span>
    </button>
  );
}

const CUBES = [
  { l: "4%", t: "18%", s: 18, c: "#22c55e", d: "13s", r: "18deg", delay: "0s" },
  { l: "12%", t: "62%", s: 12, c: "#3178c6", d: "16s", r: "-12deg", delay: "-3s" },
  { l: "2%", t: "84%", s: 22, c: "#f7df1e", d: "18s", r: "30deg", delay: "-6s" },
  { l: "47%", t: "8%", s: 10, c: "#ff2d20", d: "12s", r: "8deg", delay: "-2s" },
  { l: "93%", t: "26%", s: 20, c: "#0b0b09", d: "15s", r: "-20deg", delay: "-7s" },
  { l: "88%", t: "70%", s: 14, c: "#22c55e", d: "14s", r: "40deg", delay: "-4s" },
  { l: "96%", t: "48%", s: 10, c: "#61dafb", d: "17s", r: "-35deg", delay: "-9s" },
  { l: "60%", t: "92%", s: 16, c: "#e34f26", d: "19s", r: "14deg", delay: "-5s" },
];

export function Cubes() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="dotgrid absolute inset-0" />
      {CUBES.map((c, i) => (
        <span
          key={i}
          className="cube"
          style={{ left: c.l, top: c.t, width: c.s, height: c.s, background: c.c, ["--d" as string]: c.d, ["--r" as string]: c.r, ["--delay" as string]: c.delay, filter: i % 3 === 0 ? "blur(1.5px)" : undefined }}
        />
      ))}
    </div>
  );
}

export function Clock() {
  const [t, setT] = useState("--:--:--");
  useEffect(() => {
    const f = () => setT(new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Baku", hour12: false }));
    f();
    const id = setInterval(f, 1000);
    return () => clearInterval(id);
  }, []);
  return <span suppressHydrationWarning>AZT {t}</span>;
}

const GLYPHS = "!<>-_\\/[]{}=+*^?#$%&01";

export function Scramble({ text, className = "" }: { text: string; className?: string }) {
  const [out, setOut] = useState(text);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0, raf = 0, timer = 0;
    const run = () => {
      frame = 0;
      const step = () => {
        frame++;
        const done = Math.floor(frame / 3);
        setOut(text.split("").map((ch, i) => (i < done || ch === " " ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)])).join(""));
        if (done < text.length) raf = requestAnimationFrame(step);
        else timer = window.setTimeout(run, 4200);
      };
      raf = requestAnimationFrame(step);
    };
    timer = window.setTimeout(run, 600);
    return () => { cancelAnimationFrame(raf); clearTimeout(timer); };
  }, [text]);
  return <span className={className}>{out}</span>;
}

export function Counter({ to, prefix = "", suffix = "" }: { to: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const k = Math.min(1, (now - start) / 1400);
        setN(Math.round(to * (1 - Math.pow(1 - k, 3))));
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return <span ref={ref}>{prefix}{n}{suffix}</span>;
}

export function ScrollWords({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      setP(Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.35))));
    };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  const words = text.split(" ");
  const lit = Math.round(p * words.length);
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <span key={i} className={`transition-colors duration-300 ${i < lit ? "text-ink" : "text-ink/20"}`}>{w} </span>
      ))}
    </p>
  );
}
