import Image from "next/image";

/** iPhone with iOS Safari: status bar on top, floating address bar at the bottom. Sizes scale with the phone width. */
export function Phone({ domain, logo, shot, className = "", priority = false }: { domain: string; logo: string; shot: string; className?: string; priority?: boolean }) {
  return (
    <div className={`@container ${className}`}>
    <div className="aspect-[390/844] rounded-[15cqw] bg-[#0b0b0d] p-[2.6cqw] shadow-[0_30px_60px_-20px_rgba(0,0,0,.45)] ring-1 ring-black/10">
      <div className="relative h-full w-full overflow-hidden rounded-[12.5cqw] bg-white">
        <div className="absolute inset-x-0 top-0 z-10 flex h-[12cqw] items-end justify-between bg-white px-[8cqw] pb-[1.8cqw] text-[3.6cqw] font-semibold text-black">
          <span>9:41</span>
          <span className="flex items-center gap-[1.4cqw]">
            <svg viewBox="0 0 18 12" className="h-[3cqw]" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5.5" width="3" height="6.5" rx="1" /><rect x="10" y="3" width="3" height="9" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" /></svg>
            <svg viewBox="0 0 16 12" className="h-[3cqw]" fill="currentColor"><path d="M8 2.6c2.3 0 4.4.9 6 2.4l1.2-1.3A10.4 10.4 0 0 0 8 .8C5.2.8 2.6 1.9.8 3.7L2 5c1.6-1.5 3.7-2.4 6-2.4Zm0 3.6c1.3 0 2.5.5 3.4 1.3l1.2-1.3A6.6 6.6 0 0 0 8 4.4c-1.8 0-3.4.7-4.6 1.8l1.2 1.3c.9-.8 2.1-1.3 3.4-1.3Zm0 3.6c-.5 0-.9.2-1.2.5L8 11.6l1.2-1.3c-.3-.3-.7-.5-1.2-.5Z" /></svg>
            <span className="relative flex h-[3.2cqw] w-[6.6cqw] items-center rounded-[1cqw] border border-black/40 p-[0.5cqw]"><span className="h-full w-[75%] rounded-[0.5cqw] bg-black" /></span>
          </span>
        </div>
        <div className="absolute left-1/2 top-[2.6cqw] z-20 h-[8.4cqw] w-[28cqw] -translate-x-1/2 rounded-full bg-black" />
        <div className="absolute inset-x-0 bottom-0 top-[12cqw]">
          <Image src={shot} alt={`${domain} on an iPhone`} fill priority={priority} sizes="320px" className="object-cover object-top" />
        </div>
        <div className="absolute inset-x-[4cqw] bottom-[6cqw] z-10 flex items-center gap-[2cqw]">
          <span className="grid h-[11cqw] w-[11cqw] place-items-center rounded-full bg-white/85 text-[5cqw] text-black shadow-md backdrop-blur">‹</span>
          <span className="flex h-[11cqw] flex-1 items-center justify-center gap-[1.6cqw] rounded-full bg-white/85 px-[3cqw] text-[3.6cqw] font-medium text-black shadow-md backdrop-blur">
            <Image src={logo} alt="" width={14} height={14} className="h-[3.8cqw] w-[3.8cqw] rounded-[0.8cqw] object-contain" unoptimized />
            <span className="truncate">{domain}</span>
          </span>
          <span className="grid h-[11cqw] w-[11cqw] place-items-center rounded-full bg-white/85 text-[4cqw] font-bold text-black shadow-md backdrop-blur">···</span>
        </div>
        <div className="absolute bottom-[1.8cqw] left-1/2 z-10 h-[1.2cqw] w-[34cqw] -translate-x-1/2 rounded-full bg-black/85" />
      </div>
    </div>
    </div>
  );
}

/** Safari on a Mac: coloured window buttons, centred address field. */
export function SafariWindow({ domain, logo, shot, className = "" }: { domain: string; logo: string; shot: string; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-xl bg-white shadow-[0_30px_60px_-25px_rgba(0,0,0,.45)] ring-1 ring-black/10 ${className}`}>
      <div className="flex items-center gap-3 border-b border-black/5 bg-[#f4f4f5] px-3.5 py-2.5">
        <span className="flex gap-1.5">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        </span>
        <span className="mx-auto flex min-w-0 items-center gap-2 rounded-md bg-black/[0.06] px-3 py-1 text-[11px] text-black/60">
          <svg viewBox="0 0 12 14" className="h-2.5 w-2.5" fill="currentColor"><path d="M2 6V4a4 4 0 1 1 8 0v2h.5c.8 0 1.5.7 1.5 1.5v5c0 .8-.7 1.5-1.5 1.5h-9C.7 14 0 13.3 0 12.5v-5C0 6.7.7 6 1.5 6H2Zm2 0h4V4a2 2 0 1 0-4 0v2Z" /></svg>
          <Image src={logo} alt="" width={12} height={12} className="h-3 w-3 rounded-sm object-contain" unoptimized />
          <span className="truncate">{domain}</span>
        </span>
        <span className="w-[42px]" />
      </div>
      <Image src={shot} alt={`${domain} in Safari`} width={1440} height={900} sizes="(min-width: 1100px) 700px, 100vw" className="block h-auto w-full" />
    </div>
  );
}
