import { projects } from "../data/projects";

function ProjectCard({ project }) {
  const { title, role, year, url, image } = project;
  const Tag = url ? "a" : "div";
  const linkProps = url
    ? { href: url, target: "_blank", rel: "noopener noreferrer" }
    : {};
  const details = [role, year].filter(Boolean).join(", ");

  return (
    <Tag className={`work-card${image ? "" : " no-image"}`} {...linkProps}>
      {image && (
        <div className="work-media">
          <img src={image} alt="" width="1280" height="800" loading="lazy" />
        </div>
      )}

      <div className="work-info">
        <div>
          <h3>{title}</h3>
          {details && <p>{details}</p>}
        </div>
        <span>{url ? "Watch video" : "Coming soon"}</span>
      </div>
    </Tag>
  );
}

function Work() {
  return (
    <section className="work" id="work" aria-labelledby="work-title">
      <h2 className="section-title" id="work-title">
        Selected work
      </h2>

      <ul className="work-grid">
        {projects.map((project) => (
          <li key={project.title}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Work;
