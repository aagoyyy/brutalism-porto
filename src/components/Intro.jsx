import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const words = ["I", "make", "videos", "move."];
const seen = () => {
  try {
    return sessionStorage.getItem("intro") === "seen";
  } catch {
    return true;
  }
};

// Four hard cuts, then the black lifts off the hero. Once per visit.
function Intro() {
  const reducedMotion = useReducedMotion();
  const [step, setStep] = useState(() => (seen() ? words.length + 1 : 0));
  const done = reducedMotion || step > words.length;

  useEffect(() => {
    if (done) return;
    const timer = setTimeout(() => setStep(step + 1), step < words.length ? 260 : 600);
    return () => clearTimeout(timer);
  }, [step, done]);

  useEffect(() => {
    if (!done) return;
    try {
      sessionStorage.setItem("intro", "seen");
    } catch {
      // private mode: the intro simply plays again
    }
  }, [done]);

  if (done) return null;
  return (
    <motion.div
      className="intro"
      aria-hidden="true"
      animate={{ y: step === words.length ? "-100%" : "0%" }}
      transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
    >
      {words[Math.min(step, words.length - 1)]}
    </motion.div>
  );
}

export default Intro;
