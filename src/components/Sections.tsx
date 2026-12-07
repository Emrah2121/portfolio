import Image from "next/image";
import Icon, { hasIcon } from "./Icon";
import CopyEmail from "./CopyEmail";
import { Laptop, SafariWindow } from "./Devices";
import LaravelScreen from "./LaravelScreen";
import { education, experience, profile, projects, services, toolkit } from "@/data";

type Project = (typeof projects)[number];
const shot = (p: Project) => `/shots/${p.domain}.jpg`;
const toolCount = toolkit.reduce((n, g) => n + g.items.length, 0);

function Tag({ name }: { name: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-rule bg-surface px-2.5 py-1 text-xs font-medium text-ink/85">
      {hasIcon(name) && <Icon name={name} className="h-3.5 w-3.5" />}
      {name}
    </span>
  );
}

function Heading({ id, title, text, center = false }: { id?: string; title: string; text?: string; center?: boolean }) {
  return (
    <div id={id} className={`reveal mb-12 ${center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}`}>
      <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">{title}</h2>
      {text && <p className="mt-4 text-lg leading-relaxed text-muted">{text}</p>}
    </div>
  );
}

const Arrow = () => (
  <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 10h12M11 5l5 5-5 5" /></svg>
);

export function Hero() {
  const stats = [
    { value: "1.5+ Y.", label: "Experience" },
    { value: `${projects.length}`, label: "Live sites" },
    { value: `${Math.floor(toolCount / 5) * 5}+`, label: "Tools in my stack" },
  ];
  return (
    <section id="top" className="relative">
      <div className="mx-auto grid max-w-[1140px] items-center gap-14 px-5 pb-20 pt-16 lg:grid-cols-[1fr_1.05fr] lg:pt-24">
        <div>
          <h1 className="text-5xl font-semibold leading-[1.08] tracking-tight md:text-6xl">
            Hello, I&apos;m<br />{profile.name}
          </h1>
          <p className="mt-6 max-w-[30rem] text-lg leading-relaxed text-muted">
            Backend developer based in Baku. I build Laravel and Node.js back ends: REST APIs, admin panels, online stores, and chat assistants that answer customers on Instagram and WhatsApp.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="btn btn-brand">Say Hello!</a>
            <a href="#work" className="btn btn-line">My projects <Arrow /></a>
          </div>
          <dl className="mt-14 grid max-w-[30rem] grid-cols-3 gap-3">
            {stats.map((s) => (
              <div key={s.label} className="rounded-md bg-soft px-3 py-4 text-center">
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-2xl font-semibold md:text-3xl">{s.value}</dd>
                <dd className="mt-1 text-xs text-muted md:text-sm">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="float">
          <Laptop><LaravelScreen /></Laptop>
        </div>
      </div>
    </section>
  );
}

export function About() {
  const tiles = ["Laravel", "PHP", "Node.js", "TypeScript", "PostgreSQL", "MySQL", "Redis", "Docker", "React", "Next.js", "Tailwind CSS", "Git"];
  return (
    <section id="about" className="mx-auto max-w-[1140px] px-5 py-24">
      <div className="grid items-center gap-16 lg:grid-cols-2">
        <div className="reveal from-left relative mx-auto w-full max-w-[460px]">
          <div className="grid grid-cols-4 gap-3 rounded-2xl bg-soft p-6">
            {tiles.map((t) => (
              <div key={t} title={t} className="grid aspect-square place-items-center rounded-xl bg-surface shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <Icon name={t} className="h-8 w-8" />
              </div>
            ))}
          </div>
          <div className="absolute -bottom-6 left-1/2 flex -translate-x-1/2 gap-1 rounded-md bg-surface p-1.5 shadow-lg ring-1 ring-rule">
            {[
              { n: "GitHub", href: profile.github },
              { n: "LinkedIn", href: profile.linkedin },
              { n: "Gmail", href: `mailto:${profile.email}` },
            ].map((s) => (
              <a key={s.n} href={s.href} target="_blank" rel="noreferrer" aria-label={s.n} className="grid h-10 w-10 place-items-center rounded-md text-brand transition hover:bg-soft">
                <Icon name={s.n} mono={s.n === "GitHub"} className="h-[18px] w-[18px]" />
              </a>
            ))}
          </div>
        </div>
        <div className="reveal from-right">
          <h2 className="text-4xl font-semibold leading-tight tracking-tight md:text-5xl">A backend developer who starts with the business logic</h2>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            I have 1.5+ years of commercial experience with Laravel and REST APIs. Before I write code I work out how the business actually runs, then design the database and the API around it.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            I&apos;m strongest in SQL schema design and query tuning, LLM integration (RAG, prompt caching) and third-party APIs such as Meta&apos;s Instagram and WhatsApp platforms.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#work" className="btn btn-brand">My projects</a>
            <a href={`mailto:${profile.email}`} className="btn btn-line">Email me <Arrow /></a>
          </div>
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  { title: "Understand", text: "I learn how the business runs: who uses the system, what they need from it, and where the money and the data move.", icon: <><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></> },
  { title: "Design", text: "I model the database first, then the API around it, with auth and roles decided up front.", icon: <><ellipse cx="12" cy="6" rx="7.5" ry="2.8" /><path d="M4.5 6v12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V6M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8" /></> },
  { title: "Build", text: "Laravel or Node.js, tested in Postman and Vitest, reviewed in Git before it goes anywhere.", icon: <path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16" /> },
  { title: "Launch", text: "Docker, nginx and a Linux server, with caching and queues where the load needs them.", icon: <path d="M5 19c1-3 2.5-5 5-6.5M14.5 4.5c3-.8 5-.5 5-.5s.3 2-.5 5c-1 3.8-4.5 6.5-7.5 8l-4.5-4.5c1.5-3 4.2-6.5 7.5-8ZM15 9a1 1 0 1 0 0-.01" /> },
];

export function Process() {
  return (
    <section id="process" className="bg-surface/60 py-24 dark:bg-transparent">
      <div className="mx-auto grid max-w-[1140px] gap-14 px-5 lg:grid-cols-[1fr_1.3fr] lg:items-center">
        <div className="reveal from-left">
          <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">Work process</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Every project goes the same way: the business logic first, then the data, then the code.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            That order keeps the API stable when the front end changes, and keeps the database fast when the data grows.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {STEPS.map((s, i) => (
            <div key={s.title} style={{ "--d": `${i * 0.08}s` } as React.CSSProperties} className={`reveal ${i % 2 ? "from-right" : "from-left"} rounded-xl border border-rule bg-surface p-7 shadow-[0_10px_30px_-18px_rgba(40,20,80,.25)] ${i % 2 ? "sm:translate-y-10" : ""}`}>
              <span className="grid h-12 w-12 place-items-center rounded-lg bg-soft text-brand">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">{s.icon}</svg>
              </span>
              <h3 className="mt-6 text-lg font-semibold">{i + 1}. {s.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ p, wide = false, from = "" }: { p: Project; wide?: boolean; from?: string }) {
  return (
    <article
      className={`reveal ${from} group overflow-hidden rounded-xl border border-rule bg-surface shadow-[0_10px_30px_-20px_rgba(40,20,80,.25)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_rgba(40,20,80,.35)] ${wide ? "md:col-span-2 md:grid md:grid-cols-[1.55fr_1fr] md:items-center" : ""}`}
      style={{ "--c": p.color } as React.CSSProperties}
    >
      <div className={`tint ${wide ? "p-6 md:p-10" : "p-5 sm:p-7"}`}>
        <div className="rise">
          <SafariWindow domain={p.domain} logo={p.logo} shot={shot(p)} priority={wide} />
        </div>
      </div>
      <div className={wide ? "p-7 md:p-10" : "p-7"}>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">{p.kind}</p>
        <h3 className="mt-2 text-2xl font-semibold tracking-tight">{p.name}</h3>
        <p className="mt-3 leading-relaxed text-muted">{p.text}</p>
        <div className="mt-5 flex flex-wrap gap-1.5">{p.tags.map((t) => <Tag key={t} name={t} />)}</div>
        <a href={p.url} target="_blank" rel="noreferrer" className="btn btn-line mt-6">Visit site <Arrow /></a>
      </div>
    </article>
  );
}

export function Work() {
  const [main, ...rest] = projects;
  return (
    <section className="mx-auto max-w-[1140px] px-5 py-24">
      <Heading id="work" center title="Portfolio" text="Sites I built or worked on that are live right now. Click any of them to open it." />
      <div className="grid gap-7 md:grid-cols-2">
        <ProjectCard p={main} wide from="zoom" />
        {rest.map((p, i) => {
          const lastAlone = i === rest.length - 1 && rest.length % 2 === 1;
          return <ProjectCard key={p.domain} p={p} wide={lastAlone} from={lastAlone ? "" : i % 2 ? "from-right" : "from-left"} />;
        })}
      </div>
    </section>
  );
}

const SOCIALS = [
  { n: "LinkedIn", href: profile.linkedin, side: "left", top: "12%", dur: "6s", delay: "0s" },
  { n: "GitHub", href: profile.github, side: "left", top: "55%", dur: "7.5s", delay: "-4s" },
  { n: "Gmail", href: `mailto:${profile.email}`, side: "right", top: "8%", dur: "7s", delay: "-2s" },
  { n: "Instagram", href: "https://www.instagram.com/visionchat.online/", side: "right", top: "42%", dur: "8.5s", delay: "-6s" },
  { n: "Vision Chat", href: "https://visionchat.online", side: "right", top: "72%", dur: "5.5s", delay: "-3s" },
];

function SocialIcon({ n, className }: { n: string; className: string }) {
  if (n === "Vision Chat") return <Image src="/logos/visionchat.online.png" alt="" width={32} height={32} className={`${className} rounded-md`} unoptimized />;
  return <Icon name={n} mono={n === "GitHub"} className={`${className} ${n === "GitHub" ? "text-[#181717]" : ""}`} />;
}

const WORDS = ["your API", "your online store", "your chatbot", "the job"];

export function CallToAction() {
  return (
    <section className="cta relative overflow-hidden bg-band py-28 text-white md:py-36">
      <div aria-hidden className="checker absolute inset-0" />
      <div aria-hidden className="absolute left-1/2 top-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(59,130,246,.35),rgba(34,197,94,.12),transparent)] blur-2xl" />

      {SOCIALS.map((s) => (
        <a
          key={s.n}
          href={s.href}
          target="_blank"
          rel="noreferrer"
          aria-label={s.n}
          className={`bob absolute z-10 hidden h-16 w-16 place-items-center rounded-2xl bg-white shadow-[0_18px_40px_-12px_rgba(0,0,0,.6)] ring-1 ring-white/20 transition hover:scale-110 md:grid ${s.side === "left" ? "left-[6%]" : "right-[6%]"}`}
          style={{ top: s.top, animationDuration: s.dur, animationDelay: s.delay }}
        >
          <SocialIcon n={s.n} className="h-8 w-8" />
        </a>
      ))}

      <div className="reveal zoom relative z-10 mx-auto max-w-3xl px-5 text-center">
        <h2 className="text-4xl font-extrabold leading-[1.1] tracking-tight md:text-6xl">
          Have a project
          <br />
          or a job offer?
        </h2>
        <p className="mt-5 text-2xl font-bold md:text-4xl">
          Let&apos;s talk about{" "}
          <span className="rotator inline-grid h-[1.25em] overflow-hidden align-bottom">
            {WORDS.map((w, i) => (
              <span key={w} style={{ animationDelay: `${i * 2.5}s` }} className="bg-gradient-to-r from-[#60a5fa] to-[#4ade80] bg-clip-text text-transparent">{w}</span>
            ))}
          </span>
        </p>
        <p className="mx-auto mt-6 max-w-lg text-lg text-white/65">
          Open to backend roles in Baku and freelance work on APIs and chat assistants.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a href={`mailto:${profile.email}`} className="btn !rounded-full bg-white px-7 py-3.5 text-base font-bold text-[#121527] hover:scale-105">Let&apos;s work together <Arrow /></a>
        </div>
        <div className="mt-8 flex justify-center gap-3 md:hidden">
          {SOCIALS.map((s) => (
            <a key={s.n} href={s.href} target="_blank" rel="noreferrer" aria-label={s.n} className="grid h-11 w-11 place-items-center rounded-xl bg-white">
              <SocialIcon n={s.n} className="h-5 w-5" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section className="mx-auto max-w-[1140px] px-5 py-24">
      <Heading id="experience" title="Experience" text="Where I've worked and studied." />
      <div className="space-y-6">
        {experience.map((e) => (
          <div key={e.company} className="reveal from-left grid gap-6 rounded-xl border border-rule bg-surface p-7 md:grid-cols-[240px_1fr] md:p-10">
            <div>
              <span className="inline-block rounded-md bg-soft px-3 py-1 text-sm font-medium text-brand">{e.period}</span>
              <p className="mt-4 text-xl font-semibold">{e.company}</p>
              <p className="text-muted">{e.role}</p>
            </div>
            <ul className="space-y-3 leading-relaxed text-muted">
              {e.points.map((pt) => (
                <li key={pt} className="flex gap-3"><span className="mt-2.5 h-1.5 w-1.5 flex-none rounded-full bg-brand" />{pt}</li>
              ))}
            </ul>
          </div>
        ))}
        <div className="reveal from-right grid gap-6 rounded-xl border border-rule bg-surface p-7 md:grid-cols-[240px_1fr] md:p-10">
          <div>
            <span className="inline-block rounded-md bg-soft px-3 py-1 text-sm font-medium text-brand">{education.period}</span>
            <p className="mt-4 text-xl font-semibold">Education</p>
          </div>
          <div className="leading-relaxed text-muted">
            <p className="font-medium text-ink">{education.degree}</p>
            <p>{education.school}</p>
            <p className="mt-3">{education.cert}.</p>
            <p>Languages: {education.languages}.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-[1140px] px-5 py-24">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.5fr]">
        <div className="reveal">
          <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">What I do?</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Back ends, APIs and integrations for businesses that sell online or talk to customers in DMs.
          </p>
          <a href="#contact" className="btn btn-brand mt-8">Say Hello!</a>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {services.map((s, i) => (
            <div key={s.title} style={{ "--d": `${i * 0.08}s` } as React.CSSProperties} className={`reveal ${i % 2 ? "from-right" : "from-left"} rounded-xl border border-rule bg-surface p-7 transition hover:border-brand/40`}>
              <div className="flex gap-2">
                {s.stack.map((n) => (
                  <span key={n} className="grid h-11 w-11 place-items-center rounded-lg bg-soft"><Icon name={n} className="h-5 w-5" /></span>
                ))}
              </div>
              <h3 className="mt-6 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Stack() {
  return (
    <section id="stack" className="mx-auto max-w-[1140px] px-5 pb-24">
      <div className="reveal rounded-xl border border-rule bg-surface p-7 md:p-10">
        <h2 className="text-2xl font-semibold tracking-tight">Tools I use</h2>
        <div className="mt-6 divide-y divide-rule">
          {toolkit.map((g) => (
            <div key={g.title} className="grid gap-3 py-4 md:grid-cols-[180px_1fr]">
              <p className="pt-1 text-sm font-semibold text-muted">{g.title}</p>
              <div className="flex flex-wrap gap-1.5">{g.items.map((t) => <Tag key={t} name={t} />)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer id="contact" className="bg-band text-white">
      <div className="mx-auto grid max-w-[1140px] gap-10 px-5 py-16 md:grid-cols-[1.3fr_1fr]">
        <div>
          <a href="#top" className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-brand text-sm font-bold">A</span>
            <span className="text-lg font-bold">{profile.name}</span>
          </a>
          <p className="mt-4 max-w-sm leading-relaxed text-white/65">Backend developer in {profile.location}. Email is the fastest way to reach me.</p>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 rounded-md bg-white/10 px-4 py-2.5 text-sm font-medium transition hover:bg-white/15">
              <Icon name="Gmail" className="h-4 w-4" />{profile.email}
            </a>
            <CopyEmail email={profile.email} />
          </div>
        </div>
        <div className="flex flex-col gap-3 md:items-end">
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-white/80 hover:text-white">
            <Icon name="LinkedIn" className="h-5 w-5" /> linkedin.com/in/amrah-aliyev
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-white/80 hover:text-white">
            <Icon name="GitHub" mono className="h-5 w-5" /> github.com/{profile.githubHandle}
          </a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1140px] flex-wrap justify-between gap-2 px-5 py-6 text-sm text-white/50">
          <span>© 2026 {profile.name}</span>
          <a href="https://github.com/Emrah2121/portfolio" target="_blank" rel="noreferrer" className="hover:text-white">Source on GitHub</a>
        </div>
      </div>
    </footer>
  );
}
