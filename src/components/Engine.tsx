"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

const GLYPHS = "█▓▒░<>/\\[]{}=+*#01";

function scramble(el: HTMLElement, final: string, dur = 1100) {
  const start = performance.now();
  const tick = (now: number) => {
    const p = Math.min(1, (now - start) / dur);
    const keep = Math.floor(final.length * p);
    let s = final.slice(0, keep);
    for (let i = keep; i < final.length; i++) s += final[i] === " " ? " " : GLYPHS[(Math.random() * GLYPHS.length) | 0];
    el.textContent = s;
    if (p < 1) requestAnimationFrame(tick);
    else el.textContent = final;
  };
  requestAnimationFrame(tick);
}

function drawAvatar(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  g.fillStyle = "#FFF4C2";
  g.fillRect(0, 0, w, h);
  g.strokeStyle = "rgba(11,11,9,.12)";
  g.lineWidth = 1;
  for (let x = 0; x < w; x += w / 10) {
    g.beginPath();
    g.moveTo(x, 0);
    g.lineTo(x, h);
    g.stroke();
  }
  for (let y = 0; y < h; y += w / 10) {
    g.beginPath();
    g.moveTo(0, y);
    g.lineTo(w, y);
    g.stroke();
  }
  const cx = w / 2;
  g.fillStyle = "#3BFF5B";
  g.beginPath();
  g.arc(cx, h * 0.44, w * 0.36, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = "#0B0B09";
  g.beginPath();
  g.moveTo(cx - w * 0.44, h);
  g.quadraticCurveTo(cx - w * 0.42, h * 0.7, cx - w * 0.16, h * 0.66);
  g.lineTo(cx + w * 0.16, h * 0.66);
  g.quadraticCurveTo(cx + w * 0.42, h * 0.7, cx + w * 0.44, h);
  g.fill();
  g.fillStyle = "#3BFF5B";
  g.fillRect(cx - w * 0.2, h * 0.82, w * 0.4, h * 0.012);
  g.fillStyle = "#D9A47E";
  g.fillRect(cx - w * 0.07, h * 0.56, w * 0.14, h * 0.12);
  g.beginPath();
  g.ellipse(cx, h * 0.44, w * 0.17, h * 0.17, 0, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = "#C88E68";
  g.beginPath();
  g.ellipse(cx - w * 0.17, h * 0.45, w * 0.03, h * 0.04, 0, 0, Math.PI * 2);
  g.ellipse(cx + w * 0.17, h * 0.45, w * 0.03, h * 0.04, 0, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = "#1E1A16";
  g.beginPath();
  g.ellipse(cx, h * 0.32, w * 0.19, h * 0.09, 0, Math.PI, 0);
  g.fill();
  g.fillRect(cx - w * 0.19, h * 0.31, w * 0.38, h * 0.04);
  g.beginPath();
  g.ellipse(cx, h * 0.54, w * 0.15, h * 0.08, 0, 0, Math.PI);
  g.fill();
  g.fillStyle = "#D9A47E";
  g.beginPath();
  g.ellipse(cx, h * 0.535, w * 0.06, h * 0.025, 0, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = "#0B0B09";
  g.fillRect(cx - w * 0.15, h * 0.42, w * 0.12, h * 0.05);
  g.fillRect(cx + w * 0.03, h * 0.42, w * 0.12, h * 0.05);
  g.fillRect(cx - w * 0.03, h * 0.43, w * 0.06, h * 0.012);
  g.fillStyle = "#3BFF5B";
  g.fillRect(cx - w * 0.13, h * 0.43, w * 0.03, h * 0.012);
  g.fillRect(cx + w * 0.05, h * 0.43, w * 0.03, h * 0.012);
  g.fillStyle = "#8a5a3c";
  g.fillRect(cx - w * 0.04, h * 0.565, w * 0.08, h * 0.01);
  return c;
}

export default function Engine() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const body = document.body;
    const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector<T>(s);
    const $$ = <T extends HTMLElement = HTMLElement>(s: string) => Array.from(document.querySelectorAll<T>(s));
    const offs: (() => void)[] = [];
    const mm = gsap.matchMedia();

    let lenis: Lenis | null = null;
    if (!reduced) {
      lenis = new Lenis({ lerp: 0.1 });
      lenis.on("scroll", ScrollTrigger.update);
      const raf = (t: number) => lenis?.raf(t * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      offs.push(() => gsap.ticker.remove(raf));
      lenis.stop();
    }

    $$<HTMLAnchorElement>("a[data-link]").forEach((a) => {
      const go = (e: MouseEvent) => {
        const id = a.getAttribute("href");
        if (!id?.startsWith("#")) return;
        const t = id === "#top" ? 0 : document.querySelector<HTMLElement>(id);
        if (t === null) return;
        e.preventDefault();
        closeMenu();
        if (lenis) lenis.scrollTo(t, { offset: 0, duration: 1.2 });
        else if (t === 0) scrollTo({ top: 0 });
        else t.scrollIntoView();
      };
      a.addEventListener("click", go);
      offs.push(() => a.removeEventListener("click", go));
    });

    const burger = $("#burger");
    const mnav = $("#mnav");
    function closeMenu() {
      mnav?.classList.remove("is-open");
      burger?.setAttribute("aria-expanded", "false");
      if (lenis) lenis.start();
    }
    const toggle = () => {
      const open = !mnav?.classList.contains("is-open");
      mnav?.classList.toggle("is-open", open);
      burger?.setAttribute("aria-expanded", String(open));
      if (open) lenis?.stop();
      else lenis?.start();
    };
    burger?.addEventListener("click", toggle);
    offs.push(() => burger?.removeEventListener("click", toggle));

    const nav = $("#nav");
    const meta = document.querySelector('meta[name="theme-color"]');
    let swapT = 0;
    const setTheme = (dark: boolean) => {
      if (body.classList.contains("is-dark") === dark) return;
      const root = document.documentElement;
      root.classList.add("theme-swap");
      clearTimeout(swapT);
      swapT = window.setTimeout(() => root.classList.remove("theme-swap"), 80);
      body.classList.toggle("is-dark", dark);
      meta?.setAttribute("content", dark ? "#0B0B09" : "#FFF4C2");
    };
    $$("[data-theme]").forEach((sec) => {
      ScrollTrigger.create({
        trigger: sec,
        start: "top 50%",
        end: "bottom 50%",
        onToggle: (s) => s.isActive && setTheme(sec.dataset.theme === "dark"),
      });
    });
    const links = $$<HTMLAnchorElement>(".nav-links a[data-link]");
    links.forEach((a) => {
      const sec = document.querySelector<HTMLElement>(a.getAttribute("href") ?? "");
      if (!sec) return;
      ScrollTrigger.create({
        trigger: sec,
        start: "top 50%",
        end: "bottom 50%",
        onToggle: (s) => a.classList.toggle("is-active", s.isActive),
      });
    });
    ScrollTrigger.create({ start: 40, end: "max", onToggle: (s) => nav?.classList.toggle("is-scrolled", s.isActive) });

    const clocks = $$("[data-clock]");
    const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Baku", hour: "2-digit", minute: "2-digit", second: "2-digit" });
    const tickClock = () => clocks.forEach((c) => (c.textContent = fmt.format(new Date())));
    tickClock();
    const clockId = window.setInterval(tickClock, 1000);
    offs.push(() => clearInterval(clockId));

    const tracks = $$(".band-track");
    let lastY = scrollY;
    let boost = 0;
    const bandX = tracks.map(() => 0);
    let halves = tracks.map((t) => t.scrollWidth / 2);
    const measureBands = () => (halves = tracks.map((t) => t.scrollWidth / 2));
    addEventListener("resize", measureBands);
    offs.push(() => removeEventListener("resize", measureBands));
    document.fonts?.ready.then(measureBands);
    const bandTick = () => {
      const dy = Math.abs(scrollY - lastY);
      lastY = scrollY;
      boost += (Math.min(dy * 0.6, 30) - boost) * 0.1;
      tracks.forEach((t, i) => {
        const dir = Number(t.dataset.dir ?? 1);
        const half = halves[i] || 1;
        bandX[i] -= dir * (0.6 + boost);
        if (bandX[i] <= -half) bandX[i] += half;
        if (bandX[i] > 0) bandX[i] -= half;
        t.style.transform = `translate3d(${bandX[i].toFixed(1)}px,0,0)`;
      });
    };
    if (!reduced) {
      gsap.ticker.add(bandTick);
      offs.push(() => gsap.ticker.remove(bandTick));
    }

    if (matchMedia("(hover: hover)").matches && !reduced) {
      $$("[data-magnetic]").forEach((el) => {
        const xTo = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3" });
        const yTo = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3" });
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          xTo((e.clientX - r.left - r.width / 2) * 0.22);
          yTo((e.clientY - r.top - r.height / 2) * 0.3);
        };
        const leave = () => {
          xTo(0);
          yTo(0);
        };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        offs.push(() => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
        });
      });
    }

    const canvas = $<HTMLCanvasElement>("#portraitCanvas");
    const frameEl = $("#portraitFrame");
    const readout = $("#pxReadout");
    const px = { intro: reduced ? 1 : 64, scroll: 0 };
    const hover = { on: false, x: 0, y: 0 };
    let src: HTMLCanvasElement | null = null;
    const work = document.createElement("canvas");
    let lastKey = "";
    const fit = (cv: HTMLCanvasElement, w: number, h: number) => {
      if (cv.width !== w) cv.width = w;
      if (cv.height !== h) cv.height = h;
    };
    const csz = { width: canvas?.clientWidth ?? 0, height: canvas?.clientHeight ?? 0 };
    const drawPortrait = () => {
      if (!canvas) return;
      const r = csz;
      const dpr = Math.min(devicePixelRatio, 2);
      const W = Math.max(1, Math.round(r.width * dpr));
      const H = Math.max(1, Math.round(r.height * dpr));
      if (canvas.width !== W || canvas.height !== H) {
        canvas.width = W;
        canvas.height = H;
        src = drawAvatar(W, H);
      }
      if (!src) src = drawAvatar(W, H);
      const g = canvas.getContext("2d")!;
      const block = Math.max(1, Math.round(px.intro + px.scroll));
      const key = `${W}x${H}:${block}:${hover.on ? `${Math.round(hover.x / 14)},${Math.round(hover.y / 14)}` : "-"}`;
      if (key === lastKey) return;
      lastKey = key;
      if (readout) readout.textContent = `PX ${String(block).padStart(2, "0")}`;
      g.imageSmoothingEnabled = false;
      if (block <= 1) g.drawImage(src, 0, 0);
      else {
        const sw = Math.max(1, Math.ceil(W / (block * dpr)));
        const sh = Math.max(1, Math.ceil(H / (block * dpr)));
        fit(work, sw, sh);
        const wg = work.getContext("2d")!;
        wg.imageSmoothingEnabled = true;
        wg.drawImage(src, 0, 0, sw, sh);
        g.clearRect(0, 0, W, H);
        g.drawImage(work, 0, 0, sw, sh, 0, 0, W, H);
      }
      if (hover.on) {
        const S = 150 * dpr;
        const grid = 14 * dpr;
        const x = Math.round((hover.x * dpr - S / 2) / grid) * grid;
        const y = Math.round((hover.y * dpr - S / 2) / grid) * grid;
        g.save();
        g.beginPath();
        g.rect(x, y, S, S);
        g.clip();
        g.imageSmoothingEnabled = false;
        const sw = Math.ceil(S / grid);
        fit(work, sw, sw);
        const wg = work.getContext("2d")!;
        wg.drawImage(src, x, y, S, S, 0, 0, sw, sw);
        g.drawImage(work, 0, 0, sw, sw, x, y, S, S);
        g.restore();
        g.strokeStyle = "#3BFF5B";
        g.lineWidth = 3 * dpr;
        g.strokeRect(x, y, S, S);
        g.fillStyle = "#0B0B09";
        g.fillRect(x, y - 20 * dpr, 92 * dpr, 20 * dpr);
        g.fillStyle = "#3BFF5B";
        g.font = `${11 * dpr}px ui-monospace, monospace`;
        g.textBaseline = "middle";
        g.fillText(`X:${Math.round(hover.x)} Y:${Math.round(hover.y)}`, x + 6 * dpr, y - 10 * dpr);
      }
    };
    if (canvas) {
      drawPortrait();
      const ro = new ResizeObserver((en) => {
        csz.width = en[0].contentRect.width;
        csz.height = en[0].contentRect.height;
        drawPortrait();
      });
      ro.observe(canvas);
      offs.push(() => ro.disconnect());
      if (matchMedia("(hover: hover)").matches) {
        const tilt = { rx: 0, ry: 0, tx: 0, ty: 0 };
        const stage = canvas.parentElement!;
        const move = (e: PointerEvent) => {
          const r = canvas.getBoundingClientRect();
          hover.on = true;
          hover.x = e.clientX - r.left;
          hover.y = e.clientY - r.top;
          tilt.ty = ((e.clientX - r.left) / r.width - 0.5) * 14;
          tilt.tx = -((e.clientY - r.top) / r.height - 0.5) * 10;
          drawPortrait();
        };
        const leave = () => {
          hover.on = false;
          tilt.tx = tilt.ty = 0;
          drawPortrait();
        };
        stage.addEventListener("pointermove", move);
        stage.addEventListener("pointerleave", leave);
        const tiltTick = () => {
          if (Math.abs(tilt.tx - tilt.rx) < 0.01 && Math.abs(tilt.ty - tilt.ry) < 0.01) return;
          tilt.rx += (tilt.tx - tilt.rx) * 0.08;
          tilt.ry += (tilt.ty - tilt.ry) * 0.08;
          if (frameEl && innerWidth > 900) frameEl.style.transform = `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`;
        };
        if (!reduced) gsap.ticker.add(tiltTick);
        offs.push(() => {
          stage.removeEventListener("pointermove", move);
          stage.removeEventListener("pointerleave", leave);
          gsap.ticker.remove(tiltTick);
        });
      }
    }

    const tape = $("#nameTape");
    const letters = $$("#nameBig > span");

    const heroIntro = () => {
      if (reduced) return;
      const tl = gsap.timeline();
      tl.fromTo(letters, { yPercent: 110, rotate: (i) => (i % 2 ? 12 : -12), opacity: 0 }, { yPercent: 0, rotate: 0, opacity: 1, duration: 0.9, ease: "back.out(1.6)", stagger: 0.06 }, 0);
      tl.to("[data-hero-in]", { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.09 }, 0.25);
      tl.fromTo(".hero-visual", { y: 80, rotate: 4, opacity: 0 }, { y: 0, rotate: 0, opacity: 1, duration: 1.1, ease: "power3.out" }, 0.2);
      tl.fromTo(".sticker", { scale: 0, rotate: -30, opacity: 0 }, { scale: 1, rotate: 0, opacity: 1, duration: 0.7, ease: "back.out(2)" }, 0.9);
      tl.to(px, { intro: 1, duration: 1.8, ease: "steps(14)", onUpdate: drawPortrait }, 0.3);
      if (tape) window.setTimeout(() => scramble(tape, tape.dataset.final ?? tape.textContent ?? "", 1100), 500);
      const drift = [-40, 30, -70, 50, -20, 80];
      const rot = [-6, 4, -3, 8, -5, 3];
      letters.forEach((l, i) => {
        gsap.to(l, { y: drift[i % 6], rotate: rot[i % 6], ease: "none", scrollTrigger: { trigger: "#top", start: "top top", end: "bottom top", scrub: 0.6 } });
      });
      mm.add("(min-width: 901px)", () => {
        gsap.to(px, { scroll: 26, ease: "none", onUpdate: drawPortrait, scrollTrigger: { trigger: "#top", start: "top top", end: "bottom top", scrub: true } });
      });
    };

    if (!reduced) {
      $$("[data-scramble]").forEach((el) => {
        const final = el.textContent ?? "";
        ScrollTrigger.create({ trigger: el, start: "top 85%", once: true, onEnter: () => scramble(el, final, 900) });
      });

      ScrollTrigger.batch("[data-reveal]", {
        start: "top 88%",
        once: true,
        onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.08, overwrite: true }),
      });

      const words = $$(".approach-lead .w");
      if (words.length)
        gsap.fromTo(words, { opacity: 0.14 }, { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: { trigger: ".approach-lead", start: "top 80%", end: "bottom 40%", scrub: true } });

      $$("[data-count]").forEach((el) => {
        const n = Number(el.dataset.count);
        const o = { v: 0 };
        el.textContent = "0";
        gsap.to(o, {
          v: n,
          duration: 1.4,
          ease: `steps(${Math.min(n, 24)})`,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
          onUpdate: () => (el.textContent = String(Math.round(o.v))),
        });
      });

      const fill = $("#expFill");
      if (fill) gsap.fromTo(fill, { height: "0%" }, { height: "100%", ease: "none", scrollTrigger: { trigger: ".exp-list", start: "top 60%", end: "bottom 60%", scrub: true } });

      $$(".foot-words span").forEach((s, i) => {
        gsap.fromTo(s, { xPercent: i % 2 ? 40 : -40, opacity: 0 }, { xPercent: 0, opacity: 1, ease: "none", scrollTrigger: { trigger: ".foot", start: `top ${95 - i * 6}%`, end: `top ${50 - i * 6}%`, scrub: 0.6 } });
      });

      const track = $("#hworkTrack");
      const num = $("#hworkNum");
      const bar = $("#hworkBar");
      const cards = $$(".pcard");
      mm.add("(min-width: 901px)", () => {
        if (!track) return;
        const dist = () => Math.max(0, track.scrollWidth - innerWidth);
        const tween = gsap.to(track, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: {
            trigger: "#hwork",
            pin: true,
            anticipatePin: 1,
            start: "top top",
            end: () => `+=${Math.round(dist() * 1.2)}`,
            scrub: true,
            invalidateOnRefresh: true,
            onUpdate: (s) => {
              if (bar) bar.style.clipPath = `inset(0 ${(100 - s.progress * 100).toFixed(2)}% 0 0)`;
              const n = String(Math.min(cards.length, 1 + Math.floor(s.progress * cards.length))).padStart(2, "0");
              if (num && num.textContent !== n) num.textContent = n;
            },
          },
        });
        return () => tween.kill();
      });
    }

    const rows = $$(".skill-row");
    rows.forEach((row) => {
      ScrollTrigger.create({
        trigger: row,
        start: "top 58%",
        end: "bottom 58%",
        onToggle: (s) => row.classList.toggle("is-focus", s.isActive),
      });
    });
    const tools = $$(".tool[data-tool]");
    const onKbHover = (e: Event) => {
      const name = (e as CustomEvent<string | null>).detail;
      tools.forEach((t) => t.classList.toggle("is-lit", t.dataset.tool === name));
      rows.forEach((r) => r.classList.toggle("is-key", !!name && (r.dataset.tools ?? "").split("|").includes(name)));
      if (name) {
        const t = tools.find((x) => x.dataset.tool === name);
        if (t) {
          t.classList.remove("is-flash");
          void t.offsetWidth;
          t.classList.add("is-flash");
        }
      }
    };
    addEventListener("kb:hover", onKbHover);
    offs.push(() => removeEventListener("kb:hover", onKbHover));
    tools.forEach((t) => {
      const enter = () => {
        dispatchEvent(new CustomEvent("kb:press", { detail: t.dataset.tool }));
        t.classList.add("is-lit");
      };
      const leave = () => {
        dispatchEvent(new CustomEvent("kb:press", { detail: null }));
        t.classList.remove("is-lit");
      };
      t.addEventListener("pointerenter", enter);
      t.addEventListener("pointerleave", leave);
      offs.push(() => {
        t.removeEventListener("pointerenter", enter);
        t.removeEventListener("pointerleave", leave);
      });
    });

    const footBar = $(".foot-bar");
    let lastLift = -1;
    if (footBar)
      ScrollTrigger.create({
        trigger: footBar,
        start: "top bottom",
        end: "bottom bottom",
        onUpdate: (st) => {
          const lift = Math.round(st.progress * Math.min(110, footBar.offsetHeight));
          if (lift === lastLift) return;
          lastLift = lift;
          document.documentElement.style.setProperty("--fab-lift", `${lift}px`);
        },
      });

    const boot = $("#boot");
    const grid = $("#bootGrid");
    const numEl = $("#bootNum");
    const barEl = $("#bootBar");
    const finish = () => {
      body.classList.add("boot-done");
      body.classList.remove("is-booting");
      lenis?.start();
      ScrollTrigger.refresh();
      heroIntro();
    };
    if (reduced || !boot || !grid) {
      boot?.remove();
      finish();
    } else {
      const cols = innerWidth < 700 ? 8 : 14;
      const size = innerWidth / cols;
      const rowsN = Math.ceil(innerHeight / size);
      grid.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
      grid.style.gridTemplateRows = `repeat(${rowsN}, 1fr)`;
      grid.innerHTML = "<i></i>".repeat(cols * rowsN);
      const cells = Array.from(grid.children);
      const ready = Promise.race([document.fonts?.ready ?? Promise.resolve(), new Promise((r) => setTimeout(r, 2500))]);
      ready.then(() => {
        const o = { v: 0 };
        const tl = gsap.timeline();
        tl.to(o, {
          v: 100,
          duration: 1.3,
          ease: "steps(20)",
          onUpdate: () => {
            const v = Math.round(o.v);
            if (numEl) numEl.textContent = String(v).padStart(2, "0");
            if (barEl) barEl.style.width = `${v}%`;
          },
        });
        tl.to(".boot-ui", { opacity: 0, duration: 0.2 }, "+=0.15");
        tl.to(cells, { opacity: 0, duration: 0.01, stagger: { each: 0.006, from: "random" } });
        tl.call(finish, [], "-=0.5");
        tl.call(() => boot.remove());
      });
    }

    return () => {
      offs.forEach((f) => f());
      mm.revert();
      ScrollTrigger.getAll().forEach((t) => t.kill());
      lenis?.destroy();
    };
  }, []);

  return null;
}
