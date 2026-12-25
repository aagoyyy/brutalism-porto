import { useEffect, useRef, useState } from "react";
import { useAnimationFrame, useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { showreel } from "../data/profile";

// Built-in typographic reel, used until a real showreel is set.
const clips = [
  { word: "CUT", seconds: 1.6 },
  { word: "PACE", seconds: 2.2 },
  { word: "FRAME", seconds: 1.8 },
  { word: "REPEAT", seconds: 2.4 },
];
const starts = clips.map((_, i) =>
  clips.slice(0, i).reduce((sum, clip) => sum + clip.seconds, 0)
);
const total = clips.reduce((sum, clip) => sum + clip.seconds, 0);

const pad = (n) => String(Math.floor(n)).padStart(2, "0");
const timecode = (t) => `${pad(t / 60)}:${pad(t % 60)}:${pad((t % 1) * 25)}`;

function Scene({ word }) {
  if (word === "CUT") {
    return (
      <div className="scene scene-cut">
        <span>CUT</span>
        <span>CUT</span>
      </div>
    );
  }
  if (word === "FRAME") {
    return (
      <div className="scene scene-frame">
        <i />
        <span>FRAME</span>
      </div>
    );
  }
  return (
    <div className={`scene scene-${word.toLowerCase()}`}>
      {Array.from({ length: 4 }, (_, row) => (
        <span key={row} style={{ "--row": row }}>
          {word === "PACE" ? "PACE PACE PACE PACE PACE PACE" : word}
        </span>
      ))}
    </div>
  );
}

function Reel() {
  const reducedMotion = useReducedMotion();
  const [playing, setPlaying] = useState(!reducedMotion);
  const [index, setIndex] = useState(0);
  const elapsed = useRef(0);
  const video = useRef(null);
  const screen = useRef(null);
  const playhead = useRef(null);
  const code = useRef(null);

  useEffect(() => {
    if (!video.current) return;
    if (playing) video.current.play().catch(() => setPlaying(false));
    else video.current.pause();
  }, [playing]);

  // One clock drives the picture, the playhead and the timecode.
  useAnimationFrame((_, delta) => {
    let time;
    let length;
    if (video.current) {
      time = video.current.currentTime;
      length = video.current.duration || 1;
    } else {
      if (playing) {
        elapsed.current = (elapsed.current + Math.min(delta, 100) / 1000) % total;
      }
      time = elapsed.current;
      length = total;
      const current = starts.findLastIndex((start) => time >= start);
      setIndex(current);
      screen.current.style.setProperty(
        "--p",
        (time - starts[current]) / clips[current].seconds
      );
    }
    playhead.current.style.left = `${(time / length) * 100}%`;
    code.current.textContent = timecode(time);
  });

  return (
    <>
      <div className="reel-screen" ref={screen} aria-hidden="true">
        {showreel ? (
          <video ref={video} src={showreel} muted loop playsInline />
        ) : (
          <Scene word={clips[index].word} />
        )}
      </div>

      <div className="reel-timeline">
        <button
          type="button"
          className="reel-toggle"
          aria-label={playing ? "Pause reel" : "Play reel"}
          onClick={() => setPlaying(!playing)}
        >
          {playing ? <Pause size={18} /> : <Play size={18} />}
        </button>

        <div className="reel-track">
          {showreel ? (
            <div className="reel-clip is-active">SHOWREEL</div>
          ) : (
            clips.map((clip, i) => (
              <button
                type="button"
                key={clip.word}
                className={`reel-clip${i === index ? " is-active" : ""}`}
                style={{ flexGrow: clip.seconds }}
                aria-label={`Jump to ${clip.word}`}
                onClick={() => {
                  elapsed.current = starts[i];
                }}
              >
                {clip.word}
              </button>
            ))
          )}
          <div className="reel-playhead" ref={playhead} />
        </div>

        <span className="reel-code" ref={code} aria-hidden="true">
          00:00:00
        </span>
      </div>
    </>
  );
}

export default Reel;
