import { motion } from "framer-motion";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { contact } from "../data/profile";

const easing = [0.22, 1, 0.36, 1];

function Contact() {
  const { email, socials } = contact;

  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <motion.div
        className="contact-content"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: easing }}
      >
        <h2 className="section-title contact-title" id="contact-title">
          LET’S <span>TALK.</span>
        </h2>

        {email ? (
          <a className="contact-email" href={`mailto:${email}`}>
            {email}
          </a>
        ) : (
          <p className="contact-email">YOUR EMAIL</p>
        )}

        <ul className="contact-socials">
          {socials.map(({ label, url }) => (
            <li key={label}>
              {url ? (
                <a href={url} target="_blank" rel="noopener noreferrer">
                  <span>{label}</span>
                  <ArrowUpRight size={28} aria-hidden="true" />
                </a>
              ) : (
                <div>
                  <span>{label}</span>
                  <small>COMING SOON</small>
                </div>
              )}
            </li>
          ))}
        </ul>
      </motion.div>

      <footer className="contact-footer">
        <span>© AGOYY 2026</span>
        <a href="#home">
          BACK TO TOP <ArrowUp size={16} aria-hidden="true" />
        </a>
      </footer>
    </section>
  );
}

export default Contact;
