"use client";
import { useState } from "react";
import { profile } from "@/data";

const links = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#stack", label: "Stack" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-paper/90 backdrop-blur">
      <nav className="mx-auto flex h-14 max-w-[1100px] items-center justify-between px-5">
        <a href="#top" className="text-[15px] font-semibold tracking-tight">{profile.name}</a>
        <ul className="hidden items-center gap-6 text-sm text-muted sm:flex">
          {links.map((l) => (
            <li key={l.href}><a href={l.href} className="hover:text-ink">{l.label}</a></li>
          ))}
        </ul>
        <button aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)} className="text-sm text-muted sm:hidden">
          {open ? "Close" : "Menu"}
        </button>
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
