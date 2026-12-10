import { useCallback, useEffect, useRef, useState } from "react";
import useKeyboardNavigation from "./useKeyboardNavigation";

/** State for a horizontal, snap-scrolling set of pages: which page is showing, and how to move. */
export default function usePageScroller(pageCount: number, navLocked: boolean) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const update = () => {
      if (!el.clientWidth) return;
      const next = Math.round(el.scrollLeft / el.clientWidth);
      setActiveIndex(Math.max(0, Math.min(next, pageCount - 1)));
    };

    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pageCount]);

  const goTo = useCallback(
    (index: number) => {
      const el = scrollerRef.current;
      if (!el) return;
      const clamped = Math.max(0, Math.min(index, pageCount - 1));
      el.scrollTo({ left: clamped * el.clientWidth, behavior: "smooth" });
    },
    [pageCount]
  );

  useKeyboardNavigation(scrollerRef, pageCount, navLocked);

  return { scrollerRef, activeIndex, goTo };
}
