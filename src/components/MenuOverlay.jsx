import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";

const links = [
  { label: "WORK", href: "#work", number: "01" },
  { label: "ABOUT", href: "#about", number: "02" },
  { label: "CONTACT", href: "#contact", number: "03" },
];

const easing = [0.22, 1, 0.36, 1];

function MenuOverlay({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="menu-overlay"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.8, ease: easing }}
        >
          <div className="menu-top">
            <span className="menu-logo">AGOYY®</span>

            <button className="menu-close" onClick={onClose}>
              CLOSE <X size={18} />
            </button>
          </div>

          <nav className="menu-links">
            {links.map((link, index) => (
              <motion.a
                key={link.number}
                href={link.href}
                onClick={onClose}
                initial={{ y: 80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.7,
                  delay: 0.15 + index * 0.1,
                  ease: easing,
                }}
              >
                <span className="menu-number">{link.number}</span>
                <span className="menu-label">{link.label}</span>
                <ArrowUpRight className="menu-arrow" />
              </motion.a>
            ))}
          </nav>

          <div className="menu-bottom">
            <span>VIDEO EDITOR & CREATIVE</span>
            <span>© AGOYY 2026</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default MenuOverlay;