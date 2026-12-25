import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Clip from "../components/Clip";
import Rise from "../components/Rise";
import { work } from "../data/work";

const ease = [0.22, 1, 0.36, 1];

// Four kinds of work around one screen. Pointing at a kind changes the screen.
function Work() {
  const [active, setActive] = useState(0);
  const current = work[active];
  const first = current.videos[0];

  return (
    <section className="work" id="work" aria-labelledby="work-title">
      <h2 id="work-title" aria-label="What would you like to watch?">
        <Rise text="What would you like to watch?" />
      </h2>

      <div className="work-board">
        <a className="work-screen" href={`/work/${current.slug}`} data-stage aria-label={`Open ${current.title}`}>
          <AnimatePresence initial={false}>
            <motion.div
              key={current.slug}
              initial={{ clipPath: "inset(100% 0 0 0)", scale: 1.15 }}
              animate={{ clipPath: "inset(0% 0 0 0)", scale: 1 }}
              exit={{ opacity: 0.99 }}
              transition={{ duration: 0.8, ease }}
            >
              <Clip src={first.url} poster={first.image} />
            </motion.div>
          </AnimatePresence>
        </a>

        {work.map((item, i) => (
          <motion.a
            className={`work-kind${i === active ? " is-active" : ""}`}
            key={item.slug}
            href={`/work/${item.slug}`}
            onPointerEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            initial={{ opacity: 0, y: 50, rotate: i % 2 ? 4 : -4 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, delay: i * 0.08, ease }}
          >
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            <span>{item.videos.length} videos</span>
          </motion.a>
        ))}
      </div>
    </section>
  );
}

export default Work;
