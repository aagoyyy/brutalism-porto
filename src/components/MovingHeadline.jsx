import { useEffect, useRef } from "react";
import { useAnimationFrame, useReducedMotion } from "framer-motion";

const lines = [["I make", "videos"], ["move."]];
const SPREAD = 0.24;
const MIN = 62; // Archivo's width axis runs from 62 to 125
const MAX = 125;

// Letters widen near the pointer (or with scroll, on touch) while the rest of
// the line narrows, so the headline moves but always fills the screen.
function MovingHeadline() {
  const reducedMotion = useReducedMotion();
  const heading = useRef(null);
  const target = useRef(0.72);
  const position = useRef(-0.4);
  const applied = useRef(null);

  useEffect(() => {
    const onPointer = (event) => {
      if (event.pointerType === "mouse") {
        target.current = event.clientX / window.innerWidth;
      }
    };
    const onScroll = () => {
      if (window.matchMedia("(hover: hover)").matches) return;
      target.current =
        0.72 - Math.min(1, window.scrollY / window.innerHeight) * 1.1;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useAnimationFrame((_, delta) => {
    // Far off to the side means no letter is pulled: a still headline.
    if (reducedMotion) position.current = -99;
    else {
      position.current +=
        (target.current - position.current) * Math.min(1, delta * 0.005);
    }

    const narrow = window.innerWidth <= 800;
    const key = `${position.current.toFixed(3)} ${window.innerWidth} ${window.innerHeight} ${document.fonts.status}`;
    if (key === applied.current) return;
    applied.current = key;

    const rest = narrow ? 70 : 95;
    const reach = narrow ? 40 : 62;
    const rows = heading.current.querySelectorAll(
      narrow ? ".hero-word" : ".hero-line"
    );
    for (const row of rows) {
      const letters = [...row.querySelectorAll("i")];
      const pull = letters.map((_, i) => {
        const distance = (i + 0.5) / letters.length - position.current;
        return Math.exp(-((distance / SPREAD) ** 2));
      });
      const mean = pull.reduce((sum, p) => sum + p, 0) / pull.length;
      letters.forEach((letter, i) => {
        const width = rest + (pull[i] - mean) * reach;
        letter.style.fontStretch = `${Math.max(MIN, Math.min(MAX, width))}%`;
      });
      // Take up the last few percent so the line ends exactly at the margin.
      const right = Math.max(...letters.map((l) => l.offsetLeft + l.offsetWidth));
      const fit = heading.current.clientWidth / (right - letters[0].offsetLeft);
      row.style.transform = `scaleX(${Math.min(1.12, fit)})`;
    }
  });

  return (
    <h1 className="hero-headline" ref={heading} aria-label="I make videos move.">
      {lines.map((words) => (
        <span className="hero-line" key={words[0]} aria-hidden="true">
          {words.map((word) => (
            <span className="hero-word" key={word}>
              {[...word].map((letter, i) => (
                <i key={i}>{letter}</i>
              ))}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}

export default MovingHeadline;
