import { motion } from "framer-motion";
import ScrubCamera from "../components/ScrubCamera";

const easing = [0.22, 1, 0.36, 1];

const headline = ["I make", "videos", "move."];

function Hero() {
  return (
    <section className="hero" id="home">
      <h1 className="hero-headline">
        {headline.map((line, index) => (
          <span className="hero-line-mask" key={line}>
            <motion.span
              className="hero-line"
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, delay: 0.1 + index * 0.1, ease: easing }}
            >
              {line}
            </motion.span>{" "}
          </span>
        ))}
      </h1>

      <ScrubCamera />

      <div className="hero-foot">
        <p>
          I’m a video editor focused on creating visuals that capture attention
          and make every frame count.
        </p>
        <a href="#work" className="button">
          Explore my work
        </a>
      </div>
    </section>
  );
}

export default Hero;
