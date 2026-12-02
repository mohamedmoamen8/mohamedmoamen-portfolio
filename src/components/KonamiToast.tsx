import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useKonami } from '../hooks/useKonami';

export function KonamiToast() {
  const [show, setShow] = useState(false);

  const fire = useCallback(() => {
    setShow(true);
    window.setTimeout(() => setShow(false), 3200);
  }, []);

  useKonami(fire);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.3 }}
          role="status"
          className="fixed bottom-5 left-1/2 z-[100] -translate-x-1/2 rounded-lg border border-accent bg-surface px-4 py-2.5 font-mono text-[13px] text-accent shadow-lift"
        >
          🎉 Konami code accepted — you now have +10 backend karma.
        </motion.div>
      )}
    </AnimatePresence>
  );
}