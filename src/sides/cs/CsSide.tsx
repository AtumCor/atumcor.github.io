import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentType,
  type CSSProperties,
  type MouseEvent,
} from "react";
import "../../styles/sides/cs.css";

import PageScroller, { type PageDef } from "../../components/layout/PageScroller";
import usePageScroller from "../../hooks/usePageScroller";
import { BONGO_EVENT } from "../../components/ui/BongoCatEasterEgg";
import { EMAIL } from "../../data/contact";
import { EditorContext, type EntityInfo } from "./editorContext";
import EditorConsole, { type ConsoleLine } from "./EditorConsole";
import CsHome from "./CsHome";
import CsProjects from "./CsProjects";
import Loadout from "./Loadout";
import CsExperience from "./CsExperience";
import VoiceMenu from "./VoiceMenu";
import ProfilePreview from "./ProfilePreview";

type CsPage = { id: string; Component: ComponentType; worldspawn: Record<string, string> };

const CS_PAGES: CsPage[] = [
  {
    id: "home",
    Component: CsHome,
    worldspawn: {
      author: "Jiaming (Jerry) Meng",
      degree: "B.E. Computer Science & Engineering",
      school: "The Ohio State University",
      graduation: "May 2027",
    },
  },
  { id: "projects", Component: CsProjects, worldspawn: { hint: "hover a project to inspect it" } },
  { id: "loadout", Component: Loadout, worldspawn: { hint: "hover an item to inspect it" } },
  { id: "experience", Component: CsExperience, worldspawn: { hint: "hover an entry to inspect it" } },
  { id: "contact", Component: VoiceMenu, worldspawn: { email: EMAIL } },
];

const PAGES: PageDef[] = CS_PAGES.map(({ id, Component }) => ({ id, title: `${id}.vmap`, Component }));
const MAP_NAMES = CS_PAGES.map((p) => p.id);

const BOOT_LOG = [
  "jerry::editor (build 2026.12)",
  "Loading atumcor.vmap ...",
  "Building BSP ... done",
  "Computing visibility ... done",
  "Baking lighting ... done (0.42 s)",
  "Map loaded. Type 'help' for commands, or press ` to focus the console.",
];

const TOOLS = [
  { id: "select", label: "Selection tool", glyph: "↖" },
  { id: "move", label: "Translate tool", glyph: "✥" },
  { id: "rotate", label: "Rotate tool", glyph: "⟳" },
  { id: "block", label: "Block tool", glyph: "▣" },
  { id: "entity", label: "Entity tool", glyph: "✦" },
  { id: "clip", label: "Clipping tool", glyph: "✂" },
];

let lineId = 0;
const line = (text: string, kind: ConsoleLine["kind"] = "info"): ConsoleLine => ({ id: lineId++, text, kind });

export default function CsSide({
  navLocked,
  onSwitch,
  onHome,
  onSecret,
}: {
  navLocked: boolean;
  onSwitch: () => void;
  onHome: () => void;
  onSecret: () => void;
}) {
  const { scrollerRef, activeIndex, goTo } = usePageScroller(PAGES.length, navLocked);

  const [selected, setSelected] = useState<EntityInfo | null>(null);
  const [lines, setLines] = useState<ConsoleLine[]>([]);
  const [tool, setTool] = useState("select");
  const [cheats, setCheats] = useState(false);
  const [wireframe, setWireframe] = useState(false);
  const [hat, setHat] = useState(false);
  const [unusual, setUnusual] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(activeIndex);
  const coordsRef = useRef<HTMLSpanElement | null>(null);

  const log = useCallback((text: string, kind: ConsoleLine["kind"] = "info") => {
    setLines((prev) => [...prev.slice(-120), line(text, kind)]);
  }, []);

  // boot sequence, one line at a time
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers = BOOT_LOG.map((text, i) =>
      window.setTimeout(() => log(text, i === BOOT_LOG.length - 1 ? "ok" : "info"), reduce ? 0 : 140 * i)
    );
    return () => timers.forEach(window.clearTimeout);
  }, [log]);

  // a new page clears the selection and gets logged, like loading a map
  if (selectedIndex !== activeIndex) {
    setSelectedIndex(activeIndex);
    setSelected(null);
    const entries = [line(`map ${MAP_NAMES[activeIndex]}`, "dim")];
    if (activeIndex === CS_PAGES.length - 1) entries.push(line("The payload has reached the final checkpoint!", "ok"));
    setLines((prev) => [...prev.slice(-120), ...entries]);
  }

  const cheatProtected = useCallback(
    (cmd: string) => log(`Can't use cheat command ${cmd} unless sv_cheats is set to 1.`, "error"),
    [log]
  );

  const runCommand = useCallback(
    (raw: string) => {
      const input = raw.trim();
      if (!input) return;
      log(`] ${input}`, "input");

      const [cmd, ...rest] = input.split(/\s+/);
      const arg = rest.join(" ").toLowerCase();

      switch (cmd.toLowerCase()) {
        case "help":
          [
            "map <name>        open a page: " + MAP_NAMES.join(", "),
            "maps              list the pages",
            "hat               equip (or remove) a very fine hat",
            "bongo             summon assistance",
            "sudo hire jerry   do the right thing",
            "math              switch to the Math side",
            "disconnect        back to the doors",
            "clear             clear the console",
            "Some commands are cheat protected.",
          ].forEach((text) => log(text, "dim"));
          return;
        case "map":
        case "changelevel": {
          const index = MAP_NAMES.indexOf(arg.replace(/\.vmap$/, ""));
          if (index < 0) log(`map load failed: ${arg || "(no map given)"} not found`, "error");
          else goTo(index);
          return;
        }
        case "maps":
        case "ls":
          log(MAP_NAMES.map((m) => `${m}.vmap`).join("   "), "dim");
          return;
        case "sv_cheats":
          if (arg === "1") {
            setCheats(true);
            log("sv_cheats set to 1. Cheats enabled.", "ok");
          } else if (arg === "0") {
            setCheats(false);
            setWireframe(false);
            setUnusual(false);
            log("sv_cheats set to 0.", "dim");
          } else log(`"sv_cheats" = "${cheats ? 1 : 0}"`, "dim");
          return;
        case "mat_wireframe":
          if (!cheats) return cheatProtected(cmd);
          setWireframe(arg !== "0");
          return;
        case "impulse":
          if (arg !== "101") return log(`impulse ${arg} does nothing here.`, "dim");
          if (!cheats) return cheatProtected("impulse 101");
          setUnusual(true);
          goTo(MAP_NAMES.indexOf("loadout"));
          log("Gave everything. Every item in your loadout is now Unusual.", "ok");
          return;
        case "noclip":
          if (!cheats) return cheatProtected(cmd);
          log("noclip ON. You slip through the wall into a room you weren't meant to find...", "ok");
          window.setTimeout(onSecret, 900);
          return;
        case "hat":
          setHat((h) => !h);
          log(hat ? "Hat removed. A tragedy." : "Equipped: a very fine hat.", "ok");
          goTo(0);
          return;
        case "bongo":
          window.dispatchEvent(new Event(BONGO_EVENT));
          log("bongo bongo bongo", "dim");
          return;
        case "sudo":
        case "hire":
          if (!/hire/.test(input.toLowerCase())) return log("sudo: what should I do with superuser powers?", "dim");
          log("Opening your mail client. Excellent decision.", "ok");
          window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Let's work together")}`;
          return;
        case "factorio":
          log("The factory must grow.", "dim");
          return;
        case "math":
          log("Switching to the Math side ...", "dim");
          onSwitch();
          return;
        case "disconnect":
        case "quit":
        case "exit":
          onHome();
          return;
        case "clear":
          setLines([]);
          return;
        case "echo":
          log(rest.join(" "), "info");
          return;
        default:
          log(`Unknown command "${cmd}". Try 'help'.`, "error");
      }
    },
    [cheatProtected, cheats, goTo, hat, log, onHome, onSecret, onSwitch]
  );

  const page = CS_PAGES[activeIndex];
  const properties: EntityInfo = selected ?? {
    classname: "worldspawn",
    targetname: page.id,
    ...page.worldspawn,
  };

  const editor = useMemo(
    () => ({ select: setSelected, goTo, runCommand, hat, unusual }),
    [goTo, runCommand, hat, unusual]
  );

  const onViewportMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = coordsRef.current;
    if (!el) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const snap = (v: number) => Math.round(v / 16) * 16;
    const x = snap(e.clientX - rect.left - rect.width / 2);
    const y = snap(rect.height / 2 - (e.clientY - rect.top));
    el.textContent = `x ${x}  y ${y}  z 0`;
  };

  const cartProgress = activeIndex / (CS_PAGES.length - 1);

  return (
    <EditorContext.Provider value={editor}>
      <div className={`csSide ${wireframe ? "isWireframe" : ""} ${unusual ? "isUnusual" : ""}`}>
        <header className="edTitleBar">
          <span className="edAppIcon" aria-hidden="true">
            λ
          </span>
          <span className="edTitle">
            atumcor.vmap <span className="edTitleDim">· Jerry's Level Editor</span>
          </span>
          <span className="edTitleActions">
            <button type="button" className="edButton" onClick={onSwitch}>
              ⇄ Math side
            </button>
            <button type="button" className="edButton" onClick={onHome}>
              ⟵ Doors
            </button>
          </span>
        </header>

        <nav className="edMenuBar" aria-label="Editor menu">
          <button type="button" onClick={() => log("Nothing to save. It's all on GitHub.", "dim")}>
            File
          </button>
          <button type="button" onClick={() => log("Undo history: see git log.", "dim")}>
            Edit
          </button>
          <button type="button" onClick={() => setWireframe((w) => !w)}>
            View
          </button>
          <button type="button" onClick={() => runCommand("maps")}>
            Map
          </button>
          <button type="button" onClick={() => runCommand("hat")}>
            Tools
          </button>
          <button type="button" onClick={() => runCommand("help")}>
            Help
          </button>
        </nav>

        <div className="edBody">
          <aside className="edToolbar" aria-label="Tools">
            {TOOLS.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`edTool ${tool === t.id ? "isActive" : ""}`}
                title={t.label}
                aria-label={t.label}
                aria-pressed={tool === t.id}
                onClick={() => {
                  setTool(t.id);
                  log(`Selected the ${t.label.toLowerCase()}.`, "dim");
                }}
              >
                {t.glyph}
              </button>
            ))}
            <span className="edToolSep" />
            <button
              type="button"
              className={`edTool ${hat ? "isActive" : ""}`}
              title="Hat tool"
              aria-label="Hat tool"
              aria-pressed={hat}
              onClick={() => runCommand("hat")}
            >
              <TopHatGlyph />
            </button>
            <button
              type="button"
              className={`edTool ${wireframe ? "isActive" : ""}`}
              title="Toggle wireframe view"
              aria-label="Toggle wireframe view"
              aria-pressed={wireframe}
              onClick={() => setWireframe((w) => !w)}
            >
              ⬡
            </button>
          </aside>

          <main className="edMain">
            <div className="edTabs" role="tablist" aria-label="Open maps">
              {CS_PAGES.map((p, i) => (
                <button
                  key={p.id}
                  type="button"
                  role="tab"
                  aria-selected={i === activeIndex}
                  className={`edTab ${i === activeIndex ? "isActive" : ""}`}
                  onClick={() => goTo(i)}
                >
                  {p.id}.vmap
                </button>
              ))}
            </div>

            <div className="edViewport" onMouseMove={onViewportMove}>
              <span className="edViewportLabel" aria-hidden="true">
                Perspective · {wireframe ? "Wireframe" : "Lit"}
              </span>
              <AxisGizmo />
              {activeIndex !== 0 ? <ProfilePreview variant="corner" /> : null}
              <PageScroller scrollerRef={scrollerRef} pages={PAGES} className="csScroller" />
            </div>

            <EditorConsole lines={lines} onCommand={runCommand} />
          </main>

          <aside className="edProperties" aria-label="Object properties">
            <h2 className="edPanelTitle">Object Properties</h2>
            <dl className="edKeyValues">
              {Object.entries(properties).map(([key, value]) => (
                <div key={key}>
                  <dt>{key}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <p className="edPanelHint">Hover anything in the viewport to inspect it.</p>
            {activeIndex !== 0 ? <ProfilePreview variant="panel" /> : null}
          </aside>
        </div>

        <footer className="edStatus">
          <span>Grid 16 · Snap on</span>
          <span ref={coordsRef} className="edCoords">
            x 0 y 0 z 0
          </span>
          <span className="edCart" aria-label={`Page ${activeIndex + 1} of ${CS_PAGES.length}`}>
            <span className="edCartTrack">
              {CS_PAGES.map((p, i) => (
                <i key={p.id} className={i <= activeIndex ? "isReached" : ""} style={{ left: `${(i / (CS_PAGES.length - 1)) * 100}%` }} />
              ))}
              <span className="edCartFill" style={{ width: `${cartProgress * 100}%` }} />
              <PayloadCart style={{ left: `${cartProgress * 100}%` }} />
            </span>
          </span>
          <span className="edStatusRight">{cheats ? "sv_cheats 1" : "` console"}</span>
        </footer>
      </div>
    </EditorContext.Provider>
  );
}

function AxisGizmo() {
  return (
    <svg className="edGizmo" viewBox="0 0 40 40" aria-hidden="true">
      <line x1="8" y1="32" x2="32" y2="32" stroke="#e0524e" />
      <line x1="8" y1="32" x2="8" y2="8" stroke="#5cb85c" />
      <line x1="8" y1="32" x2="20" y2="20" stroke="#4ea1ff" />
      <text x="34" y="35">x</text>
      <text x="5" y="6">y</text>
      <text x="21" y="18">z</text>
    </svg>
  );
}

function TopHatGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path d="M7 4h10v11H7z" fill="currentColor" />
      <path d="M3 16h18v2.5H3z" fill="currentColor" />
      <path d="M7 12.5h10v1.6H7z" fill="#e0524e" />
    </svg>
  );
}

function PayloadCart({ style }: { style: CSSProperties }) {
  return (
    <svg className="edCartIcon" style={style} viewBox="0 0 28 20" aria-hidden="true">
      <rect x="4" y="3" width="20" height="10" rx="2" />
      <circle cx="9" cy="16" r="2.6" />
      <circle cx="19" cy="16" r="2.6" />
      <rect className="edCartLight" x="12" y="0" width="4" height="3" rx="1" />
    </svg>
  );
}
