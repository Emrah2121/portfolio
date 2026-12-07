import Image from "next/image";
import Icon, { hasIcon } from "./Icon";
import CopyEmail from "./CopyEmail";
import { education, experience, profile, projects, services, toolkit } from "@/data";

function Tag({ name }: { name: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-rule bg-white px-2 py-1 text-xs text-ink/80">
      {hasIcon(name) && <Icon name={name} className="h-3.5 w-3.5" />}
      {name}
    </span>
  );
}

function SectionTitle({ id, children, note }: { id: string; children: React.ReactNode; note?: string }) {
  return (
    <div id={id} className="mb-8 flex items-baseline justify-between gap-4 border-b border-rule pb-3">
      <h2 className="text-xl font-semibold tracking-tight">{children}</h2>
      {note && <span className="font-mono text-xs text-muted">{note}</span>}
    </div>
  );
}

function Browser({ domain, logo, shot, priority = false }: { domain: string; logo: string; shot: string; priority?: boolean }) {
  return (
    <div className="overflow-hidden rounded-lg border border-rule bg-white">
      <div className="flex items-center gap-3 border-b border-rule bg-[#f1f1ee] px-3 py-2">
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#d9d9d5]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#d9d9d5]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#d9d9d5]" />
        </span>
        <span className="flex min-w-0 items-center gap-2 rounded bg-white px-2.5 py-1 font-mono text-[11px] text-muted">
          <Image src={logo} alt="" width={14} height={14} className="h-3.5 w-3.5 rounded-sm object-contain" unoptimized />
          <span className="truncate">{domain}</span>
        </span>
      </div>
      <Image src={shot} alt={`Screenshot of ${domain}`} width={1440} height={900} priority={priority} sizes="(min-width: 1100px) 1060px, 100vw" className="block h-auto w-full" />
    </div>
  );
}

export function Hero() {
  const [current, previous] = experience;
  return (
    <section id="top" className="mx-auto grid max-w-[1100px] gap-12 px-5 pb-16 pt-16 md:grid-cols-[1fr_300px] md:pt-24">
      <div>
        <p className="font-mono text-xs text-muted">{profile.location} · {profile.role}</p>
        <h1 className="mt-4 text-5xl font-semibold tracking-[-0.03em] md:text-6xl">{profile.name}</h1>
        <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-ink/85">
          I build back ends in Laravel and Node.js. Right now I&apos;m building{" "}
          <a href="https://visionchat.online" target="_blank" rel="noreferrer" className="text-link underline">Vision Chat</a>, an AI assistant that answers
          Instagram and WhatsApp messages for shops in Baku.
        </p>
        <p className="mt-4 max-w-[34rem] leading-relaxed text-muted">
          Before that I spent almost two years at GlobalSoft shipping Laravel stores, CRMs and company sites, some of which are below.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-2">
          <a href={`mailto:${profile.email}`} className="rounded-md bg-ink px-4 py-2 text-sm font-medium text-white hover:bg-black">Email me</a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-md border border-rule bg-white px-4 py-2 text-sm hover:border-ink/30">
            <Icon name="GitHub" className="h-4 w-4" /> GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-md border border-rule bg-white px-4 py-2 text-sm hover:border-ink/30">
            <Icon name="LinkedIn" className="h-4 w-4" /> LinkedIn
          </a>
        </div>
      </div>

      <aside className="self-end rounded-lg border border-rule bg-white text-sm">
        <dl>
          <div className="border-b border-rule p-4">
            <dt className="font-mono text-[11px] uppercase text-muted">Now</dt>
            <dd className="mt-1.5 flex items-center gap-2 font-medium">
              <Image src="/logos/visionchat.online.png" alt="" width={18} height={18} className="rounded" unoptimized />
              {current.company}
              <span className="ml-auto font-mono text-[11px] font-normal text-muted">{current.period}</span>
            </dd>
          </div>
          <div className="border-b border-rule p-4">
            <dt className="font-mono text-[11px] uppercase text-muted">Before</dt>
            <dd className="mt-1.5 flex items-center gap-2 font-medium">
              {previous.company}
              <span className="ml-auto font-mono text-[11px] font-normal text-muted">{previous.period}</span>
            </dd>
          </div>
          <div className="border-b border-rule p-4">
            <dt className="font-mono text-[11px] uppercase text-muted">Daily stack</dt>
            <dd className="mt-2.5 flex flex-wrap gap-3">
              {["Laravel", "PHP", "Node.js", "TypeScript", "PostgreSQL", "MySQL", "Redis", "React"].map((n) => (
                <span key={n} title={n}><Icon name={n} className="h-5 w-5" /></span>
              ))}
            </dd>
          </div>
          <div className="p-4">
            <dt className="font-mono text-[11px] uppercase text-muted">Looking for</dt>
            <dd className="mt-1.5 leading-snug">Backend roles in Baku and freelance API or AI work</dd>
          </div>
        </dl>
      </aside>
    </section>
  );
}

export function Work() {
  const [main, ...rest] = projects;
  return (
    <section className="mx-auto max-w-[1100px] px-5 py-14">
      <SectionTitle id="work" note={`${projects.length} live sites`}>Work</SectionTitle>
      <article className="grid gap-8 md:grid-cols-[1.6fr_1fr] md:items-start">
        <a href={main.url} target="_blank" rel="noreferrer" className="block transition hover:opacity-95">
          <Browser domain={main.domain} logo={main.logo} shot={`/shots/${main.domain}.jpg`} priority />
        </a>
        <div>
          <p className="font-mono text-xs text-muted">{main.kind}</p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight">{main.name}</h3>
          <p className="mt-3 leading-relaxed text-ink/80">{main.text}</p>
          <div className="mt-5 flex flex-wrap gap-1.5">{main.tags.map((t) => <Tag key={t} name={t} />)}</div>
          <a href={main.url} target="_blank" rel="noreferrer" className="mt-6 inline-block text-sm text-link underline">{main.domain}</a>
        </div>
      </article>

      <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2">
        {rest.map((p) => (
          <article key={p.domain}>
            <a href={p.url} target="_blank" rel="noreferrer" className="block transition hover:opacity-95">
              <Browser domain={p.domain} logo={p.logo} shot={`/shots/${p.domain}.jpg`} />
            </a>
            <div className="mt-4 flex items-baseline justify-between gap-3">
              <h3 className="text-lg font-semibold tracking-tight">{p.name}</h3>
              <span className="font-mono text-xs text-muted">{p.kind}</span>
            </div>
            <p className="mt-1.5 leading-relaxed text-ink/75">{p.text}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">{p.tags.map((t) => <Tag key={t} name={t} />)}</div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section className="mx-auto max-w-[1100px] px-5 py-14">
      <SectionTitle id="experience">Experience</SectionTitle>
      <div className="space-y-12">
        {experience.map((e) => (
          <div key={e.company} className="grid gap-3 md:grid-cols-[200px_1fr]">
            <p className="font-mono text-xs text-muted md:pt-1.5">{e.period}</p>
            <div>
              <h3 className="text-lg font-semibold tracking-tight">
                {e.role},{" "}
                {e.link ? <a href={e.link} target="_blank" rel="noreferrer" className="text-link underline">{e.company}</a> : e.company}
              </h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-ink/80 marker:text-ink/30">
                {e.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </div>
          </div>
        ))}
        <div className="grid gap-3 md:grid-cols-[200px_1fr]">
          <p className="font-mono text-xs text-muted md:pt-1.5">{education.period}</p>
          <div>
            <h3 className="text-lg font-semibold tracking-tight">{education.degree}</h3>
            <p className="mt-1 text-ink/80">{education.school}</p>
            <p className="mt-3 text-sm text-muted">{education.cert}. Languages: {education.languages}.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section className="mx-auto max-w-[1100px] px-5 py-14">
      <SectionTitle id="services">What I can do for you</SectionTitle>
      <div className="grid overflow-hidden rounded-lg border border-rule bg-rule sm:grid-cols-2 [&>*]:bg-white" style={{ gap: 1 }}>
        {services.map((s) => (
          <div key={s.title} className="p-6">
            <div className="flex gap-2">{s.stack.map((n) => <Icon key={n} name={n} className="h-5 w-5" />)}</div>
            <h3 className="mt-4 font-semibold">{s.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ink/75">{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Stack() {
  return (
    <section className="mx-auto max-w-[1100px] px-5 py-14">
      <SectionTitle id="stack">Stack</SectionTitle>
      <div className="space-y-5">
        {toolkit.map((g) => (
          <div key={g.title} className="grid gap-2 md:grid-cols-[200px_1fr]">
            <p className="font-mono text-xs text-muted md:pt-1.5">{g.title}</p>
            <div className="flex flex-wrap gap-1.5">{g.items.map((t) => <Tag key={t} name={t} />)}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section className="mx-auto max-w-[1100px] px-5 py-14">
      <SectionTitle id="contact">Contact</SectionTitle>
      <p className="max-w-xl text-lg leading-relaxed text-ink/85">
        Email is the fastest way to reach me, for a job offer or a project.
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 rounded-md border border-rule bg-white px-3 py-2 font-mono text-sm hover:border-ink/30">
          <Icon name="Gmail" className="h-4 w-4" />{profile.email}
        </a>
        <CopyEmail email={profile.email} />
      </div>
      <div className="mt-4 flex flex-wrap gap-4 text-sm">
        <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-ink/80 hover:text-ink">
          <Icon name="LinkedIn" className="h-4 w-4" /> linkedin.com/in/emrah-aliyev
        </a>
        <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-ink/80 hover:text-ink">
          <Icon name="GitHub" className="h-4 w-4" /> github.com/{profile.githubHandle}
        </a>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="mx-auto mt-10 flex max-w-[1100px] flex-wrap justify-between gap-2 border-t border-rule px-5 py-8 font-mono text-xs text-muted">
      <span>© 2026 {profile.name}</span>
      <a href="https://github.com/Emrah2121/portfolio" target="_blank" rel="noreferrer" className="hover:text-ink">Source on GitHub</a>
    </footer>
  );
}
