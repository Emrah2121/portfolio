"use client";
import { useEffect, useRef } from "react";

export default function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0;
    let stars: { x: number; y: number; z: number; tw: number }[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      c.width = w * dpr; c.height = h * dpr;
      c.style.width = w + "px"; c.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round((w * h) / 9000);
      stars = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, z: Math.random(), tw: Math.random() * 6.28 }));
    };

    let scroll = 0;
    const onScroll = () => { scroll = window.scrollY; };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        const y = (((s.y - scroll * (0.05 + s.z * 0.15)) % h) + h) % h;
        const a = 0.25 + 0.55 * s.z * (0.6 + 0.4 * Math.sin(t / 900 + s.tw));
        ctx.fillStyle = `rgba(${200 + s.z * 55}, ${190 + s.z * 40}, 255, ${a})`;
        ctx.beginPath();
        ctx.arc(s.x, y, 0.4 + s.z * 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!reduce) raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); window.removeEventListener("scroll", onScroll); };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -left-40 -top-40 h-[560px] w-[560px] rounded-full bg-violet-700/25 blur-[140px]" />
      <div className="absolute -right-32 top-1/3 h-[520px] w-[520px] rounded-full bg-fuchsia-600/15 blur-[150px]" />
      <div className="absolute bottom-[-200px] left-1/3 h-[480px] w-[480px] rounded-full bg-indigo-700/20 blur-[150px]" />
      <canvas ref={ref} className="absolute inset-0" />
      <div className="grid-fade absolute inset-0" />
    </div>
  );
}
