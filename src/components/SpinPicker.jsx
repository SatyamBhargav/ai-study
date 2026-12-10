import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PHASES, phaseLabel } from '../data/roadmap.js';
import { pickCandidates } from '../lib/suggest.js';
import { sfx } from '../lib/sound.js';
import { LevelTag } from './ui.jsx';

export function SpinPicker({ open, done, onClose, onLanded, onGo }) {
  const [shown, setShown] = useState(null);
  const [final, setFinal] = useState(null);
  const [roll, setRoll] = useState(0);
  const timers = useRef([]);

  useEffect(() => {
    if (!open) return undefined;
    const { pool, picks } = pickCandidates(done);
    setFinal(null);
    if (!picks.length) { setShown(null); return undefined; }
    const chosen = picks[Math.floor(Math.random() * picks.length)];
    // Shuffle through names, slowing down like a wheel, then land on the chosen one.
    let t = 0;
    const steps = 16;
    for (let k = 0; k < steps; k++) {
      t += 40 + k * k * 1.6;
      const item = k === steps - 1 ? chosen : pool[Math.floor(Math.random() * pool.length)];
      timers.current.push(setTimeout(() => {
        setShown(item);
        if (k === steps - 1) { setFinal(item); sfx.badge(); onLanded(); } else sfx.tick();
      }, t));
    }
    return () => { timers.current.forEach(clearTimeout); timers.current = []; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, roll]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="modal-backdrop" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div
            className="modal spin-modal"
            role="dialog"
            aria-modal="true"
            aria-label="What should I study next?"
            onClick={(e) => e.stopPropagation()}
            initial={{ scale: 0.85, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          >
            <motion.div
              className="dice"
              aria-hidden="true"
              animate={final ? { rotate: 0, scale: 1 } : { rotate: [0, 360], scale: [1, 1.15, 1] }}
              transition={final ? { type: 'spring' } : { duration: 0.6, repeat: Infinity, ease: 'linear' }}
            >
              🎲
            </motion.div>
            <span className="label-caps">{final ? 'Your next topic' : 'Rolling…'}</span>
            {shown ? (
              <motion.div key={shown.id + (final ? '-final' : '')} className={`spin-result ${final ? 'final' : ''}`} initial={{ y: -10, opacity: 0.4 }} animate={{ y: 0, opacity: 1 }}>
                <span className="mono small dim">{phaseLabel(shown.p)} · {PHASES[shown.p].name}</span>
                <strong className="spin-title">{shown.t}</strong>
                {final && <span className="muted small-14">{shown.d}</span>}
                {final && <LevelTag lv={shown.lv} />}
              </motion.div>
            ) : (
              <p className="muted">Every topic is done. There’s nothing left to roll for. 👑</p>
            )}
            <div className="row-8 center">
              {final && <button type="button" className="btn-primary" onClick={() => onGo(final)}>Take me there</button>}
              {final && <button type="button" className="btn-ghost" onClick={() => setRoll((r) => r + 1)}>Roll again</button>}
              <button type="button" className="btn-ghost" onClick={onClose}>Close</button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
