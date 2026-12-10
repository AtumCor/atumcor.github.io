import { createContext, useContext } from "react";

/** Key/values shown in the Object Properties panel for whatever is hovered. */
export type EntityInfo = { classname: string; targetname: string } & Record<string, string>;

type EditorState = {
  select: (info: EntityInfo) => void;
  goTo: (index: number) => void;
  runCommand: (command: string) => void;
  hat: boolean;
  unusual: boolean;
};

export const EditorContext = createContext<EditorState>({
  select: () => {},
  goTo: () => {},
  runCommand: () => {},
  hat: false,
  unusual: false,
});

export const useEditor = () => useContext(EditorContext);
