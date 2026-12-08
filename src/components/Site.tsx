import Image from "next/image";
import { education, experience, profile, projects, toolkit } from "@/data";
import { hasIcon, iconPath } from "./Icon";
import Sprite from "./Sprite";
import { KEYS } from "./keys";
import ContactForm from "./ContactForm";

const ARROW = (
  <svg viewBox="0 0 10 10" aria-hidden><path d="M0 4h6V2h2v2h2v2H8v2H6V6H0z" fill="currentColor" /></svg>
);

function Label({ n, children }: { n: string; children: React.ReactNode }) {
  return <p className="sec-label" data-reveal><b>[{n}]</b>{children}</p>;
}

function Scr({ text }: { text: string }) {
  return <span data-scramble>{text}</span>;
}

export function Boot() {
  return (
    <div id="boot" className="boot" aria-hidden>
      <div id="bootGrid" className="boot-grid" />
      <div className="boot-ui">
        <div className="boot-line"><span className="px">AA</span><span>/ portfolio v2.0</span></div>
        <div className="boot-count"><span id="bootNum">00</span><small>%</small></div>
        <div className="boot-bar"><i id="bootBar" /></div>
        <div className="boot-line dim">loading: database → api → first screen</div>
      </div>
    </div>
  );
}

const NAV = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  return (
    <>
      <header id="nav" className="nav">
        <div className="nav-in">
          <a href="#top" data-link className="logo"><span className="logo-text">&lt;Amrah/A&gt;</span></a>
          <ul className="nav-links">
            {NAV.map((l) => <li key={l.href}><a href={l.href} data-link>{l.label}</a></li>)}
          </ul>
          <div className="nav-meta">
            <a href="#contact" data-link className="nav-btn nav-btn-solid">Enquiry</a>
            <a href={`mailto:${profile.email}`} className="nav-btn">Email</a>
          </div>
          <button id="burger" className="nav-burger" aria-label="Menu" aria-expanded="false" aria-controls="mnav"><i /><i /></button>
        </div>
      </header>
      <nav id="mnav" className="mnav" aria-label="Mobile">
        {NAV.map((l) => <a key={l.href} href={l.href} data-link>{l.label}</a>)}
      </nav>
    </>
  );
}

export function Hero() {
  return (
    <section id="top" className="hero" data-theme="light">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <div className="hero-hi" data-hero-in><span className="tag-ink">Hi, I&apos;m</span><span className="caret" /></div>
          <h1 className="hero-name" aria-label="Amrah Aliyev">
            <span id="nameBig" className="name-big">{"AMRAH".split("").map((c, i) => <span key={i}>{c}</span>)}</span>
            <span className="name-tape" data-hero-in><span id="nameTape" data-final="ALIYEV">ALIYEV</span></span>
          </h1>
          <p className="hero-statement" data-hero-in>
            I&apos;m a backend developer. I build <mark>APIs that just work</mark>, from the <span className="u-px">database</span> to the <span className="u-px">screen on top of it.</span>
          </p>
          <div className="hero-cta" data-hero-in>
            <a href="#work" data-link data-magnetic className="btn btn-ink">See my work {ARROW}</a>
            <a href="#contact" data-link data-magnetic className="btn btn-line">Let&apos;s talk</a>
          </div>
          <p className="hero-meta" data-hero-in><span className="pin" />Backend Developer · {profile.location}</p>
        </div>
        <div className="hero-visual">
          <div id="portraitFrame" className="portrait">
            <div className="win-bar">
              <span className="win-dots"><i /><i /><i /></span>
              <span>amrah.png</span>
              <span id="pxReadout" className="win-px">PX 64</span>
            </div>
            <div className="portrait-stage">
              <canvas id="portraitCanvas" aria-label="Pixel portrait" role="img" />
              <svg className="corner-arc" viewBox="0 0 150 150" aria-hidden>
                <path id="arcPath" d="M 6 112 A 106 106 0 0 0 112 6" fill="none" />
                <path d="M 6 130 A 124 124 0 0 0 130 6" fill="none" stroke="#0b0b09" strokeWidth="1.5" strokeDasharray="3 4" opacity=".5" />
                <text fontFamily="var(--font-grotesk)" fontSize="11" fontWeight="600" letterSpacing="0.66" fill="#0b0b09">
                  <textPath href="#arcPath" startOffset="50%" textAnchor="middle">BACKEND ✦ DEVELOPER</textPath>
                </text>
              </svg>
              <i className="corner tl" /><i className="corner tr" /><i className="corner bl" /><i className="corner br" />
            </div>
            <div className="win-foot"><span>40.41°N · 49.87°E</span><span>AZT <span data-clock>--:--</span></span></div>
            <div className="sticker sticker-tag">Build<br />Cache<br />Ship</div>
          </div>
        </div>
        <div id="kbHeroSlot" className="hero-kb" aria-hidden />
      </div>
      <div className="wrap hero-foot">
        <span className="scroll-cue"><i />Scroll</span>
        <span className="hero-index">Portfolio · 2026 · v2.0</span>
      </div>
    </section>
  );
}

export function Bands() {
  const tech = ["PHP", "Laravel", "Node.js", "TypeScript", "MySQL", "PostgreSQL", "Redis", "Docker", "React", "Next.js", "Tailwind CSS", "Meta Graph API", "GitLab"];
  const words = ["Build it", "Make it fast", "Ship it", "Repeat"];
  const row = (items: string[], sep: string) => [...items, ...items].flatMap((t, i) => [<span key={`t${i}`}>{t}</span>, <b key={`s${i}`}>{sep}</b>]);
  return (
    <div className="bands" aria-hidden>
      <div className="band band-ink"><div className="band-track" data-dir="1">{row(tech, "✦")}{row(tech, "✦")}</div></div>
      <div className="band band-neon"><div className="band-track" data-dir="-1">{row(words, "■")}{row(words, "■")}{row(words, "■")}</div></div>
    </div>
  );
}

const LEAD = "A collection of things I've built, from online stores and a hospital site to an AI assistant that answers a shop's customers at night.";

const STATS: { v: (string | { count: number } | { small: string })[]; text: string; neon?: boolean }[] = [
  { v: [{ count: 6 }], text: "live projects I built and shipped, from online stores to a state hospital site" },
  { v: [{ count: 20 }, { small: "mo" }], text: "as a backend developer at GlobalSoft, on Laravel and PHP in production" },
  { v: [{ count: 3 }, { small: "→" }, "1", { small: "app" }], text: "languages served from one Laravel app on AFN Rent a Car: AZ, RU and EN", neon: true },
  { v: [{ count: 24 }, { small: "/7" }], text: "Vision Chat answers a shop's Instagram, WhatsApp and site messages" },
];

export function About() {
  return (
    <section id="about" className="approach" data-theme="light">
      <div className="wrap">
        <Label n="00">About</Label>
        <p className="approach-lead" data-words>
          {LEAD.split(" ").map((w, i) => <span key={i}><span className="w">{w}</span> </span>)}
        </p>
        <div className="approach-cols">
          <p data-reveal>Most of them came from real business briefs at GlobalSoft: Avon partners who needed to order online, a hospital that needed one site in three languages. Vision Chat is my own product.</p>
          <p data-reveal>Different problems, same approach: <strong>get the data model right, keep the API documented, and make the slow page fast.</strong></p>
        </div>
        <div className="stats">
          {STATS.map((s, i) => (
            <div key={i} className={`stat ${s.neon ? "stat-neon" : ""}`} data-reveal>
              <div className="stat-num">
                {s.v.map((p, j) => typeof p === "string" ? <span key={j}>{p}</span> : "count" in p ? <span key={j} data-count={p.count}>{p.count}</span> : <small key={j}>{p.small}</small>)}
              </div>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const SPRITES: Record<string, string> = { "Back end": "server", AI: "robot", Data: "db", "Front end": "screen", Integrations: "plug", Tools: "terminal" };
const AREA_NAMES: Record<string, string> = { "Back end": "Backend Development", AI: "AI and LLMs", Data: "Databases and queues", "Front end": "Frontend Development", Integrations: "Messaging integrations", Tools: "Tools and deployment" };

export function Skills() {
  return (
    <section id="skills" className="skills" data-theme="dark">
      <div className="wrap skills-grid">
        <div className="skills-left">
          <div className="sec-head">
            <Label n="02">Skills</Label>
            <h2 className="sec-title" data-reveal><Scr text="What I work with" /></h2>
            <p className="sec-sub" data-reveal>I pick tools for what the project needs. These are the ones I reach for.</p>
          </div>
          <div id="inventory" className="skill-list">
            {toolkit.map((g, i) => (
              <div key={g.title} className="skill-row" data-tools={g.items.join("|")}>
                <span className="skill-idx">{String(i + 1).padStart(2, "0")}</span>
                <div className="skill-main">
                  <h3 className="skill-name">{AREA_NAMES[g.title] ?? g.title}<span className="slot-count">×{g.items.length}</span></h3>
                  <div className="tools">
                    {g.items.map((n) => (
                      <span key={n} className="tool" data-tool={n}>
                        {hasIcon(n) ? <svg viewBox="0 0 24 24" aria-hidden><path d={iconPath(n)} /></svg> : null}
                        {n}
                      </span>
                    ))}
                  </div>
                </div>
                <Sprite name={SPRITES[g.title] ?? "screen"} />
              </div>
            ))}
          </div>
        </div>
        <div className="skills-right">
          <div id="kbDock" className="kb-dock" aria-hidden>
            <span className="kb-dock-tag tl">{KEYS.length} keys · {toolkit.length} areas</span>
            <span className="kb-dock-tag br">hover a skill or a key</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Work() {
  return (
    <section id="work" className="work" data-theme="light">
      <div id="hwork" className="hwork">
        <div id="hworkTrack" className="hwork-track">
          <div className="hwork-intro">
            <Label n="01">Work</Label>
            <h2 className="sec-title big"><Scr text="Things I've built." /></h2>
            <p className="sec-sub">Stores, CRMs, a state hospital site and my own AI product. All of them live, all of them used every day.</p>
            <div className="hwork-hint">Keep scrolling <i className="arrow-px" /></div>
            <div className="hwork-counter"><b id="hworkNum">01</b> / {String(projects.length).padStart(2, "0")}</div>
          </div>
          {projects.map((p) => (
            <article key={p.domain} className="pcard">
              <div className="pcard-art">
                <Image src={`/shots/${p.domain}.jpg`} alt={`${p.name} home page`} fill sizes="(max-width: 900px) 100vw, 500px" loading="eager" />
                <span className="pcard-co"><img src={p.logo} alt="" /></span>
                <span className="pcard-kind">{p.kind}</span>
              </div>
              <div className="pcard-body" data-lenis-prevent>
                <h3 className="pcard-title">{p.name}</h3>
                <span className="pcard-tag">{p.domain}</span>
                <p className="pcard-desc">{p.text}</p>
                <ul className="pcard-highlights">{p.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
                <div className="stack-chips">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
                <div className="pcard-links"><a href={p.url} target="_blank" rel="noopener" className="plink primary">Live demo ↗</a></div>
              </div>
            </article>
          ))}
        </div>
        <div className="hwork-bar"><i id="hworkBar" /></div>
      </div>
    </section>
  );
}

const JOB_SKILLS = ["Laravel", "PHP", "MySQL", "Redis", "Docker", "GitLab", "Postman", "Next.js", "React", "Tailwind CSS"];

export function Experience() {
  return (
    <section id="experience" className="exp" data-theme="dark">
      <div className="wrap exp-grid">
        <div className="exp-side">
          <Label n="03">Experience</Label>
          <h2 className="sec-title" data-reveal><Scr text="Where I've worked" /></h2>
          <p className="sec-sub" data-reveal>At GlobalSoft I owned the back end of production sites end to end: the schema, the API, the caching and the deploy. I also built the front ends that sat on top.</p>
        </div>
        <div className="exp-list">
          <div className="exp-line" aria-hidden><i id="expFill" /></div>
          {experience.map((e, i) => (
            <article key={e.company} className="job" data-reveal>
              <span className="job-node" />
              <div className="job-meta">
                <span className="save">SAVE_{String(experience.length - i).padStart(2, "0")}</span>
                <span>{e.period}</span>
                <span className="job-badge">Full-time</span>
              </div>
              <h3 className="job-role">{e.role}</h3>
              <div className="job-co"><span className="co-logo-job">G</span><span>{e.company}</span><span>· Baku</span></div>
              <ul className="job-points">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
              <div className="job-skills">{JOB_SKILLS.map((s) => <span key={s}>{s}</span>)}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Education() {
  return (
    <section id="education" className="edu" data-theme="light">
      <div className="wrap">
        <div className="sec-head">
          <Label n="04">Education</Label>
          <h2 className="sec-title" data-reveal><Scr text="Where it started" /></h2>
        </div>
        <div className="edu-row">
          <div className="edu-col" data-reveal>
            <div className="ach-head"><span className="ach-label">Education</span></div>
            <article className="ach">
              <Sprite name="cap" className="ach-sprite" />
              <div>
                <span className="ach-year">{education.period.replace("–", "→")}</span>
                <h4>{education.degree}</h4>
                <p className="ach-school">{education.school}</p>
                <div className="ach-score"><span>Graduated</span><b>2025</b></div>
              </div>
            </article>
          </div>
          <div className="edu-col" data-reveal>
            <div className="ach-head"><span className="ach-label">Recognition</span><span className="ach-count">02 unlocked</span></div>
            <article className="ach ach-list">
              <div className="ach-item">
                <Sprite name="medal" className="ach-sprite" />
                <div>
                  <span className="ach-year">Certificate</span><span className="ach-org">Code for Future</span>
                  <h4>Frontend development</h4>
                  <p>{education.cert}.</p>
                </div>
              </div>
              <div className="ach-item">
                <Sprite name="globe" className="ach-sprite" />
                <div>
                  <span className="ach-year">Languages</span>
                  <h4>Azerbaijani and English</h4>
                  <p>{education.languages}.</p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

const SOCIALS = [
  { k: "LinkedIn", href: profile.linkedin, handle: "amrah-aliyev" },
  { k: "GitHub", href: profile.github, handle: profile.githubHandle },
  { k: "Instagram", href: "https://www.instagram.com/emraheliyew", handle: "emraheliyew" },
];

function SocialSvg({ name }: { name: string }) {
  return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d={iconPath(name)} /></svg>;
}

const MAIL_ICON = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d="M3 5h18v14H3z" /><path d="m3 6 9 7 9-7" /></svg>;
const DOT_ICON = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><circle cx="12" cy="12" r="8" /><path d="M12 8v4l3 2" /></svg>;

export function Contact() {
  return (
    <section id="contact" className="contact" data-theme="dark">
      <div className="wrap">
        <Label n="05">Enquiry</Label>
        <h2 className="contact-title" data-reveal>Have something in mind?<br /><span className="neon-text">Let&apos;s talk.</span></h2>
        <p className="sec-sub contact-sub" data-reveal>A backend role on your team, an API for your store, or a chat assistant for your DMs. Send a few lines. You don&apos;t need a full brief to start.</p>
        <div className="contact-grid">
          <div className="glass" data-reveal><ContactForm /></div>
          <aside className="glass direct" data-reveal>
            <p className="direct-label">Reach me directly</p>
            <ul className="direct-list">
              <li>
                <i className="direct-ico">{DOT_ICON}</i>
                <div className="direct-row"><span>Availability</span><p className="direct-avail"><i className="blink-sq" />Open to backend roles in Baku and freelance work</p></div>
              </li>
              <li>
                <i className="direct-ico">{MAIL_ICON}</i>
                <div className="direct-row"><span>Email</span><a href={`mailto:${profile.email}`}>{profile.email}</a></div>
              </li>
              {SOCIALS.map((s) => (
                <li key={s.k}>
                  <i className="direct-ico"><SocialSvg name={s.k} /></i>
                  <div className="direct-row"><span>{s.k}</span><a href={s.href} target="_blank" rel="noopener">{s.handle} ↗</a></div>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="foot" data-theme="dark">
      <div className="wrap foot-grid">
        <div className="foot-words" aria-label="Eat, sleep, build, repeat.">
          <span>EAT,</span><span>SLEEP,</span><span className="neon-text">BUILD,</span><span>REPEAT.</span>
        </div>
        <div id="footAnchor" className="foot-slot" aria-hidden><span>pieces → product</span></div>
      </div>
      <div className="wrap foot-social">
        <div id="footSocial" className="socials">
          {SOCIALS.map((s) => (
            <a key={s.k} href={s.href} target="_blank" rel="noopener" className="social" aria-label={s.k}><SocialSvg name={s.k} /><span className="tip">{s.k}</span></a>
          ))}
          <a href={`mailto:${profile.email}`} className="social" aria-label="Email">{MAIL_ICON}<span className="tip">Email</span></a>
        </div>
      </div>
      <div className="wrap foot-bar">
        <span className="foot-credit">Designed &amp; developed by {profile.name}</span>
        <span className="foot-contact"><a href={`mailto:${profile.email}`}>{profile.email}</a><a href={profile.github} target="_blank" rel="noopener">github.com/{profile.githubHandle}</a></span>
      </div>
    </footer>
  );
}
