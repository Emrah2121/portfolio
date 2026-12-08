"use client";
import { useEffect, useState } from "react";
import { profile } from "@/data";

const links = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive("#" + e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ["#top", ...links.map((l) => l.href)].forEach((h) => {
      const el = document.querySelector(h);
      if (el) io.observe(el);
    });
    const onScroll = () => {
      setDark(Array.from(document.querySelectorAll(".dark-zone, #contact")).some((el) => {
        const r = el.getBoundingClientRect();
        return r.top < 70 && r.bottom > 70;
      }));
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 backdrop-blur-md transition-colors duration-300 ${dark ? "bg-ink/80 text-cream" : "bg-cream/75 text-ink"}`}>
      <nav className="mx-auto flex h-[68px] max-w-[1240px] items-center justify-between gap-4 px-5">
        <a href="#top" className="font-mono text-lg font-bold tracking-tight">
          &lt;Amrah<span className="text-lime">/</span>A&gt;
        </a>
        <ul className="hidden items-center gap-7 text-[14px] font-bold uppercase tracking-wide lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className={`navlink ${active === l.href ? "active" : ""}`}>{l.label}</a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <a href="#contact" className="pbtn pbtn-dark hidden !px-3 !py-2 !text-[11px] sm:inline-flex">Hire me</a>
          <a href={`mailto:${profile.email}`} className="pbtn pbtn-light hidden !px-3 !py-2 !text-[11px] sm:inline-flex">Email</a>
          <button aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center border-2 border-current lg:hidden">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="square">{open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}</svg>
          </button>
        </div>
      </nav>
      {open && (
        <ul className="border-t-2 border-current px-5 py-3 font-bold uppercase lg:hidden">
          {links.map((l) => (
            <li key={l.href}><a onClick={() => setOpen(false)} href={l.href} className="block py-2.5">{l.label}</a></li>
          ))}
        </ul>
      )}
    </header>
  );
}
