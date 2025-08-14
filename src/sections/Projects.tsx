import { projects } from "@/assets/projects";
import ProjectCard from "../components/ProjectCard";

const featured = projects.filter((p) => p.featured);
const others = projects.filter((p) => !p.featured);

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <div>
        <h2>Featured Projects</h2>
        <div>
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
