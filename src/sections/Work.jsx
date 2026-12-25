import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import ImagePlaceholder from "../components/ImagePlaceholder";
import { projects } from "../data/projects";

const easing = [0.22, 1, 0.36, 1];

function ProjectCard({ project, number }) {
  const { title, role, year, url, image } = project;
  const Tag = url ? "a" : "div";
  const linkProps = url
    ? { href: url, target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <Tag className="work-card" {...linkProps}>
      <div className="work-media">
        {image ? (
          <img src={image} alt="" loading="lazy" />
        ) : (
          <ImagePlaceholder label="PROJECT THUMBNAIL" note="16:9">
            <span className="work-media-number">{number}</span>
          </ImagePlaceholder>
        )}
      </div>

      <div className="work-info">
        <h3>{title}</h3>

        <div className="work-meta">
          <span>{role}</span>
          <span>{year}</span>
          {url ? (
            <span className="work-action">
              WATCH <ArrowUpRight size={16} aria-hidden="true" />
            </span>
          ) : (
            <span className="work-action">COMING SOON</span>
          )}
        </div>
      </div>
    </Tag>
  );
}

function Work() {
  return (
    <section className="work" id="work" aria-labelledby="work-title">
      <div className="work-content">
        <h2 className="section-title" id="work-title">
          SELECTED <span>WORK</span>
        </h2>

        <ul className="work-grid">
          {projects.map((project, index) => (
            <motion.li
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: easing }}
            >
              <ProjectCard
                project={project}
                number={String(index + 1).padStart(2, "0")}
              />
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Work;
