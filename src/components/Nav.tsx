"use client";
import { useState } from "react";
import { profile } from "@/data";

const links = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#stack", label: "Stack" },
  { href: "#contact", label: "Contact" },
];

function toggleTheme() {
  const dark = document.documentElement.classList.toggle("dark");
  try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch {}
}

function ThemeButton() {
  return (
    <button onClick={toggleTheme} aria-label="Switch light or dark theme" className="grid h-9 w-9 place-items-center rounded-full border border-rule bg-surface text-ink transition hover:border-ink/30">
      <svg viewBox="0 0 24 24" className="h-4 w-4 dark:hidden" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" /></svg>
      <svg viewBox="0 0 24 24" className="hidden h-4 w-4 dark:block" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
    </button>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-paper/80 backdrop-blur-lg">
      <div aria-hidden className="progress absolute inset-x-0 bottom-[-1px] h-[2px] origin-left scale-x-0 bg-gradient-to-r from-link to-coral" />
      <nav className="mx-auto flex h-14 max-w-[1100px] items-center justify-between gap-4 px-5">
        <a href="#top" className="text-[15px] font-semibold tracking-tight">{profile.name}</a>
        <div className="flex items-center gap-5">
          <ul className="hidden items-center gap-6 text-sm text-muted sm:flex">
            {links.map((l) => (
              <li key={l.href}><a href={l.href} className="transition hover:text-ink">{l.label}</a></li>
            ))}
          </ul>
          <ThemeButton />
          <button aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)} className="text-sm text-muted sm:hidden">
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </nav>
      {open && (
        <ul className="border-t border-rule px-5 py-2 sm:hidden">
          {links.map((l) => (
            <li key={l.href}><a onClick={() => setOpen(false)} href={l.href} className="block py-2.5 text-[15px]">{l.label}</a></li>
          ))}
        </ul>
      )}
    </header>
  );
}
