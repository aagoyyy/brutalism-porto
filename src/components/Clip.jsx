import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

// A silent looping clip that only plays while `active` and on screen.
function Clip({ src, poster, active = true, className }) {
  const reducedMotion = useReducedMotion();
  const video = useRef(null);

  useEffect(() => {
    const player = video.current;
    if (!active || reducedMotion) {
      player.pause();
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) player.play().catch(() => {});
      else player.pause();
    });
    observer.observe(player);
    return () => {
      observer.disconnect();
      player.pause();
    };
  }, [active, reducedMotion]);

  return (
    <video
      ref={video}
      className={className}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload={active ? "auto" : "none"}
    />
  );
}

export default Clip;
