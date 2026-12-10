import type { ReactNode } from "react";
import { useEditor, type EntityInfo } from "./editorContext";

/**
 * Wraps a piece of a page so it behaves like a map entity: hovering or focusing it draws a selection
 * box and shows its key/values in the Object Properties panel.
 */
export default function Entity({
  info,
  className = "",
  children,
}: {
  info: EntityInfo;
  className?: string;
  children: ReactNode;
}) {
  const { select } = useEditor();

  return (
    <div className={`entity ${className}`} onMouseEnter={() => select(info)} onFocus={() => select(info)}>
      {children}
      <span className="entityHandles" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </span>
    </div>
  );
}
