import { useEffect, useReducer, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import "../../styles/sides/interests.css";
import PixelScene from "./PixelScene";
import PixelCat from "./PixelCat";
import { W, H, SPOTS, blockTop } from "./scene";

type Pearl = {
  id: string;
  name: string;
  color: string;
  /** where it rests, in scene pixels */
  x: number;
  y: number;
  text: string[];
};

// Descriptions stay spoiler-free on purpose.
const PEARLS: Pearl[] = [
  {
    id: "rainworld",
    name: "Rain World",
    color: "#62e3d2",
    ...blockTop(2),
    text: [
      "A survival platformer about a small creature in a huge, ruined world that runs on its own rules. Predators hunt, food chains happen, and nobody is waiting for you to arrive.",
      "The most alive ecosystem I've seen in a game. Hence this page.",
    ],
  },
  {
    id: "inscription",
    name: "Inscription",
    color: "#86d46c",
    ...SPOTS.leftLedge,
    text: [
      "A deckbuilding card game played across a table in a dark cabin, against someone who very much wants you to keep playing.",
      "Go in knowing as little as possible. That's all I'll say.",
    ],
  },
  {
    id: "rockets",
    name: "Rockets & Space",
    color: "#e9f1ff",
    ...blockTop(3),
    text: [
      "Rocketry since high school: Madison West Rocketry, then the Buckeye Space Launch Initiative, both building for NASA Student Launch.",
      "Still doing orbital mechanics on napkins. Try the Orbit Lab on the Math side.",
    ],
  },
  {
    id: "factorio",
    name: "Factorio",
    color: "#f2b53c",
    ...SPOTS.rubble,
    text: [
      "Land on an alien planet, mine by hand, then automate the mining, then automate the automation. Basically engineering with conveyor belts.",
      "I built a rocket-launch calculator for it. Of course I did.",
    ],
  },
  {
    id: "tf2",
    name: "Team Fortress 2",
    color: "#e0503a",
    ...blockTop(4),
    text: [
      "Nine classes, two teams, and an unreasonable number of hats. Every class has a personality and every match turns into a story.",
      "Why the CS side has a payload cart and a voice menu.",
    ],
  },
  {
    id: "spire",
    name: "Slay the Spire",
    color: "#a885ec",
    ...SPOTS.rightLedge,
    text: [
      "Climb a tower one room at a time, building a deck as you go. Every run is a new puzzle of risk, synergy, and one more card.",
      "One more run. Always one more run.",
    ],
  },
  {
    id: "cats",
    name: "Cats",
    color: "#f39cc2",
    ...blockTop(0),
    text: [
      "Small, warm, judgemental. Will sit on the exact page of the textbook you need.",
      "The Cat Lover title on the CS side is not a joke.",
    ],
  },
];

const CYCLE_SECONDS = 60;
const STORM_SECONDS = 9;
const CYCLE_PIPS = 20;
const HIBERNATE_AT = 4;

type Clock = { cycle: number; t: number };
const tick = (c: Clock): Clock =>
  c.t + 1 >= CYCLE_SECONDS + STORM_SECONDS ? { cycle: c.cycle + 1, t: 0 } : { ...c, t: c.t + 1 };

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Interests({ onExit }: { onExit: () => void }) {
  const [clock, step] = useReducer(tick, { cycle: 1, t: 0 });
  const [readIds, setReadIds] = useState<string[]>([]);
  const [openId, setOpenId] = useState<string | null>(null);

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const worldRef = useRef<HTMLDivElement | null>(null);
  const pearlButtons = useRef<Record<string, HTMLButtonElement | null>>({});

  const open = PEARLS.find((p) => p.id === openId) ?? null;
  const storm = clock.t >= CYCLE_SECONDS;
  const pipsLeft = storm ? 0 : Math.ceil(CYCLE_PIPS * (1 - clock.t / CYCLE_SECONDS));
  const canHibernate = readIds.length >= HIBERNATE_AT;

  useEffect(() => {
    const id = window.setInterval(() => step(), 1000);
    return () => window.clearInterval(id);
  }, []);

  // start the camera in the middle of the scene on narrow screens
  useEffect(() => {
    const el = viewportRef.current;
    if (el) el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
  }, []);

  const closePearl = () => {
    if (openId) pearlButtons.current[openId]?.focus({ preventScroll: true });
    setOpenId(null);
  };

  const closeRef = useRef(closePearl);
  useEffect(() => {
    closeRef.current = closePearl;
  });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (openId) closeRef.current();
      else onExit();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openId, onExit]);

  const readPearl = (pearl: Pearl) => {
    setOpenId(pearl.id);
    setReadIds((ids) => (ids.includes(pearl.id) ? ids : [...ids, pearl.id]));
  };

  // a little parallax: the far layers drift against the pointer
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const world = worldRef.current;
    if (!world) return;
    world.style.setProperty("--px", ((e.clientX / window.innerWidth) * 2 - 1).toFixed(3));
    world.style.setProperty("--py", ((e.clientY / window.innerHeight) * 2 - 1).toFixed(3));
  };

  return (
    <div className={`rw ${storm ? "isStorm" : ""}`}>
      <div className="rwViewport" ref={viewportRef} onPointerMove={onPointerMove}>
        <div className="rwWorld" ref={worldRef}>
          <PixelScene storm={storm} />

          {PEARLS.map((p) => (
            <button
              key={p.id}
              ref={(el) => {
                pearlButtons.current[p.id] = el;
              }}
              type="button"
              className={`rwPearl ${readIds.includes(p.id) ? "isRead" : ""} ${openId === p.id ? "isOpen" : ""}`}
              style={{ left: `${(p.x / W) * 100}%`, top: `${((p.y - 3) / H) * 100}%`, "--pearl": p.color } as CSSProperties}
              aria-label={`Pearl: ${p.name}`}
              onClick={() => readPearl(p)}
            >
              <span className="rwPearlLabel" aria-hidden="true">
                {p.name}
              </span>
            </button>
          ))}

          <PixelCat {...blockTop(1)} />
          <PixelCat {...SPOTS.leftStep} />
          <PixelCat {...SPOTS.rightStep} flip />
        </div>
      </div>

      <div className="rwStormShade" aria-hidden="true" />

      <div key={clock.cycle} className="rwTitle" aria-hidden="true">
        <span className="rwTitleMain">{clock.cycle === 1 ? "Pastime Works" : `Cycle ${clock.cycle}`}</span>
        {clock.cycle === 1 ? <span className="rwTitleSub">You found the third door</span> : null}
      </div>

      <header className="rwHint">
        <p>
          Seven pearls are scattered through these ruins. Click one to read it.
          <span className="rwHintMobile"> Swipe sideways to look around.</span>
        </p>
      </header>

      <button
        type="button"
        className={`rwExit ${canHibernate ? "canHibernate" : ""} ${storm ? "isUrgent" : ""}`}
        onClick={onExit}
        title={canHibernate ? "You've read enough pearls to hibernate" : undefined}
      >
        {canHibernate ? "Hibernate" : "Leave"} <kbd>Esc</kbd>
      </button>

      <div className="rwHud">
        <svg
          className={`rwCycle ${pipsLeft > 0 && pipsLeft <= 3 ? "isLow" : ""}`}
          viewBox="0 0 96 96"
          role="img"
          aria-label={storm ? "The rain is here" : `Rain cycle: ${pipsLeft} of ${CYCLE_PIPS} left`}
        >
          {Array.from({ length: CYCLE_PIPS }, (_, i) => {
            const a = -Math.PI / 2 + (i / CYCLE_PIPS) * Math.PI * 2;
            return (
              <circle key={i} className={i < pipsLeft ? "isLit" : ""} cx={48 + Math.cos(a) * 40} cy={48 + Math.sin(a) * 40} r={2.8} />
            );
          })}
          <circle className="rwCycleCore" cx={48} cy={48} r={22} />
          <path className="rwCycleDrop" d="M48 34c6 9 9 13 9 18a9 9 0 0 1-18 0c0-5 3-9 9-18z" />
        </svg>

        <div className="rwFood" role="img" aria-label={`${readIds.length} of ${PEARLS.length} pearls read`}>
          {PEARLS.map((p, i) => (
            <span key={p.id} className="rwFoodSlot">
              {i === HIBERNATE_AT ? <i className="rwFoodBar" /> : null}
              <span className={`rwFoodPip ${i < readIds.length ? "isFull" : ""}`} />
            </span>
          ))}
        </div>
      </div>

      {open ? <PearlReading key={open.id} pearl={open} onClose={closePearl} /> : null}
    </div>
  );
}

function PearlReading({ pearl, onClose }: { pearl: Pearl; onClose: () => void }) {
  const full = pearl.text.join("\n\n");
  const [count, setCount] = useState(() => (reducedMotion() ? full.length : 0));
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const done = count >= full.length;

  useEffect(() => {
    closeButtonRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (done) return;
    const id = window.setTimeout(() => setCount((c) => Math.min(full.length, c + 2)), 22);
    return () => window.clearTimeout(id);
  }, [count, done, full.length]);

  return (
    <section
      className="rwReading"
      role="dialog"
      aria-label={`Pearl: ${pearl.name}`}
      style={{ "--pearl": pearl.color } as CSSProperties}
      onClick={() => (done ? onClose() : setCount(full.length))}
    >
      <header className="rwReadingHead">
        <i className="rwReadingPearl" aria-hidden="true" />
        <h2>{pearl.name}</h2>
        <button
          ref={closeButtonRef}
          type="button"
          className="rwReadingClose"
          aria-label="Close"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
        >
          ×
        </button>
      </header>
      <p className="rwReadingText" aria-hidden="true">
        {full.slice(0, count)}
        {!done ? <span className="rwCaret" /> : null}
      </p>
      <p className="visuallyHidden">{full}</p>
      <p className="rwReadingHint" aria-hidden="true">
        {done ? "click to close" : "click to skip"}
      </p>
    </section>
  );
}
