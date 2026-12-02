import { projects } from '../data';
import { ProjectCard } from './ProjectCard';
import { Reveal } from './Reveal';

export function Projects() {
  return (
    <section id="projects" className="section">
      <div className="wrap">
        <Reveal>
          <h2 className="section-title">projects</h2>
        </Reveal>
        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard key={project.name} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}