import { AnimatePresence, motion } from 'framer-motion';
import { fmtDate, fmtHours, parseKey } from '../lib/dates.js';
import { phaseLabel, PHASES } from '../data/roadmap.js';
import { AnimatedNumber, ProgressBar } from './ui.jsx';

export function StatsPanel({ stats, logs, onDelete }) {
  const recent = logs.map((l, i) => ({ ...l, i })).slice(-5).reverse();

  return (
    <section className="stats-col" aria-label="Progress">
      <div className="stat-grid">
        <div className="card stat">
          <span className="muted small-13">Overall</span>
          <span className="mono stat-num"><AnimatedNumber value={stats.overallPct} />%</span>
          <ProgressBar pct={stats.overallPct} />
          <span className="dim small">{stats.overallDone} of {stats.overallTotal} topics</span>
        </div>
        <div className="card stat">
          <span className="muted small-13">Job-ready core</span>
          <span className="mono stat-num"><AnimatedNumber value={stats.jobPct} />%</span>
          <ProgressBar pct={stats.jobPct} />
          <span className="dim small">Core topics, Phases 0–4</span>
        </div>
        <div className="card stat">
          <span className="muted small-13">Total hours</span>
          <span className="mono stat-num"><AnimatedNumber value={stats.totalHrs} decimals={2} />h</span>
          <span className="dim small">Across {stats.sessions} sessions</span>
        </div>
        <div className="card stat">
          <span className="muted small-13">Study streak</span>
          <span className="mono stat-num">
            <AnimatedNumber value={stats.streak} />d
            {stats.streak > 0 && (
              <motion.span
                className="flame"
                aria-hidden="true"
                animate={{ scale: [1, 1.18, 1], rotate: [0, -6, 6, 0] }}
                transition={{ duration: 1.6, repeat: Infinity }}
              >
                🔥
              </motion.span>
            )}
          </span>
          <span className="dim small">{stats.daysThisWeek} days this week · best {stats.bestStreak}d</span>
        </div>
      </div>

      <div className="card recent">
        <h2 className="label">Recent sessions</h2>
        {recent.length === 0 && <p className="dim empty-note">No sessions yet. Log your first one on the left, or start a focus timer.</p>}
        <ul className="recent-list">
          <AnimatePresence initial={false}>
            {recent.map((r) => (
              <motion.li
                key={r.t ?? `${r.d}-${r.i}`}
                layout
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12 }}
              >
                <span>
                  {fmtDate(parseKey(r.d), { weekday: 'short', day: 'numeric', month: 'short' })}{' '}
                  <span className="dim">· {PHASES[r.p] ? phaseLabel(r.p) : ''}</span>
                </span>
                <span className="recent-right">
                  <span className="mono muted">{fmtHours(r.h)}h</span>
                  <button type="button" className="x-btn" aria-label="Delete this session" onClick={() => onDelete(r.i)}>×</button>
                </span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </section>
  );
}
