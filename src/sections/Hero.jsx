import MovingHeadline from "../components/MovingHeadline";

function Hero() {
  return (
    <section className="hero" id="home">
      <MovingHeadline />

      <div className="hero-foot">
        <p>
          I’m a video editor focused on creating visuals that capture attention
          and make every frame count.
        </p>
        <a href="#work" className="button">
          Explore my work
        </a>
      </div>
    </section>
  );
}

export default Hero;
