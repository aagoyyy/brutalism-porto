import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

const wipe = { duration: 380, easing: "cubic-bezier(0.76, 0, 0.24, 1)", fill: "forwards" };

// In-page links cut to their section behind a black wipe instead of scrolling.
function CutLinks() {
  const reducedMotion = useReducedMotion();
  const panel = useRef(null);

  useEffect(() => {
    if (reducedMotion) return;
    let busy = false;

    const onClick = async (event) => {
      const link = event.target.closest('a[href^="#"]');
      const modified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
      if (!link || event.button || modified) return;
      const section = document.getElementById(link.hash.slice(1));
      if (!section) return;
      event.preventDefault();
      if (busy) return;
      busy = true;

      await panel.current.animate(
        { transform: ["translateY(100%)", "translateY(0)"] },
        wipe
      ).finished;
      section.scrollIntoView({ behavior: "instant" });
      window.history.pushState(null, "", link.hash);
      section.tabIndex = -1;
      section.focus({ preventScroll: true });
      await panel.current.animate(
        { transform: ["translateY(0)", "translateY(-100%)"] },
        wipe
      ).finished;
      busy = false;
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [reducedMotion]);

  return <div className="cut-panel" ref={panel} aria-hidden="true" />;
}

export default CutLinks;
