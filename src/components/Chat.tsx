"use client";

import { useEffect, useRef, useState } from "react";
import { experience, profile, projects, toolkit } from "@/data";

type Msg = { me: boolean; html: string };

const BOT = (
  <svg viewBox="0 0 40 40" aria-hidden>
    <rect x="9" y="12" width="22" height="18" rx="5" fill="#fff" />
    <rect x="19" y="5" width="2" height="7" fill="#fff" />
    <circle cx="20" cy="5" r="2.4" fill="#3BFF5B" />
    <circle cx="15.5" cy="20" r="2.4" fill="#6366f1" />
    <circle cx="24.5" cy="20" r="2.4" fill="#6366f1" />
    <rect x="15" y="25" width="10" height="2" rx="1" fill="#8b5cf6" />
  </svg>
);

const SUGG = ["What does Amrah build?", "Which tech does he use?", "Is he open to work?", "How do I contact him?"];

const mail = `<a href="mailto:${profile.email}">${profile.email}</a>`;

function answer(q: string): string {
  const s = q.toLowerCase();
  if (/(hire|open|available|job|work with|freelance|role)/.test(s))
    return `Yes. Amrah is open to backend roles in Baku and to freelance work. The fastest way is email: ${mail}, or the form in the <a href="#contact">Enquiry</a> section.`;
  if (/(contact|email|reach|mail|linkedin|github|instagram)/.test(s))
    return `Email ${mail}. You can also find him on <a href="${profile.linkedin}" target="_blank" rel="noopener">LinkedIn</a> and <a href="${profile.github}" target="_blank" rel="noopener">GitHub</a>.`;
  if (/(tech|stack|tool|skill|laravel|php|node|language|docker)/.test(s))
    return `Mostly ${toolkit[0].items.slice(0, 5).join(", ")} on the back end, with ${toolkit.find((g) => g.title === "Data")?.items.slice(0, 3).join(", ") ?? "MySQL and Redis"} for data. Scroll to <a href="#skills">Skills</a> to see every key.`;
  if (/(experience|globalsoft|company|job|years)/.test(s))
    return `${experience[0].role} at ${experience[0].company}, ${experience[0].period}. He owned the back end of production sites: schema, API, caching and deploys.`;
  if (/(vision|chat|ai|bot)/.test(s))
    return `Vision Chat is his own product: an AI assistant that answers a shop's Instagram, WhatsApp and website messages day and night. Live at <a href="https://visionchat.online" target="_blank" rel="noopener">visionchat.online</a>.`;
  if (/(project|build|built|portfolio|site|store)/.test(s))
    return `${projects.length} live projects: ${projects.map((p) => p.name).join(", ")}. See them in <a href="#work">Work</a>.`;
  if (/(hi|hello|salam|hey)/.test(s)) return "Hi! Ask me about Amrah's projects, his stack, or how to reach him.";
  return `I only know about Amrah's work. Try one of the questions below, or write to him at ${mail}.`;
}

export default function Chat() {
  const [open, setOpen] = useState(false);
  const [log, setLog] = useState<Msg[]>([{ me: false, html: "Hi, I'm Vision, Amrah's assistant. Ask me anything about his work." }]);
  const [typing, setTyping] = useState(false);
  const [text, setText] = useState("");
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" });
  }, [log, typing]);

  function ask(q: string) {
    const v = q.trim();
    if (!v || typing) return;
    setLog((l) => [...l, { me: true, html: v.replace(/[<>&]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" })[c] as string) }]);
    setText("");
    setTyping(true);
    window.setTimeout(() => {
      setTyping(false);
      setLog((l) => [...l, { me: false, html: answer(v) }]);
    }, 700 + v.length * 8);
  }

  return (
    <div className="chat">
      <div className="chat-panel" hidden={!open} role="dialog" aria-label="Chat with Vision">
        <div className="chat-bar">
          <span className="title">ask-amrah.ai</span>
          <button className="chat-x" onClick={() => setOpen(false)} aria-label="Close">×</button>
        </div>
        <div className="chat-who">
          <span className="chat-ava">{BOT}</span>
          <div>
            <div className="chat-name">Vision</div>
            <div className="chat-note">answers about Amrah · usually instant</div>
          </div>
        </div>
        <div className="chat-log" ref={logRef} data-lenis-prevent>
          {log.map((m, i) => <div key={i} className={`msg ${m.me ? "me" : "bot"}`} dangerouslySetInnerHTML={{ __html: m.html }} />)}
          {typing ? <div className="typing"><i /><i /><i /></div> : null}
          {log.length < 3 ? <div className="chat-sugg">{SUGG.map((s) => <button key={s} onClick={() => ask(s)}>{s}</button>)}</div> : null}
        </div>
        <form className="chat-form" onSubmit={(e) => { e.preventDefault(); ask(text); }}>
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type a question..." aria-label="Message" />
          <button type="submit" aria-label="Send">↑</button>
        </form>
      </div>
      <button className="chat-launch" onClick={() => setOpen((o) => !o)} aria-label="Open chat" aria-expanded={open}>
        {BOT}
        <span className="chat-online" />
      </button>
    </div>
  );
}
