import { aboutParagraphs, quickFacts } from '../data';
import { Reveal } from './Reveal';

export function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <Reveal>
          <h2 className="section-title">about</h2>
        </Reveal>
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <div className="space-y-4">
              {aboutParagraphs.map((p) => (
                <p key={p} className="prose-calm">
                  {p}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="overflow-hidden rounded-card border border-line bg-surface">
              {quickFacts.map((fact) => (
                <li
                  key={fact.k}
                  className="flex items-center justify-between gap-4 border-b border-line px-4 py-3 text-sm last:border-0"
                >
                  <span className="text-muted">{fact.k}</span>
                  <span className="text-right font-medium">
                    {'status' in fact && fact.status ? (
                      <span className="inline-flex items-center gap-2 text-accent">
                        <span className="h-2 w-2 rounded-full bg-accent" />
                        {fact.v}
                      </span>
                    ) : (
                      fact.v
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}