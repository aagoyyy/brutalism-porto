import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

const easing = [0.22, 1, 0.36, 1];

const headline = [
  { text: "I MAKE", className: "hero-line-dark" },
  { text: "VIDEOS", className: "hero-line-red" },
  { text: "MOVE.", className: "hero-line-dark" },
];

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h1 className="hero-headline">
          {headline.map((line, index) => (
            <span className="hero-line-mask" key={line.text}>
              <motion.span
                className={`hero-line ${line.className}`}
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.9,
                  delay: 0.2 + index * 0.13,
                  ease: easing,
                }}
              >
                {line.text}
              </motion.span>{" "}
            </span>
          ))}
        </h1>

        <motion.div
          className="hero-description"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.75, ease: easing }}
        >
          <p>
            I’m a video editor focused on creating
            <br className="desktop-break" />
            visuals that capture attention and make
            <br className="desktop-break" />
            every frame count.
          </p>

          <a href="#work" className="hero-explore">
            <span>EXPLORE MY WORK</span>
            <ArrowUpRight size={18} />
          </a>
        </motion.div>
      </div>

      <motion.div
        className="hero-bottom"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        <span>VIDEO EDITOR / CREATIVE</span>

        <a href="#work" aria-label="Scroll to selected works">
          <ArrowDownRight size={22} />
        </a>

        <span>BASED IN INDONESIA</span>
      </motion.div>
    </section>
  );
}

export default Hero;