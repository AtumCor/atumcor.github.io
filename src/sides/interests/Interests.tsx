import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import "@fontsource/titillium-web/latin-400.css";
import "@fontsource/titillium-web/latin-600.css";
import "@fontsource/titillium-web/latin-700.css";
import "../../styles/sides/interests.css";
import ItemIcon from "./ItemIcon";
import ConveyorBelt from "./ConveyorBelt";
import { ITEMS, type Item } from "./items";

const PORTRAIT = `${import.meta.env.BASE_URL}profile.jpg`;
const INVENTORY_SLOTS = 60;

/**
 * The secret side (Konami code), laid out like a factory game's character screen: the character on
 * the left, the inventory grid in the middle, and an item tooltip docked to the right.
 */
export default function Interests({ onExit }: { onExit: () => void }) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [inspected, setInspected] = useState<string[]>([]);
  const [toastGone, setToastGone] = useState(false);
  const slotRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const shownId = hoveredId ?? selectedId;
  const shown = ITEMS.find((item) => item.id === shownId) ?? null;
  const allInspected = inspected.length === ITEMS.length;
  const showToast = allInspected && !toastGone;

  useEffect(() => {
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") onExit();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onExit]);

  useEffect(() => {
    if (!allInspected) return;
    const id = window.setTimeout(() => setToastGone(true), 7000);
    return () => window.clearTimeout(id);
  }, [allInspected]);

  const select = (item: Item) => {
    setSelectedId(item.id);
    setInspected((ids) => (ids.includes(item.id) ? ids : [...ids, item.id]));
  };

  // arrow keys move between the filled slots
  const onSlotsKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const current = ITEMS.findIndex((item) => item.id === selectedId);
    const moves: Record<string, number> = {
      ArrowRight: current + 1,
      ArrowDown: current + 1,
      ArrowLeft: current - 1,
      ArrowUp: current - 1,
      Home: 0,
      End: ITEMS.length - 1,
    };
    if (!(e.key in moves)) return;
    e.preventDefault();
    const next = (moves[e.key] + ITEMS.length) % ITEMS.length;
    setHoveredId(null);
    select(ITEMS[next]);
    slotRefs.current[next]?.focus();
  };

  return (
    <div className="fx">
      <main className="fxStage">
        <div className="fxScreen">
          <section className="fxFrame fxWindow" aria-labelledby="fx-title">
            <header className="fxTitlebar">
              <h1 id="fx-title" className="fxFrameTitle">
                Character
              </h1>
              <span className="fxDrag" aria-hidden="true" />
              <button type="button" className="fxActionButton" onClick={onExit} aria-label="Leave">
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M4 4l8 8M12 4l-8 8" />
                </svg>
              </button>
            </header>

            <div className="fxPanes">
              <section className="fxCharacter" aria-label="Character">
                <div className="fxDeep fxPortrait">
                  <img src={PORTRAIT} alt="Jerry Meng" />
                  <span className="fxPortraitName">Jerry</span>
                </div>
                <div className="fxDeep fxEquipment" aria-hidden="true">
                  {Array.from({ length: 8 }, (_, i) => (
                    <span key={i} className="fxSlot" />
                  ))}
                </div>
              </section>

              <section className="fxInventory" aria-labelledby="fx-inventory">
                <h2 id="fx-inventory" className="fxPaneTitle">
                  Inventory
                </h2>
                <div
                  className="fxDeep fxSlots"
                  role="group"
                  aria-label="Items"
                  onKeyDown={onSlotsKeyDown}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  {ITEMS.map((item, i) => (
                    <button
                      key={item.id}
                      ref={(el) => {
                        slotRefs.current[i] = el;
                      }}
                      type="button"
                      className={`fxSlot isFilled ${selectedId === item.id ? "isSelected" : ""}`}
                      aria-label={item.name}
                      aria-pressed={selectedId === item.id}
                      onClick={() => select(item)}
                      onMouseEnter={() => setHoveredId(item.id)}
                    >
                      <ItemIcon id={item.id} className="fxSlotIcon" />
                      {item.stack ? (
                        <span className="fxSlotCount" aria-hidden="true">
                          {item.stack.count}
                        </span>
                      ) : null}
                    </button>
                  ))}
                  {Array.from({ length: INVENTORY_SLOTS - ITEMS.length }, (_, i) => (
                    <span key={i} className="fxSlot" aria-hidden="true" />
                  ))}
                </div>
              </section>
            </div>

            <footer className="fxDialogRow">
              <button type="button" className="fxBackButton" onClick={onExit}>
                Leave
              </button>
              <div className="fxProgress">
                <span id="fx-progress">
                  Inspected {inspected.length}/{ITEMS.length}
                </span>
                <div
                  className="fxProgressBar"
                  role="progressbar"
                  aria-labelledby="fx-progress"
                  aria-valuemin={0}
                  aria-valuemax={ITEMS.length}
                  aria-valuenow={inspected.length}
                >
                  <span style={{ width: `${(inspected.length / ITEMS.length) * 100}%` }} />
                </div>
              </div>
            </footer>
          </section>

          <aside className="fxTooltip" aria-live="polite">
            {shown ? <ItemTooltip item={shown} /> : <WelcomeTooltip />}
          </aside>
        </div>
      </main>

      <ConveyorBelt items={ITEMS} />

      {showToast ? (
        <div className="fxFrame fxToast" role="status">
          <span className="fxDeep fxToastIcon" aria-hidden="true">
            <ItemIcon id="factorio" />
          </span>
          <span className="fxToastText">
            <span className="fxToastKicker">Achievement gained</span>
            <strong>Thorough inspection</strong>
            <span>Inspect every item in the inventory.</span>
          </span>
        </div>
      ) : null}
    </div>
  );
}

function ItemTooltip({ item }: { item: Item }) {
  const [description, note] = item.text;
  return (
    <>
      <div className="fxTooltipTitle">
        <h2>{item.name}</h2>
        <span>{item.kind}</span>
      </div>
      <div className="fxTooltipBody">
        <p>{description}</p>
        {note ? <p className="fxTooltipNote">{note}</p> : null}
        {item.stack ? (
          <p className="fxTooltipStat">
            <b>Stack size:</b> {item.stack.count} ({item.stack.of})
          </p>
        ) : null}
      </div>
    </>
  );
}

function WelcomeTooltip() {
  return (
    <>
      <div className="fxTooltipTitle">
        <h2>You found the third door</h2>
      </div>
      <div className="fxTooltipBody">
        <p>These are the things I spend my time on when I'm not studying.</p>
        <p className="fxTooltipNote">Point at an item to inspect it, or click or tap to keep it here. Arrow keys work too, and Esc leaves.</p>
      </div>
    </>
  );
}
