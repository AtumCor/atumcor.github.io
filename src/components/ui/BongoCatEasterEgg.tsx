import { useEffect, useRef, useState } from "react";
import bongoCatGif from "../../assets/bongo-cat.gif";
import { isTypingTarget } from "../../hooks/isTypingTarget";
import "../../styles/ui/bongo-cat-easter-egg.css";

/** Fire this on window to summon Bongo Cat from anywhere (e.g. the CS console). */
export const BONGO_EVENT = "atumcor:bongo";

const PRESSES_NEEDED = 5;

export default function BongoCatEasterEgg() {
  const [showBongo, setShowBongo] = useState(false);

  const countRef = useRef(0);
  const resetTimerRef = useRef<number | null>(null);
  const hideTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const show = () => {
      countRef.current = 0;
      setShowBongo(true);
      if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = window.setTimeout(() => setShowBongo(false), 4000);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowBongo(false);
        countRef.current = 0;
        return;
      }

      if (e.code !== "Space" || isTypingTarget(e.target)) return;

      countRef.current += 1;
      if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
      resetTimerRef.current = window.setTimeout(() => (countRef.current = 0), 1800);

      if (countRef.current >= PRESSES_NEEDED) show();
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener(BONGO_EVENT, show);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener(BONGO_EVENT, show);
      if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
      if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
    };
  }, []);

  return (
    <div className={`bongoGifShell ${showBongo ? "isVisible" : ""}`} aria-hidden={!showBongo}>
      <img className="bongoGif" src={bongoCatGif} alt="Bongo cat playing drums" />
    </div>
  );
}
