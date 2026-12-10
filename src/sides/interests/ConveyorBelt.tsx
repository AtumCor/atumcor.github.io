import type { CSSProperties } from "react";
import ItemIcon from "./ItemIcon";
import type { Item } from "./items";

// enough copies of the items that one copy's worth of scrolling never shows a gap, even on wide screens
const COPIES = 4;

/** A conveyor belt along the bottom of the screen, carrying the interests past. Purely decorative. */
export default function ConveyorBelt({ items }: { items: Item[] }) {
  const loop = Array.from({ length: COPIES }, () => items).flat();
  return (
    <div className="fxBeltLane" aria-hidden="true" style={{ "--belt-items": items.length } as CSSProperties}>
      <div className="fxBelt">
        <div className="fxBeltSurface" />
        <div className="fxBeltItems">
          {loop.map((item, i) => (
            <span key={i} className="fxBeltItem">
              <ItemIcon id={item.id} />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
