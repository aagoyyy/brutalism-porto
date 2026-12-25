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
        <h2 id="contact-title" aria-label="Got footage waiting for an edit?">
          <Rise text="Got footage waiting for an edit?" />
        </h2>
        <p>Send me a message and tell me what you’re making.</p>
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
