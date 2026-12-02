import type { Project } from '../data';
import { Reveal } from './Reveal';

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const planned = (tag: string) => /planned/i.test(tag);

  return (
    <Reveal delay={index * 0.06}>
      <article className="card flex h-full flex-col p-5 transition-all duration-200 ease-calm hover:-translate-y-1 hover:shadow-lift sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-lg font-semibold">{project.name}</h3>
          <span className="font-mono text-xs text-muted">{project.year}</span>
        </div>

        <p className="mt-3 max-w-prose text-[14.5px] leading-[1.7] text-text/90">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((tag) => (
            <span
              key={tag}
              className={`font-mono text-[11px] ${
                planned(tag)
                  ? 'rounded border border-dashed border-amber/70 px-1.5 py-0.5 text-amber'
                  : 'rounded border border-line px-1.5 py-0.5 text-muted'
              }`}
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-5 flex gap-4 pt-1 font-mono text-[13px]">
          {project.code && (
            <a
              href={project.code}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent transition-colors hover:text-amber"
            >
              Code →
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent transition-colors hover:text-amber"
            >
              Live →
            </a>
          )}
        </div>
      </article>
    </Reveal>
  );
}