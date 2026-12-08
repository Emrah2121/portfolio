"use client";
import { useEffect, useRef } from "react";
import { KEYS } from "./keys";
import { iconPath } from "./Icon";

const COLS = 7;
const U = 1;
const GAP = 0.14;

function rand(seed: number) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (v: number) => {
  const t = clamp(v);
  return t * t * (3 - 2 * t);
};
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function luminance(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}

function shade(hex: string, k: number) {
  const n = parseInt(hex.slice(1), 16);
  const f = (v: number) => Math.max(0, Math.min(255, Math.round(v * k)));
  return `#${((f((n >> 16) & 255) << 16) | (f((n >> 8) & 255) << 8) | f(n & 255)).toString(16).padStart(6, "0")}`;
}

function capStyle(label: string | undefined, color: string) {
  const lum = luminance(color);
  if (label) {
    if (lum < 0.15) return { face: "#141412", ink: "#3BFF5B" };
    return { face: color, ink: lum > 0.55 ? "#0B0B09" : "#FFFFFF" };
  }
  if (lum > 0.85) return { face: "#F6F3E4", ink: "#0B0B09" };
  if (lum < 0.12) return { face: "#141412", ink: "#FFFFFF" };
  return { face: color, ink: lum > 0.62 ? "#0B0B09" : "#FFFFFF" };
}

function drawCap(name: string, label: string | undefined, face: string, ink: string) {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  g.fillStyle = shade(face, 0.82);
  g.fillRect(0, 0, 256, 256);
  const r = 34;
  g.beginPath();
  g.roundRect(18, 14, 220, 220, r);
  g.fillStyle = face;
  g.fill();
  const hi = g.createRadialGradient(90, 70, 10, 110, 100, 200);
  hi.addColorStop(0, "rgba(255,255,255,.28)");
  hi.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = hi;
  g.fill();
  const lo = g.createLinearGradient(0, 120, 0, 234);
  lo.addColorStop(0, "rgba(0,0,0,0)");
  lo.addColorStop(1, "rgba(0,0,0,.14)");
  g.fillStyle = lo;
  g.fill();
  g.fillStyle = ink;
  if (label) {
    g.textAlign = "center";
    g.textBaseline = "middle";
    let size = 74;
    g.font = `700 ${size}px "Space Grotesk", system-ui, sans-serif`;
    while (g.measureText(label).width > 190 && size > 30) {
      size -= 2;
      g.font = `700 ${size}px "Space Grotesk", system-ui, sans-serif`;
    }
    g.fillText(label, 128, 128);
  } else {
    g.save();
    g.translate(128 - 70, 124 - 70);
    g.scale(70 / 12, 70 / 12);
    g.fill(new Path2D(iconPath(name)));
    g.restore();
  }
  return c;
}

export default function KeyScene() {
  const ref = useRef<HTMLCanvasElement>(null);
  const trail = useRef<HTMLCanvasElement>(null);
  const tip = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let alive = true;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      const { RoundedBoxGeometry } = await import("three/examples/jsm/geometries/RoundedBoxGeometry.js");
      await document.fonts?.ready;
      const canvas = ref.current;
      if (!alive || !canvas) return;

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: devicePixelRatio < 2, powerPreference: "high-performance" });
      } catch {
        return;
      }
      document.documentElement.classList.add("has-3d");
      renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth <= 900 ? 1 : 1.5));
      renderer.outputColorSpace = THREE.SRGBColorSpace;

      const scene = new THREE.Scene();
      const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, -4000, 4000);
      cam.position.z = 2000;
      scene.add(new THREE.AmbientLight(0xffffff, 1.6));
      const sun = new THREE.DirectionalLight(0xffffff, 2.2);
      sun.position.set(-0.5, 0.9, 1.2);
      scene.add(sun);

      const rows = Math.ceil(KEYS.length / COLS);
      const W = COLS * U + (COLS - 1) * GAP;
      const H = rows * U + (rows - 1) * GAP;
      const PW = W + 0.9;

      const board = new THREE.Group();
      const plateMat = new THREE.MeshLambertMaterial({ color: 0x1c1c19, transparent: true });
      const rimMat = new THREE.MeshBasicMaterial({ color: 0x3bff5b, transparent: true });
      const plate = new THREE.Mesh(new RoundedBoxGeometry(W + 0.7, H + 0.7, 0.55, 3, 0.27), plateMat);
      plate.position.z = -0.42;
      const rim = new THREE.Mesh(new RoundedBoxGeometry(W + 0.7, H + 0.7, 0.4, 3, 0.27), rimMat);
      rim.position.set(0.16, -0.2, -0.66);
      board.add(rim, plate);
      scene.add(board);

      const keyGeo = new RoundedBoxGeometry(U * 0.94, U * 0.94, 0.72, 2, 0.2);
      const disposables: { dispose: () => void }[] = [keyGeo, plateMat, rimMat, plate.geometry, rim.geometry];

      const keys = KEYS.map((k, i) => {
        const st = capStyle(k.label, k.color);
        const tex = new THREE.CanvasTexture(drawCap(k.name, k.label, st.face, st.ink));
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 4;
        const side = new THREE.MeshLambertMaterial({ color: new THREE.Color(shade(st.face, 0.72)) });
        const top = new THREE.MeshLambertMaterial({ map: tex, emissive: new THREE.Color(0x3bff5b), emissiveIntensity: 0 });
        disposables.push(tex, side, top);
        const mesh = new THREE.Mesh(keyGeo, [side, side, side, side, top, side]);
        mesh.userData.name = k.name;
        scene.add(mesh);
        const col = i % COLS;
        const row = Math.floor(i / COLS);
        const sideSign = i % 2 ? -1 : 1;
        return {
          name: k.name,
          mesh,
          top,
          home: new THREE.Vector3(col * (U + GAP) - W / 2 + U / 2, -(row * (U + GAP) - H / 2 + U / 2), 0),
          sx: sideSign * (0.12 + rand(i + 3) * 0.36),
          sy: rand(i + 11),
          sz: (rand(i + 13) - 0.5) * 600,
          size: 26 + rand(i + 17) * 26,
          par: 0.2 + rand(i + 19) * 0.7,
          ph: rand(i + 23) * Math.PI * 2,
          rx: rand(i + 29) * Math.PI * 2,
          ry: rand(i + 31) * Math.PI * 2,
          rz: rand(i + 37) * Math.PI * 2,
          vr: 0.15 + rand(i + 41) * 0.35,
          delay: rand(i + 47) * 0.35,
          press: 0,
          glow: 0,
        };
      });

      if (matchMedia("(max-width: 900px), (pointer: coarse)").matches) {
        const SW = 900, SH = 680;
        renderer.setPixelRatio(1);
        renderer.setSize(SW, SH, false);
        cam.left = -SW / 2;
        cam.right = SW / 2;
        cam.top = SH / 2;
        cam.bottom = -SH / 2;
        cam.updateProjectionMatrix();
        const sc = (SW * 0.84) / PW;
        board.position.set(0, 10, 0);
        board.rotation.set(-0.5, 0.16, -0.24, "XYZ");
        board.scale.setScalar(sc);
        board.updateMatrixWorld();
        plateMat.opacity = rimMat.opacity = 1;
        for (const k of keys) {
          k.mesh.position.copy(k.home).applyMatrix4(board.matrixWorld);
          k.mesh.quaternion.copy(board.quaternion);
          k.mesh.scale.setScalar(sc);
        }
        renderer.render(scene, cam);
        const url = canvas.toDataURL("image/png");
        disposables.forEach((d) => d.dispose());
        renderer.dispose();
        canvas.style.display = "none";
        const imgs: HTMLImageElement[] = [];
        for (const id of ["kbHeroSlot", "kbDock", "footAnchor"]) {
          const host = document.getElementById(id);
          if (!host) continue;
          const img = document.createElement("img");
          img.src = url;
          img.alt = "";
          img.className = "kb-shot";
          img.decoding = "async";
          host.appendChild(img);
          imgs.push(img);
        }
        const io = new IntersectionObserver((en) => en.forEach((e) => e.target.classList.toggle("is-in", e.isIntersecting)), { threshold: 0.25 });
        imgs.forEach((i) => io.observe(i));
        cleanup = () => {
          io.disconnect();
          imgs.forEach((i) => i.remove());
          document.documentElement.classList.remove("has-3d");
        };
        return;
      }

      let w = innerWidth, h = innerHeight;
      const mq = matchMedia("(max-width: 900px), (pointer: coarse)");
      let lite = mq.matches;
      let hidden = false;
      const resize = () => {
        lite = mq.matches;
        w = innerWidth;
        h = innerHeight;
        renderer.setSize(w, h, false);
        cam.left = -w / 2;
        cam.right = w / 2;
        cam.top = h / 2;
        cam.bottom = -h / 2;
        cam.updateProjectionMatrix();
      };
      resize();
      addEventListener("resize", resize);

      const ptr = { x: -9999, y: -9999, nx: 0, ny: 0, moved: false };
      let lastSy = -1;
      let frameSy = -1;
      let lastA = -1;
      let skip = 0;
      const onMove = (e: PointerEvent) => {
        ptr.x = e.clientX;
        ptr.y = e.clientY;
        ptr.nx = (e.clientX / w) * 2 - 1;
        ptr.ny = -(e.clientY / h) * 2 + 1;
        ptr.moved = true;
      };
      addEventListener("pointermove", onMove, { passive: true });

      let external: string | null = null;
      const onPress = (e: Event) => {
        external = (e as CustomEvent<string | null>).detail;
      };
      addEventListener("kb:press", onPress);

      let actx: AudioContext | null = null;
      const click = () => {
        try {
          if (!actx || actx.state !== "running") return;
          const t = actx.currentTime;
          const o = actx.createOscillator();
          const gn = actx.createGain();
          o.type = "square";
          o.frequency.setValueAtTime(1900 + Math.random() * 500, t);
          o.frequency.exponentialRampToValueAtTime(600, t + 0.03);
          gn.gain.setValueAtTime(0.035, t);
          gn.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
          o.connect(gn).connect(actx.destination);
          o.start(t);
          o.stop(t + 0.06);
        } catch {}
      };
      const unlock = () => {
        try {
          actx ??= new AudioContext();
          actx.resume();
        } catch {}
      };
      addEventListener("pointerdown", unlock, { once: true });

      const ray = new THREE.Raycaster();
      const ndc = new THREE.Vector2();
      const meshes = keys.map((k) => k.mesh);
      const asmQ = new THREE.Quaternion();
      const scatQ = new THREE.Quaternion();
      const eul = new THREE.Euler();
      const asmP = new THREE.Vector3();
      const scatP = new THREE.Vector3();
      const tmp = new THREE.Vector3();

      const $ = (id: string) => document.getElementById(id);
      let A = 0;
      let hovered: string | null = null;
      let lastHover: string | null = null;
      let idle: { name: string; until: number } | null = null;
      let nextIdle = 0;
      let raf = 0;
      let last = performance.now();
      let time = 0;
      let front = false;
      let blurPx = -1;
      let rect = { cx: w * 0.7, cy: h * 0.6, w: 320 };

      type Box = { left: number; top: number; width: number; height: number };
      const pageBox = (el: HTMLElement | null): Box | null => {
        if (!el || !el.offsetWidth) return null;
        let top = 0, left = 0;
        let n: HTMLElement | null = el;
        while (n) {
          top += n.offsetTop;
          left += n.offsetLeft;
          n = n.offsetParent as HTMLElement | null;
        }
        return { left, top, width: el.offsetWidth, height: el.offsetHeight };
      };
      let boxes: Record<string, Box | null> = {};
      let stickyTop = 0;
      let sticky = false;
      const measure = () => {
        const dock = $("kbDock");
        boxes = {
          portrait: pageBox($("portraitFrame")),
          slot: pageBox($("kbHeroSlot")),
          dockParent: pageBox(dock?.parentElement ?? null),
          dock: pageBox(dock),
          skills: pageBox($("skills")),
          foot: pageBox($("footAnchor")),
        };
        if (dock) {
          const cs = getComputedStyle(dock);
          sticky = cs.position === "sticky";
          stickyTop = parseFloat(cs.top) || 0;
        }
      };
      measure();
      const ro = new ResizeObserver(measure);
      ro.observe(document.body);
      addEventListener("resize", measure);
      const measureLater = window.setTimeout(measure, 3500);

      const view = (bx: Box | null, sy: number) => (bx ? { left: bx.left, top: bx.top - sy, width: bx.width, height: bx.height, bottom: bx.top - sy + bx.height } : null);
      const seen = (r: { top: number; bottom: number; height: number }) => clamp((Math.min(r.bottom, h) - Math.max(r.top, 0)) / Math.max(1, r.height));

      const anchorRects = () => {
        const out: { cx: number; cy: number; w: number; wt: number }[] = [];
        const sy = scrollY;
        const booting = document.body.classList.contains("is-booting");
        const E = clamp(sy / (0.75 * h));
        if (w > 900) {
          const p = view(boxes.portrait, sy);
          if (p) out.push({ cx: p.left + p.width * 0.2, cy: p.bottom - p.height * 0.1, w: p.width * 0.8, wt: booting ? 0 : 1 - E });
        } else {
          const s = view(boxes.slot, sy);
          if (s) out.push({ cx: s.left + s.width / 2, cy: s.top + s.height / 2, w: s.width * 0.9, wt: booting ? 0 : smooth(seen(s) * 1.3 - 0.15) });
        }
        const par = view(boxes.dockParent, sy);
        const sec = view(boxes.skills, sy);
        const db = boxes.dock;
        if (par && sec && db) {
          let top = par.top;
          if (sticky) top = Math.min(Math.max(par.top, stickyTop), par.bottom - db.height);
          const d = { left: db.left, top, width: db.width, height: db.height, bottom: top + db.height };
          const into = smooth((h - sec.top) / (h * 0.45) - 0.35);
          const leave = smooth(sec.bottom / (h * 0.45) - 0.35);
          const vis = w > 900 ? into * leave : smooth(seen(d) * 1.3 - 0.15);
          out.push({ cx: d.left + d.width / 2, cy: d.top + d.height / 2, w: d.width * 0.8, wt: vis });
        }
        const f = view(boxes.foot, sy);
        if (f) out.push({ cx: f.left + f.width / 2, cy: f.top + f.height / 2, w: f.width * 0.9, wt: smooth(seen(f) * 1.4 - 0.2) });
        return out;
      };

      const frame = (now: number) => {
        raf = requestAnimationFrame(frame);
        if (document.hidden) return;
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        time += dt;

        const sy = scrollY;
        const busy = sy !== frameSy || ptr.moved || Math.abs(A - lastA) > 0.0005 || !!hovered;
        frameSy = sy;
        lastA = A;
        skip = busy ? 0 : skip + 1;
        if (skip % (lite ? 3 : 2) !== 0) return;
        let target = 0;
        for (const a of anchorRects()) {
          if (a.wt > target) {
            target = a.wt;
            rect = a;
          }
        }
        A += (target - A) * 0.12;
        if (lite && A < 0.01 && target < 0.01) {
          if (!hidden) {
            hidden = true;
            renderer.clear();
            canvas.style.visibility = "hidden";
          }
          return;
        }
        if (hidden) {
          hidden = false;
          canvas.style.visibility = "";
        }

        const isFront = A > 0.6;
        if (isFront !== front) {
          front = isFront;
          canvas.classList.toggle("is-front", front);
        }
        const op = lite ? 1 : Math.round((0.55 + A * 0.45) * 20) / 20;
        if (op !== blurPx) {
          blurPx = op;
          canvas.style.opacity = String(op);
        }

        const scale = rect.w / PW;
        board.position.set(rect.cx - w / 2, h / 2 - rect.cy + Math.sin(time * 1.3) * 5, 0);
        board.rotation.set(-0.5 + ptr.ny * 0.06, 0.16 + ptr.nx * 0.08, -0.24, "XYZ");
        board.scale.setScalar(scale);
        board.updateMatrixWorld();
        plateMat.opacity = rimMat.opacity = clamp(A * 1.6 - 0.6);
        board.visible = plateMat.opacity > 0.01;

        if (A > 0.85 && ptr.x > -999 && (ptr.moved || scrollY !== lastSy)) {
          ptr.moved = false;
          lastSy = scrollY;
          hovered = null;
          ndc.set(ptr.nx, ptr.ny);
          ray.setFromCamera(ndc, cam);
          const hit = ray.intersectObjects(meshes, false)[0];
          if (hit) hovered = hit.object.userData.name as string;
        } else if (A <= 0.85) hovered = null;
        if (hovered) {
          if (tip.current) {
            tip.current.textContent = hovered;
            tip.current.style.transform = `translate(${ptr.x + 16}px, ${ptr.y + 18}px)`;
          }
        }
        if (hovered !== lastHover) {
          document.body.classList.toggle("kb-hover", !!hovered);
          tip.current?.classList.toggle("is-on", !!hovered);
          lastHover = hovered;
          if (hovered) click();
          dispatchEvent(new CustomEvent("kb:hover", { detail: hovered }));
        }

        if (A > 0.9 && !hovered && !external && now > nextIdle) {
          idle = { name: KEYS[Math.floor(Math.random() * KEYS.length)].name, until: now + 160 };
          nextIdle = now + 140 + Math.random() * 320;
        }
        if (idle && now > idle.until) idle = null;

        const wrapH = h + 320;
        const small = w < 700 ? 0.62 : 1;
        for (const k of keys) {
          const e = ease(clamp((A - k.delay) / (1 - 0.35)));
          const lit = k.name === hovered || k.name === external;
          const pressed = lit || k.name === idle?.name;
          k.press += ((pressed ? 1 : 0) - k.press) * 0.35;
          k.glow += ((lit ? 1 : 0) - k.glow) * 0.2;
          k.top.emissiveIntensity = k.glow * 0.45;

          tmp.copy(k.home);
          tmp.z = -0.24 * k.press + (k.name === hovered ? 0.5 * k.glow : 0);
          asmP.copy(tmp).applyMatrix4(board.matrixWorld);
          asmQ.copy(board.quaternion);

          if (lite) {
            k.mesh.position.copy(asmP);
            k.mesh.position.z += (1 - e) * 220;
            k.mesh.quaternion.copy(asmQ);
            k.mesh.scale.setScalar(scale * Math.max(0.001, e));
            continue;
          }
          let yy = (k.sy * wrapH + scrollY * k.par) % wrapH;
          if (yy < 0) yy += wrapH;
          scatP.set(k.sx * w + Math.sin(time * 0.5 + k.ph) * 18, wrapH / 2 - yy + Math.cos(time * 0.7 + k.ph) * 14, k.sz);
          eul.set(k.rx + time * k.vr, k.ry + time * k.vr * 0.8, k.rz + time * k.vr * 0.5);
          scatQ.setFromEuler(eul);

          k.mesh.position.lerpVectors(scatP, asmP, e);
          k.mesh.position.z += Math.sin(e * Math.PI) * 300;
          k.mesh.quaternion.slerpQuaternions(scatQ, asmQ, e);
          k.mesh.scale.setScalar(k.size * small * (1 - e) + scale * e);
        }

        renderer.render(scene, cam);
      };
      raf = requestAnimationFrame(frame);

      cleanup = () => {
        cancelAnimationFrame(raf);
        removeEventListener("resize", resize);
        removeEventListener("resize", measure);
        ro.disconnect();
        clearTimeout(measureLater);
        removeEventListener("pointermove", onMove);
        removeEventListener("kb:press", onPress);
        removeEventListener("pointerdown", unlock);
        disposables.forEach((d) => d.dispose());
        renderer.dispose();
        actx?.close();
        document.documentElement.classList.remove("has-3d");
      };
    })();

    return () => {
      alive = false;
      cleanup();
    };
  }, []);

  useEffect(() => {
    const c = trail.current;
    if (!c || matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) return;
    const g = c.getContext("2d")!;
    const dots: { x: number; y: number; life: number; n: number }[] = [];
    const S = 14;
    let n = 0;
    let raf = 0;
    const size = () => {
      c.width = innerWidth;
      c.height = innerHeight;
    };
    size();
    const move = (e: PointerEvent) => {
      const x = Math.floor(e.clientX / S) * S;
      const y = Math.floor(e.clientY / S) * S;
      const l = dots[dots.length - 1];
      if (l && l.x === x && l.y === y) return;
      dots.push({ x, y, life: 1, n: n++ });
      if (dots.length > 60) dots.shift();
    };
    let drawn = false;
    const draw = () => {
      raf = requestAnimationFrame(draw);
      if (!dots.length) {
        if (drawn) {
          g.clearRect(0, 0, c.width, c.height);
          drawn = false;
        }
        return;
      }
      drawn = true;
      g.clearRect(0, 0, c.width, c.height);
      const dark = document.body.classList.contains("is-dark");
      for (let i = dots.length - 1; i >= 0; i--) {
        const d = dots[i];
        d.life -= 0.045;
        if (d.life <= 0) {
          dots.splice(i, 1);
          continue;
        }
        g.globalAlpha = d.life;
        g.fillStyle = d.n % 3 === 0 ? (dark ? "#F6F3E4" : "#0B0B09") : "#3BFF5B";
        const s = S * (0.4 + d.life * 0.6);
        g.fillRect(d.x + (S - s) / 2, d.y + (S - s) / 2, s, s);
      }
      g.globalAlpha = 1;
    };
    raf = requestAnimationFrame(draw);
    addEventListener("pointermove", move, { passive: true });
    addEventListener("resize", size);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", move);
      removeEventListener("resize", size);
    };
  }, []);

  return (
    <>
      <canvas id="scene" ref={ref} aria-hidden />
      <canvas id="trail" ref={trail} aria-hidden />
      <div ref={tip} className="kb-tip" aria-hidden />
    </>
  );
}
