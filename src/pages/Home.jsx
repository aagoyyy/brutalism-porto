import Navbar from "../components/Navbar";
import About from "../sections/About";
import Contact from "../sections/Contact";
import Hero from "../sections/Hero";
import Process from "../sections/Process";
import Work from "../sections/Work";

function Home() {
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
