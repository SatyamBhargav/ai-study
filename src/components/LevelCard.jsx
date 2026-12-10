import { motion } from 'framer-motion';
import { AnimatedNumber, ProgressBar } from './ui.jsx';

export function LevelCard({ level, xp }) {
  return (
    <div className="card level-card" aria-label={`Level ${level.number}, ${level.title}, ${xp} XP`}>
      <motion.div
        key={level.index}
        className="level-icon"
        initial={{ scale: 0.4, rotate: -30 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 14 }}
        aria-hidden="true"
      >
        {level.icon}
      </motion.div>
      <div className="level-body">
        <div className="level-top">
          <span className="level-num">LVL {level.number}</span>
          <span className="mono xp"><AnimatedNumber value={xp} /> XP</span>
        </div>
        <strong className="level-title">{level.title}</strong>
        <ProgressBar pct={level.pct} size={6} />
        <span className="muted small">
          {level.next ? `${level.toNext} XP to ${level.next.title}` : 'Max level. You made it.'}
        </span>
      </div>
    </div>
  );
}
