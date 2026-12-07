import Reveal from "./Reveal";
import { education, experience, profile, projects, services, stats, toolkit } from "@/data";

function Heading({ eyebrow, children, id }: { eyebrow: string; children: React.ReactNode; id?: string }) {
  return (
    <Reveal>
      <p id={id} className="eyebrow mb-4">{eyebrow}</p>
      <h2 className="font-display text-4xl font-bold leading-[1.08] tracking-tight md:text-[3.4rem]">{children}</h2>
    </Reveal>
  );
}

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
      <Heading eyebrow="About">
        Engineering back ends that <span className="text-grad">businesses run on.</span>
      </Heading>
      <div className="mt-14 grid gap-5 lg:grid-cols-[1.35fr_1fr]">
        <Reveal className="glass rounded-3xl p-8 md:p-10">
          <p className="eyebrow mb-4">Who I am</p>
          <h3 className="font-display text-2xl font-semibold md:text-3xl">{profile.name} · {profile.location}</h3>
          <p className="mt-5 text-base leading-relaxed text-white/70 md:text-lg">
            I&apos;m a backend developer with <b className="text-white">1.5+ years</b> of commercial experience building <b className="text-white">Laravel</b> back ends and RESTful APIs, and the founder-developer of <b className="text-white">Vision Chat</b> — a production multi-tenant AI assistant SaaS on Node.js, TypeScript and PostgreSQL.
          </p>
          <p className="mt-4 leading-relaxed text-white/55">
            I start every task by understanding its business logic, then design the database and API around it. Strong in SQL schema design and query optimization, LLM integration (RAG, prompt caching) and third-party APIs such as Meta&apos;s Instagram and WhatsApp platforms. I work AI-first with agentic coding tools and ship to production.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="bg-grad rounded-full px-5 py-2.5 text-sm font-semibold text-white">Start a project →</a>
            <a href="#work" className="glass rounded-full px-5 py-2.5 text-sm font-semibold text-white/85">See past work</a>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 gap-5">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="glass flex flex-col justify-between rounded-3xl p-6 md:p-7">
              <span className="font-display text-4xl font-bold md:text-5xl">{s.value}</span>
              <span className="mt-6 text-sm leading-snug text-white/55">{s.label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Toolkit() {
  const all = toolkit.flatMap((g) => g.items);
  return (
    <section className="py-10 md:py-16">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal><p className="eyebrow mb-8">My toolkit</p></Reveal>
      </div>
      <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <div className="marquee flex w-max gap-3">
          {[...all, ...all].map((t, i) => (
            <span key={i} className="glass whitespace-nowrap rounded-full px-5 py-2.5 text-sm text-white/75">{t}</span>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-12 grid max-w-6xl gap-4 px-5 sm:grid-cols-2 md:px-8 lg:grid-cols-3">
        {toolkit.map((g, i) => (
          <Reveal key={g.title} delay={(i % 3) * 0.07} className="glass rounded-2xl p-6">
            <h3 className="font-display text-lg font-semibold">{g.title}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {g.items.map((t) => (
                <span key={t} className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 text-xs text-white/65">{t}</span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const ICONS: Record<string, React.ReactNode> = {
  api: <path d="M4 7h16M4 12h10M4 17h16M18 10l3 2-3 2" />,
  ai: <><circle cx="12" cy="12" r="3.2" /><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l2.8 2.8M16.2 16.2 19 19M5 19l2.8-2.8M16.2 7.8 19 5" /></>,
  web: <><rect x="3" y="4" width="18" height="16" rx="2.5" /><path d="M3 9h18M7 6.5h.01M10 6.5h.01" /></>,
  db: <><ellipse cx="12" cy="6" rx="8" ry="3" /><path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" /></>,
};
const TINTS = [
  "from-violet-700/40 via-fuchsia-800/25 to-indigo-900/30",
  "from-fuchsia-700/40 via-pink-800/25 to-violet-900/30",
  "from-indigo-700/40 via-violet-800/25 to-fuchsia-900/30",
  "from-pink-700/35 via-violet-800/25 to-indigo-900/30",
];

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
      <Heading eyebrow="Services">
        What I can build for you, <span className="text-grad">end-to-end.</span>
      </Heading>
      <div className="mt-14 space-y-6">
        {services.map((s, i) => (
          <div key={s.title} className="sticky" style={{ top: 96 + i * 22 }}>
            <div className={`relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-[#0f0d1a] bg-gradient-to-br ${TINTS[i]} p-8 shadow-2xl shadow-black/50 md:min-h-[360px] md:p-12`}>
              <span className="pointer-events-none absolute -right-4 -top-8 font-display text-[9rem] font-bold leading-none text-white/[0.05] md:text-[13rem]">0{i + 1}</span>
              <div className="relative grid gap-10 md:grid-cols-[1.3fr_1fr]">
                <div>
                  <span className="rounded-full border border-white/15 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.25em] text-white/60">Service 0{i + 1} / 0{services.length}</span>
                  <h3 className="mt-6 font-display text-3xl font-bold tracking-tight md:text-5xl">{s.title}</h3>
                  <p className="mt-5 max-w-lg leading-relaxed text-white/70">{s.text}</p>
                  <a href="#contact" className="mt-9 inline-flex items-center gap-3 text-sm font-semibold">
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-white text-black">↗</span>
                    Start this project
                  </a>
                </div>
                <div className="flex flex-col justify-between gap-8">
                  <span className="glass grid h-14 w-14 place-items-center rounded-2xl md:self-end">
                    <svg viewBox="0 0 24 24" className="h-7 w-7 fill-none stroke-fuchsia-300" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">{ICONS[s.icon]}</svg>
                  </span>
                  <div>
                    <p className="eyebrow mb-3">What&apos;s included</p>
                    <ul className="space-y-2.5">
                      {s.included.map((x) => (
                        <li key={x} className="flex items-center gap-3 text-white/80"><span className="h-1.5 w-1.5 rounded-full bg-fuchsia-400" />{x}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
      <Heading eyebrow="Experience">
        Where I&apos;ve <span className="text-grad">shipped.</span>
      </Heading>
      <div className="relative mt-14 space-y-6 border-l border-white/10 pl-6 md:pl-10">
        {experience.map((e, i) => (
          <Reveal key={e.company} delay={i * 0.08} className="relative">
            <span className="bg-grad absolute -left-[31px] top-8 h-3.5 w-3.5 rounded-full ring-4 ring-[#07060d] md:-left-[47px]" />
            <div className="glass rounded-3xl p-7 md:p-9">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <div>
                  <h3 className="font-display text-2xl font-semibold">{e.role}</h3>
                  <p className="mt-1 text-fuchsia-300">
                    {e.link ? <a href={e.link} target="_blank" rel="noreferrer" className="hover:underline">{e.company} ↗</a> : e.company}
                  </p>
                </div>
                <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/60">{e.period}</span>
              </div>
              <ul className="mt-6 space-y-3">
                {e.points.map((p) => (
                  <li key={p} className="flex gap-3 leading-relaxed text-white/65"><span className="mt-2.5 h-1 w-1 flex-none rounded-full bg-white/40" />{p}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
        <Reveal className="relative">
          <span className="absolute -left-[31px] top-8 h-3.5 w-3.5 rounded-full bg-white/30 ring-4 ring-[#07060d] md:-left-[47px]" />
          <div className="glass grid gap-6 rounded-3xl p-7 md:grid-cols-2 md:p-9">
            <div>
              <p className="eyebrow mb-2">Education</p>
              <h3 className="font-display text-xl font-semibold">{education.degree}</h3>
              <p className="mt-1 text-white/60">{education.school} · {education.period}</p>
            </div>
            <div>
              <p className="eyebrow mb-2">Certification</p>
              <h3 className="font-display text-xl font-semibold">{education.cert}</h3>
              <p className="mt-1 text-white/60">Languages: Azerbaijani (native), English (intermediate)</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Work() {
  const [main, ...rest] = projects;
  return (
    <section id="work" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
      <Heading eyebrow="Selected work">
        Products in <span className="text-grad">production.</span>
      </Heading>
      <Reveal className="mt-14">
        <a href={main.url} target="_blank" rel="noreferrer" className="group relative block overflow-hidden rounded-[2rem] border border-white/[0.08] bg-gradient-to-br from-violet-700/30 via-fuchsia-700/20 to-transparent p-8 md:p-12">
          <div className="bg-grad absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-30 blur-3xl transition-opacity duration-500 group-hover:opacity-50" />
          <div className="relative grid gap-10 md:grid-cols-[1.2fr_1fr] md:items-center">
            <div>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/75">{main.kind} · Founder</span>
              <h3 className="mt-5 font-display text-4xl font-bold md:text-5xl">{main.name}</h3>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-white/70">{main.text}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {main.tags.map((t) => <span key={t} className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-white/70">{t}</span>)}
              </div>
              <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-fuchsia-200">{main.domain} <span className="transition-transform group-hover:translate-x-1">→</span></span>
            </div>
            <div className="glass rounded-2xl p-5">
              <div className="mb-4 flex items-center gap-2 text-xs text-white/50"><span className="h-2 w-2 rounded-full bg-emerald-400" /> Instagram DM · 02:41</div>
              <div className="space-y-3 text-sm">
                <div className="w-fit max-w-[85%] rounded-2xl rounded-bl-md bg-white/10 px-4 py-2.5">Salam, bu ətir hələ var?</div>
                <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-[#0066ff] px-4 py-2.5">Salam! Var ✅ 50 ml — 89 AZN. Sabah çatdırırıq.</div>
                <div className="w-fit max-w-[85%] rounded-2xl rounded-bl-md bg-white/10 px-4 py-2.5">Necə sifariş edim?</div>
                <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-[#0066ff] px-4 py-2.5">Ad və ünvanı yazın, qeyd edirəm ✍️</div>
              </div>
              <p className="mt-4 text-right text-xs text-white/40">replied in 0.9 s · 24/7</p>
            </div>
          </div>
        </a>
      </Reveal>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((p, i) => (
          <Reveal key={p.domain} delay={(i % 3) * 0.07}>
            <a href={p.url} target="_blank" rel="noreferrer" className="glass group flex h-full flex-col rounded-3xl p-7 transition duration-300 hover:-translate-y-1 hover:border-white/20">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.2em] text-white/45">{p.kind}</span>
                <span className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-white/60 transition group-hover:bg-white group-hover:text-black">↗</span>
              </div>
              <h3 className="mt-8 font-display text-2xl font-semibold">{p.name}</h3>
              <p className="mt-1 text-sm text-fuchsia-300/90">{p.domain}</p>
              <p className="mt-4 flex-1 leading-relaxed text-white/60">{p.text}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {p.tags.map((t) => <span key={t} className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 text-[11px] text-white/60">{t}</span>)}
              </div>
            </a>
          </Reveal>
        ))}
        <Reveal delay={0.14}>
          <a href="#contact" className="group flex h-full min-h-[280px] flex-col items-start justify-between rounded-3xl border border-dashed border-white/15 p-7 transition duration-300 hover:-translate-y-1 hover:border-fuchsia-400/50">
            <span className="text-xs uppercase tracking-[0.2em] text-white/45">Next</span>
            <div>
              <h3 className="font-display text-2xl font-semibold">Your project could be here.</h3>
              <p className="mt-3 leading-relaxed text-white/55">Need an API, an AI assistant or a full web app? Let&apos;s talk.</p>
            </div>
            <span className="bg-grad rounded-full px-5 py-2.5 text-sm font-semibold text-white">Start a project →</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
      <Reveal className="relative overflow-hidden rounded-[2.5rem] border border-white/[0.08] bg-[#0f0d1a] p-10 text-center md:p-20">
        <div className="bg-grad absolute left-1/2 top-0 h-64 w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-3xl" />
        <p className="eyebrow relative mb-5">Contact</p>
        <h2 className="relative mx-auto max-w-3xl font-display text-4xl font-bold leading-[1.08] tracking-tight md:text-6xl">
          Have a project in mind? <span className="text-grad">Let&apos;s build it.</span>
        </h2>
        <p className="relative mx-auto mt-6 max-w-xl text-white/60">
          Open to Backend, Laravel and PHP developer roles in Baku, and to freelance work on APIs and AI assistants.
        </p>
        <div className="relative mt-10 flex flex-wrap justify-center gap-3">
          <a href={`mailto:${profile.email}`} className="bg-grad rounded-full px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-fuchsia-600/30 transition hover:brightness-110">{profile.email}</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="glass rounded-full px-7 py-3.5 text-sm font-semibold">LinkedIn ↗</a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="glass rounded-full px-7 py-3.5 text-sm font-semibold">GitHub ↗</a>
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-white/[0.06] px-5 py-8 text-sm text-white/40 md:flex-row md:px-8">
      <span>© 2026 {profile.name}. Built with Next.js.</span>
      <span>{profile.location}</span>
    </footer>
  );
}
