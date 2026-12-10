import { useEffect, useRef, useState } from "react";
import { isTypingTarget } from "./isTypingTarget";

const KONAMI_SEQUENCE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

/**
 * Watches for the Konami code. While a sequence is in progress `locked` is true, so arrow-key
 * page navigation can stand down; `progress` counts correct keys so far.
 */
export default function useKonamiCode(onActivate: () => void) {
  const [locked, setLocked] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showHadouken, setShowHadouken] = useState(false);

  const onActivateRef = useRef(onActivate);
  const progressRef = useRef(0);
  const resetTimerRef = useRef<number | null>(null);
  const hadoukenTimerRef = useRef<number | null>(null);

  useEffect(() => {
    onActivateRef.current = onActivate;
  }, [onActivate]);

  useEffect(() => {
    const resetSequence = () => {
      progressRef.current = 0;
      setProgress(0);
      setLocked(false);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (isTypingTarget(e.target)) return;

      const pressedKey = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      const expectedKey = KONAMI_SEQUENCE[progressRef.current];

      if (progressRef.current === 0 && pressedKey === KONAMI_SEQUENCE[0]) {
        setLocked(true);
      }

      if (pressedKey !== expectedKey) {
        resetSequence();
        return;
      }

      e.preventDefault();
      progressRef.current += 1;
      setProgress(progressRef.current);

      if (resetTimerRef.current !== null) window.clearTimeout(resetTimerRef.current);
      resetTimerRef.current = window.setTimeout(resetSequence, 3000);

      if (progressRef.current === KONAMI_SEQUENCE.length) {
        resetSequence();
        setShowHadouken(true);
        onActivateRef.current();

        if (hadoukenTimerRef.current !== null) window.clearTimeout(hadoukenTimerRef.current);
        hadoukenTimerRef.current = window.setTimeout(() => setShowHadouken(false), 1600);
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (resetTimerRef.current !== null) window.clearTimeout(resetTimerRef.current);
      if (hadoukenTimerRef.current !== null) window.clearTimeout(hadoukenTimerRef.current);
    };
  }, []);

  return { locked, progress, showHadouken };
}
