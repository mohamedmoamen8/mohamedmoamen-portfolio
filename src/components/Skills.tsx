import { skillGroups } from '../data';
import { Reveal } from './Reveal';

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <Reveal>
          <h2 className="section-title">skills</h2>
        </Reveal>

        <div className="grid gap-8 sm:grid-cols-2">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.05}>
              <div>
                <h3 className="mb-3 font-mono text-[13px] text-muted">{group.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill.name}
                      tabIndex={skill.joke ? 0 : undefined}
                      className="chip hover:border-accent hover:text-accent focus-visible:border-accent"
                      title={skill.joke}
                      data-joke={skill.joke}
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}