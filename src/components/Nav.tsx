"use client";
import { useEffect, useState } from "react";
import { profile } from "@/data";

const links = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Work" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive("#" + e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach((l) => { const el = document.querySelector(l.href); if (el) io.observe(el); });
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "border-b border-white/[0.06] bg-[#07060d]/70 backdrop-blur-xl" : ""}`}>
      <nav className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-5 md:px-8">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="bg-grad grid h-8 w-8 place-items-center rounded-lg font-display text-sm font-bold text-white shadow-lg shadow-fuchsia-600/30">{profile.short}</span>
          <span className="font-display text-[15px] font-semibold tracking-tight">{profile.name}</span>
        </a>
        <ul className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className={`relative text-sm transition-colors hover:text-white ${active === l.href ? "text-white" : "text-white/60"}`}>
                {l.label}
                <span className={`bg-grad absolute -bottom-1.5 left-0 h-[2px] rounded-full transition-all duration-300 ${active === l.href ? "w-full" : "w-0"}`} />
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <a href="#contact" className="glass hidden items-center gap-2 rounded-full py-1.5 pl-4 pr-1.5 text-sm font-medium transition hover:border-white/20 sm:flex">
            Hire me
            <span className="grid h-7 w-7 place-items-center rounded-full bg-white text-black">↗</span>
          </a>
          <button aria-label="Open menu" onClick={() => setOpen(!open)} className="glass grid h-10 w-10 place-items-center rounded-full md:hidden">
            <span className="text-lg">{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </nav>
      {open && (
        <div className="border-t border-white/[0.06] bg-[#07060d]/95 backdrop-blur-xl md:hidden">
          <ul className="flex flex-col px-5 py-3">
            {links.map((l) => (
              <li key={l.href}>
                <a onClick={() => setOpen(false)} href={l.href} className="block py-3 text-white/80">{l.label}</a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
