import { useEffect, useRef } from "react";
import { useAnimationFrame, useReducedMotion } from "framer-motion";

// One line of type that fills its container and widens near the pointer.
// `limit` is how far the line may be stretched past its natural width.
function StretchText({ text, limit = 1.15 }) {
  const reducedMotion = useReducedMotion();
  const line = useRef(null);
  const target = useRef(0.5);
  const position = useRef(-0.4);
  const applied = useRef(null);
  const visible = useRef(false);

  useEffect(() => {
    const onPointer = (event) => {
      target.current = event.clientX / window.innerWidth;
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible.current = entry.isIntersecting;
    });
    observer.observe(line.current.parentElement);
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerdown", onPointer, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, []);

  useAnimationFrame((_, delta) => {
    if (!visible.current || !line.current) return;
    position.current = reducedMotion
      ? -99
      : position.current +
        (target.current - position.current) * Math.min(1, delta * 0.005);
    const width = line.current.parentElement.clientWidth;
    const key = `${position.current.toFixed(3)} ${width} ${document.fonts.status}`;
    if (key === applied.current) return;
    applied.current = key;

    const letters = [...line.current.children];
    const pull = letters.map((_, i) => {
      const distance = (i + 0.5) / letters.length - position.current;
      return Math.exp(-((distance / 0.24) ** 2));
    });
    const mean = pull.reduce((sum, p) => sum + p, 0) / pull.length;
    letters.forEach((letter, i) => {
      const stretch = 95 + (pull[i] - mean) * 62;
      letter.style.fontStretch = `${Math.max(62, Math.min(125, stretch))}%`;
    });
    line.current.style.transform = `scaleX(${Math.min(limit, width / line.current.offsetWidth)})`;
  });

  return (
    <span className="stretch" ref={line} aria-hidden="true">
      {[...text].map((letter, i) => (
        <i key={i}>{letter}</i>
      ))}
    </span>
  );
}

export default StretchText;
