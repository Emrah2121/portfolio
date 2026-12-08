"use client";
import { useEffect, useRef } from "react";
import { KEYS, keyStyle } from "./Keyboard";
import { iconPath } from "./Icon";

const COLS = 6;
const U = 1;
const GAP = 0.2;

function rand(seed: number) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function ease(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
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
      const canvas = ref.current;
      if (!alive || !canvas) return;

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      } catch {
        return;
      }
      document.documentElement.classList.add("has-3d");
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;

      const scene = new THREE.Scene();
      const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, -4000, 4000);
      cam.position.z = 2000;
      scene.add(new THREE.AmbientLight(0xffffff, 1.5));
      const sun = new THREE.DirectionalLight(0xffffff, 2.4);
      sun.position.set(-0.5, 0.9, 1.2);
      scene.add(sun);

      const rows = Math.ceil(KEYS.length / COLS);
      const W = COLS * U + (COLS - 1) * GAP;
      const H = rows * U + (rows - 1) * GAP;
      const PW = W + 1;

      const board = new THREE.Group();
      const plateMat = new THREE.MeshStandardMaterial({ color: 0x1b1b18, roughness: 0.75, transparent: true });
      const rimMat = new THREE.MeshBasicMaterial({ color: 0x22c55e, transparent: true });
      const plate = new THREE.Mesh(new RoundedBoxGeometry(W + 0.7, H + 0.7, 0.5, 4, 0.3), plateMat);
      plate.position.z = -0.42;
      const rim = new THREE.Mesh(new RoundedBoxGeometry(PW, H + 1, 0.4, 4, 0.42), rimMat);
      rim.position.z = -0.62;
      board.add(rim, plate);
      scene.add(board);

      const keyGeo = new RoundedBoxGeometry(U, U, 0.55, 3, 0.16);
      const disposables: { dispose: () => void }[] = [keyGeo, plateMat, rimMat, plate.geometry, rim.geometry];

      const keys = KEYS.map((name, i) => {
        const s = keyStyle(name);
        const c = document.createElement("canvas");
        c.width = c.height = 256;
        const g = c.getContext("2d")!;
        g.fillStyle = s.face;
        g.fillRect(0, 0, 256, 256);
        const grd = g.createLinearGradient(0, 0, 0, 256);
        grd.addColorStop(0, "rgba(255,255,255,.22)");
        grd.addColorStop(1, "rgba(0,0,0,.14)");
        g.fillStyle = grd;
        g.fillRect(0, 0, 256, 256);
        g.save();
        g.translate(68, 68);
        g.scale(5, 5);
        g.fillStyle = s.ink;
        g.fill(new Path2D(iconPath(name)));
        g.restore();
        const tex = new THREE.CanvasTexture(c);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 4;
        const side = new THREE.MeshStandardMaterial({ color: s.edge, roughness: 0.55 });
        const top = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.45 });
        disposables.push(tex, side, top);
        const mesh = new THREE.Mesh(keyGeo, [side, side, side, side, top, side]);
        mesh.userData.name = name;
        scene.add(mesh);
        const col = i % COLS;
        const row = Math.floor(i / COLS);
        const edge = rand(i + 1) < 0.85;
        const sideSign = rand(i + 7) < 0.5 ? -1 : 1;
        return {
          name,
          mesh,
          home: new THREE.Vector3(col * (U + GAP) - W / 2 + U / 2, -(row * (U + GAP) - H / 2 + U / 2), 0),
          sx: edge ? sideSign * (0.36 + rand(i + 3) * 0.13) : (rand(i + 3) - 0.5) * 0.5,
          sy: rand(i + 11),
          sz: (rand(i + 13) - 0.5) * 600,
          size: edge ? 22 + rand(i + 17) * 20 : 14 + rand(i + 17) * 8,
          par: 0.25 + rand(i + 19) * 0.6,
          ph: rand(i + 23) * Math.PI * 2,
          rx: rand(i + 29) * Math.PI * 2,
          ry: rand(i + 31) * Math.PI * 2,
          rz: rand(i + 37) * Math.PI * 2,
          vr: 0.15 + rand(i + 41) * 0.35,
          speed: 0.07 + rand(i + 43) * 0.07,
          f: 0,
          press: 0,
        };
      });

      let w = innerWidth, h = innerHeight;
      const resize = () => {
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

      const ptr = { x: -9999, y: -9999, nx: 0, ny: 0 };
      const onMove = (e: PointerEvent) => {
        ptr.x = e.clientX;
        ptr.y = e.clientY;
        ptr.nx = (e.clientX / w) * 2 - 1;
        ptr.ny = -(e.clientY / h) * 2 + 1;
      };
      addEventListener("pointermove", onMove, { passive: true });

      let external: string | null = null;
      const onPress = (e: Event) => { external = (e as CustomEvent<string | null>).detail; };
      addEventListener("kb:press", onPress);

      const ray = new THREE.Raycaster();
      const ndc = new THREE.Vector2();
      const meshes = keys.map((k) => k.mesh);
      const asmQ = new THREE.Quaternion();
      const scatQ = new THREE.Quaternion();
      const eul = new THREE.Euler();
      const asmP = new THREE.Vector3();
      const scatP = new THREE.Vector3();
      const tmp = new THREE.Vector3();

      let T = 0;
      let plateA = 0;
      let hovered: string | null = null;
      let lastHover: string | null = null;
      let idle: { name: string; until: number } | null = null;
      let nextIdle = 0;
      let raf = 0;
      let last = performance.now();
      let time = 0;
      const anchors = () => Array.from(document.querySelectorAll<HTMLElement>("[data-kb]"));
      let anchorRect = { cx: 0, cy: 0, w: 300 };

      const frame = (now: number) => {
        raf = requestAnimationFrame(frame);
        if (document.hidden) return;
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        time += dt;

        let best = 0;
        for (const el of anchors()) {
          const r = el.getBoundingClientRect();
          if (r.width < 10) continue;
          let vis = Math.max(0, Math.min(r.bottom, h) - Math.max(r.top, 0)) / Math.max(1, Math.min(r.height, h));
          if (el.dataset.kb === "hero" && w >= 1024) vis *= 1 - Math.min(1, scrollY / 260);
          else vis *= Math.max(0, 1 - Math.abs(r.top + r.height / 2 - h / 2) / (h * 0.55));
          if (vis > best) {
            best = vis;
            anchorRect = { cx: r.left + r.width / 2, cy: r.top + r.height / 2, w: r.width };
          }
        }
        T = best > (T > 0.5 ? 0.4 : 0.55) ? 1 : 0;

        const scale = (anchorRect.w / PW) * 1.08;
        board.position.set(anchorRect.cx - w / 2, h / 2 - anchorRect.cy + Math.sin(time * 1.3) * 6, 0);
        board.rotation.set(-0.78 + ptr.ny * 0.06, 0.22 + ptr.nx * 0.08, 0.36, "XYZ");
        board.scale.setScalar(scale);
        board.updateMatrixWorld();
        plateA += (T - plateA) * 0.08;
        plateMat.opacity = rimMat.opacity = Math.max(0, plateA * 1.4 - 0.4);
        board.visible = plateMat.opacity > 0.01;

        hovered = null;
        if (T > 0.8 && ptr.x > -999) {
          ndc.set(ptr.nx, ptr.ny);
          ray.setFromCamera(ndc, cam);
          const hit = ray.intersectObjects(meshes, false)[0];
          if (hit) hovered = hit.object.userData.name as string;
        }
        if (tip.current) {
          tip.current.style.opacity = hovered ? "1" : "0";
          if (hovered) {
            tip.current.textContent = hovered;
            tip.current.style.transform = `translate(${ptr.x + 14}px, ${ptr.y + 18}px)`;
          }
        }
        if (hovered !== lastHover) {
          lastHover = hovered;
          dispatchEvent(new CustomEvent("kb:hover", { detail: hovered }));
        }

        if (T > 0.9 && !hovered && !external && now > nextIdle) {
          idle = { name: KEYS[Math.floor(Math.random() * KEYS.length)], until: now + 170 };
          nextIdle = now + 260 + Math.random() * 520;
        }
        if (idle && now > idle.until) idle = null;

        const wrapH = h + 320;
        for (const k of keys) {
          k.f += (T - k.f) * k.speed;
          const e = ease(Math.min(1, Math.max(0, k.f)));
          const pressed = k.name === hovered || k.name === external || k.name === idle?.name;
          k.press += ((pressed ? 1 : 0) - k.press) * 0.35;

          tmp.copy(k.home);
          tmp.z = -0.24 * k.press;
          asmP.copy(tmp).applyMatrix4(board.matrixWorld);
          asmQ.copy(board.quaternion);

          let yy = (k.sy * wrapH + scrollY * k.par) % wrapH;
          if (yy < 0) yy += wrapH;
          scatP.set(
            k.sx * w + Math.sin(time * 0.5 + k.ph) * 18,
            wrapH / 2 - yy + Math.cos(time * 0.7 + k.ph) * 14,
            k.sz
          );
          eul.set(k.rx + time * k.vr, k.ry + time * k.vr * 0.8, k.rz + time * k.vr * 0.5);
          scatQ.setFromEuler(eul);

          k.mesh.position.lerpVectors(scatP, asmP, e);
          k.mesh.position.z += Math.sin(e * Math.PI) * 300;
          k.mesh.quaternion.slerpQuaternions(scatQ, asmQ, e);
          k.mesh.scale.setScalar(k.size * (w < 700 ? 0.65 : 1) * (1 - e) + scale * e);
        }

        renderer.render(scene, cam);
      };
      raf = requestAnimationFrame(frame);

      cleanup = () => {
        cancelAnimationFrame(raf);
        removeEventListener("resize", resize);
        removeEventListener("pointermove", onMove);
        removeEventListener("kb:press", onPress);
        disposables.forEach((d) => d.dispose());
        renderer.dispose();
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
    const dots: { x: number; y: number; t: number }[] = [];
    const S = 8;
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
      if (!l || l.x !== x || l.y !== y) dots.push({ x, y, t: performance.now() });
    };
    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      g.clearRect(0, 0, c.width, c.height);
      while (dots.length && now - dots[0].t > 520) dots.shift();
      for (const d of dots) {
        const a = 1 - (now - d.t) / 520;
        g.fillStyle = `rgba(34,197,94,${a * 0.85})`;
        g.fillRect(d.x, d.y, S, S);
      }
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
      <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-[5] h-screen w-screen" />
      <canvas ref={trail} aria-hidden className="pointer-events-none fixed inset-0 z-[90]" />
      <div ref={tip} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[91] border-2 border-ink bg-neon px-2 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-ink opacity-0 shadow-[3px_3px_0_#0b0b09] transition-opacity" />
    </>
  );
}
