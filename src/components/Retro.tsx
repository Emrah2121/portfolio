import Image from "next/image";
import Icon from "./Icon";
import Keyboard from "./Keyboard";
import { Clock, Counter, Scramble, ScrollWords } from "./Effects";
import { ContactForm, SkillsBoard, WorkScroller } from "./Interactive";
import { education, experience, profile, projects, toolkit } from "@/data";

function Tag({ n, children }: { n: string; children: React.ReactNode }) {
  return <p className="tag reveal"><b>[{n}]</b>{children}</p>;
}

const A = [
  "..............",
  "..............",
  ".....####.....",
  "....##..##....",
  "...##....##...",
  "...##....##...",
  "...########...",
  "...########...",
  "...##....##...",
  "...##....##...",
  "...##....##...",
  "..............",
  "..............",
  "..............",
];
const DARK = ["#141412", "#1b1b18", "#22221e", "#2a2a25", "#191916", "#30302a"];
const LIT = ["#22c55e", "#39e27a", "#2fd06a", "#4ade80", "#1fb556"];

function PixelCard() {
  return (
    <div className="relative mx-auto w-full max-w-[440px] border-[3px] border-ink bg-white hard">
      <div className="flex items-center justify-between border-b-[3px] border-ink bg-cream-2 px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em]">
        <span className="flex gap-1.5"><i className="h-2.5 w-2.5 bg-ink" /><i className="h-2.5 w-2.5 border-2 border-ink" /></span>
        <span>amrah.png</span>
        <span className="bg-ink px-1.5 text-neon">PX 14</span>
      </div>
      <div className="relative p-5">
        <span className="absolute left-3 top-3 h-5 w-5 border-l-[3px] border-t-[3px] border-ink" />
        <span className="absolute right-3 top-3 h-5 w-5 border-r-[3px] border-t-[3px] border-ink" />
        <span className="absolute bottom-3 left-3 h-5 w-5 border-b-[3px] border-l-[3px] border-ink" />
        <span className="absolute bottom-3 right-3 h-5 w-5 border-b-[3px] border-r-[3px] border-ink" />
        <div className="relative mx-auto grid aspect-square w-[82%] grid-cols-[repeat(14,1fr)]">
          {A.flatMap((row, y) =>
            row.split("").map((c, x) => {
              const k = (x * 7 + y * 13 + x * y) % 6;
              return <span key={`${x}-${y}`} style={{ background: c === "#" ? LIT[k % LIT.length] : DARK[k] }} />;
            })
          )}
          <svg viewBox="0 0 100 100" aria-hidden className="spin-slow absolute -left-10 -top-10 h-28 w-28">
            <defs><path id="ring" d="M50 50m-36 0a36 36 0 1 1 72 0a36 36 0 1 1-72 0" /></defs>
            <circle cx="50" cy="50" r="27" fill="#fff4c2" stroke="#0b0b09" strokeWidth="2.5" />
            <text fontFamily="var(--font-code)" fontSize="9.5" fontWeight="700" letterSpacing="1.6"><textPath href="#ring">BACKEND ✦ DEVELOPER ✦ BAKU ✦</textPath></text>
          </svg>
        </div>
        <div className="mt-4 flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-[0.14em]">
          <span>40.41°N · 49.87°E</span>
          <Clock />
        </div>
      </div>
      <div className="absolute -right-[46px] top-16 hidden flex-col gap-2 sm:flex">
        {["Build", "Cache", "Ship"].map((t, i) => (
          <span key={t} className={`border-[3px] border-ink px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] [writing-mode:vertical-rl] ${i === 0 ? "bg-ink text-neon" : "bg-cream-2"}`}>{t}</span>
        ))}
      </div>
      <div className="border-t-[3px] border-ink px-3 py-2 text-right font-mono text-[10px] font-bold uppercase tracking-[0.14em]">Portfolio · 2026 · v3.0</div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative mx-auto grid min-h-screen max-w-[1240px] items-center gap-14 px-5 pb-16 pt-28 lg:grid-cols-[1.15fr_1fr]">
      <div>
        <p className="tag"><b>Hi, I&apos;m</b><span className="blink">_</span></p>
        <h1 className="mt-5">
          <span className="pixel-name drop block whitespace-nowrap text-[clamp(96px,17vw,236px)]">{"AMRAH".split("").map((c, i) => <span key={i} style={{ ["--i" as string]: i }}>{c}</span>)}<span aria-hidden className="caret ml-[0.06em] inline-block h-[0.62em] w-[0.11em] bg-lime" /></span>
          <span className="mt-5 inline-block border-[3px] border-ink bg-ink px-3 py-1.5 font-mono text-[clamp(18px,2.4vw,28px)] font-bold tracking-[0.2em] text-neon hard-lime">
            <Scramble text="ALIYEV" /> <span className="text-cream/70">{"}"}</span>
          </span>
        </h1>
        <p className="mt-8 max-w-[540px] text-[clamp(20px,2vw,26px)] font-medium leading-snug">
          I&apos;m a backend developer. I build the APIs, databases and AI assistants behind real stores, CRMs and sites, and the screens on top of them.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a href="#work" className="pbtn pbtn-dark">See my work <span aria-hidden>→</span></a>
          <a href="#contact" className="pbtn pbtn-light">Let&apos;s talk</a>
        </div>
        <p className="mt-8 flex items-center gap-2 font-mono text-xs text-ink/70">
          <span className="h-2.5 w-2.5 bg-lime shadow-[2px_2px_0_#0b0b09]" />
          {profile.role} · {profile.location}
        </p>
      </div>
      <div className="relative pb-28 lg:pb-36">
        <PixelCard />
        <div data-kb="hero" className="absolute -bottom-2 -left-4 w-[62%] max-w-[330px] sm:left-0 lg:-left-16">
          <Keyboard cols={6} className="kb-fallback w-full" />
        </div>
      </div>
    </section>
  );
}

function Strip({ items, sep, className, speed, rev = false }: { items: string[]; sep: string; className: string; speed: string; rev?: boolean }) {
  const row = items.flatMap((t, i) => [
    <span key={`t${i}`} className="px-5">{t}</span>,
    <span key={`s${i}`} className="opacity-70">{sep}</span>,
  ]);
  return (
    <div className={`overflow-hidden border-y-[3px] border-ink py-3 ${className}`}>
      <div className={`marquee ${rev ? "rev" : ""}`} style={{ ["--speed" as string]: speed }}>
        <div className="flex shrink-0 items-center">{row}</div>
        <div aria-hidden className="flex shrink-0 items-center">{row}</div>
      </div>
    </div>
  );
}

export function Marquees() {
  const tech = ["PHP", "Laravel", "Node.js", "TypeScript", "MySQL", "PostgreSQL", "Redis", "Docker", "React", "Next.js", "Tailwind CSS", "Meta Graph API", "GitLab"];
  return (
    <div aria-hidden className="relative z-10 my-10 py-6">
      <Strip items={tech.map((t) => t.toUpperCase())} sep="✦" speed="45s" className="-rotate-2 bg-ink font-mono text-sm font-bold tracking-[0.14em] text-neon" />
      <Strip items={["PLAN", "BUILD", "CACHE", "SHIP", "REPEAT"]} sep="■" speed="30s" rev className="-mt-2 rotate-[1.5deg] bg-lime font-pixel text-4xl tracking-[0.08em] text-ink" />
    </div>
  );
}

const STATS = [
  { to: 6, suffix: "", text: "live projects I built and shipped, from online stores to a hospital site" },
  { to: 20, suffix: " mo", text: "as a backend developer at GlobalSoft, on Laravel and PHP in production" },
  { to: 3, suffix: "", text: "languages served from one Laravel app on AFN Rent a Car: AZ, RU and EN" },
  { to: 24, suffix: "/7", text: "Vision Chat answers a shop's Instagram, WhatsApp and site messages" },
];

export function About() {
  return (
    <section id="about" className="mx-auto max-w-[1240px] px-5 py-24">
      <Tag n="00">About</Tag>
      <ScrollWords
        className="mt-6 max-w-[1050px] text-[clamp(30px,4.6vw,62px)] font-bold leading-[1.08] tracking-tight"
        text="I build the part of a product nobody sees: the APIs, the databases, the queues, and the AI that answers a shop's customers at 2 a.m. Then I build the screen on top of it."
      />
      <div className="mt-14 grid gap-8 text-[17px] leading-relaxed text-ink/75 md:grid-cols-2 md:pl-[20%]">
        <p className="reveal">Most of my work started as a real business problem: Avon partners who needed to order online, a hospital that needed one site in three languages, a shop buried in Instagram DMs.</p>
        <p className="reveal" style={{ ["--delay" as string]: "120ms" }}>
          Same approach every time:{" "}
          <span className="bg-lime/30 font-semibold text-ink [box-decoration-break:clone] [text-decoration:underline_dotted_#22c55e_3px] [text-underline-offset:5px]">get the data model right, keep the API boring and documented, and make the slow page fast.</span>
        </p>
      </div>
      <div className="mt-16 grid gap-0 border-[3px] border-ink bg-cream-2 hard sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <div key={i} className={`reveal p-6 ${i > 0 ? "border-t-[3px] border-ink sm:border-t-0" : ""} ${i % 2 === 1 ? "sm:border-l-[3px]" : ""} ${i === 2 ? "sm:border-t-[3px] lg:border-l-[3px] lg:border-t-0" : ""} ${i === 3 ? "sm:border-t-[3px] lg:border-t-0" : ""} border-ink`} style={{ ["--delay" as string]: `${i * 90}ms` }}>
            <p className="font-pixel text-7xl leading-none text-ink"><Counter to={s.to} suffix={s.suffix} /></p>
            <p className="mt-3 text-sm leading-snug text-ink/70">{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Work() {
  return (
    <section id="work" className="py-16">
      <div className="mx-auto max-w-[1240px] px-5">
        <Tag n="01">Work</Tag>
        <div className="mt-5 flex flex-wrap items-end justify-between gap-6">
          <h2 className="reveal font-pixel text-[clamp(64px,9vw,120px)] leading-[0.8]">Things I&apos;ve built<span className="text-lime">.</span></h2>
          <p className="reveal max-w-[420px] text-ink/70">Stores, CRMs, a government hospital site and my own AI product. All of them live, all of them used by real people every day.</p>
        </div>
      </div>
      <div className="mt-10">
        <WorkScroller count={projects.length}>
          {projects.map((p, i) => (
            <article key={p.domain} className="flex w-[86vw] max-w-[540px] shrink-0 snap-start flex-col border-[3px] border-ink bg-cream-2 hard lg:w-[520px]">
              <div className="relative aspect-[16/10] overflow-hidden border-b-[3px] border-ink bg-white">
                <Image src={`/shots/${p.domain}.jpg`} alt={`${p.name} home page`} fill sizes="540px" className="object-cover object-top transition duration-500 hover:scale-[1.03]" />
                <span className="absolute bottom-3 right-3 border-2 border-ink bg-lime px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em]">{p.kind}</span>
                <span className="absolute left-3 top-3 bg-ink px-2 py-1 font-mono text-[10px] font-bold text-neon">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-3">
                  <span className="relative h-8 w-8 shrink-0 overflow-hidden border-2 border-ink bg-white">
                    <Image src={p.logo} alt="" fill sizes="32px" className="object-contain p-0.5" />
                  </span>
                  <div>
                    <h3 className="text-2xl font-bold leading-tight tracking-tight">{p.name}</h3>
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-ink/50">{p.domain}</p>
                  </div>
                </div>
                <p className="mt-4 text-[15px] leading-relaxed text-ink/75">{p.text}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => <span key={t} className="chip">{t}</span>)}
                </div>
                <div className="mt-auto pt-5">
                  <a href={p.url} target="_blank" rel="noopener" className="pbtn pbtn-dark !py-2">Live demo <span aria-hidden>↗</span></a>
                </div>
              </div>
            </article>
          ))}
        </WorkScroller>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="dark-zone linegrid relative bg-ink text-cream">
      <div className="mx-auto max-w-[1240px] px-5 py-28">
      <Tag n="02">Skills</Tag>
      <h2 className="reveal mt-5 font-pixel text-[clamp(64px,9vw,120px)] leading-[0.8]">What I work with<span className="blink text-neon">_</span></h2>
      <p className="reveal mt-5 max-w-[520px] text-cream/60">I pick tools for what the project needs. These are the ones I reach for, {toolkit.length} areas in all.</p>
      <div className="mt-12"><SkillsBoard /></div>
    </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className="dark-zone linegrid relative border-t-2 border-neon/15 bg-ink text-cream">
      <div className="mx-auto max-w-[1240px] px-5 py-28">
      <Tag n="03">Experience</Tag>
      <h2 className="reveal mt-5 font-pixel text-[clamp(64px,9vw,120px)] leading-[0.8]">Where I&apos;ve worked<span className="text-lime">.</span></h2>
      <div className="mt-14 grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <ol className="timeline relative space-y-8 pl-12">
          {experience.map((e) => (
            <li key={e.company} className="reveal relative">
              <span className="absolute -left-12 top-1 grid h-[26px] w-[26px] place-items-center border-[3px] border-neon bg-ink shadow-[0_0_0_4px_rgba(57,226,122,.15)]" />
              <div className="border-2 border-neon/40 bg-[#121210] p-6 transition hover:border-neon">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="text-2xl font-bold tracking-tight">{e.role} <span className="text-neon">@ {e.company}</span></h3>
                  <span className="bg-ink px-2 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-neon">{e.period}</span>
                </div>
                <ul className="mt-5 space-y-2.5 text-[15px] text-cream/75">
                  {e.points.map((pt) => (
                    <li key={pt} className="flex gap-3"><span className="mt-[7px] h-2 w-2 shrink-0 bg-lime" />{pt}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
        <div id="education" className="reveal self-start border-2 border-neon/40 bg-[#121210] p-6" style={{ ["--delay" as string]: "120ms" }}>
          <p className="tag"><b>[04]</b>Education</p>
          <h3 className="mt-4 text-xl font-bold leading-snug tracking-tight">{education.degree}</h3>
          <p className="mt-1 text-cream/70">{education.school}</p>
          <p className="mt-2 font-mono text-xs font-bold text-neon">{education.period}</p>
          <div className="mt-5 space-y-3 border-t-2 border-dashed border-cream/15 pt-5 text-sm text-cream/70">
            <p>{education.cert}</p>
            <p>{education.languages}</p>
          </div>
        </div>
      </div>
    </div>
    </section>
  );
}

const DIRECT = [
  { k: "Email", v: profile.email, href: `mailto:${profile.email}`, icon: "Gmail" },
  { k: "GitHub", v: profile.githubHandle, href: profile.github, icon: "GitHub" },
  { k: "LinkedIn", v: "amrah-aliyev", href: profile.linkedin, icon: "LinkedIn" },
  { k: "Instagram", v: "emraheliyew", href: "https://www.instagram.com/emraheliyew", icon: "Instagram" },
];

export function Contact() {
  return (
    <section id="contact" className="linegrid relative bg-ink text-cream">
      <div className="mx-auto max-w-[1240px] px-5 pb-12 pt-28">
        <p className="tag reveal"><b className="!bg-neon !text-ink">[05]</b>Contact</p>
        <h2 className="reveal mt-6 text-[clamp(44px,7vw,96px)] font-bold leading-[0.95] tracking-tight">
          Have something in mind?<br /><span className="text-neon">Let&apos;s talk.</span>
        </h2>
        <p className="reveal mt-6 max-w-[560px] text-cream/65">A backend role on your team, an API for your store, or a chat assistant for your DMs. Send a few lines. You don&apos;t need a full brief to start.</p>
        <div className="mt-12 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div className="reveal"><ContactForm /></div>
          <aside className="reveal border-2 border-neon/40 bg-[#121210] p-6" style={{ ["--delay" as string]: "120ms" }}>
            <h3 className="font-mono text-lg font-bold uppercase tracking-[0.1em] text-neon">Reach me directly</h3>
            <div className="mt-6 border-b border-dashed border-cream/15 pb-5">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-cream/45">Availability</p>
              <p className="mt-1 flex items-center gap-2 text-sm"><span className="blink h-2 w-2 bg-neon" />Open to backend roles in Baku and freelance work</p>
            </div>
            <ul>
              {DIRECT.map((d) => (
                <li key={d.k}>
                  <a href={d.href} target={d.k === "Email" ? undefined : "_blank"} rel="noopener" className="group flex items-center gap-4 border-b border-dashed border-cream/15 py-4 transition hover:pl-2">
                    <span className="grid h-10 w-10 shrink-0 place-items-center border-2 border-neon/40 bg-black/40 text-cream group-hover:border-neon">
                      <Icon name={d.icon} className="h-[18px] w-[18px]" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-cream/45">{d.k}</span>
                      <span className="block truncate text-sm">{d.v}</span>
                    </span>
                    <span aria-hidden className="ml-auto text-neon opacity-0 transition group-hover:opacity-100">↗</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-cream/45">{profile.location} · <Clock /></p>
          </aside>
        </div>
      </div>
      <footer className="border-t-2 border-neon/20">
        <div className="mx-auto max-w-[1240px] overflow-hidden px-5 pt-10">
          <p aria-hidden className="select-none whitespace-nowrap font-pixel text-[clamp(56px,13.5vw,200px)] leading-[0.8] text-transparent [-webkit-text-stroke:2px_#39e27a] opacity-60">AMRAH ALIYEV</p>
        </div>
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-4 px-5 py-6 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-cream/50">
          <span>© 2026 {profile.name}</span>
          <span>Built with Next.js and Tailwind CSS</span>
          <a href="#top" className="text-neon hover:underline">Back to top ↑</a>
        </div>
      </footer>
    </section>
  );
}
