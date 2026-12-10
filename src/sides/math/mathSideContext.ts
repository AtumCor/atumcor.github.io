import { createContext, useContext } from "react";

type MathSideActions = {
  /** jump to the CS side */
  onSwitch: () => void;
  /** scroll to a page of the Math side by index */
  goTo: (index: number) => void;
};

export const MathSideContext = createContext<MathSideActions>({
  onSwitch: () => {},
  goTo: () => {},
});

export const useMathSide = () => useContext(MathSideContext);
