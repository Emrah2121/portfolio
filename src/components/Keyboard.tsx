"use client";
import Icon, { hasIcon, iconHex } from "./Icon";
import { toolkit } from "@/data";

const SKIP = new Set(["pgvector", "BullMQ", "Instagram API", "WhatsApp Cloud API", "Claude", "Claude Code"]);

export const KEYS = Array.from(new Set(toolkit.flatMap((g) => g.items))).filter((n) => hasIcon(n) && !SKIP.has(n));

function shade(hex: string, k: number) {
  const n = parseInt(hex, 16);
  const f = (v: number) => Math.max(0, Math.min(255, Math.round(v * k)));
  return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
}

function light(hex: string) {
  const n = parseInt(hex, 16);
  return 0.2126 * (n >> 16) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255) > 150;
}

export default function Keyboard({
  active,
  onKey,
  className = "",
  cols = 6,
}: {
  active?: string | null;
  onKey?: (name: string | null) => void;
  className?: string;
  cols?: number;
}) {
  return (
    <div className={`keyboard rounded-[22px] border-[3px] border-ink bg-[#1b1b18] p-3.5 shadow-[0_0_0_3px_#22c55e,0_30px_0_-6px_#0b0b09,0_40px_60px_-20px_rgba(0,0,0,.6)] ${className}`}>
      <div className="grid gap-2.5" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
        {KEYS.map((n) => {
          const hex = iconHex(n);
          const dark = hex === "000000" || hex === "181717" || hex === "0b0b09";
          const face = dark ? "#2a2a26" : `#${hex}`;
          const edge = dark ? "#0b0b09" : shade(hex, 0.62);
          const ink = !dark && light(hex) ? "#0b0b09" : "#ffffff";
          return (
            <button
              key={n}
              type="button"
              aria-label={n}
              onMouseEnter={() => onKey?.(n)}
              onMouseLeave={() => onKey?.(null)}
              onFocus={() => onKey?.(n)}
              onBlur={() => onKey?.(null)}
              className={`keycap grid aspect-square place-items-center rounded-[9px] ${active === n ? "on" : ""}`}
              style={{ background: face, color: ink, ["--edge" as string]: edge }}
            >
              <Icon name={n} mono className="h-[46%] w-[46%]" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
