"use client";
import { useEffect, useState } from "react";

const links = [
  { href: "#top", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#process", label: "Process" },
  { href: "#work", label: "Portfolio" },
  { href: "#experience", label: "Experience" },
  { href: "#services", label: "Services" },
];

type VT = { ready: Promise<void> };
type DocVT = Document & { startViewTransition?: (cb: () => void) => VT };

// Telegram-style switch: the new theme spreads out as a circle from the button.
function toggleTheme(e: React.MouseEvent) {
  const apply = () => {
    const dark = document.documentElement.classList.toggle("dark");
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch {}
  };
  const doc = document as DocVT;
  if (!doc.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return apply();
  const x = e.clientX, y = e.clientY;
  const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  doc.startViewTransition(apply).ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
      { duration: 650, easing: "cubic-bezier(.4,0,.2,1)", pseudoElement: "::view-transition-new(root)" }
    );
  });
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#top");

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive("#" + e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach((l) => { const el = document.querySelector(l.href); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-rule/70 bg-paper/85 backdrop-blur-lg">
      <div aria-hidden className="progress absolute inset-x-0 bottom-[-1px] h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#3b82f6] to-[#22c55e]" />
      <nav className="mx-auto flex h-[68px] max-w-[1140px] items-center justify-between gap-4 px-5">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-brand text-sm font-bold text-white">A</span>
          <span className="text-lg font-bold tracking-tight">Amrah</span>
        </a>
        <ul className="hidden items-center gap-0.5 text-[15px] font-medium lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className={`navlink block px-3 py-2 transition ${active === l.href ? "active text-ink" : "text-ink/70 hover:text-ink"}`}>{l.label}</a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <button onClick={toggleTheme} aria-label="Switch light or dark theme" className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-full border border-rule bg-surface transition hover:border-brand hover:text-brand">
            <svg viewBox="0 0 24 24" className="absolute h-[18px] w-[18px] transition duration-500 dark:-rotate-90 dark:scale-0 dark:opacity-0" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" /></svg>
            <svg viewBox="0 0 24 24" className="absolute h-[18px] w-[18px] rotate-90 scale-0 opacity-0 transition duration-500 dark:rotate-0 dark:scale-100 dark:opacity-100" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
          </button>
          <a href="#contact" className="btn btn-brand hidden !py-2.5 sm:inline-flex">Contact</a>
          <button aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center rounded-md border border-rule bg-surface lg:hidden">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">{open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}</svg>
          </button>
        </div>
      </nav>
      {open && (
        <ul className="border-t border-rule bg-paper px-5 py-2 lg:hidden">
          {links.concat({ href: "#contact", label: "Contact" }).map((l) => (
            <li key={l.href}><a onClick={() => setOpen(false)} href={l.href} className="block py-2.5 text-[15px] font-medium">{l.label}</a></li>
          ))}
        </ul>
      )}
    </header>
  );
}
