import { useEffect, type RefObject } from "react";
import { isTypingTarget } from "./isTypingTarget";

/** Arrow keys, Page Up/Down, Home/End and number keys move between the pages of a horizontal scroller. */
export default function useKeyboardNavigation(
  scrollerRef: RefObject<HTMLDivElement | null>,
  pageCount: number,
  locked: boolean
) {
  useEffect(() => {
    if (locked) return;

    const onKeyDown = (e: KeyboardEvent) => {
      const el = scrollerRef.current;
      if (!el || isTypingTarget(e.target)) return;
      // leave the keys alone while a modal (e.g. a live site preview) is open
      if (document.querySelector("dialog[open]")) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      const current = Math.round(el.scrollLeft / el.clientWidth);
      const scrollToPage = (index: number) => {
        const clamped = Math.max(0, Math.min(index, pageCount - 1));
        el.scrollTo({ left: clamped * el.clientWidth, behavior: "smooth" });
      };

      switch (e.key) {
        case "ArrowRight":
        case "PageDown":
          e.preventDefault();
          scrollToPage(current + 1);
          return;
        case "ArrowLeft":
        case "PageUp":
          e.preventDefault();
          scrollToPage(current - 1);
          return;
        case "Home":
          e.preventDefault();
          scrollToPage(0);
          return;
        case "End":
          e.preventDefault();
          scrollToPage(pageCount - 1);
          return;
      }

      const pageNumber = Number(e.key);
      if (Number.isInteger(pageNumber) && pageNumber >= 1 && pageNumber <= pageCount) {
        e.preventDefault();
        scrollToPage(pageNumber - 1);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [scrollerRef, pageCount, locked]);
}
