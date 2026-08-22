import { useEffect, useRef, useState } from "react";
import "../styles/pages/home.css";

const titles = [
  "Programmer",
  "Mathematician",
  "Rocket Scientist",
  "Volunteer",
  "Cat Lover",
];

function getDifferentIndex(current: number, length: number) {
  let next = current;

  while (next === current) {
    next = Math.floor(Math.random() * length);
  }

  return next;
}

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [nextIndex, setNextIndex] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);

  const currentIndexRef = useRef(0);
  const isAnimatingRef = useRef(false);

  useEffect(() => {
    const intervalDuration = 3200;

    const interval = window.setInterval(() => {
      if (isAnimatingRef.current) return;

      const current = currentIndexRef.current;

      // FIX: use titles.length, not titles.length - 1
      const next = getDifferentIndex(current, titles.length);

      setNextIndex(next);

      isAnimatingRef.current = true;
      setIsAnimating(true);
    }, intervalDuration);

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
        <h1 className="homeTitle">
          <span className="homeTitleStatic">I am a</span>

          <span
            className="slotWindow"
            aria-live="polite"
            aria-atomic="true"
          >
            <span
              className={`slotReel ${
                isAnimating ? "isAnimating" : ""
              }`}
              onAnimationEnd={handleAnimationEnd}
            >
              <span className="slotItem">
                {titles[currentIndex]}
              </span>

              <span className="slotItem">
                {titles[nextIndex]}
              </span>
            </span>
          </span>
        </h1>
      </div>

      <div className="homeImage">
        <img
          src={`${import.meta.env.BASE_URL}profile.jpg`}
          alt="Profile portrait"
        />
      </div>
    </div>
  );
}