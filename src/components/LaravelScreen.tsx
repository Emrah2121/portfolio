import Icon from "./Icon";

const RED = "#ff2d20";

// Same idea as the LinkedIn banner: PHP / Laravel title, motto, tool logos. Sizes use cqw of the laptop.
export default function LaravelScreen() {
  const logos = ["PHP", "Laravel", "MySQL", "Redis", "Docker", "GitLab"];
  return (
    <div className="absolute inset-0 overflow-hidden bg-gradient-to-br from-[#fffaf6] via-[#fbf3ee] to-[#f3e7e1] text-[#1f2230]">
      {/* faint isometric lines like the banner background */}
      <svg aria-hidden className="absolute -right-[6cqw] -top-[4cqw] h-[60cqw] w-[60cqw] text-[#ff2d20]/[0.09]" viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M100 10 178 55v90l-78 45-78-45V55z" />
        <path d="M100 40 152 70v60l-52 30-52-30V70z" />
        <path d="M100 10v30M178 55l-26 15M178 145l-26-15M100 190v-30M22 145l26-15M22 55l26 15" />
      </svg>

      <div className="relative flex h-full flex-col justify-center pl-[7cqw] pr-[4cqw]">
        <div className="flex items-center gap-[1.6cqw]">
          <Icon name="Laravel" className="h-[5.5cqw] w-[5.5cqw]" />
          <span className="text-[2.6cqw] font-semibold tracking-tight" style={{ color: RED }}>Laravel</span>
        </div>
        <p className="mt-[2.4cqw] text-[6.2cqw] font-bold leading-[1.02] tracking-tight">
          PHP / <span style={{ color: RED }}>Laravel</span>
        </p>
        <p className="text-[4.4cqw] font-semibold leading-tight tracking-tight">Backend Developer</p>
        <p className="mt-[1.6cqw] text-[2.3cqw] font-medium italic text-[#4a4e60]">Build. Optimize. Innovate.</p>

        <div className="mt-[3cqw] flex max-w-[50cqw] flex-wrap gap-[1.2cqw]">
          {logos.map((n) => (
            <span key={n} className="flex items-center gap-[0.8cqw] rounded-full bg-white px-[1.6cqw] py-[0.8cqw] text-[1.6cqw] font-semibold shadow-[0_2px_8px_-3px_rgba(0,0,0,.2)]">
              <Icon name={n} className="h-[2.2cqw] w-[2.2cqw]" />{n}
            </span>
          ))}
        </div>
      </div>

      {/* code card */}
      <div className="absolute bottom-[7cqw] right-[4cqw] w-[38cqw] overflow-hidden rounded-[1.4cqw] bg-[#1e1f2b] font-mono text-[1.45cqw] leading-[1.7] text-[#d6d8e4] shadow-[0_10px_30px_-10px_rgba(0,0,0,.5)]">
        <div className="flex items-center gap-[0.7cqw] border-b border-white/10 px-[1.6cqw] py-[1cqw]">
          <span className="h-[1cqw] w-[1cqw] rounded-full bg-[#ff5f57]" />
          <span className="h-[1cqw] w-[1cqw] rounded-full bg-[#febc2e]" />
          <span className="h-[1cqw] w-[1cqw] rounded-full bg-[#28c840]" />
          <span className="ml-[1cqw] text-white/45">routes/api.php</span>
        </div>
        <pre className="px-[1.8cqw] py-[1.4cqw] [font-variant-ligatures:none]">
<span className="text-[#c792ea]">Route</span>::<span className="text-[#82aaff]">middleware</span>(<span className="text-[#c3e88d]">&apos;auth:sanctum&apos;</span>){"\n"}
{"  "}-&gt;<span className="text-[#82aaff]">group</span>(<span className="text-[#c792ea]">function</span> () {"{"}{"\n"}
{"    "}<span className="text-[#c792ea]">Route</span>::<span className="text-[#82aaff]">apiResource</span>(<span className="text-[#c3e88d]">&apos;orders&apos;</span>,{"\n"}
{"      "}<span className="text-[#ffcb6b]">OrderController</span>::<span className="text-[#c792ea]">class</span>);{"\n"}
{"  "}{"}"});
        </pre>
        <div className="border-t border-white/10 px-[1.8cqw] py-[1cqw] text-[#a6accd]">
          <span className="text-[#c3e88d]">$</span> php artisan test <span className="ml-[1cqw] rounded-[0.4cqw] bg-[#22c55e]/20 px-[0.8cqw] text-[#4ade80]">PASS</span>
        </div>
      </div>
    </div>
  );
}
