import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Rise from "../components/Rise";
import { about, contact } from "../data/profile";

function Contact() {
  const reducedMotion = useReducedMotion();
  const section = useRef(null);
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start end", "start 0.25"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);

  return (
    <section className="contact-wrap" id="contact" ref={section} aria-labelledby="contact-title">
      <motion.div className="contact" style={reducedMotion ? undefined : { scale }}>
        <h2 id="contact-title" aria-label="Let’s make something worth watching">
          <Rise text="Let’s make something worth watching" />
        </h2>
        <p>
          I’m open to freelance projects and job opportunities. Got a project?
          Message me on WhatsApp. Hiring? Email works best.
        </p>
        <div className="contact-links">
          <a
            className="button"
            href={`https://wa.me/${contact.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
          <a className="button is-outline" href={`mailto:${contact.email}`}>
            Email
          </a>
          <a
            className="button is-outline"
            href={`https://www.instagram.com/${contact.instagram}/`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>
          <a
            className="button is-outline"
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          {contact.cv && (
            <a className="button is-outline" href={contact.cv} target="_blank" rel="noopener noreferrer">
              CV
            </a>
          )}
        </div>
        <footer>
          <span>© 2026 {about.name}</span>
          <a href="/">Back to top</a>
        </footer>
      </motion.div>
    </section>
  );
}

export default Contact;
