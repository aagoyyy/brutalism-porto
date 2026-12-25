import CutLinks from "../components/CutLinks";
import Intro from "../components/Intro";
import Navbar from "../components/Navbar";
import About from "../sections/About";
import Contact from "../sections/Contact";
import Hero from "../sections/Hero";
import Marquee from "../sections/Marquee";
import Work from "../sections/Work";

function Home() {
  return (
    <main>
      <Intro />
      <Navbar />
      <Hero />
      <Marquee />
      <Work />
      <About />
      <Contact />
      <CutLinks />
    </main>
  );
}

export default Home;
