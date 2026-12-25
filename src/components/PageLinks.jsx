import { useEffect, useLayoutEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { useLocation, useNavigate, useNavigationType } from "react-router-dom";

const wipe = { duration: 380, easing: "cubic-bezier(0.76, 0, 0.24, 1)", fill: "forwards" };
const positions = new Map(); // scroll position of every visited history entry

function show(hash) {
  const section = hash && document.getElementById(hash.slice(1));
  if (!section) {
    window.scrollTo({ top: 0, behavior: "instant" });
    return;
  }
  section.scrollIntoView({ behavior: "instant" });
  section.tabIndex = -1;
  section.focus({ preventScroll: true });
}

// Links inside the site cut to their page or section behind a black wipe.
// Going back returns to where the visitor was.
function PageLinks() {
  const reducedMotion = useReducedMotion();
  const panel = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  const type = useNavigationType();

  useLayoutEffect(() => {
    window.history.scrollRestoration = "manual";
    const saved = positions.get(location.key);
    if (type === "POP" && saved !== undefined) {
      window.scrollTo({ top: saved, behavior: "instant" });
    } else show(location.hash);

    const onScroll = () => positions.set(location.key, window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [location, type]);

  useEffect(() => {
    let busy = false;

    const onClick = async (event) => {
      const link = event.target.closest("a[href]");
      const modified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
      if (!link || event.button || modified || link.target) return;
      if (link.origin !== window.location.origin) return;
      event.preventDefault();
      if (busy) return;
      busy = true;

      const go = () => navigate(link.pathname + link.hash);
      if (reducedMotion) go();
      else {
        await panel.current.animate(
          { transform: ["translateY(100%)", "translateY(0)"] },
          wipe
        ).finished;
        go();
        await panel.current.animate(
          { transform: ["translateY(0)", "translateY(-100%)"] },
          { ...wipe, delay: 60 }
        ).finished;
      }
      busy = false;
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [reducedMotion, navigate]);

  return <div className="cut-panel" ref={panel} aria-hidden="true" />;
}

export default PageLinks;
