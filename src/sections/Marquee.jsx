import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";

const text = "Every frame counts. ".repeat(6);

// Two rows of type that run against each other and lean with scroll speed.
function Marquee() {
  const reducedMotion = useReducedMotion();
  const band = useRef(null);
  const { scrollY } = useScroll();
  const { scrollYProgress } = useScroll({
    target: band,
    offset: ["start end", "end start"],
  });
  const left = useTransform(scrollYProgress, [0, 1], ["0%", "-45%"]);
  const right = useTransform(scrollYProgress, [0, 1], ["-45%", "0%"]);
  const velocity = useSpring(useVelocity(scrollY), { stiffness: 300, damping: 40 });
  const skewX = useTransform(velocity, [-2500, 2500], [22, -22], { clamp: true });

  return (
    <div className="marquee" ref={band} aria-hidden="true">
      <motion.div style={reducedMotion ? undefined : { x: left, skewX }}>{text}</motion.div>
      <motion.div style={reducedMotion ? undefined : { x: right, skewX }}>{text}</motion.div>
    </div>
  );
}

export default Marquee;
