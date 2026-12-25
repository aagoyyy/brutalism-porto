import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Reel from "../components/Reel";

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

        <Reel />

        <motion.div
          className="hero-description"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.75, ease: easing }}
        >
          <p>
            I’m a video editor focused on creating visuals that
            <br className="desktop-break" /> capture attention and make every
            frame count.
          </p>

          <a href="#work" className="hero-explore">
            <span>EXPLORE MY WORK</span>
            <ArrowUpRight size={20} aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
