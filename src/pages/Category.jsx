import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import StretchText from "../components/StretchText";
import VideoFrame from "../components/VideoFrame";
import { work } from "../data/work";
import { toSeconds } from "../lib/video";
import NotFound from "./NotFound";

// Opens like a shutter as it scrolls into view.
function Reveal({ children, className }) {
  const reducedMotion = useReducedMotion();
  const box = useRef(null);
  const { scrollYProgress } = useScroll({
    target: box,
    offset: ["start 0.98", "start 0.55"],
  });
  const closed = useTransform(scrollYProgress, [0, 1], [50, 0]);
  const clipPath = useMotionTemplate`inset(${closed}% 0 ${closed}% 0)`;
  return (
    <motion.div className={className} ref={box} style={reducedMotion ? undefined : { clipPath }}>
      {children}
    </motion.div>
  );
}

function Caption({ video }) {
  return (
    <div className="caption">
      <h2>{video.title}</h2>
      {video.note && <p>{video.note}</p>}
    </div>
  );
}

function Feature({ videos }) {
  return (
    <div className="feature">
      {videos.map((video) => (
        <article key={video.url}>
          <Caption video={video} />
          <Reveal>
            <VideoFrame video={video} />
          </Reveal>
        </article>
      ))}
    </div>
  );
}

function Loops({ videos }) {
  return (
    <div className="loops">
      {videos.map((video) => (
        <article key={video.url}>
          <Reveal>
            <VideoFrame video={video} loop />
          </Reveal>
          <Caption video={video} />
        </article>
      ))}
    </div>
  );
}

function Strip({ videos }) {
  const row = useRef(null);
  const [overflows, setOverflows] = useState(false);

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      setOverflows(entry.target.scrollWidth > entry.target.clientWidth + 1);
    });
    observer.observe(row.current);
    return () => observer.disconnect();
  }, []);

  const slide = (direction) =>
    row.current.scrollBy({ left: direction * row.current.clientWidth * 0.7 });

  return (
    <div className="strip">
      <div className="strip-row" ref={row} tabIndex={0} role="group" aria-label="Videos, scroll sideways">
        {videos.map((video) => (
          <article key={video.url}>
            <VideoFrame video={video} />
            <Caption video={video} />
          </article>
        ))}
      </div>
      {overflows && (
        <div className="strip-buttons">
          <button type="button" className="button" onClick={() => slide(-1)}>
            Previous
          </button>
          <button type="button" className="button" onClick={() => slide(1)}>
            Next
          </button>
        </div>
      )}
    </div>
  );
}

function CinemaVideo({ video }) {
  const [start, setStart] = useState(null);
  return (
    <article>
      <Reveal>
        <VideoFrame video={video} wide start={start} />
      </Reveal>
      <Caption video={video} />
      {video.chapters && (
        <ol className="chapters">
          {video.chapters.map(([time, label]) => (
            <li key={time}>
              <button type="button" onClick={() => setStart(toSeconds(time))}>
                <span>{time}</span>
                {label}
              </button>
            </li>
          ))}
        </ol>
      )}
    </article>
  );
}

function Cinema({ videos }) {
  return (
    <div className="cinema">
      {videos.map((video) => (
        <CinemaVideo key={video.url} video={video} />
      ))}
    </div>
  );
}

const layouts = { feature: Feature, loops: Loops, strip: Strip, cinema: Cinema };

function CategoryPage({ category }) {
  const { title, theme, layout, videos } = category;
  const Layout = layouts[layout];
  const others = work.filter((item) => item !== category && item.videos.length);
  const after = work.indexOf(category);
  const next = others.find((item) => work.indexOf(item) > after) ?? others[0];

  useEffect(() => {
    const before = document.title;
    document.title = `${title} | AGOYY`;
    return () => {
      document.title = before;
    };
  }, [title]);

  return (
    <main className={`category theme-${theme}`}>
      <Navbar />
      <header className="category-title">
        <h1 aria-label={title}>
          {title.split(" ").map((word) => (
            <StretchText key={word} text={word} limit={1.02} />
          ))}
        </h1>
      </header>

      {videos.length ? (
        <Layout videos={videos} />
      ) : (
        <p className="category-empty">Videos are on the way.</p>
      )}

      <a className={`category-next theme-${next ? next.theme : "red"}`} href={next ? `/work/${next.slug}` : "/#work"}>
        <span>{next ? "Next" : "Back to"}</span>
        <b>{next ? next.title : "All work"}</b>
      </a>
    </main>
  );
}

function Category() {
  const { slug } = useParams();
  const category = work.find((item) => item.slug === slug);
  return category ? <CategoryPage key={slug} category={category} /> : <NotFound />;
}

export default Category;
