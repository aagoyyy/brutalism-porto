import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Rise from "../components/Rise";
import { steps } from "../data/profile";

function Step({ step, index, progress }) {
  const reducedMotion = useReducedMotion();
  // Earlier cards shrink a little as later ones stack on top.
  const scale = useTransform(
    progress,
    [index / steps.length, 1],
    [1, 1 - (steps.length - 1 - index) * 0.05]
  );

  return (
    <li style={{ "--index": index }}>
      <motion.div className="step" style={reducedMotion ? undefined : { scale }}>
        <div>
          <h3>{step.title}</h3>
          <p>{step.text}</p>
        </div>
        <img src={step.image} alt="" loading="lazy" />
      </motion.div>
    </li>
  );
}

function Process() {
  const list = useRef(null);
  const { scrollYProgress } = useScroll({
    target: list,
    offset: ["start start", "end end"],
  });

  return (
    <section className="process" aria-labelledby="process-title">
      <h2 id="process-title" aria-label="From raw files to finished video">
        <Rise text="From raw files to finished video" />
      </h2>
      <ol ref={list}>
        {steps.map((step, i) => (
          <Step key={step.title} step={step} index={i} progress={scrollYProgress} />
        ))}
      </ol>
    </section>
  );
}

export default Process;
