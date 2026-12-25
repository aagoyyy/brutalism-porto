import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Rise from "../components/Rise";
import { about } from "../data/profile";

const show = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
};

function About() {
  const reducedMotion = useReducedMotion();
  const frame = useRef(null);
  const { scrollYProgress } = useScroll({
    target: frame,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-9%", "9%"]);

  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <figure ref={frame}>
        <div>
          <motion.img
            src={about.photo}
            alt={about.photoIsSample ? "Hands taking a camera out of a bag" : about.name}
            loading="lazy"
            style={reducedMotion ? undefined : { y, scale: 1.2 }}
          />
        </div>
        {about.photoIsSample && <figcaption>Sample photo</figcaption>}
      </figure>

      <div className="about-text">
        <h2 id="about-title" aria-label="Hi, I’m Yoga">
          <Rise text="Hi, I’m Yoga" />
        </h2>
        {about.story.map((paragraph) => (
          <motion.p key={paragraph} {...show}>
            {paragraph}
          </motion.p>
        ))}

        <motion.div {...show}>
          <h3>Experience</h3>
          <ul className="experience">
            {about.experience.map((job) => (
              <li key={job.role}>
                <b>{job.role}</b>
                <span>{[job.place, job.time].filter(Boolean).join(", ")}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div {...show}>
          <h3>Tools</h3>
          <ul className="tools">
            {about.tools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
