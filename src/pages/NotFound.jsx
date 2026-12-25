import { useEffect } from "react";
import Navbar from "../components/Navbar";
import Rise from "../components/Rise";

function NotFound() {
  useEffect(() => {
    const before = document.title;
    document.title = "Page not found | Yoga Imam Sumbadri";
    return () => {
      document.title = before;
    };
  }, []);

  return (
    <main>
      <Navbar />
      <div className="not-found">
        <h1 aria-label="Wrong cut">
          <Rise text="Wrong cut" />
        </h1>
        <p>This page doesn’t exist.</p>
        <a href="/" className="button">
          Back to the start
        </a>
      </div>
    </main>
  );
}

export default NotFound;
