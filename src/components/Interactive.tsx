"use client";
import { useEffect, useRef, useState } from "react";
import Icon, { hasIcon } from "./Icon";
import Keyboard, { KEYS } from "./Keyboard";
import { profile, toolkit } from "@/data";

export function WorkScroller({ count, children }: { count: number; children: React.ReactNode }) {
  const outer = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(1);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const mq = matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    let dist = 0;
    const measure = () => {
      const o = outer.current, t = track.current;
      if (!o || !t) return;
      if (!mq.matches) {
        setPinned(false);
        o.style.height = "";
        t.style.transform = "";
        return;
      }
      setPinned(true);
      dist = Math.max(0, t.scrollWidth - innerWidth + 48);
      o.style.height = `${innerHeight + dist}px`;
      on();
    };
    const on = () => {
      const o = outer.current, t = track.current;
      if (!o || !t || !mq.matches) return;
      const p = Math.min(1, Math.max(0, -o.getBoundingClientRect().top / (dist || 1)));
      t.style.transform = `translate3d(${-p * dist}px,0,0)`;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      setIdx(Math.min(count, Math.floor(p * count) + 1));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    addEventListener("resize", measure);
    addEventListener("scroll", on, { passive: true });
    mq.addEventListener("change", measure);
    return () => {
      ro.disconnect();
      removeEventListener("resize", measure);
      removeEventListener("scroll", on);
      mq.removeEventListener("change", measure);
    };
  }, [count]);

  return (
    <div ref={outer} className="relative">
      <div className={pinned ? "sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-16" : ""}>
        <div className="mx-auto mb-5 flex w-full max-w-[1240px] items-center justify-between px-5 font-mono text-[11px] font-bold uppercase tracking-[0.14em]">
          <span className="flex items-center gap-2">{pinned ? "Keep scrolling" : "Swipe"} <span className="blink text-lime">→</span></span>
          <span>{String(idx).padStart(2, "0")} / {String(count).padStart(2, "0")}</span>
        </div>
        <div className={pinned ? "" : "snap-x snap-mandatory overflow-x-auto pb-6 [scrollbar-width:thin]"}>
          <div ref={track} className="flex w-max gap-6 px-5 will-change-transform lg:pl-[max(20px,calc((100vw-1240px)/2+20px))]">
            {children}
          </div>
        </div>
        {pinned && (
          <div className="mx-auto mt-6 h-[12px] w-full max-w-[1200px] border-2 border-ink bg-cream-2">
            <div ref={bar} className="h-full origin-left scale-x-0 bg-lime" />
          </div>
        )}
      </div>
    </div>
  );
}

export function SkillsBoard() {
  const [active, setActive] = useState<string | null>(null);
  const group = active ? toolkit.find((g) => g.items.includes(active)) : null;
  const total = toolkit.reduce((s, g) => s + g.items.length, 0);
  useEffect(() => {
    const on = (e: Event) => setActive((e as CustomEvent<string | null>).detail);
    addEventListener("kb:hover", on);
    return () => removeEventListener("kb:hover", on);
  }, []);
  const pick = (n: string | null) => {
    setActive(n);
    dispatchEvent(new CustomEvent("kb:press", { detail: n }));
  };
  return (
    <div className="grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
      <ol className="border-t-2 border-neon/30">
        {toolkit.map((g, i) => {
          const on = group?.title === g.title;
          return (
            <li key={g.title} className={`reveal border-b-2 border-dashed border-cream/15 py-5 pl-3 transition-colors ${on ? "border-l-4 border-l-neon bg-neon/[0.06]" : "border-l-4 border-l-transparent"}`} style={{ ["--delay" as string]: `${i * 60}ms` }}>
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-xs font-bold text-cream/40">{String(i + 1).padStart(2, "0")}</span>
                <h3 className={`text-xl font-bold tracking-tight transition-colors ${on ? "text-neon" : ""}`}>{g.title}</h3>
                <span className="font-mono text-xs font-bold text-neon">×{g.items.length}</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2 pl-8">
                {g.items.map((n) => (
                  <span
                    key={n}
                    onMouseEnter={() => pick(n)}
                    onMouseLeave={() => pick(null)}
                    className={`chip chip-dark cursor-default ${active === n ? "on" : ""}`}
                  >
                    {hasIcon(n) && <Icon name={n} className="h-3.5 w-3.5" mono />}
                    {n}
                  </span>
                ))}
              </div>
            </li>
          );
        })}
      </ol>
      <div className="lg:sticky lg:top-24 lg:self-start">
        <div className="grid place-items-center px-4 py-12">
          <div data-kb="skills" className="w-full max-w-[460px]">
            <Keyboard active={active} cols={6} className="kb-fallback w-full" />
          </div>
        </div>
        <div className="mx-auto flex max-w-[460px] items-center justify-between border-2 border-neon bg-black/60 px-4 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-neon">
          <span>{active ? `${active}${group ? ` · ${group.title}` : ""}` : "Hover a skill or a key"}</span>
          <span className="text-cream/50">{KEYS.length} keys · {total} skills</span>
        </div>
      </div>
    </div>
  );
}

const TOPICS = ["Job offer", "Freelance work", "Collaboration", "Other"];

export function ContactForm() {
  const [topic, setTopic] = useState(TOPICS[0]);
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") || "");
    const from = String(f.get("from") || "");
    const msg = String(f.get("msg") || "");
    const body = `${msg}\n\n${name}${from ? ` (${from})` : ""}`;
    location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`${topic}${name ? ` from ${name}` : ""}`)}&body=${encodeURIComponent(body)}`;
  };
  const field = "mt-2 w-full border-2 border-neon/30 bg-black/40 px-4 py-3 font-mono text-sm text-cream outline-none transition placeholder:text-cream/30 focus:border-neon";
  return (
    <form onSubmit={submit} className="border-2 border-neon/40 bg-[#121210] p-6 md:p-8">
      <div className="grid gap-5 md:grid-cols-2">
        <label className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-cream/60">
          Your name *
          <input required name="name" placeholder="What should I call you?" className={field} />
        </label>
        <label className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-cream/60">
          Email *
          <input required type="email" name="from" placeholder="Where can I reply?" className={field} />
        </label>
      </div>
      <p className="mt-6 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-cream/60">What&apos;s it about?</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {TOPICS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTopic(t)}
            className={`border-2 px-3 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.08em] transition ${topic === t ? "border-neon bg-neon text-ink" : "border-neon/30 text-cream/70 hover:border-neon"}`}
          >
            {t}
          </button>
        ))}
      </div>
      <label className="mt-6 block font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-cream/60">
        Message *
        <textarea required name="msg" rows={5} placeholder="A few lines about the role or the project" className={`${field} resize-none`} />
      </label>
      <button type="submit" className="pbtn mt-6 border-neon bg-neon text-ink shadow-[4px_4px_0_#fff4c2] hover:shadow-[6px_6px_0_#fff4c2]">
        Send message <span aria-hidden>↗</span>
      </button>
    </form>
  );
}
