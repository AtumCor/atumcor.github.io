import { useEffect, useState } from "react";
import { W, H } from "./scene";

// an original 11 × 11 sitting cat: # white, s shade, e eye
const SPRITE = [
  "..#...#....",
  "..##.##....",
  "..#####....",
  "..#e#e#....",
  "..#####....",
  "...###.....",
  "..#####..#.",
  ".#######.#.",
  ".#######.#.",
  ".#######s#.",
  ".#s#s##ss..",
];

const PIXELS = SPRITE.flatMap((row, y) => [...row].map((c, x) => ({ x, y, c })).filter((p) => p.c !== "."));

const PIXEL_CLASS: Record<string, string> = { "#": "catFur", s: "catShade", e: "catEye" };

const LINES = ["mrrp.", "…", "*stares at you*", "the rain is coming.", "*slow blink*", "mrrp?", "*ignores you*"];

/** A small white pixel cat sitting at (x, y) in scene pixels. Click it and it hops and says something. */
export default function PixelCat({ x, y, flip = false }: { x: number; y: number; flip?: boolean }) {
  const [hop, setHop] = useState(0);
  const [line, setLine] = useState<string | null>(null);

  useEffect(() => {
    if (!line) return;
    const id = window.setTimeout(() => setLine(null), 2200);
    return () => window.clearTimeout(id);
  }, [line, hop]);

  return (
    <button
      type="button"
      className="rwCat"
      style={{ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` }}
      aria-label="A cat. Pet it."
      onClick={() => {
        setHop((h) => h + 1);
        setLine(LINES[Math.floor(Math.random() * LINES.length)]);
      }}
    >
      <svg
        key={hop}
        className={`rwCatSprite ${hop ? "isHopping" : ""}`}
        viewBox="0 0 11 11"
        shapeRendering="crispEdges"
        style={flip ? { scale: "-1 1" } : undefined}
        aria-hidden="true"
      >
        {PIXELS.map((p) => (
          <rect key={`${p.x}-${p.y}`} className={PIXEL_CLASS[p.c]} x={p.x} y={p.y} width={1} height={1} />
        ))}
      </svg>
      {line ? (
        <span className="rwCatSays" role="status">
          {line}
        </span>
      ) : null}
    </button>
  );
}
