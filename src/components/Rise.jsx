import { motion } from "framer-motion";

// Words that rise into place one after another when they come into view.
// Put the full text in the parent's aria-label.
function Rise({ text, delay = 0 }) {
  return (
    <motion.span
      aria-hidden="true"
      initial="down"
      whileInView="up"
      viewport={{ once: true, amount: 0.3 }}
      transition={{ staggerChildren: 0.07, delayChildren: delay }}
    >
      {text.split(" ").map((word, i) => (
        <span key={i}>
          <span className="rise">
            <motion.span
              variants={{ down: { y: "115%" }, up: { y: "0%" } }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            >
              {word}
            </motion.span>
          </span>{" "}
        </span>
      ))}
    </motion.span>
  );
}

export default Rise;
