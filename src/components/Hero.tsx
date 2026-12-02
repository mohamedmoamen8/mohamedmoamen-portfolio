import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { heroTerminalLines, profile } from '../data';

export function Hero() {
  return (
    <section id="top" className="wrap pb-10 pt-14 sm:pt-20">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-6 font-mono text-[13px] text-accent"
      >
        // software engineer · junior backend developer, cairo
      </motion.p>

      <div className="flex flex-col-reverse items-start gap-8 sm:flex-row sm:items-center sm:justify-between">
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="max-w-[16ch] text-[clamp(2rem,5vw,3rem)] font-semibold leading-[1.15] tracking-tight"
        >
          {profile.headline}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="shrink-0"
        >
          {/* Fixed dimensions + width/height attrs => no layout shift */}
          <img
            src={profile.avatar}
            alt="Portrait of Mohamed Moamen"
            width={128}
            height={128}
            loading="eager"
            decoding="async"
            className="h-28 w-28 rounded-full border-2 border-accent object-cover shadow-soft sm:h-36 sm:w-36"
          />
        </motion.div>
      </div>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="mt-6 max-w-prose text-[17px] leading-[1.7] text-muted"
      >
        {profile.intro}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-8 flex flex-wrap gap-3"
      >
        <a href={`mailto:${profile.email}`} className="btn btn-primary">
          Email
        </a>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn">
          GitHub
        </a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn">
          LinkedIn
        </a>
        <a href={profile.cv} download className="btn">
          Download CV
        </a>
      </motion.div>

      <HeroTerminal />
    </section>
  );
}

function HeroTerminal() {
  const reduce = useReducedMotion();
  const [text, setText] = useState('');

  useEffect(() => {
    if (reduce) {
      setText(heroTerminalLines[0]);
      return;
    }
    let line = 0;
    let char = 0;
    let deleting = false;
    let timer: number;

    const tick = () => {
      const current = heroTerminalLines[line];
      if (!deleting) {
        char++;
        setText(current.slice(0, char));
        if (char === current.length) {
          deleting = true;
          timer = window.setTimeout(tick, 1400);
          return;
        }
      } else {
        char--;
        setText(current.slice(0, char));
        if (char === 0) {
          deleting = false;
          line = (line + 1) % heroTerminalLines.length;
        }
      }
      timer = window.setTimeout(tick, deleting ? 28 : 48);
    };
    timer = window.setTimeout(tick, 300);
    return () => window.clearTimeout(timer);
  }, [reduce]);

  return (
    <div className="mt-10 overflow-hidden rounded-card border border-line bg-surface shadow-soft">
      <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#e0806f]" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber" />
        <span className="h-2.5 w-2.5 rounded-full bg-accent" />
        <span className="ml-2 font-mono text-xs text-muted">mohamed@backend: ~</span>
      </div>
      <div className="min-h-[92px] px-4 py-4 font-mono text-[13.5px] text-text/90">
        <p>
          <span className="text-accent">$ </span>
          <span>{text}</span>
          <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-blink bg-accent align-middle" />
        </p>
      </div>
    </div>
  );
}