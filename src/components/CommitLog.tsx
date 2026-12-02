import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { commitMessages } from '../data';
import { Reveal } from './Reveal';

const pick = (exclude?: string) => {
  let next = commitMessages[Math.floor(Math.random() * commitMessages.length)];
  if (commitMessages.length > 1 && next === exclude) {
    next = commitMessages[(commitMessages.indexOf(next) + 1) % commitMessages.length];
  }
  return next;
};

export function CommitLog() {
  const [msg, setMsg] = useState('git log --oneline, curated for your entertainment.');

  return (
    <section id="jokes" className="section">
      <div className="wrap">
        <Reveal>
          <h2 className="section-title">commit messages I definitely wrote</h2>

          <div className="card flex flex-col gap-4 p-5 sm:p-6">
            <div className="min-h-[3rem] font-mono text-sm text-amber">
              <AnimatePresence mode="wait">
                <motion.p
                  key={msg}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                >
                  {msg}
                </motion.p>
              </AnimatePresence>
            </div>
            <button
              type="button"
              onClick={() => setMsg(pick(msg))}
              className="btn btn-primary w-fit"
            >
              git log --random
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}