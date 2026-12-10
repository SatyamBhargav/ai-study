import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { addDays, dayKey, fmtDate, fmtHours } from '../lib/dates.js';
import { AnimatedNumber, ProgressBar } from './ui.jsx';

const QUICK = [0.5, 1, 2, 3];

export function WeekCard({ stats, goal, selLabel, hasLogs, onGoal, onLog, onUndo }) {
  const [hours, setHours] = useState('1');
  const today = dayKey(new Date());
  const [date, setDate] = useState(today);
  const btnRef = useRef(null);

  const ws = stats.weekStart;
  const weekRange = `${fmtDate(ws)} – ${fmtDate(addDays(ws, 6))}`;
  const left = Math.max(0, goal - stats.weekHrs);
  const note = left === 0
    ? 'Goal met this week. Nice work. 🎉'
    : `${fmtHours(left)}h to go this week${stats.weekPct >= 75 ? ', so close!' : ''}`;

  const maxH = stats.weeks.reduce((a, w) => Math.max(a, w.h), 0);
  const scale = Math.max(maxH, goal);
  const goalPct = (goal / scale) * 82;

  const submit = (e) => {
    e.preventDefault();
    const h = parseFloat(hours);
    if (!(h > 0) || h > 24) return;
    onLog(Math.round(h * 100) / 100, date || today, btnRef.current);
    setHours('1');
    setDate(today);
  };

  return (
    <section className="card week-card" aria-label="This week">
      <div className="row-between wrap">
        <div className="stack-6">
          <h2 className="label">This week · {weekRange}</h2>
          <div className="baseline">
            <span className="mono big"><AnimatedNumber value={stats.weekHrs} decimals={2} />h</span>
            <span className="muted">of {goal}h goal</span>
          </div>
        </div>
        <div className="stack-6 end">
          <span className="muted small">Weekly goal</span>
          <div className="stepper">
            <button type="button" className="icon-btn" aria-label="Lower weekly goal" onClick={() => onGoal(goal - 1)}>−</button>
            <span className="mono">{goal}h</span>
            <button type="button" className="icon-btn" aria-label="Raise weekly goal" onClick={() => onGoal(goal + 1)}>+</button>
          </div>
        </div>
      </div>

      <div className="stack-8">
        <ProgressBar pct={stats.weekPct} size={10} className={stats.goalMet ? 'bar-glow' : ''} />
        <span className="muted small">{note}</span>
      </div>

      <form className="log-form" onSubmit={submit}>
        <div className="field">
          <label htmlFor="hrs">Hours studied</label>
          <input id="hrs" type="number" min="0.25" max="24" step="0.25" value={hours} onChange={(e) => setHours(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="day">Day</label>
          <input id="day" type="date" max={today} value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        <button ref={btnRef} type="submit" className="btn-primary">Log to {selLabel}</button>
        {hasLogs && <button type="button" className="btn-ghost" onClick={onUndo}>Undo last</button>}
        <div className="chips" role="group" aria-label="Quick hours">
          {QUICK.map((q) => (
            <button key={q} type="button" className={`chip ${parseFloat(hours) === q ? 'on' : ''}`} onClick={() => setHours(String(q))}>
              {q}h
            </button>
          ))}
        </div>
      </form>

      <div className="stack-10 chart-wrap">
        <div className="row-between">
          <span className="muted small">Last 8 weeks</span>
          <span className="legend-goal small">goal {goal}h</span>
        </div>
        <div
          className="chart"
          role="img"
          aria-label={`Hours studied per week for the last 8 weeks: ${stats.weeks.map((w) => `${w.current ? 'this week' : fmtDate(w.start)} ${fmtHours(w.h)}h`).join(', ')}`}
        >
          <div className="chart-plot">
            <div className="goal-line" style={{ bottom: `${goalPct}%` }} />
            {stats.weeks.map((w, i) => {
              const pct = Math.max(2, (w.h / scale) * 82);
              const cls = w.h >= goal ? 'met' : w.h > 0 ? 'some' : 'none';
              return (
                <div key={dayKey(w.start)} className="chart-col" title={`${fmtHours(w.h)}h`}>
                  <motion.div
                    className={`chart-bar ${cls}`}
                    initial={{ height: '2%' }}
                    animate={{ height: `${pct}%` }}
                    transition={{ type: 'spring', stiffness: 160, damping: 18, delay: i * 0.04 }}
                  >
                    <span className="chart-val mono tiny muted">{w.h ? fmtHours(w.h) : '0'}</span>
                  </motion.div>
                </div>
              );
            })}
          </div>
          <div className="chart-labels">
            {stats.weeks.map((w) => (
              <span key={dayKey(w.start)} className={`tiny nowrap ${w.current ? '' : 'dim'}`}>{w.current ? 'This wk' : fmtDate(w.start)}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
