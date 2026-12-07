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
      className="rounded-md border border-rule bg-white px-3 py-2 text-sm text-muted hover:text-ink"
    >
      {copied ? "Copied" : "Copy"}
    </button>
  );
}
