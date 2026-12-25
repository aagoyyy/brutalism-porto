import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { about } from "../data/profile";

const words = about.statement.split(" ");

function Word({ word, index, progress }) {
  const opacity = useTransform(
    progress,
    [index / words.length, (index + 1) / words.length],
    [0.18, 1]
  );
  return <motion.span style={{ opacity }}>{word} </motion.span>;
}

function About() {
  const reducedMotion = useReducedMotion();
  const facts = about.facts.filter((fact) => fact.value);
  const section = useRef(null);
  const statement = useRef(null);
  const { scrollYProgress: entering } = useScroll({
    target: section,
    offset: ["start end", "start start"],
  });
  const { scrollYProgress: reading } = useScroll({
    target: statement,
    offset: ["start 0.8", "end 0.45"],
  });
  const cover = useTransform(entering, [0.2, 0.95], [100, 0]);
  const clipPath = useMotionTemplate`inset(${cover}% 0 0 0)`;

  return (
    <section className="about" id="about" ref={section} aria-labelledby="about-title">
      <motion.div className="about-photo" style={reducedMotion ? undefined : { clipPath }}>
        {about.photo ? (
          <img src={about.photo} alt="Portrait of AGOYY" loading="lazy" />
        ) : (
          <p>Your photo here</p>
        )}
      </motion.div>

      <div className="about-text">
        <h2 className="section-title" id="about-title" ref={statement}>
          {reducedMotion
            ? about.statement
            : words.map((word, i) => (
                <Word key={i} word={word} index={i} progress={reading} />
              ))}
        </h2>
        <p>{about.bio}</p>

        <dl>
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default About;
