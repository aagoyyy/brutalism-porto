import { useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { projects } from "../data/projects";

const heading = "Selected work".split(" ");

function Word({ word, index, enter }) {
  const start = 0.15 + index * 0.12;
  const width = useTransform(enter, [start, start + 0.6], [62, 125]);
  const fontStretch = useMotionTemplate`${width}%`;
  const x = useTransform(enter, [start, start + 0.6], [index % 2 ? "30vw" : "-30vw", "0vw"]);
  return <motion.span style={{ fontStretch, x }}>{word} </motion.span>;
}

function ProjectCard({ project, index, count, progress }) {
  const reducedMotion = useReducedMotion();
  const { title, role, year, url, image } = project;
  const Tag = url ? "a" : "div";
  const linkProps = url
    ? { href: url, target: "_blank", rel: "noopener noreferrer" }
    : {};
  const details = [role, year].filter(Boolean).join(", ");
  const words = title.split(" ");

  // `enter` runs while this card slides in, `leave` while the next covers it.
  const enter = useTransform(progress, [index / count, (index + 1) / count], [0, 1]);
  const leave = useTransform(progress, [(index + 1) / count, (index + 2) / count], [0, 1]);
  const scale = useTransform(leave, [0, 1], [1, 0.86]);
  const rotate = useTransform(leave, [0, 1], [0, index % 2 ? 4 : -4]);
  const imageScale = useTransform(enter, [0, 1], [1.35, 1]);

  return (
    <li>
      <motion.div className="work-frame" style={reducedMotion ? undefined : { scale, rotate }}>
        <Tag className={`work-card${image ? " has-image" : ""}`} {...linkProps}>
          {image && (
            <motion.img
              src={image}
              alt=""
              loading="lazy"
              style={reducedMotion ? undefined : { scale: imageScale }}
            />
          )}
          <h3
            style={{
              "--longest": Math.max(...words.map((word) => word.length)),
              "--lines": words.length,
            }}
          >
            {words.map((word, i) =>
              reducedMotion ? (
                <span key={i}>{word} </span>
              ) : (
                <Word key={i} word={word} index={i} enter={enter} />
              )
            )}
          </h3>
          <div className="work-info">
            <span>{details}</span>
            <span>{url ? "Watch video" : "Coming soon"}</span>
          </div>
        </Tag>
      </motion.div>
    </li>
  );
}

function Work() {
  const list = useRef(null);
  const [label, setLabel] = useState("");
  const { scrollYProgress } = useScroll({
    target: list,
    offset: ["start end", "end end"],
  });

  // A label that trails the mouse over the cards.
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const x = useSpring(mouseX, { stiffness: 350, damping: 30 });
  const y = useSpring(mouseY, { stiffness: 350, damping: 30 });
  const onPointerMove = (event) => {
    if (event.pointerType !== "mouse") return;
    mouseX.set(event.clientX);
    mouseY.set(event.clientY);
    setLabel(event.target.closest("a.work-card") ? "Watch" : "Soon");
  };

  return (
    <section className="work" id="work" aria-labelledby="work-title">
      <h2 className="section-title" id="work-title" aria-label="Selected work">
        {heading.map((word, i) => (
          <span className="rise" key={word} aria-hidden="true">
            <motion.span
              initial={{ y: "110%" }}
              whileInView={{ y: "0%" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </h2>

      <ul
        className="work-stack"
        ref={list}
        onPointerMove={onPointerMove}
        onPointerLeave={() => setLabel("")}
      >
        {projects.map((project, index) => (
          <ProjectCard
            key={project.title}
            project={project}
            index={index}
            count={projects.length}
            progress={scrollYProgress}
          />
        ))}
      </ul>

      <motion.div className="work-label" style={{ x, y }} aria-hidden="true">
        <motion.span animate={{ scale: label ? 1 : 0 }} transition={{ duration: 0.2 }}>
          {label || "Soon"}
        </motion.span>
      </motion.div>
    </section>
  );
}

export default Work;
