import { useEffect, useState } from "react";
import "@fontsource/cabin-sketch/latin-400.css";
import "@fontsource/cabin-sketch/latin-700.css";
import "@fontsource/kalam/latin-400.css";
import "@fontsource/kalam/latin-700.css";
import "../../styles/sides/math.css";

import PageScroller, { type PageDef } from "../../components/layout/PageScroller";
import usePageScroller from "../../hooks/usePageScroller";
import NeuralNetworkBackdrop from "../../components/layout/NeuralNetworkBackdrop";
import MathHome from "./MathHome";
import Rocketry from "./Rocketry";
import OrbitLab from "./OrbitLab";
import Research from "./Research";
import Toolkit from "./Toolkit";
import MathContact from "./MathContact";
import { MathSideContext } from "./mathSideContext";
import { CONTACT_LINKS, linkProps } from "../../data/contact";

const CV = CONTACT_LINKS.find((l) => l.id === "cv")!;

const PAGES: PageDef[] = [
  { id: "home", title: "Introductions", Component: MathHome, hideTitle: true },
  { id: "rocketry", title: "Rocketry", Component: Rocketry },
  { id: "orbits", title: "Orbit Lab", Component: OrbitLab },
  { id: "research", title: "Research", Component: Research },
  { id: "toolkit", title: "Toolkit", Component: Toolkit },
  { id: "contact", title: "Office Hours", Component: MathContact },
];

const CHALK_COLORS = ["white", "yellow", "pink", "blue", "green", "white"];

type Board = "chalk" | "white";

export default function MathSide({
  navLocked,
  konamiProgress,
  gravity,
  blackHole,
  onSwitch,
  onHome,
}: {
  navLocked: boolean;
  konamiProgress: number;
  gravity: boolean;
  blackHole: boolean;
  onSwitch: () => void;
  onHome: () => void;
}) {
  const { scrollerRef, activeIndex, goTo } = usePageScroller(PAGES.length, navLocked);
  const [board, setBoard] = useState<Board>(() =>
    localStorage.getItem("board") === "white" ? "white" : "chalk"
  );
  const [erasing, setErasing] = useState(false);

  useEffect(() => {
    localStorage.setItem("board", board);
  }, [board]);

  useEffect(() => {
    if (!erasing) return;
    const t = window.setTimeout(() => setErasing(false), 1700);
    return () => window.clearTimeout(t);
  }, [erasing]);

  return (
    <MathSideContext.Provider value={{ onSwitch, goTo }}>
      <div className={`mathSide board--${board} ${erasing ? "isErasing" : ""}`}>
        <ChalkFilters />

        <NeuralNetworkBackdrop
          konamiProgress={konamiProgress}
          gravityMode={gravity}
          blackHoleMode={blackHole}
          sectionId={PAGES[activeIndex].id}
        />

        <div className="mathControls">
          <button type="button" className="mathButton" onClick={onHome} aria-label="Back to the doors">
            ⟵ doors
          </button>
          <a className="mathButton" {...linkProps(CV)} aria-label="Academic CV (PDF, opens in a new tab)">
            CV
          </a>
          <button
            type="button"
            className="mathButton mathBoardToggle"
            onClick={() => setBoard((b) => (b === "chalk" ? "white" : "chalk"))}
            aria-label={board === "chalk" ? "Switch to a whiteboard" : "Switch back to the chalkboard"}
          >
            <span className="toggleDefault">{board === "chalk" ? "Light theme" : "Dark theme"}</span>
            <span className="toggleHover">{board === "chalk" ? "a whiteboard?" : "back to chalk"}</span>
          </button>
          <button type="button" className="mathButton" onClick={onSwitch}>
            CS side ⇄
          </button>
        </div>

        <PageScroller scrollerRef={scrollerRef} pages={PAGES} className="mathScroller" />

        <nav className="chalkTray" aria-label="Pages">
          {PAGES.map((page, i) => (
            <button
              key={page.id}
              type="button"
              className={`chalkStick chalk--${CHALK_COLORS[i]} ${i === activeIndex ? "isActive" : ""}`}
              aria-current={i === activeIndex ? "page" : undefined}
              onClick={() => goTo(i)}
            >
              <span className="chalkStickLabel">{page.title}</span>
            </button>
          ))}
          <button
            type="button"
            className="chalkEraser"
            aria-label="Erase the board"
            title="Erase the board"
            onClick={() => setErasing(true)}
          />
        </nav>

        <div className="eraserSweep" aria-hidden="true" />
      </div>
    </MathSideContext.Provider>
  );
}

/** SVG filters that roughen strokes and text so they read as chalk. */
function ChalkFilters() {
  return (
    <svg className="chalkFilters" aria-hidden="true" focusable="false">
      <filter id="chalkRough" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.2" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
}
