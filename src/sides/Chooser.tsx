import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import "@fontsource/cabin-sketch/latin-700.css";
import "../styles/sides/chooser.css";
import type { Side } from "../hooks/useSide";
import { isTypingTarget } from "../hooks/isTypingTarget";

type Door = "math" | "cs";

/** Chalk scribbles floating on the Math door; x/y are positions, r is rotation. */
const DOODLES: { x: string; y: string; r: string; text: ReactNode }[] = [
  { x: "14%", y: "16%", r: "-7deg", text: <>e<sup>iπ</sup> + 1 = 0</> },
  { x: "62%", y: "12%", r: "5deg", text: <>Δv = v<sub>e</sub> ln(m<sub>0</sub>/m<sub>f</sub>)</> },
  { x: "8%", y: "74%", r: "4deg", text: <>Σ 1/n² = π²/6</> },
  { x: "58%", y: "82%", r: "-4deg", text: <>A<b>v</b> = λ<b>v</b></> },
  { x: "70%", y: "38%", r: "9deg", text: <>∀ε &gt; 0 ∃δ &gt; 0</> },
  { x: "10%", y: "42%", r: "-3deg", text: <>∫ e<sup>−x²</sup> dx = √π</> },
];

export default function Chooser({
  onPick,
  navLocked,
}: {
  onPick: (side: Side) => void;
  navLocked: boolean;
}) {
  const [leaning, setLeaning] = useState<Door | null>(null);

  useEffect(() => {
    if (navLocked) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (isTypingTarget(e.target) || e.ctrlKey || e.metaKey || e.altKey) return;
      const key = e.key.toLowerCase();
      if (key === "arrowleft" || key === "m") onPick("math");
      if (key === "arrowright" || key === "c") onPick("cs");
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [navLocked, onPick]);

  const lean = (door: Door | null) => () => setLeaning(door);

  return (
    <main className={`chooser ${leaning ? `chooser--${leaning}` : ""}`}>
      <header className="chooserBadge">
        <h1>Jiaming (Jerry) Meng</h1>
        <p>Math or CS? Pick a door.</p>
      </header>

      <button
        type="button"
        className="door door--math"
        aria-label="Enter the Math side"
        onClick={() => onPick("math")}
        onMouseEnter={lean("math")}
        onMouseLeave={lean(null)}
        onFocus={lean("math")}
        onBlur={lean(null)}
      >
        <span className="doorDoodles" aria-hidden="true">
          {DOODLES.map((d, i) => (
            <span
              key={i}
              style={{ "--x": d.x, "--y": d.y, "--r": d.r, "--i": i } as CSSProperties}
            >
              {d.text}
            </span>
          ))}
          <svg className="doorOrbit" viewBox="0 0 200 120">
            <ellipse cx="100" cy="60" rx="90" ry="38" />
            <circle cx="100" cy="60" r="14" />
            <circle className="doorOrbitShip" cx="190" cy="60" r="4" />
          </svg>
        </span>

        <span className="doorContent">
          <span className="doorKicker">B.S. Mathematics</span>
          <span className="doorTitle">Math</span>
          <span className="doorBlurb">Proofs, rockets &amp; orbits, all in chalk.</span>
          <span className="doorCta">← enter</span>
        </span>
      </button>

      <button
        type="button"
        className="door door--cs"
        aria-label="Enter the Computer Science side"
        onClick={() => onPick("cs")}
        onMouseEnter={lean("cs")}
        onMouseLeave={lean(null)}
        onFocus={lean("cs")}
        onBlur={lean(null)}
      >
        <span className="doorAxes" aria-hidden="true" />

        <span className="doorContent">
          <span className="doorKicker">B.E. Computer Science &amp; Engineering</span>
          <span className="doorTitle">
            <span className="selectionBox">
              CS
              <i />
              <i />
              <i />
              <i />
            </span>
          </span>
          <span className="doorBlurb">Projects, code &amp; a level editor.</span>
          <span className="doorCta">enter →</span>
        </span>

        <span className="doorEntityTag" aria-hidden="true">
          classname <b>info_cs</b> · targetname <b>jerry</b>
        </span>
      </button>

      <p className="chooserSecret" tabIndex={0}>
        <span className="chooserSecretText">psst… there's a third door</span>
        <span className="chooserSecretCode" aria-label="the Konami code">
          ↑ ↑ ↓ ↓ ← → ← → B A
        </span>
      </p>
    </main>
  );
}
