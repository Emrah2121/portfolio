import Image from "next/image";

const iconCls = "h-[15px] w-[15px] text-black/45 dark:text-white/45";

function Toolbar({ domain, logo, compact = false }: { domain: string; logo: string; compact?: boolean }) {
  return (
    <div className={`relative flex items-center gap-3 border-b border-black/[0.06] bg-[#f6f6f8]/95 px-3.5 dark:border-white/[0.06] dark:bg-[#2b2b30] ${compact ? "h-8" : "h-11"}`}>
      <span className="flex shrink-0 gap-[7px]">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57] ring-1 ring-black/10" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e] ring-1 ring-black/10" />
        <span className="h-3 w-3 rounded-full bg-[#28c840] ring-1 ring-black/10" />
      </span>
      <span className="hidden items-center gap-3 @[480px]:flex">
        <svg viewBox="0 0 20 20" className={iconCls} fill="none" stroke="currentColor" strokeWidth={1.6}><rect x="2.5" y="3.5" width="15" height="13" rx="3" /><path d="M8 3.5v13" /></svg>
        <svg viewBox="0 0 20 20" className={iconCls} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><path d="M12 4 6 10l6 6" /></svg>
        <svg viewBox="0 0 20 20" className={`${iconCls} opacity-50`} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><path d="m8 4 6 6-6 6" /></svg>
      </span>
      <span className={`absolute left-1/2 flex w-[52%] max-w-[380px] -translate-x-1/2 items-center justify-center gap-2 rounded-full bg-black/[0.055] px-3 text-black/70 dark:bg-white/[0.08] dark:text-white/75 ${compact ? "h-5 text-[10px]" : "h-7 text-[12px]"}`}>
        <Image src={logo} alt="" width={14} height={14} className="h-3.5 w-3.5 rounded-[3px] object-contain" unoptimized />
        <span className="truncate font-medium">{domain}</span>
      </span>
      <span className="ml-auto hidden items-center gap-3.5 @[480px]:flex">
        <svg viewBox="0 0 20 20" className={iconCls} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round"><path d="M10 12.5V3M6.5 6.5 10 3l3.5 3.5M6 9H5a1.5 1.5 0 0 0-1.5 1.5v5A1.5 1.5 0 0 0 5 17h10a1.5 1.5 0 0 0 1.5-1.5v-5A1.5 1.5 0 0 0 15 9h-1" /></svg>
        <svg viewBox="0 0 20 20" className={iconCls} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round"><path d="M10 4v12M4 10h12" /></svg>
        <svg viewBox="0 0 20 20" className={iconCls} fill="none" stroke="currentColor" strokeWidth={1.6}><rect x="3" y="6" width="10" height="10" rx="2" /><path d="M7 3.5h7.5A2.5 2.5 0 0 1 17 6v7.5" /></svg>
      </span>
    </div>
  );
}

/** Safari window in the current macOS / iOS style: frosted toolbar, centred pill address field. */
export function SafariWindow({ domain, logo, shot, priority = false, className = "" }: { domain: string; logo: string; shot: string; priority?: boolean; className?: string }) {
  return (
    <div className={`@container overflow-hidden rounded-2xl bg-white shadow-[0_24px_50px_-20px_rgba(30,20,60,.35)] ring-1 ring-black/[0.08] dark:ring-white/10 ${className}`}>
      <Toolbar domain={domain} logo={logo} />
      <div className="relative aspect-[16/10]">
        <Image src={shot} alt={`${domain} in Safari`} fill priority={priority} sizes="(min-width: 1100px) 760px, 100vw" className="object-cover object-top" />
      </div>
    </div>
  );
}

/** MacBook with Safari open full screen. */
export function Laptop({ domain, logo, shot, priority = false }: { domain: string; logo: string; shot: string; priority?: boolean }) {
  return (
    <div className="@container px-[5%]">
      <div className="rounded-t-[18px] bg-[#1c1c1e] p-[1.8%] pb-[2.2%] shadow-[0_30px_60px_-25px_rgba(30,20,60,.5)] ring-1 ring-black/30">
        <div className="relative overflow-hidden rounded-[6px] bg-white">
          <span className="absolute left-1/2 top-0 z-10 h-[10px] w-[18%] -translate-x-1/2 rounded-b-md bg-[#1c1c1e]" />
          <Toolbar domain={domain} logo={logo} compact />
          <div className="relative aspect-[16/9.2]">
            <Image src={shot} alt={`${domain} on a laptop`} fill priority={priority} sizes="(min-width: 1100px) 560px, 100vw" className="object-cover object-top" />
          </div>
        </div>
      </div>
      <div className="relative -mx-[6%] h-[14px] rounded-b-[14px] bg-gradient-to-b from-[#e2e2e6] to-[#a9a9b0] shadow-[0_12px_20px_-10px_rgba(0,0,0,.4)] dark:from-[#5a5a62] dark:to-[#2c2c31]">
        <span className="absolute left-1/2 top-0 h-[5px] w-[16%] -translate-x-1/2 rounded-b-md bg-black/15" />
      </div>
    </div>
  );
}
