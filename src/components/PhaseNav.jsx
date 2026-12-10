import { motion } from 'framer-motion';
import { PHASES } from '../data/roadmap.js';
import { fmtHours } from '../lib/dates.js';
import { ProgressBar } from './ui.jsx';

export function PhaseNav({ stats, sel, onSelect, onSpin }) {
  return (
    <nav className="phase-nav" aria-label="Phases">
      <div className="row-between">
        <h2 className="label">Phases</h2>
        <button type="button" className="btn-dice" onClick={onSpin} title="Pick my next topic (S)">
          <motion.span aria-hidden="true" whileHover={{ rotate: 180 }} transition={{ duration: 0.4 }} style={{ display: 'inline-block' }}>🎲</motion.span>
          What next?
        </button>
      </div>
      {PHASES.map((ph, i) => {
        const p = stats.phases[i];
        const on = i === sel;
        return (
          <motion.button
            type="button"
            key={ph.name}
            className={`phase-btn ${on ? 'on' : ''} ${p.complete ? 'complete' : ''}`}
            aria-current={on ? 'step' : undefined}
            onClick={() => onSelect(i)}
            whileHover={{ x: 3 }}
            whileTap={{ scale: 0.98 }}
          >
            {on && <motion.span layoutId="phase-glow" className="phase-glow" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
            <span className="row-between phase-head">
              <span className="phase-name">
                <span className="phase-emoji" aria-hidden="true">{ph.emoji}</span>
                <span className="mono dim phase-num">{ph.continuous ? '∞' : i}</span> {ph.name}
              </span>
              <span className="mono small muted">{p.complete ? '✓' : `${p.pct}%`}</span>
            </span>
            <ProgressBar pct={p.pct} size={4} />
            <span className="dim small">{ph.weeks} · {fmtHours(p.hrs)}h logged</span>
          </motion.button>
        );
      })}
    </nav>
  );
}
