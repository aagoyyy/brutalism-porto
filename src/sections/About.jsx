import { about } from "../data/profile";

function About() {
  const facts = about.facts.filter((fact) => fact.value);

  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <div className="about-photo">
        {about.photo ? (
          <img src={about.photo} alt="Portrait of AGOYY" loading="lazy" />
        ) : (
          <p>Your photo here</p>
        )}
      </div>

      <div className="about-text">
        <h2 className="section-title" id="about-title">
          {about.statement}
        </h2>
        <p>{about.bio}</p>

        <dl>
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default About;
