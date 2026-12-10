import { useEffect, useRef, useState } from "react";
import "../../styles/sides/cs-home.css";
import Entity from "./Entity";
import TopHat from "./TopHat";
import { useEditor } from "./editorContext";
import { CONTACT_LINKS, linkProps } from "../../data/contact";

const titles = ["Programmer", "Mathematician", "Rocket Scientist", "Volunteer", "Cat Lover"];

function getDifferentIndex(current: number, length: number) {
  let next = current;
  while (next === current) next = Math.floor(Math.random() * length);
  return next;
}

const resume = CONTACT_LINKS.find((l) => l.id === "resume")!;

export default function CsHome() {
  const { goTo, hat } = useEditor();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [nextIndex, setNextIndex] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);

  const currentIndexRef = useRef(0);
  const isAnimatingRef = useRef(false);

  useEffect(() => {
    const interval = window.setInterval(() => {
      if (isAnimatingRef.current) return;
      setNextIndex(getDifferentIndex(currentIndexRef.current, titles.length));
      isAnimatingRef.current = true;
      setIsAnimating(true);
    }, 3200);

    return () => window.clearInterval(interval);
  }, []);

  const handleAnimationEnd = () => {
    currentIndexRef.current = nextIndex;
    setCurrentIndex(nextIndex);
    isAnimatingRef.current = false;
    setIsAnimating(false);
  };

  return (
    <div className="homeContainer">
      <div className="homeText">
        <h2 className="homeTitle">
          <span className="homeTitleStatic">I am a</span>
          <span className="slotWindow" aria-live="polite" aria-atomic="true">
            <span className={`slotReel ${isAnimating ? "isAnimating" : ""}`} onAnimationEnd={handleAnimationEnd}>
              <span className="slotItem">{titles[currentIndex]}</span>
              <span className="slotItem">{titles[nextIndex]}</span>
            </span>
          </span>
        </h2>

        <p className="csBio">
          I'm Jerry, a Computer Science &amp; Engineering student at Ohio State (B.E., May 2027), with a
          math degree on the side. I build web apps and developer tools, and I've worked on flight
          telemetry for a high-power rocket.
        </p>

        <div className="csActions">
          <button type="button" className="edButton edButton--primary" onClick={() => goTo(1)}>
            Open projects.vmap
          </button>
          <a className="edButton" {...linkProps(resume)}>
            Resume (PDF)
          </a>
        </div>
      </div>

      <Entity
        className="homeImage"
        info={{
          classname: "prop_static",
          targetname: "jerry",
          model: "models/humans/jerry.vmdl",
          hat: hat ? "equipped" : "none (try the hat tool)",
        }}
      >
        <img src={`${import.meta.env.BASE_URL}profile.jpg`} alt="Portrait of Jerry Meng" />
        {hat ? <TopHat /> : null}
      </Entity>
    </div>
  );
}
