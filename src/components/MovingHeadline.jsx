import { useEffect, useRef } from "react";
import { useAnimationFrame, useReducedMotion } from "framer-motion";

const lines = [["I make", "videos"], ["move."]];
const letters = [...lines.flat().join("")];
const SPREAD = 0.24;
const MIN = 62; // Archivo's width axis runs from 62 to 125
const MAX = 125;
const ASCENT = 0.878; // Archivo's metrics, in em
const DESCENT = 0.21;
const TRACKING = 0.05;
const OPEN_SECONDS = 0.75;

const easeIn = (t) => t * t * t;

// Letters widen near the pointer (or finger) while the rest of
// the line narrows, so the headline moves but always fills the screen.
//
// The same letters are copied into an SVG clip path (#headline-clip) that the
// hero video is cut out with. When `opening` is true, the clip zooms into the
// full stop until the video fills the screen, then `onOpened` is called.
// Scrolling through .hero-wrap drives the same zoom.
function MovingHeadline({ opening, onOpened, filled }) {
  const reducedMotion = useReducedMotion();
  const heading = useRef(null);
  const clip = useRef(null);
  const target = useRef(0.72);
  const position = useRef(-0.4);
  const applied = useRef(null);
  const zoom = useRef(0);

  useEffect(() => {
    const onPointer = (event) => {
      target.current = event.clientX / window.innerWidth;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerdown", onPointer, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, []);

  useAnimationFrame((_, delta) => {
    if (!heading.current) return; // the page has just changed
    // Far off to the side means no letter is pulled: a still headline.
    if (reducedMotion) position.current = -99;
    else if (!opening) {
      position.current +=
        (target.current - position.current) * Math.min(1, delta * 0.005);
    }

    const before = zoom.current;
    if (!opening) zoom.current = 0;
    else {
      const step = Math.min(delta, 50) / 1000 / OPEN_SECONDS;
      zoom.current = reducedMotion ? 1 : Math.min(1, zoom.current + step);
    }

    const section = heading.current.closest(".hero");
    const wrap = section.parentElement.getBoundingClientRect();
    if (wrap.bottom < 0) return;
    const travel = wrap.height - section.offsetHeight;
    const scrolled =
      reducedMotion || travel <= 0
        ? 0
        : Math.max(0, Math.min(1, -wrap.top / travel));

    const narrow = window.innerWidth <= 800;
    const key = [
      position.current.toFixed(3),
      zoom.current,
      scrolled,
      wrap.top + scrolled * travel,
      window.innerWidth,
      window.innerHeight,
      document.fonts.status,
    ].join();
    if (key === applied.current) return;
    applied.current = key;

    const rest = narrow ? 70 : 95;
    const reach = narrow ? 40 : 62;
    const hero = section.getBoundingClientRect();
    const glyphs = [];

    for (const row of heading.current.querySelectorAll(
      narrow ? ".hero-line" : ".hero-word"
    )) {
      row.style.transform = ""; // left over from the other layout
    }
    for (const row of heading.current.querySelectorAll(
      narrow ? ".hero-word" : ".hero-line"
    )) {
      const cells = [...row.querySelectorAll("i")];
      const pull = cells.map((_, i) => {
        const distance = (i + 0.5) / cells.length - position.current;
        return Math.exp(-((distance / SPREAD) ** 2));
      });
      const mean = pull.reduce((sum, p) => sum + p, 0) / pull.length;
      const widths = pull.map((p) =>
        Math.max(MIN, Math.min(MAX, rest + (p - mean) * reach))
      );
      cells.forEach((cell, i) => {
        cell.style.fontStretch = `${widths[i]}%`;
      });

      // Take up the last few percent so the line ends exactly at the margin.
      const boxes = cells.map((cell) => cell.getBoundingClientRect());
      const current = row.style.transform
        ? new DOMMatrix(row.style.transform).a
        : 1;
      const start = boxes[0].left;
      const natural = (boxes.at(-1).right - start) / current;
      const fit = Math.min(1.12, heading.current.clientWidth / natural);
      row.style.transform = `scaleX(${fit})`;

      const size = parseFloat(getComputedStyle(cells[0]).fontSize);
      cells.forEach((_, i) => {
        const box = boxes[i];
        glyphs.push({
          size,
          fit,
          stretch: widths[i],
          x: start - hero.left + ((box.left - start) / current) * fit,
          y:
            box.top -
            hero.top +
            (box.height - (ASCENT + DESCENT) * size) / 2 +
            ASCENT * size,
          width: (box.width / current) * fit,
        });
      });
    }

    // Zoom towards the middle of the full stop.
    const stop = glyphs.at(-1);
    const anchorX = stop.x + (stop.width + TRACKING * stop.size * stop.fit) / 2;
    const anchorY = stop.y - 0.1 * stop.size;
    const eased = Math.max(easeIn(zoom.current), Math.min(1, scrolled * 1.1) ** 1.4);
    section.toggleAttribute("data-zooming", eased > 0);
    const full =
      Math.max(window.innerWidth, window.innerHeight) / (0.09 * stop.size);
    const scale = full ** eased;
    const toX = anchorX + (window.innerWidth / 2 - hero.left - anchorX) * eased;
    const toY = anchorY + (window.innerHeight / 2 - anchorY) * eased;

    glyphs.forEach((glyph, i) => {
      const node = clip.current.children[i];
      node.style.fontSize = `${glyph.size}px`;
      node.style.fontStretch = `${glyph.stretch}%`;
      const x = toX + (glyph.x - anchorX) * scale;
      const y = toY + (glyph.y - anchorY) * scale;
      node.setAttribute(
        "transform",
        `matrix(${glyph.fit * scale} 0 0 ${scale} ${x} ${y})`
      );
    });

    // Browsers stop drawing type past a certain size, so a plain square inside
    // the full stop takes over and is what finally covers the screen.
    const square = clip.current.lastElementChild;
    const halfWidth = eased ? 0.085 * stop.size * stop.fit * scale : 0;
    const halfHeight = eased ? 0.09 * stop.size * scale : 0;
    square.setAttribute("x", toX - halfWidth);
    square.setAttribute("y", toY - halfHeight);
    square.setAttribute("width", halfWidth * 2);
    square.setAttribute("height", halfHeight * 2);

    if (zoom.current === 1 && before < 1) onOpened();
  });

  return (
    <>
      <h1
        className={`hero-headline${filled ? " is-filled" : ""}`}
        ref={heading}
        aria-label="I make videos move."
      >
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

      <svg className="hero-clip" aria-hidden="true">
        <clipPath id="headline-clip" ref={clip}>
          {letters.map((letter, i) => (
            <text key={i}>{letter}</text>
          ))}
          <rect />
        </clipPath>
      </svg>
    </>
  );
}

export default MovingHeadline;
