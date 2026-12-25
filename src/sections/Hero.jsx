import { useRef, useState } from "react";
import { motion } from "framer-motion";
import Clip from "../components/Clip";
import Rise from "../components/Rise";
import { about } from "../data/profile";
import { highlights } from "../data/work";

const middle = Math.floor(highlights.length / 2);

// Clips held like a hand of cards. Press or drag to bring another to the front.
function Fan() {
  const [front, setFront] = useState(middle);
  const drag = useRef(0);
  const step = (amount) =>
    setFront((front + amount + highlights.length) % highlights.length);

  return (
    <motion.div
      className="fan"
      role="group"
      aria-label="Highlights"
      initial="stacked"
      animate="open"
      onPan={(_, info) => {
        drag.current = info.offset.x;
      }}
      onPanEnd={(_, info) => {
        if (info.offset.x < -40) step(1);
        if (info.offset.x > 40) step(-1);
      }}
      onClickCapture={(event) => {
        // A drag that ends on a card is not a press.
        if (Math.abs(drag.current) > 10) {
          event.preventDefault();
          event.stopPropagation();
        }
        drag.current = 0;
      }}
    >
      {highlights.map((clip, i) => {
        // Distance from the front card, wrapping around the ends.
        let offset = i - front;
        if (offset > middle) offset -= highlights.length;
        if (offset < -middle) offset += highlights.length;
        const active = offset === 0;
        const card = <Clip src={clip.url} poster={clip.image} active={active} />;
        return (
          <motion.div
            className="fan-card"
            key={clip.url}
            style={{ zIndex: highlights.length - Math.abs(offset) }}
            variants={{
              stacked: { x: "0%", y: "60%", rotate: 0, scale: 0.8, opacity: 0 },
              open: {
                x: `${offset * 78}%`,
                y: `${offset * offset * 5}%`,
                rotate: offset * 6,
                scale: active ? 1 : 0.88,
                opacity: 1,
              },
            }}
            whileHover={active ? undefined : { y: `${offset * offset * 5 - 5}%` }}
            transition={{ type: "spring", stiffness: 120, damping: 19 }}
          >
            {active ? (
              <a href={`/work/${clip.slug}`} draggable="false" data-stage aria-label="Open this kind of work">
                {card}
              </a>
            ) : (
              <button type="button" aria-label={`Show highlight ${i + 1}`} onClick={() => setFront(i)}>
                {card}
              </button>
            )}
          </motion.div>
        );
      })}
    </motion.div>
  );
}

function Hero() {
  return (
    <section className="hero" aria-label="Introduction">
      <h1 aria-label="I make videos move.">
        <Rise text="I make videos move." />
      </h1>
      <motion.div
        className="hero-intro"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.4 }}
      >
        <p>
          I’m {about.name}, a video editor in Indonesia for creators and brands
          who want people to keep watching.
        </p>
        <a href="#work" className="button">
          See my work
        </a>
      </motion.div>
      <Fan />
    </section>
  );
}

export default Hero;
