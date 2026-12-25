import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { readVideo } from "../lib/video";

// The middle video previews silently; pressing it opens the real player.
// `start` is a second to jump to, or null.
function VideoFrame({ video, active, start = null }) {
  const reducedMotion = useReducedMotion();
  const [opened, setOpened] = useState(false);
  const preview = useRef(null);
  const player = useRef(null);
  const { kind, image, src } = readVideo(video.url);
  const still = video.image || image;
  const playing = active && (opened || start !== null);
  const from = start ?? 0;

  useEffect(() => {
    if (!preview.current) return;
    if (active && !reducedMotion) preview.current.play().catch(() => {});
    else preview.current.pause();
  }, [active, playing, reducedMotion]);

  useEffect(() => {
    if (!playing || !player.current) return;
    player.current.currentTime = from;
    player.current.play().catch(() => {});
  }, [playing, from]);

  if (playing && kind === "file") {
    return (
      <div className="frame">
        <video className="is-player" ref={player} src={video.url} controls playsInline />
      </div>
    );
  }
  if (playing && kind === "embed") {
    return (
      <div className="frame">
        <iframe
          key={from}
          src={src(from)}
          title={video.title}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div className="frame">
      {kind === "file" ? (
        <video
          ref={preview}
          src={video.url}
          poster={video.image || undefined}
          muted
          loop
          playsInline
          preload="metadata"
        />
      ) : still ? (
        <img src={still} alt="" draggable="false" />
      ) : (
        <b>{video.title}</b>
      )}

      {active &&
        (kind === "link" ? (
          <a
            className="frame-button"
            href={video.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${video.title}`}
          >
            <span className="pill">Open video</span>
          </a>
        ) : (
          <button
            type="button"
            className="frame-button"
            aria-label={`Play ${video.title}`}
            onClick={() => setOpened(true)}
          >
            <span className="pill">Play</span>
          </button>
        ))}
    </div>
  );
}

export default VideoFrame;
