import Icon, { hasIcon } from "./Icon";
import CopyEmail from "./CopyEmail";
import { Phone, SafariWindow } from "./Devices";
import { education, experience, profile, projects, services, toolkit } from "@/data";

type Project = (typeof projects)[number];
const shot = (p: Project) => `/shots/${p.domain}.jpg`;
const mobile = (p: Project) => `/mobile/${p.domain}.jpg`;

function Tag({ name }: { name: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-rule bg-surface px-2.5 py-1 text-xs text-ink/85">
      {hasIcon(name) && <Icon name={name} className="h-3.5 w-3.5" />}
      {name}
    </span>
  );
}

function SectionTitle({ id, children, note }: { id: string; children: React.ReactNode; note?: string }) {
  return (
    <div id={id} className="reveal mb-10 flex items-end justify-between gap-4">
      <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">{children}</h2>
      {note && <span className="font-mono text-xs text-muted">{note}</span>}
    </div>
  );
}

export function Hero() {
  const byDomain = (d: string) => projects.find((p) => p.domain === d)!;
  const [left, center, right] = [byDomain("kendimiz.az"), byDomain("avonpartner.az"), byDomain("afnrentacar.az")];
  const job = experience[0];
  return (
    <section id="top" className="mx-auto max-w-[1100px] px-5 pt-14 md:pt-20">
      <div className="grid items-center gap-12 md:grid-cols-[1.1fr_1fr]">
        <div className="hero-fade">
          <span className="inline-flex items-center gap-2 rounded-full border border-rule bg-surface px-3 py-1 text-xs text-muted">
            <span className="h-2 w-2 rounded-full bg-[#22b573]" /> Open to backend roles in Baku
          </span>
          <h1 className="mt-6 text-5xl font-semibold tracking-[-0.035em] md:text-[4.2rem] md:leading-[1.02]">
            {profile.name}
          </h1>
          <p className="mt-6 max-w-[32rem] text-lg leading-relaxed text-ink/85">
            Backend developer in Baku. I build in <b className="font-semibold text-[#ff2d20]">Laravel</b> and{" "}
            <b className="font-semibold text-[#5fa04e]">Node.js</b>: REST APIs, admin panels, online stores, and chat assistants that answer customers on Instagram and WhatsApp.
          </p>
          <p className="mt-4 max-w-[32rem] leading-relaxed text-muted">
            I spent almost two years at GlobalSoft. Below are five sites I worked on that are live right now.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-2">
            <a href={`mailto:${profile.email}`} className="rounded-full bg-[#3157f5] px-5 py-2.5 text-sm font-medium text-white transition hover:brightness-110">Email me</a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-rule bg-surface px-4 py-2.5 text-sm transition hover:border-ink/30">
              <Icon name="GitHub" mono className="h-4 w-4" /> GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-rule bg-surface px-4 py-2.5 text-sm transition hover:border-ink/30">
              <Icon name="LinkedIn" className="h-4 w-4" /> LinkedIn
            </a>
          </div>
        </div>

        <div className="relative mx-auto h-[440px] w-full max-w-[460px] md:h-[520px]" aria-hidden>
          <div className="absolute left-1/2 top-10 w-[42%] -translate-x-[95%] rotate-[-8deg]">
            <div className="fan-l"><Phone domain={left.domain} logo={left.logo} shot={mobile(left)} /></div>
          </div>
          <div className="absolute left-1/2 top-10 w-[42%] -translate-x-[5%] rotate-[8deg]">
            <div className="fan-r"><Phone domain={right.domain} logo={right.logo} shot={mobile(right)} /></div>
          </div>
          <div className="absolute left-1/2 top-0 z-10 w-[46%] -translate-x-1/2">
            <Phone domain={center.domain} logo={center.logo} shot={mobile(center)} priority />
          </div>
        </div>
      </div>

      <dl className="reveal mt-14 grid overflow-hidden rounded-2xl border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4" style={{ gap: 1 }}>
        <div className="bg-surface p-5">
          <dt className="font-mono text-[11px] uppercase text-muted">Last role</dt>
          <dd className="mt-1.5 font-medium">{job.company}</dd>
          <dd className="font-mono text-xs text-muted">{job.period}</dd>
        </div>
        <div className="bg-surface p-5">
          <dt className="font-mono text-[11px] uppercase text-muted">Studied</dt>
          <dd className="mt-1.5 font-medium">IT, ASOIU</dd>
          <dd className="font-mono text-xs text-muted">{education.period}</dd>
        </div>
        <div className="bg-surface p-5">
          <dt className="font-mono text-[11px] uppercase text-muted">Daily stack</dt>
          <dd className="mt-2.5 flex flex-wrap gap-2.5">
            {["Laravel", "PHP", "Node.js", "TypeScript", "PostgreSQL", "MySQL", "Redis"].map((n) => (
              <span key={n} title={n}><Icon name={n} className="h-5 w-5" /></span>
            ))}
          </dd>
        </div>
        <div className="bg-surface p-5">
          <dt className="font-mono text-[11px] uppercase text-muted">Looking for</dt>
          <dd className="mt-1.5 leading-snug">Backend roles and freelance API work</dd>
        </div>
      </dl>
    </section>
  );
}

function ProjectText({ p }: { p: Project }) {
  return (
    <div className="p-6">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-xl font-semibold tracking-tight">{p.name}</h3>
        <span className="font-mono text-xs text-muted">{p.kind}</span>
      </div>
      <p className="mt-2 leading-relaxed text-ink/75">{p.text}</p>
      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        {p.tags.map((t) => <Tag key={t} name={t} />)}
        <span className="ml-auto text-sm text-link group-hover:underline">{p.domain} ↗</span>
      </div>
    </div>
  );
}

export function Work() {
  const [main, ...rest] = projects;
  return (
    <section className="mx-auto max-w-[1100px] px-5 py-24">
      <SectionTitle id="work" note={`${projects.length} live sites`}>Work</SectionTitle>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <a href={main.url} target="_blank" rel="noreferrer" className="reveal group overflow-hidden rounded-3xl border border-rule bg-surface md:col-span-2" style={{ "--c": main.color } as React.CSSProperties}>
          <div className="tint relative h-[340px] overflow-hidden sm:h-[420px]">
            <div className="rise absolute left-[6%] top-10 w-[78%] sm:w-[70%]">
              <SafariWindow domain={main.domain} logo={main.logo} shot={shot(main)} className="transition duration-500 group-hover:-translate-y-2" />
            </div>
            <div className="rise absolute right-[5%] top-16 w-[30%] max-w-[210px] sm:w-[24%]">
              <Phone domain={main.domain} logo={main.logo} shot={mobile(main)} className="transition duration-500 group-hover:-translate-y-3" />
            </div>
          </div>
          <ProjectText p={main} />
        </a>
        {rest.map((p) => (
          <a key={p.domain} href={p.url} target="_blank" rel="noreferrer" className="reveal group overflow-hidden rounded-3xl border border-rule bg-surface" style={{ "--c": p.color } as React.CSSProperties}>
            <div className="tint relative h-[340px] overflow-hidden sm:h-[420px]">
              <div className="rise absolute left-1/2 top-10 w-[58%] max-w-[230px] -translate-x-1/2">
                <Phone domain={p.domain} logo={p.logo} shot={mobile(p)} className="transition duration-500 group-hover:-translate-y-3" />
              </div>
            </div>
            <ProjectText p={p} />
          </a>
        ))}
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section className="mx-auto max-w-[1100px] px-5 py-16">
      <SectionTitle id="experience">Experience</SectionTitle>
      <div className="space-y-5">
        {experience.map((e) => (
          <div key={e.company} className="reveal grid gap-3 rounded-3xl border border-rule bg-surface p-7 md:grid-cols-[200px_1fr] md:p-9">
            <p className="font-mono text-xs text-muted md:pt-1.5">{e.period}</p>
            <div>
              <h3 className="text-xl font-semibold tracking-tight">{e.role}, {e.company}</h3>
              <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-ink/80 marker:text-coral">
                {e.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </div>
          </div>
        ))}
        <div className="reveal grid gap-3 rounded-3xl border border-rule bg-surface p-7 md:grid-cols-[200px_1fr] md:p-9">
          <p className="font-mono text-xs text-muted md:pt-1.5">{education.period}</p>
          <div>
            <h3 className="text-xl font-semibold tracking-tight">{education.degree}</h3>
            <p className="mt-1 text-ink/80">{education.school}</p>
            <p className="mt-3 text-sm text-muted">{education.cert}. Languages: {education.languages}.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

const SERVICE_COLORS = ["#3157f5", "#f2603d", "#22b573", "#e3a21a"];

export function Services() {
  return (
    <section className="mx-auto max-w-[1100px] px-5 py-16">
      <SectionTitle id="services">What I can do for you</SectionTitle>
      <div className="grid gap-5 sm:grid-cols-2">
        {services.map((s, i) => (
          <div key={s.title} className="reveal tint rounded-3xl p-7" style={{ "--c": SERVICE_COLORS[i] } as React.CSSProperties}>
            <div className="flex gap-2">
              {s.stack.map((n) => (
                <span key={n} className="grid h-10 w-10 place-items-center rounded-xl bg-surface shadow-sm"><Icon name={n} className="h-5 w-5" /></span>
              ))}
            </div>
            <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
            <p className="mt-2 leading-relaxed text-ink/75">{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Stack() {
  return (
    <section className="mx-auto max-w-[1100px] px-5 py-16">
      <SectionTitle id="stack">Stack</SectionTitle>
      <div className="reveal divide-y divide-rule rounded-3xl border border-rule bg-surface">
        {toolkit.map((g) => (
          <div key={g.title} className="grid gap-3 p-5 md:grid-cols-[200px_1fr] md:px-8">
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
    <section className="mx-auto max-w-[1100px] px-5 py-16">
      <div id="contact" className="reveal tint rounded-3xl p-8 md:p-14" style={{ "--c": "#3157f5" } as React.CSSProperties}>
        <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">Write to me</h2>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink/80">
          Email is the fastest way to reach me, for a job offer or a project.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-2">
          <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 rounded-full bg-surface px-4 py-2.5 font-mono text-sm shadow-sm transition hover:shadow-md">
            <Icon name="Gmail" className="h-4 w-4" />{profile.email}
          </a>
          <CopyEmail email={profile.email} />
        </div>
        <div className="mt-6 flex flex-wrap gap-5 text-sm">
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-ink/80 hover:text-ink">
            <Icon name="LinkedIn" className="h-4 w-4" /> linkedin.com/in/emrah-aliyev
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-ink/80 hover:text-ink">
            <Icon name="GitHub" mono className="h-4 w-4" /> github.com/{profile.githubHandle}
          </a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="mx-auto mt-6 flex max-w-[1100px] flex-wrap justify-between gap-2 border-t border-rule px-5 py-8 font-mono text-xs text-muted">
      <span>© 2026 {profile.name}</span>
      <a href="https://github.com/Emrah2121/portfolio" target="_blank" rel="noreferrer" className="hover:text-ink">Source on GitHub</a>
    </footer>
  );
}
