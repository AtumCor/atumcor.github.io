import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { isTypingTarget } from "../../hooks/isTypingTarget";

export type ConsoleLine = {
  id: number;
  text: string;
  kind: "info" | "dim" | "ok" | "error" | "input";
};

/** The editor's developer console. ` (backtick) focuses it from anywhere on the CS side. */
export default function EditorConsole({
  lines,
  onCommand,
}: {
  lines: ConsoleLine[];
  onCommand: (command: string) => void;
}) {
  const [value, setValue] = useState("");
  const historyRef = useRef<string[]>([]);
  const historyIndexRef = useRef(-1);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const logRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key !== "`" && e.key !== "~") return;
      if (isTypingTarget(e.target)) return;
      e.preventDefault();
      inputRef.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const onInputKey = (e: KeyboardEvent<HTMLInputElement>) => {
    const history = historyRef.current;

    if (e.key === "`" || e.key === "~" || e.key === "Escape") {
      e.preventDefault();
      inputRef.current?.blur();
      return;
    }

    if (e.key === "ArrowUp" && history.length) {
      e.preventDefault();
      historyIndexRef.current = Math.min(historyIndexRef.current + 1, history.length - 1);
      setValue(history[history.length - 1 - historyIndexRef.current]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      historyIndexRef.current = Math.max(historyIndexRef.current - 1, -1);
      setValue(historyIndexRef.current < 0 ? "" : history[history.length - 1 - historyIndexRef.current]);
    }
  };

  return (
    <section className="edConsole" aria-label="Console">
      <div className="edConsoleHead">
        <span>Console</span>
        <span className="edConsoleHint">
          press <kbd>`</kbd> · try <code>help</code>
        </span>
      </div>

      <div className="edConsoleLog" ref={logRef} role="log" aria-live="polite">
        {lines.map((l) => (
          <div key={l.id} className={`edLine edLine--${l.kind}`}>
            {l.text}
          </div>
        ))}
      </div>

      <form
        className="edConsoleInput"
        onSubmit={(e) => {
          e.preventDefault();
          if (value.trim()) historyRef.current.push(value.trim());
          historyIndexRef.current = -1;
          onCommand(value);
          setValue("");
        }}
      >
        <span aria-hidden="true">]</span>
        <input
          ref={inputRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={onInputKey}
          aria-label="Console command"
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          placeholder="type a command"
        />
      </form>
    </section>
  );
}
