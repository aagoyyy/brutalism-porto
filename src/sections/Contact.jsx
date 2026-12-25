import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import StretchText from "../components/StretchText";
import { contact } from "../data/profile";

function Contact() {
  const { email, socials } = contact;
  const reducedMotion = useReducedMotion();
  const section = useRef(null);
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start end", "start start"],
  });
  // The red opens from a slot in the black, like an aperture.
  const sides = useTransform(scrollYProgress, [0.1, 0.9], [42, 0]);
  const clipPath = useMotionTemplate`inset(0 ${sides}% 0 ${sides}%)`;

  return (
    <section className="contact-wrap" id="contact" ref={section} aria-labelledby="contact-title">
      <motion.div className="contact" style={reducedMotion ? undefined : { clipPath }}>
        <div>
          <h2 id="contact-title" aria-label="Let’s talk.">
            <StretchText text="Let’s talk." />
          </h2>

          {email ? (
            <a className="contact-email" href={`mailto:${email}`}>
              {email}
            </a>
          ) : (
            <p className="contact-email">Your email goes here</p>
          )}

          <ul className="contact-socials">
            {socials.map(({ label, url }) => (
              <li key={label}>
                {url ? (
                  <a href={url} target="_blank" rel="noopener noreferrer">
                    {label}
                  </a>
                ) : (
                  <span>{label} (soon)</span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <footer>
          <span>© AGOYY 2026</span>
          <a href="#home">Back to top</a>
        </footer>
      </motion.div>
    </section>
  );
}

export default Contact;
