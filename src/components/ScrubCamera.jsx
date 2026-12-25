import { useEffect, useRef } from "react";
import { useAnimationFrame, useReducedMotion } from "framer-motion";

const COUNT = 30;
const REST = 19;
const src = (i) => `/camera/camera-${String(i).padStart(2, "0")}.webp`;

// The camera turns as the visitor moves the pointer (or scrolls, on touch),
// like scrubbing through footage. With reduced motion it stays a still image.
function ScrubCamera() {
  const reducedMotion = useReducedMotion();
  const canvas = useRef(null);
  const frames = useRef([]);
  const target = useRef(REST);
  const position = useRef(0);
  const drawn = useRef(-1);

  useEffect(() => {
    if (reducedMotion) return;
    let cancelled = false;

    const load = async () => {
      const images = Array.from({ length: COUNT }, (_, i) => {
        const image = new Image();
        image.src = src(i);
        return image;
      });
      try {
        await Promise.all(images.map((image) => image.decode()));
      } catch {
        return; // keep the still image
      }
      if (!cancelled) frames.current = images;
    };

    const onPointer = (event) => {
      if (event.pointerType === "mouse") {
        target.current = (event.clientX / window.innerWidth) * (COUNT - 1);
      }
    };
    const onScroll = () => {
      if (window.matchMedia("(hover: hover)").matches) return;
      const progress = Math.min(1, window.scrollY / window.innerHeight);
      target.current = REST - progress * REST;
    };

    if (document.readyState === "complete") load();
    else window.addEventListener("load", load, { once: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelled = true;
      frames.current = [];
      window.removeEventListener("load", load);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [reducedMotion]);

  useAnimationFrame((_, delta) => {
    if (!frames.current.length) return;
    if (drawn.current === -1) position.current = REST;
    position.current +=
      (target.current - position.current) * Math.min(1, delta * 0.007);
    const frame = Math.round(position.current);
    if (frame === drawn.current) return;
    const context = canvas.current.getContext("2d");
    context.clearRect(0, 0, 1000, 1000);
    context.drawImage(frames.current[frame], 0, 0);
    canvas.current.previousElementSibling.style.visibility = "hidden";
    drawn.current = frame;
  });

  return (
    <div className="hero-camera" aria-hidden="true">
      <img src={src(REST)} alt="" width="1000" height="1000" fetchPriority="high" />
      <canvas ref={canvas} width="1000" height="1000" />
    </div>
  );
}

export default ScrubCamera;
