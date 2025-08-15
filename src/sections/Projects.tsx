import { projects } from "@/assets/projects";
import ProjectCard from "../components/ProjectCard";

const featured = projects.filter((p) => p.featured);
const others = projects.filter((p) => !p.featured);

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="projects-intro">
        <h2>Building with Purpose</h2>
        <p>
          I design and develop applications that are not only functional, but
          also clean, accessible, and enjoyable to use. Below are some of my
          favorite projects—each one a chance to solve real problems with
          thoughtful code.
        </p>
      </div>
      <div>
        <h2>Featured Projects</h2>
        <div className="project-list featured-list">
          {featured.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>
      </div>

      <div>
        <h3>Other Projects</h3>
        <div className="project-list">
          {others.map((project, index) => (
            <ProjectCard key={index} project={project} compact />
          ))}
        </div>
      </div>
    </section>
  );
}
