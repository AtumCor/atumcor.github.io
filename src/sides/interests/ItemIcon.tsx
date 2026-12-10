import type { ComponentType } from "react";

// Original item icons for the interests inventory. Flat shapes with a dark outline, in the spirit of
// a factory game's item icons; none are traced from a game.

const OUTLINE = "#262423";

/** an iron gear: 10 teeth around a hole */
const GEAR_PATH = (() => {
  const teeth = 10;
  const outer = 27;
  const root = 20.5;
  const points: string[] = [];
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * Math.PI * 2;
    const step = (Math.PI * 2) / teeth;
    const corners: [number, number][] = [
      [a - step * 0.5, root],
      [a - step * 0.22, root],
      [a - step * 0.16, outer],
      [a + step * 0.16, outer],
      [a + step * 0.22, root],
    ];
    for (const [angle, r] of corners) {
      points.push(`${(32 + Math.cos(angle) * r).toFixed(2)} ${(32 + Math.sin(angle) * r).toFixed(2)}`);
    }
  }
  return `M${points.join("L")}Z`;
})();

function Gear() {
  return (
    <>
      <path d={GEAR_PATH} fill="#8e8f8c" stroke={OUTLINE} strokeWidth={2} strokeLinejoin="round" />
      <circle cx={32} cy={32} r={14} fill="#a4a5a1" />
      <path d="M21 26a12 12 0 0 1 17-8" stroke="#c8c9c5" strokeWidth={3} fill="none" strokeLinecap="round" />
      <circle cx={32} cy={32} r={7} fill="#3a3937" stroke={OUTLINE} strokeWidth={2} />
    </>
  );
}

function RainCloud() {
  return (
    <>
      <g stroke="#3f8fae" strokeWidth={3.5} strokeLinecap="round">
        <path d="M22 46l-3 8" />
        <path d="M33 46l-3 10" />
        <path d="M44 46l-3 7" />
      </g>
      <g fill="#7f8c92" stroke={OUTLINE} strokeWidth={2}>
        <path d="M14 42a9 9 0 0 1 3-17 12 12 0 0 1 22-6 10 10 0 0 1 14 10 7 7 0 0 1-1 13z" />
      </g>
      <path d="M19 30a8 8 0 0 1 10-8" stroke="#b7c3c8" strokeWidth={3} fill="none" strokeLinecap="round" />
      <path d="M38 24a7 7 0 0 1 8 2" stroke="#b7c3c8" strokeWidth={3} fill="none" strokeLinecap="round" />
    </>
  );
}

function CardAndQuill() {
  return (
    <>
      <g transform="rotate(-10 28 34)">
        <rect x={13} y={11} width={30} height={42} rx={3} fill="#e6d8b8" stroke={OUTLINE} strokeWidth={2} />
        <rect x={17} y={15} width={22} height={34} rx={1.5} fill="none" stroke="#8a6e4b" strokeWidth={1.5} />
        <circle cx={28} cy={28} r={5} fill="#8a3a2e" />
        <path d="M21 40h14M23 44h10" stroke="#8a6e4b" strokeWidth={1.5} />
      </g>
      <path d="M54 5C43 12 37 25 35 42c6-10 13-21 19-37z" fill="#f3efe6" stroke={OUTLINE} strokeWidth={2} strokeLinejoin="round" />
      <path d="M53 7L32 54" stroke={OUTLINE} strokeWidth={1.6} strokeLinecap="round" />
    </>
  );
}

function Spire() {
  return (
    <>
      <path d="M22 56V24h20v32z" fill="#6f6488" stroke={OUTLINE} strokeWidth={2} />
      <path d="M32 5l12 19H20z" fill="#b5493a" stroke={OUTLINE} strokeWidth={2} strokeLinejoin="round" />
      <path d="M26 24v32" stroke="#8d82a8" strokeWidth={3} />
      <rect x={29} y={30} width={6} height={8} rx={3} fill="#f2c45a" stroke={OUTLINE} strokeWidth={1.5} />
      <rect x={29} y={44} width={6} height={12} fill="#2f2a3a" stroke={OUTLINE} strokeWidth={1.5} />
      <path d="M32 5V1M32 1l6 2-6 2" stroke={OUTLINE} strokeWidth={1.5} fill="#f2c45a" strokeLinejoin="round" />
    </>
  );
}

function TopHat() {
  return (
    <>
      <ellipse cx={32} cy={47} rx={24} ry={7} fill="#2e2b2b" stroke={OUTLINE} strokeWidth={2} />
      <path d="M18 15h28v32c-4 3-24 3-28 0z" fill="#3d3939" stroke={OUTLINE} strokeWidth={2} strokeLinejoin="round" />
      <path d="M18 37h28v8c-4 3-24 3-28 0z" fill="#b8383b" />
      <ellipse cx={32} cy={15} rx={14} ry={4} fill="#4c4747" stroke={OUTLINE} strokeWidth={2} />
      <path d="M22 20v14" stroke="#5f5959" strokeWidth={3} strokeLinecap="round" />
    </>
  );
}

function Cat() {
  return (
    <>
      <path
        d="M13 26L16 7l12 10q4-1 8 0L48 7l3 19q4 10-2 19-7 10-17 10T15 45q-6-9-2-19z"
        fill="#e2a15c"
        stroke={OUTLINE}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <path d="M18 12l1 8 5-4zM46 12l-1 8-5-4z" fill="#f2b8b0" />
      <path d="M32 18v7M27 19l2 6M37 19l-2 6" stroke="#b06c2e" strokeWidth={2.5} strokeLinecap="round" />
      <ellipse cx={24} cy={33} rx={4} ry={4.5} fill="#8fd45a" stroke={OUTLINE} strokeWidth={1.5} />
      <ellipse cx={40} cy={33} rx={4} ry={4.5} fill="#8fd45a" stroke={OUTLINE} strokeWidth={1.5} />
      <path d="M24 30v6M40 30v6" stroke={OUTLINE} strokeWidth={2} strokeLinecap="round" />
      <path d="M30 40h4l-2 3z" fill="#d9707f" stroke={OUTLINE} strokeWidth={1} strokeLinejoin="round" />
      <path d="M32 43q-2 4-6 3M32 43q2 4 6 3" stroke={OUTLINE} strokeWidth={1.5} fill="none" strokeLinecap="round" />
      <path d="M12 38h8M12 43l8-2M52 38h-8M52 43l-8-2" stroke="#f6e2c8" strokeWidth={1.2} strokeLinecap="round" />
    </>
  );
}

function Rocket() {
  return (
    <>
      <path d="M27 45q5 18 10 0z" fill="#ffb03a" stroke={OUTLINE} strokeWidth={1.5} strokeLinejoin="round" />
      <path d="M30 45q2 8 4 0z" fill="#fff0a8" />
      <path d="M21 31L10 46l11-2zM43 31l11 15-11-2z" fill="#c0453a" stroke={OUTLINE} strokeWidth={2} strokeLinejoin="round" />
      <path d="M32 3c8 8 12 20 11 38H21C20 23 24 11 32 3z" fill="#e7e7e4" stroke={OUTLINE} strokeWidth={2} strokeLinejoin="round" />
      <path d="M32 3c3 3 5 6 7 10H25c2-4 4-7 7-10z" fill="#c0453a" />
      <circle cx={32} cy={23} r={5} fill="#5fb2e0" stroke={OUTLINE} strokeWidth={2} />
      <path d="M25 16v20" stroke="#ffffff" strokeWidth={2.5} strokeLinecap="round" opacity={0.6} />
      <rect x={25} y={41} width={14} height={5} fill="#6a6a68" stroke={OUTLINE} strokeWidth={1.5} />
    </>
  );
}

const ICONS: Record<string, ComponentType> = {
  rainworld: RainCloud,
  inscription: CardAndQuill,
  spire: Spire,
  tf2: TopHat,
  factorio: Gear,
  cats: Cat,
  rockets: Rocket,
};

/** The icon for one interest, drawn in a 64 × 64 box. */
export default function ItemIcon({ id, className }: { id: string; className?: string }) {
  const Icon = ICONS[id];
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      {Icon ? <Icon /> : null}
    </svg>
  );
}
