import { useEffect, useState, type ComponentType, type RefObject } from "react";
import Section from "./Section";
import NotThisWay, { type BlockPosition } from "../ui/NotThisWay";

export type PageDef = {
  id: string;
  title: string;
  Component: ComponentType;
  hideTitle?: boolean;
};

/**
 * The pages themselves. On the first page a vertical scroll wheel is blocked and answered with
 * "Not this way." (once per direction); Shift + wheel scrolls sideways anywhere.
 */
export default function PageScroller({
  scrollerRef,
  pages,
  className = "",
}: {
  scrollerRef: RefObject<HTMLDivElement | null>;
  pages: PageDef[];
  className?: string;
}) {
  const [toast, setToast] = useState<{ show: boolean; position: BlockPosition }>({
    show: false,
    position: "bottom",
  });

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    let shownDown = false;
    let shownUp = false;
    let toastTimeoutId: number | null = null;

    const showToast = (position: BlockPosition) => {
      setToast({ show: true, position });
      if (toastTimeoutId !== null) window.clearTimeout(toastTimeoutId);
      toastTimeoutId = window.setTimeout(() => setToast((t) => ({ ...t, show: false })), 900);
    };

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;

      if (e.shiftKey) {
        e.preventDefault();
        el.scrollBy({ left: e.deltaY, behavior: "auto" });
        return;
      }

      const index = Math.round(el.scrollLeft / el.clientWidth);
      if (index !== 0) return;

      e.preventDefault();
      if (Math.abs(e.deltaY) < 0.5) return;

      if (e.deltaY > 0 && !shownDown) {
        shownDown = true;
        showToast("bottom");
      } else if (e.deltaY < 0 && !shownUp) {
        shownUp = true;
        showToast("top");
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", onWheel);
      if (toastTimeoutId !== null) window.clearTimeout(toastTimeoutId);
    };
  }, [scrollerRef]);

  return (
    <>
      <div className={`scroller ${className}`} ref={scrollerRef}>
        {pages.map(({ id, title, Component, hideTitle }) => (
          <Section key={id} id={id} title={title} hideTitle={hideTitle}>
            <Component />
          </Section>
        ))}
      </div>

      <NotThisWay show={toast.show} position={toast.position} text="Not this way." />
    </>
  );
}
