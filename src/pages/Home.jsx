import { useEffect } from "react";
import Navbar from "../components/Navbar";
import About from "../sections/About";
import Contact from "../sections/Contact";
import Hero from "../sections/Hero";
import Process from "../sections/Process";
import { getMeta } from "../lib/meta";
import Work from "../sections/Work";

function Home() {
  useEffect(() => {
    document.title = getMeta("/").title;
  }, []);

  return (
    <main>
      <Navbar />
      <Hero />
      <Work />
      <Process />
      <About />
      <Contact />
    </main>
  );
}

export default Home;
