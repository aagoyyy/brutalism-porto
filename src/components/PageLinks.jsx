import { useEffect, useLayoutEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { useLocation, useNavigate, useNavigationType } from "react-router-dom";

const positions = new Map(); // scroll position of every visited history entry

function show(hash, behavior) {
  const section = hash && document.getElementById(hash.slice(1));
  if (!section) window.scrollTo({ top: 0, behavior });
  else section.scrollIntoView({ behavior });
  if (section) {
    section.tabIndex = -1;
    section.focus({ preventScroll: true });
  }
}

// Handles every link inside the site. A link with [data-stage] grows into the
// next page; the rest cross-fade. Going back returns to where the visitor was.
function PageLinks() {
  const reducedMotion = useReducedMotion();
  const navigate = useNavigate();
  const location = useLocation();
  const type = useNavigationType();
  const arrived = useRef(null);
  const path = useRef(null);

  useLayoutEffect(() => {
    window.history.scrollRestoration = "manual";
    const samePage = path.current === location.pathname;
    path.current = location.pathname;
    const saved = positions.get(location.key);
    if (type === "POP" && saved !== undefined) {
      window.scrollTo({ top: saved, behavior: "instant" });
    } else show(location.hash, samePage && !reducedMotion ? "smooth" : "instant");
    arrived.current?.();

    const onScroll = () => positions.set(location.key, window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [location, type, reducedMotion]);

  useEffect(() => {
    const onClick = (event) => {
      const link = event.target.closest("a[href]");
      const modified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
      if (event.defaultPrevented || !link || event.button || modified || link.target) return;
      if (link.origin !== window.location.origin) return;
      event.preventDefault();

      const go = () => navigate(link.pathname + link.hash);
      const samePage = link.pathname === window.location.pathname;
      if (samePage || reducedMotion || !document.startViewTransition) {
        go();
        return;
      }
      if (link.hasAttribute("data-stage")) link.style.viewTransitionName = "stage";
      document.startViewTransition(
        () =>
          new Promise((resolve) => {
            arrived.current = resolve;
            setTimeout(resolve, 600);
            go();
          })
      );
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [reducedMotion, navigate]);

  return null;
}

export default PageLinks;
