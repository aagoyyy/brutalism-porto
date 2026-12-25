import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Rise from "../components/Rise";
import VideoFrame from "../components/VideoFrame";
import { work } from "../data/work";
import { toSeconds } from "../lib/video";
import NotFound from "./NotFound";

const spring = { type: "spring", stiffness: 170, damping: 26 };

function Slider({ category }) {
  const { videos, wide } = category;
  const [index, setIndex] = useState(0);
  const [start, setStart] = useState(null);
  const dragged = useRef(0);
  const video = videos[index];

  // The row goes round, so there is always a video on both sides.
  const go = (next) => {
    const wrapped = (next + videos.length) % videos.length;
    if (wrapped === index) return;
    setStart(null);
    setIndex(wrapped);
  };

  return (
    <>
      <motion.div
        className={`stage${wide ? " is-wide" : ""}`}
        role="group"
        aria-label="Videos. Use the arrow keys, drag, or press a side video."
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        onKeyDown={(event) => {
          if (event.target.tagName === "VIDEO") return;
          if (event.key === "ArrowRight") go(index + 1);
          if (event.key === "ArrowLeft") go(index - 1);
        }}
        onPanStart={() => {
          dragged.current = 0;
        }}
        onPan={(_, info) => {
          dragged.current = info.offset.x;
        }}
        onPanEnd={(_, info) => {
          if (info.offset.x < -50) go(index + 1);
          if (info.offset.x > 50) go(index - 1);
        }}
        onClickCapture={(event) => {
          // A drag that ends on a video is not a press.
          if (Math.abs(dragged.current) > 10) {
            event.preventDefault();
            event.stopPropagation();
          }
          dragged.current = 0;
        }}
      >
        {videos.map((item, i) => {
          const half = Math.floor(videos.length / 2);
          let offset = i - index;
          if (videos.length > 2) {
            if (offset > half) offset -= videos.length;
            if (offset < -half) offset += videos.length;
          }
          const active = offset === 0;
          return (
            <motion.div
              className="slide"
              key={item.url}
              style={{
                zIndex: videos.length - Math.abs(offset),
                viewTransitionName: active ? "stage" : undefined,
                cursor: active ? undefined : "pointer",
              }}
              initial={false}
              animate={{
                x: `${offset * (wide ? 90 : 96)}%`,
                scale: active ? 1 : 0.76,
                opacity: active ? 1 : 0.45,
              }}
              transition={spring}
              onClick={active ? undefined : () => go(i)}
            >
              <VideoFrame
                key={active ? "on" : "off"}
                video={item}
                active={active}
                start={active ? start : null}
              />
            </motion.div>
          );
        })}
      </motion.div>

      <div className="now">
        <button
          type="button"
          className="round"
          aria-label="Previous video"
          disabled={videos.length === 1}
          onClick={() => go(index - 1)}
        >
          <ChevronLeft size={24} />
        </button>
        <div aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.25 }}
            >
              <h2>{video.title}</h2>
              <p>
                {index + 1} of {videos.length}
                {video.note && `, ${video.note}`}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
        <button
          type="button"
          className="round"
          aria-label="Next video"
          disabled={videos.length === 1}
          onClick={() => go(index + 1)}
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {video.chapters && (
        <div className="chapters">
          {video.chapters.map(([time, label]) => (
            <button
              type="button"
              className="chapter"
              key={time}
              onClick={() => setStart(toSeconds(time))}
            >
              <span>{time}</span>
              {label}
            </button>
          ))}
        </div>
      )}
    </>
  );
}

function CategoryPage({ category }) {
  const { title, videos } = category;

  useEffect(() => {
    const before = document.title;
    document.title = `${title} | Yoga Imam Sumbadri`;
    return () => {
      document.title = before;
    };
  }, [title]);

  return (
    <main className="category">
      <Navbar />
      <div className="category-head">
        <h1 aria-label={title}>
          <Rise text={title} delay={0.15} />
        </h1>
      </div>

      {videos.length ? (
        <Slider category={category} />
      ) : (
        <p className="category-empty">Videos are on the way.</p>
      )}

      <nav className="switch" aria-label="Kinds of work">
        {work.map((item) => (
          <a
            key={item.slug}
            href={`/work/${item.slug}`}
            aria-current={item === category ? "page" : undefined}
          >
            {item.title}
          </a>
        ))}
      </nav>
    </main>
  );
}

function Category() {
  const { slug } = useParams();
  const category = work.find((item) => item.slug === slug);
  return category ? <CategoryPage key={slug} category={category} /> : <NotFound />;
}

export default Category;
