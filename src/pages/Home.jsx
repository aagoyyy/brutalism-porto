import Navbar from "../components/Navbar";
import Hero from "../sections/Hero";
import Work from "../sections/Work";
import About from "../sections/About";
import Contact from "../sections/Contact";

function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Work />
      <About />
      <Contact />
    </main>
  );
}

export default Home;
