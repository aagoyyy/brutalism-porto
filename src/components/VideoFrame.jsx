import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { readVideo } from "../lib/video";

// A video file that plays silently while it is on screen. Click to pause.
function Loop({ video }) {
  const reducedMotion = useReducedMotion();
  const [playing, setPlaying] = useState(!reducedMotion);
  const player = useRef(null);

  useEffect(() => {
    if (!playing) {
      player.current.pause();
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) entry.target.play().catch(() => {});
      else entry.target.pause();
    });
    observer.observe(player.current);
    return () => observer.disconnect();
  }, [playing]);

  return (
    <button
      type="button"
      aria-label={`${playing ? "Pause" : "Play"} ${video.title}`}
      onClick={() => setPlaying(!playing)}
    >
      <video
        ref={player}
        src={video.url}
        poster={video.image || undefined}
        muted
        loop
        playsInline
        preload="metadata"
      />
    </button>
  );
}

// Shows a still first; the player only loads when someone asks for it.
// `start` is a second to jump to, or null while nothing is playing.
function VideoFrame({ video, wide, loop, start: jump = null }) {
  const [opened, setOpened] = useState(false);
  const player = useRef(null);
  const { kind, image, src } = readVideo(video.url);
  const still = video.image || image;
  const start = jump ?? (opened ? 0 : null);

  useEffect(() => {
    if (kind !== "file" || start === null || !player.current) return;
    player.current.currentTime = start;
    player.current.play().catch(() => {});
  }, [kind, start]);

  const face = (
    <>
      {still ? <img src={still} alt="" loading="lazy" /> : <b>{video.title}</b>}
      <span className="frame-action">{kind === "link" ? "Open video" : "Play"}</span>
    </>
  );

  let content;
  if (kind === "file" && loop) content = <Loop video={video} />;
  else if (kind === "link") {
    content = (
      <a href={video.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${video.title}`}>
        {face}
      </a>
    );
  } else if (start === null) {
    content = (
      <button type="button" aria-label={`Play ${video.title}`} onClick={() => setOpened(true)}>
        {face}
      </button>
    );
  } else if (kind === "file") {
    content = <video ref={player} src={video.url} controls playsInline />;
  } else {
    content = (
      <iframe
        key={start}
        src={src(start)}
        title={video.title}
        allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
        allowFullScreen
      />
    );
  }

  return <div className={`frame${wide ? " is-wide" : ""}`}>{content}</div>;
}

export default VideoFrame;
