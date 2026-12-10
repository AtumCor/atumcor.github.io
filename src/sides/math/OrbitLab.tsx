import { useEffect, useRef, useState } from "react";

type Rocket = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  trail: number[];
  color: string;
  state: "flying" | "crashed" | "escaped";
  endedAt: number;
};

type Preset = "circular" | "ellipse" | "escape";
type ReadoutField = "energy" | "ecc" | "kind" | "peri" | "apo";

const MAX_ROCKETS = 6;
const TRAIL_POINTS = 1400;
const SUBSTEPS = 8;
/** px of drag → px/s of launch speed */
const VELOCITY_SCALE = 1.6;
const ROCKET_COLORS = ["--chalk-yellow", "--chalk-pink", "--chalk-blue", "--chalk-green", "--chalk-white"];

/**
 * A two-body gravity sandbox on the chalkboard. Drag to aim, release to launch; the readout shows the
 * orbital elements of the latest rocket. Units: the planet's radius is R and μ = 6.48 R³ per s², which
 * makes a circular orbit at 2R take about 7 seconds.
 */
export default function OrbitLab() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  // the readout is written straight to the DOM a few times a second, not through React state
  const readoutRef = useRef<Partial<Record<ReadoutField, HTMLElement | null>>>({});
  const apiRef = useRef<{ preset: (p: Preset) => void; clear: () => void } | null>(null);
  const [status, setStatus] = useState("Drag on the board to aim, release to launch.");

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let w = 0;
    let h = 0;
    let cx = 0;
    let cy = 0;
    let R = 40;
    let mu = 1;
    let raf = 0;
    let lastTime = 0;
    let visible = false;
    let frame = 0;
    let colorIndex = 0;

    const rockets: Rocket[] = [];
    let drag: { x0: number; y0: number; x1: number; y1: number } | null = null;
    let tracked: Rocket | null = null;

    const css = (name: string, fallback: string) =>
      getComputedStyle(canvas).getPropertyValue(name).trim() || fallback;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx = w / 2;
      cy = h / 2;
      R = Math.max(16, Math.min(w, h) * 0.09);
      mu = 6.48 * R ** 3;
      rockets.length = 0;
      tracked = null;
      draw();
    };

    const accel = (x: number, y: number) => {
      const dx = x - cx;
      const dy = y - cy;
      const r2 = dx * dx + dy * dy;
      const r = Math.sqrt(r2);
      const a = -mu / (r2 * r);
      return { ax: a * dx, ay: a * dy, r };
    };

    /** one velocity-Verlet step; returns false once the rocket stops flying */
    const step = (rk: { x: number; y: number; vx: number; vy: number }, dt: number) => {
      const a1 = accel(rk.x, rk.y);
      rk.vx += (a1.ax * dt) / 2;
      rk.vy += (a1.ay * dt) / 2;
      rk.x += rk.vx * dt;
      rk.y += rk.vy * dt;
      const a2 = accel(rk.x, rk.y);
      rk.vx += (a2.ax * dt) / 2;
      rk.vy += (a2.ay * dt) / 2;
      if (a2.r <= R) return "crashed" as const;
      if (a2.r > 8 * Math.max(w, h)) return "escaped" as const;
      return "flying" as const;
    };

    const launch = (x: number, y: number, vx: number, vy: number) => {
      // launches from inside the planet start on its surface instead
      const dx = x - cx;
      const dy = y - cy;
      const r = Math.hypot(dx, dy) || 1;
      if (r < R * 1.04) {
        x = cx + (dx / r) * R * 1.04;
        y = cy + (dy / r) * R * 1.04;
      }

      const color = css(ROCKET_COLORS[colorIndex++ % ROCKET_COLORS.length], "#fff");
      const rocket: Rocket = { x, y, vx, vy, trail: [x, y], color, state: "flying", endedAt: 0 };
      rockets.push(rocket);
      if (rockets.length > MAX_ROCKETS) rockets.shift();
      tracked = rocket;
      setStatus("Launched. Watch the readout.");
      start();
    };

    const preset = (kind: Preset) => {
      if (!w) return;
      if (kind === "circular") {
        const r = 2 * R;
        launch(cx + r, cy, 0, -Math.sqrt(mu / r));
      } else if (kind === "ellipse") {
        const r = 1.5 * R;
        launch(cx + r, cy, 0, -Math.sqrt(mu / r) * 1.25);
      } else {
        const r = 1.5 * R;
        launch(cx + r, cy, 0, -Math.sqrt((2 * mu) / r) * 1.05);
      }
    };

    const clear = () => {
      rockets.length = 0;
      tracked = null;
      setStatus("Board wiped. Drag to aim, release to launch.");
      writeReadout();
      draw();
    };

    apiRef.current = { preset, clear };

    const writeReadout = () => {
      const set = (field: ReadoutField, text: string) => {
        const el = readoutRef.current[field];
        if (el) el.textContent = text;
      };

      if (!tracked) {
        set("energy", "—");
        set("ecc", "—");
        set("kind", "nothing in flight");
        set("peri", "—");
        set("apo", "—");
        return;
      }

      const dx = tracked.x - cx;
      const dy = tracked.y - cy;
      const r = Math.hypot(dx, dy);
      const v2 = tracked.vx ** 2 + tracked.vy ** 2;
      const energy = v2 / 2 - mu / r;
      const hMom = dx * tracked.vy - dy * tracked.vx;
      const e = Math.sqrt(Math.max(0, 1 + (2 * energy * hMom * hMom) / (mu * mu)));
      const p = (hMom * hMom) / mu;
      const peri = p / (1 + e);

      set("energy", `${(energy / (mu / R)).toFixed(3)} μ/R`);
      set("ecc", e.toFixed(3));

      let kind: string;
      if (tracked.state === "crashed") kind = "crashed (rapid unscheduled disassembly)";
      else if (tracked.state === "escaped") kind = "escaped, not coming back";
      else if (e < 0.02) kind = "circle";
      else if (e < 0.98) kind = "ellipse";
      else if (e < 1.02) kind = "parabola (just barely escaping)";
      else kind = "hyperbola (escaping)";
      set("kind", kind);

      set("peri", `${(peri / R).toFixed(2)} R`);
      set("apo", e < 1 ? `${(p / (1 - e) / R).toFixed(2)} R` : "∞");
    };

    const drawRocketHead = (rk: Rocket) => {
      const angle = Math.atan2(rk.vy, rk.vx);
      ctx.save();
      ctx.translate(rk.x, rk.y);
      ctx.rotate(angle);
      ctx.fillStyle = rk.color;
      ctx.beginPath();
      ctx.moveTo(7, 0);
      ctx.lineTo(-5, 4);
      ctx.lineTo(-3, 0);
      ctx.lineTo(-5, -4);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const draw = () => {
      if (!w) return;
      const now = performance.now();
      const chalk = css("--chalk-white", "#f3f1e7");
      ctx.clearRect(0, 0, w, h);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // reference rings at 2R and 3R
      ctx.setLineDash([3, 9]);
      ctx.strokeStyle = withAlpha(chalk, 0.22);
      ctx.lineWidth = 1;
      for (const k of [2, 3]) {
        ctx.beginPath();
        ctx.arc(cx, cy, k * R, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.setLineDash([]);
      ctx.fillStyle = withAlpha(chalk, 0.35);
      ctx.font = `13px Kalam, cursive`;
      ctx.fillText("2R", cx + 2 * R * 0.72, cy - 2 * R * 0.72);
      ctx.fillText("3R", cx + 3 * R * 0.72, cy - 3 * R * 0.72);

      // the planet: outline plus chalk hatching
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.clip();
      ctx.strokeStyle = withAlpha(chalk, 0.32);
      ctx.lineWidth = 1.2;
      for (let x = -R * 2; x < R * 2; x += 7) {
        ctx.beginPath();
        ctx.moveTo(cx + x, cy - R);
        ctx.lineTo(cx + x + R * 2, cy + R);
        ctx.stroke();
      }
      ctx.restore();
      ctx.strokeStyle = withAlpha(chalk, 0.9);
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();

      // trails and rockets
      for (const rk of rockets) {
        const fade = rk.state === "flying" ? 1 : Math.max(0.15, 1 - (now - rk.endedAt) / 6000);
        ctx.strokeStyle = withAlpha(rk.color, 0.85 * fade);
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        for (let i = 0; i < rk.trail.length; i += 2) {
          if (i === 0) ctx.moveTo(rk.trail[i], rk.trail[i + 1]);
          else ctx.lineTo(rk.trail[i], rk.trail[i + 1]);
        }
        ctx.stroke();

        if (rk.state === "flying") drawRocketHead(rk);
        if (rk.state === "crashed") {
          ctx.strokeStyle = withAlpha(rk.color, fade);
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(rk.x - 6, rk.y - 6);
          ctx.lineTo(rk.x + 6, rk.y + 6);
          ctx.moveTo(rk.x + 6, rk.y - 6);
          ctx.lineTo(rk.x - 6, rk.y + 6);
          ctx.stroke();
        }
      }

      // aiming: velocity arrow plus a dashed prediction of the path
      if (drag) {
        const vx = (drag.x1 - drag.x0) * VELOCITY_SCALE;
        const vy = (drag.y1 - drag.y0) * VELOCITY_SCALE;

        const ghost = { x: drag.x0, y: drag.y0, vx, vy };
        ctx.setLineDash([4, 6]);
        ctx.strokeStyle = withAlpha(chalk, 0.55);
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(ghost.x, ghost.y);
        for (let i = 0; i < 1200; i++) {
          if (step(ghost, 1 / 120) !== "flying") break;
          if (i % 3 === 0) ctx.lineTo(ghost.x, ghost.y);
          if (Math.abs(ghost.x - cx) > w * 1.5 || Math.abs(ghost.y - cy) > h * 1.5) break;
        }
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = withAlpha(chalk, 0.95);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(drag.x0, drag.y0);
        ctx.lineTo(drag.x1, drag.y1);
        ctx.stroke();
        const angle = Math.atan2(drag.y1 - drag.y0, drag.x1 - drag.x0);
        ctx.beginPath();
        ctx.moveTo(drag.x1, drag.y1);
        ctx.lineTo(drag.x1 - 10 * Math.cos(angle - 0.45), drag.y1 - 10 * Math.sin(angle - 0.45));
        ctx.moveTo(drag.x1, drag.y1);
        ctx.lineTo(drag.x1 - 10 * Math.cos(angle + 0.45), drag.y1 - 10 * Math.sin(angle + 0.45));
        ctx.stroke();
      }
    };

    const tick = (time: number) => {
      const dt = Math.min(1 / 30, lastTime ? (time - lastTime) / 1000 : 1 / 60);
      lastTime = time;
      const sub = dt / SUBSTEPS;

      for (const rk of rockets) {
        if (rk.state !== "flying") continue;
        for (let i = 0; i < SUBSTEPS; i++) {
          const state = step(rk, sub);
          if (state !== "flying") {
            rk.state = state;
            rk.endedAt = performance.now();
            if (rk === tracked) {
              setStatus(
                state === "crashed"
                  ? "Rapid unscheduled disassembly. Try more sideways speed."
                  : "Escape velocity reached. It's not coming back."
              );
            }
            break;
          }
        }
        rk.trail.push(rk.x, rk.y);
        if (rk.trail.length > TRAIL_POINTS * 2) rk.trail.splice(0, rk.trail.length - TRAIL_POINTS * 2);
      }

      // escaped rockets leave the board for good once their trail has faded
      for (let i = rockets.length - 1; i >= 0; i--) {
        if (rockets[i].state === "escaped" && performance.now() - rockets[i].endedAt > 6000) {
          rockets.splice(i, 1);
        }
      }

      draw();
      if (frame++ % 6 === 0) writeReadout();

      const busy = drag || rockets.some((rk) => rk.state === "flying" || performance.now() - rk.endedAt < 6000);
      raf = visible && busy ? requestAnimationFrame(tick) : 0;
      if (!raf) writeReadout();
    };

    const start = () => {
      if (raf || !visible) return;
      lastTime = 0;
      raf = requestAnimationFrame(tick);
    };

    const local = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      canvas.setPointerCapture(e.pointerId);
      const p = local(e);
      drag = { x0: p.x, y0: p.y, x1: p.x, y1: p.y };
      start();
    };

    const onMove = (e: PointerEvent) => {
      if (!drag) return;
      const p = local(e);
      drag.x1 = p.x;
      drag.y1 = p.y;
    };

    const onUp = () => {
      if (!drag) return;
      const { x0, y0, x1, y1 } = drag;
      drag = null;
      launch(x0, y0, (x1 - x0) * VELOCITY_SCALE, (y1 - y0) * VELOCITY_SCALE);
    };

    const onCancel = () => {
      drag = null;
    };

    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onCancel);

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        draw();
        start();
      }
    });
    visibility.observe(canvas);

    resize();
    writeReadout();

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      visibility.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onCancel);
      apiRef.current = null;
    };
  }, []);

  return (
    <div className="orbitLab">
      <div className="orbitIntro">
        <p className="chalkKicker">Two-body problem, interactive</p>
        <h2 className="chalkText">Launch something</h2>
        <p>
          Click and drag anywhere on the board to set a launch velocity, then let go. Gravity does
          the rest: too slow and it falls back, too fast and it escapes.
        </p>

        <div className="orbitButtons">
          <button type="button" className="chalkButton" onClick={() => apiRef.current?.preset("circular")}>
            Circular orbit
          </button>
          <button type="button" className="chalkButton" onClick={() => apiRef.current?.preset("ellipse")}>
            Ellipse
          </button>
          <button type="button" className="chalkButton" onClick={() => apiRef.current?.preset("escape")}>
            Escape velocity
          </button>
          <button type="button" className="chalkButton" onClick={() => apiRef.current?.clear()}>
            Wipe board
          </button>
        </div>

        <dl className="orbitReadout" aria-live="off">
          <div>
            <dt>
              ε = v²⁄2 − μ⁄r
            </dt>
            <dd ref={(el) => { readoutRef.current.energy = el; }}>—</dd>
          </div>
          <div>
            <dt>e</dt>
            <dd ref={(el) => { readoutRef.current.ecc = el; }}>—</dd>
          </div>
          <div>
            <dt>orbit</dt>
            <dd ref={(el) => { readoutRef.current.kind = el; }}>nothing in flight</dd>
          </div>
          <div>
            <dt>
              r<sub>p</sub> · r<sub>a</sub>
            </dt>
            <dd>
              <span ref={(el) => { readoutRef.current.peri = el; }}>—</span> · <span ref={(el) => { readoutRef.current.apo = el; }}>—</span>
            </dd>
          </div>
        </dl>

        <p className="orbitStatus" role="status">
          {status}
        </p>
      </div>

      <div className="orbitBoard">
        <canvas ref={canvasRef} className="orbitCanvas" aria-label="Orbit sandbox: drag to launch a rocket" />
      </div>
    </div>
  );
}

function withAlpha(color: string, alpha: number) {
  const c = color.trim();
  if (c.startsWith("#")) {
    let hex = c.slice(1);
    if (hex.length === 3) hex = [...hex].map((ch) => ch + ch).join("");
    const n = Number.parseInt(hex, 16);
    return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
  }
  const m = c.match(/rgba?\(([^)]+)\)/);
  if (m) {
    const [r, g, b] = m[1].split(",").map((v) => v.trim());
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
  return c;
}
