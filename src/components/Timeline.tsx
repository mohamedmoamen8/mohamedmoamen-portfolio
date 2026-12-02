import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { timeline } from '../data';
import { Reveal } from './Reveal';

export function Timeline() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="experience" className="section">
      <div className="wrap">
        <Reveal>
          <h2 className="section-title">experience &amp; education</h2>
          <p className="mb-4 font-mono text-xs text-muted">tap a row for details</p>
        </Reveal>

        <div className="overflow-hidden rounded-card border border-line bg-surface">
          {timeline.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={item.role} delay={i * 0.05}>
                <div className="border-b border-line last:border-0">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left transition-colors hover:bg-surface-2 sm:px-5"
                  >
                    <span>
                      <span className="block font-semibold">{item.role}</span>
                      <span className="mt-0.5 block text-sm text-muted">{item.org}</span>
                    </span>
                    <span className="flex items-center gap-3 whitespace-nowrap font-mono text-xs text-muted">
                      {item.when}
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className={`text-accent transition-transform duration-200 ${isOpen ? 'rotate-90' : ''}`}
                      >
                        <polyline points="9 6 15 12 9 18" />
                      </svg>
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-prose px-4 pb-5 text-[14.5px] leading-[1.7] text-text/90 sm:px-5">
                          {item.body}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}