"use client";

import { useState } from "react";
import { profile } from "@/data";

const TYPES = ["Job Opportunity", "Freelance Work", "Collaborations", "Others"];

export default function ContactForm() {
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const [bad, setBad] = useState<string[]>([]);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (f.get("website")) return;
    const name = String(f.get("name") ?? "").trim();
    const email = String(f.get("email") ?? "").trim();
    const phone = String(f.get("phone") ?? "").trim();
    const type = String(f.get("type") ?? "Others");
    const message = String(f.get("message") ?? "").trim();
    const miss: string[] = [];
    if (!name) miss.push("name");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) miss.push("email");
    if (message.length < 5) miss.push("message");
    setBad(miss);
    if (miss.length) {
      setStatus({ ok: false, text: "Please fill in your name, a valid email and a short message." });
      return;
    }
    const body = `${message}\n\n— ${name}\n${email}${phone ? `\n${phone}` : ""}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`[Portfolio] ${type} — ${name}`)}&body=${encodeURIComponent(body)}`;
    setStatus({ ok: true, text: "Your email app is opening with the message ready. Hit send there." });
  }

  const cls = (k: string) => (bad.includes(k) ? "invalid" : undefined);

  return (
    <form className="form" onSubmit={submit} noValidate>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" style={{ position: "absolute", left: "-9999px" }} aria-hidden />
      <div className="field-row">
        <label className="field">
          <span className="field-label">Your name <em>*</em></span>
          <input name="name" placeholder="Jane Doe" autoComplete="name" className={cls("name")} />
        </label>
        <label className="field">
          <span className="field-label">Email <em>*</em></span>
          <input name="email" type="email" placeholder="jane@company.com" autoComplete="email" className={cls("email")} />
        </label>
      </div>
      <label className="field">
        <span className="field-label">Phone (optional)</span>
        <input name="phone" type="tel" placeholder="+994 ..." autoComplete="tel" />
      </label>
      <fieldset className="field">
        <legend className="field-label">What is it about?</legend>
        <div className="chips-wrap">
          {TYPES.map((t, i) => (
            <label key={t} className="chip-opt">
              <input type="radio" name="type" value={t} defaultChecked={i === 0} />
              <span>{t}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label className="field">
        <span className="field-label">Message <em>*</em></span>
        <textarea name="message" rows={5} placeholder="A few lines about the role or the project..." className={cls("message")} />
      </label>
      <div className="form-foot">
        <button type="submit" className="btn btn-neon" data-magnetic>Send message →</button>
        {status ? <p className={`form-status ${status.ok ? "ok" : "err"}`} role="status">{status.text}</p> : null}
      </div>
    </form>
  );
}
