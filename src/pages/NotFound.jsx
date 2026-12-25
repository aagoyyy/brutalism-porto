import { useEffect } from "react";
import Navbar from "../components/Navbar";
import StretchText from "../components/StretchText";

function NotFound() {
  useEffect(() => {
    const before = document.title;
    document.title = "Page not found | AGOYY";
    return () => {
      document.title = before;
    };
  }, []);

  return (
    <main className="not-found theme-red">
      <Navbar />
      <div>
        <h1 aria-label="Wrong cut.">
          <StretchText text="Wrong cut." />
        </h1>
        <p>This page doesn’t exist.</p>
      </div>
      <a href="/" className="button">
        Back to the start
      </a>
    </main>
  );
}

export default NotFound;
