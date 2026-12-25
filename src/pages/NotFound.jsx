import { useEffect } from "react";
import Navbar from "../components/Navbar";
import Rise from "../components/Rise";
import { getMeta } from "../lib/meta";

function NotFound() {
  useEffect(() => {
    document.title = getMeta("/404").title;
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
