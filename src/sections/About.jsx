import { motion } from "framer-motion";
import { about } from "../data/profile";

const easing = [0.22, 1, 0.36, 1];

function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <div className="about-content">
        <h2 className="section-title" id="about-title">
          ABOUT <span>ME</span>
        </h2>

        <motion.div
          className="about-grid"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: easing }}
        >
          <p className="about-statement">{about.statement}</p>

          <div>
            <p className="about-bio">{about.bio}</p>

            <dl className="about-facts">
              {about.facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
