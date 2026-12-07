"use client";
import { useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        await navigator.clipboard.writeText(email);
        setCopied(true);
        setTimeout(() => setCopied(false), 1600);
      }}
      className="rounded-full border border-rule bg-surface px-4 py-2.5 text-sm text-muted hover:text-ink"
    >
      {copied ? "Copied" : "Copy"}
    </button>
  );
}
