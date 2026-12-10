import { useCallback, useEffect, useState } from "react";

export type Side = "choose" | "math" | "cs" | "interests";

const ROUTED: Side[] = ["math", "cs", "interests"];

function readSide(): Side {
  const hash = window.location.hash.replace(/^#\/?/, "").toLowerCase();
  return (ROUTED as string[]).includes(hash) ? (hash as Side) : "choose";
}

/** Which side of the site is showing, kept in the URL hash (#math, #cs, #interests) so it can be linked to. */
export default function useSide() {
  const [side, setSide] = useState<Side>(readSide);

  useEffect(() => {
    const onHashChange = () => setSide(readSide());
    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("popstate", onHashChange);
    return () => {
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("popstate", onHashChange);
    };
  }, []);

  const go = useCallback((next: Side) => {
    const url =
      next === "choose"
        ? window.location.pathname + window.location.search
        : `${window.location.pathname}${window.location.search}#${next}`;

    if (readSide() !== next) window.history.pushState(null, "", url);
    setSide(next);
  }, []);

  return { side, go };
}
