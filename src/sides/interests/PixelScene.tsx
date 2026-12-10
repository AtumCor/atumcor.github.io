import { useEffect, useRef } from "react";
import { W, H, BIRDS, PLANTS, drawBird, drawFar, drawMid, drawNear, drawPlant } from "./scene";

type Drop = { x: number; y: number; len: number; speed: number; alpha: number };

const makeDrop = (anyHeight: boolean): Drop => ({
  x: Math.random() * (W + 20) - 10,
  y: anyHeight ? Math.random() * H : -10 - Math.random() * 60,
  len: 3 + Math.floor(Math.random() * 6),
  speed: 4 + Math.random() * 3,
  alpha: 0.18 + Math.random() * 0.3,
});

/**
 * The room, drawn at 480 × 270 and scaled up with crisp pixels: three still layers (far, mid, near)
 * that drift with the pointer, and a live layer with plants, birds and rain. `storm` turns the rain
 * into a downpour and makes the lightning more frequent.
 */
export default function PixelScene({ storm }: { storm: boolean }) {
  const farRef = useRef<HTMLCanvasElement | null>(null);
  const midRef = useRef<HTMLCanvasElement | null>(null);
  const nearRef = useRef<HTMLCanvasElement | null>(null);
  const liveRef = useRef<HTMLCanvasElement | null>(null);
  const flashRef = useRef<HTMLDivElement | null>(null);
  const stormRef = useRef(storm);

  useEffect(() => {
    stormRef.current = storm;
  }, [storm]);

  // the still layers are drawn once
  useEffect(() => {
    const layers: [HTMLCanvasElement | null, (ctx: CanvasRenderingContext2D) => void][] = [
      [farRef.current, drawFar],
      [midRef.current, drawMid],
      [nearRef.current, drawNear],
    ];
    for (const [canvas, draw] of layers) {
      const ctx = canvas?.getContext("2d");
      if (ctx) draw(ctx);
    }
  }, []);

  useEffect(() => {
    const ctx = liveRef.current?.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const drops = Array.from({ length: 560 }, () => makeDrop(true));
    let intensity = 1;
    let last = 0;
    let raf = 0;
    let flashTimer = 0;

    const draw = (t: number) => {
      intensity += ((stormRef.current ? 4 : 1) - intensity) * 0.03;
      ctx.clearRect(0, 0, W, H);

      const sway = 1 + (intensity - 1) * 0.6;
      for (const p of PLANTS) drawPlant(ctx, p, t, sway);
      for (const b of BIRDS) drawBird(ctx, b, t);

      const active = Math.min(drops.length, Math.round(140 * intensity));
      const speedUp = 1 + (intensity - 1) * 0.3;
      for (let i = 0; i < active; i++) {
        const d = drops[i];
        if (!reduceMotion) {
          d.y += d.speed * speedUp;
          if (d.y > H) drops[i] = makeDrop(false);
        }
        ctx.fillStyle = `rgba(240, 242, 248, ${Math.min(0.7, d.alpha * (0.8 + intensity * 0.15))})`;
        ctx.fillRect(Math.round(d.x), Math.round(d.y), 1, d.len);
      }
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (now - last < 33) return; // about 30 frames a second is plenty for pixel art
      last = now;
      draw(now / 1000);
    };

    const scheduleFlash = () => {
      const wait = stormRef.current ? 1800 + Math.random() * 3500 : 14000 + Math.random() * 16000;
      flashTimer = window.setTimeout(() => {
        const el = flashRef.current;
        if (el) {
          el.classList.remove("isFlashing");
          void el.offsetWidth; // restart the animation
          el.classList.add("isFlashing");
        }
        scheduleFlash();
      }, wait);
    };

    if (reduceMotion) {
      draw(0);
    } else {
      raf = requestAnimationFrame(frame);
      scheduleFlash();
    }

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(flashTimer);
    };
  }, []);

  return (
    <>
      <canvas ref={farRef} className="rwCanvas rwFar" width={W} height={H} aria-hidden="true" />
      <canvas ref={midRef} className="rwCanvas rwMid" width={W} height={H} aria-hidden="true" />
      <canvas ref={nearRef} className="rwCanvas rwNear" width={W} height={H} aria-hidden="true" />
      <canvas ref={liveRef} className="rwCanvas rwLive" width={W} height={H} aria-hidden="true" />
      <div ref={flashRef} className="rwLightning" aria-hidden="true" />
    </>
  );
}
