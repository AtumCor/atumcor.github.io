import TopHat from "./TopHat";
import { useEditor } from "./editorContext";

const PORTRAIT = `${import.meta.env.BASE_URL}profile.jpg`;

/**
 * A small portrait shown on every CS page except home: a "Model Preview" at the bottom of the
 * properties panel, or a round avatar in the viewport corner when that panel is hidden.
 * Clicking it goes back to home.vmap.
 */
export default function ProfilePreview({ variant }: { variant: "panel" | "corner" }) {
  const { goTo, hat, select } = useEditor();

  const inspect = () =>
    select({
      classname: "prop_static",
      targetname: "jerry",
      model: "models/humans/jerry.vmdl",
      hat: hat ? "equipped" : "none",
    });

  const portrait = (
    <span className="edPortrait">
      <img src={PORTRAIT} alt="" />
      {hat ? <TopHat className="edHat" /> : null}
    </span>
  );

  if (variant === "corner") {
    return (
      <button
        type="button"
        className="edCornerAvatar"
        onClick={() => goTo(0)}
        aria-label="Jerry Meng: back to home.vmap"
        title="Back to home.vmap"
      >
        {portrait}
      </button>
    );
  }

  return (
    <section className="edModelPreview" aria-label="Model preview">
      <h2 className="edPanelTitle">Model Preview</h2>
      <button
        type="button"
        className="edModelButton"
        onClick={() => goTo(0)}
        onMouseEnter={inspect}
        onFocus={inspect}
        aria-label="Jerry Meng: back to home.vmap"
        title="Back to home.vmap"
      >
        {portrait}
      </button>
      <p className="edModelPath">models/humans/jerry.vmdl</p>
    </section>
  );
}
