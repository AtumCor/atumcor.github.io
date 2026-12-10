import { Suspense, lazy, useCallback, useEffect, useRef } from "react";

import useSide, { type Side } from "./hooks/useSide";
import useKonamiCode from "./hooks/useKonamiCode";
import useGravityMode from "./hooks/useGravityMode";
import HadoukenEasterEgg from "./components/ui/HadoukenEasterEgg";
import BongoCatEasterEgg from "./components/ui/BongoCatEasterEgg";
import Chooser from "./sides/Chooser";

const MathSide = lazy(() => import("./sides/math/MathSide"));
const CsSide = lazy(() => import("./sides/cs/CsSide"));
const Interests = lazy(() => import("./sides/interests/Interests"));

const TITLES: Record<Side, string> = {
  choose: "Jerry Meng · Math or CS?",
  math: "Jerry Meng · Mathematics",
  cs: "Jerry Meng · Computer Science",
  interests: "Jerry Meng · ???",
};

export default function App() {
  const { side, go } = useSide();

  // where to return to when leaving the secret side
  const lastSideRef = useRef<Side>("choose");
  const sideRef = useRef(side);

  useEffect(() => {
    sideRef.current = side;
    if (side !== "interests") lastSideRef.current = side;
    document.title = TITLES[side];
    document.documentElement.dataset.side = side;
  }, [side]);

  const toggleInterests = useCallback(() => {
    go(sideRef.current === "interests" ? lastSideRef.current : "interests");
  }, [go]);

  const { locked, progress, showHadouken } = useKonamiCode(toggleInterests);
  const { gravityEnabled, blackHoleEnabled } = useGravityMode();

  return (
    <>
      <HadoukenEasterEgg show={showHadouken} />
      <BongoCatEasterEgg />

      {side === "choose" ? <Chooser onPick={go} navLocked={locked} /> : null}

      <Suspense fallback={null}>
        {side === "math" ? (
          <MathSide
            navLocked={locked}
            konamiProgress={progress}
            gravity={gravityEnabled}
            blackHole={blackHoleEnabled}
            onSwitch={() => go("cs")}
            onHome={() => go("choose")}
          />
        ) : null}

        {side === "cs" ? (
          <CsSide
            navLocked={locked}
            onSwitch={() => go("math")}
            onHome={() => go("choose")}
            onSecret={() => go("interests")}
          />
        ) : null}

        {side === "interests" ? <Interests onExit={() => go(lastSideRef.current)} /> : null}
      </Suspense>
    </>
  );
}
