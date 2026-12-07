"use client";
import { useEffect, useRef, useState } from "react";

/** Adds `in` to every `.reveal` element when it scrolls into view (cards slide in from left, right or below). */
export function RevealObserver() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      }),
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}

/** Round "back to top" button with a ring that fills as you scroll. */
export function ScrollTop() {
  const [show, setShow] = useState(false);
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      setShow(scrollY > 500);
      setP(max > 0 ? scrollY / max : 0);
    };
    const first = requestAnimationFrame(on);
    addEventListener("scroll", on, { passive: true });
    return () => { cancelAnimationFrame(first); removeEventListener("scroll", on); };
  }, []);
  const C = 2 * Math.PI * 22;
  return (
    <button
      aria-label="Back to top"
      onClick={() => scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed bottom-6 right-6 z-50 grid h-14 w-14 place-items-center rounded-full bg-surface text-ink shadow-[0_12px_30px_-10px_rgba(40,20,80,.45)] ring-1 ring-rule transition-all duration-300 hover:-translate-y-1 ${show ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}
    >
      <svg viewBox="0 0 48 48" className="absolute inset-0 h-full w-full -rotate-90">
        <defs>
          <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3b82f6" /><stop offset="1" stopColor="#22c55e" /></linearGradient>
        </defs>
        <circle cx="24" cy="24" r="22" fill="none" stroke="url(#ring)" strokeWidth="2.5" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - p)} />
      </svg>
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
    </button>
  );
}

/** Page background: dot grid, slowly drifting colour blobs and a soft light that follows the cursor. */
export function Backdrop() {
  const spot = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(pointer: coarse)").matches) return;
    let raf = 0;
    const on = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        spot.current?.style.setProperty("--x", e.clientX + "px");
        spot.current?.style.setProperty("--y", e.clientY + "px");
      });
    };
    addEventListener("pointermove", on, { passive: true });
    return () => { removeEventListener("pointermove", on); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="blob blob-a" />
      <div className="blob blob-b" />
      <div className="blob blob-c" />
      <div className="dots absolute inset-0" />
      <div ref={spot} className="spot absolute inset-0" />
    </div>
  );
}
