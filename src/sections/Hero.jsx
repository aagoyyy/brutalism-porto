import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import MovingHeadline from "../components/MovingHeadline";
import { showreel } from "../data/profile";

const Sources = ({ files }) =>
  files.map((file) => (
    <source key={file} src={file} type={`video/${file.split(".").pop()}`} />
  ));

function Hero() {
  const reducedMotion = useReducedMotion();
  const [moving, setMoving] = useState(!reducedMotion);
  const [ready, setReady] = useState(false);
  const [opening, setOpening] = useState(false);
  const section = useRef(null);
  const loop = useRef(null);
  const dialog = useRef(null);
  const reel = useRef(null);

  // Play the loop only while the hero is on screen.
  useEffect(() => {
    const video = loop.current;
    if (!moving) {
      video.pause();
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(section.current);
    return () => observer.disconnect();
  }, [moving]);

  const open = () => {
    if (opening) return;
    // Started inside the click, so browsers allow the sound.
    reel.current.currentTime = 0;
    reel.current.play().catch(() => {});
    setOpening(true);
  };

  const onOpened = () => {
    dialog.current.showModal();
    loop.current.pause();
  };

  const onClosed = () => {
    reel.current.pause();
    setOpening(false);
    if (moving) loop.current.play().catch(() => {});
  };

  return (
    <section
      className={`hero${opening ? " is-opening" : ""}`}
      id="home"
      ref={section}
    >
      {/* The button below does the same for keyboard and screen readers */}
      <div className="hero-stage" onClick={open}>
        <MovingHeadline opening={opening} onOpened={onOpened} filled={ready} />
      </div>

      <video
        className="hero-video"
        ref={loop}
        poster={showreel.poster}
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        onLoadedData={() => setReady(true)}
      >
        <Sources files={showreel.loop} />
      </video>

      <div className="hero-foot">
        <p>
          I’m a video editor focused on creating visuals that capture attention
          and make every frame count.
        </p>
        <div className="hero-actions">
          <button
            type="button"
            className="hero-text-button"
            onClick={() => setMoving(!moving)}
          >
            {moving ? "Pause video" : "Play video"}
          </button>
          <a href="#work" className="hero-text-button">
            See my work
          </a>
          <button type="button" className="button" onClick={open}>
            Watch the showreel
          </button>
        </div>
      </div>

      <dialog
        className="reel"
        ref={dialog}
        aria-label="Showreel"
        onClose={onClosed}
      >
        <video ref={reel} controls playsInline preload="metadata">
          <Sources files={showreel.full} />
        </video>
        <button
          type="button"
          className="button"
          onClick={() => dialog.current.close()}
        >
          Close
        </button>
      </dialog>
    </section>
  );
}

export default Hero;
