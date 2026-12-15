import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PHASES, LEVELS, phaseLabel, topicId } from '../data/roadmap.js';
import { fmtHours } from '../lib/dates.js';
import { Inline, LevelTag, ProgressBar } from './ui.jsx';

const FILTERS = [
  ['all', 'All', () => true],
  ['C', 'Core', (t) => t.lv === 'C'],
  ['I', 'Important', (t) => t.lv === 'I'],
  ['O', 'Optional', (t) => t.lv === 'O'],
  ['todo', 'To do', (t) => !t.done],
];

function TopicItem({ topic, highlight, onToggle }) {
  const ref = useRef(null);

  useEffect(() => {
    if (highlight && ref.current) ref.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [highlight]);

  return (
    <motion.div
      ref={ref}
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
      className={`topic ${topic.done ? 'done' : ''} ${highlight ? 'highlight' : ''}`}
    >
      <motion.button
        type="button"
        whileTap={{ scale: 0.985 }}
        className="topic-toggle"
        aria-pressed={topic.done}
        onClick={(e) => onToggle(topic, e.currentTarget.querySelector('.check'))}
      >
        <span className="check" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0E1014" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
            <motion.path
              d="M5 12.5l4.5 4.5L19 7.5"
              initial={false}
              animate={{ pathLength: topic.done ? 1 : 0, opacity: topic.done ? 1 : 0 }}
              transition={{ duration: 0.25 }}
            />
          </svg>
        </span>
        <span className="topic-body">
          <span className="topic-title-row">
            <span className="topic-title">{topic.t}</span>
            <LevelTag lv={topic.lv} />
          </span>
          <span className="topic-desc">{topic.d}</span>
        </span>
        <span className="mono tiny topic-xp">{topic.done ? '✓' : '+'}{LEVELS[topic.lv].xp} XP</span>
      </motion.button>
      <details className="resources">
        <summary>{topic.r.length} resources<span className="sr-only"> for {topic.t}</span></summary>
        <ul>
          {topic.r.map((r) => <li key={r}><Inline text={r} /></li>)}
        </ul>
      </details>
    </motion.div>
  );
}

export function PhasePanel({ sel, done, stats, highlightId, onToggle, onSelect }) {
  // The filter belongs to the phase it was picked on, so switching phases resets it to "All".
  const [picked, setPicked] = useState({ sel, key: 'all' });
  const filter = picked.sel === sel ? picked.key : 'all';
  const setFilter = (key) => setPicked({ sel, key });
  const ph = PHASES[sel];
  const info = stats.phases[sel];

  const all = ph.topics.map(([lv, t, d, r], ti) => {
    const id = topicId(sel, ti);
    return { id, phase: sel, index: ti, lv, t, d, r, done: !!done[id] };
  });
  const filters = FILTERS
    .map(([key, label, fn]) => ({ key, label, fn, count: all.filter(fn).length }))
    .filter((f) => f.key === 'all' || f.key === 'todo' || f.count > 0);
  const active = FILTERS.find((f) => f[0] === filter) || FILTERS[0];
  const topics = all.filter(active[2]);

  return (
    <main className="card phase-panel">
      <AnimatePresence mode="wait">
        <motion.div
          key={sel}
          className="phase-panel-inner"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.22 }}
        >
          <div className="stack-10">
            <span className="mono accent-text small-13">
              {ph.continuous ? `Continuous · ${ph.weeks}` : `Phase ${sel} · ${ph.weeks}`}
            </span>
            <h2 className="phase-title">
              <span aria-hidden="true">{ph.emoji}</span> {ph.name}
              {info.complete && (
                <motion.span
                  className="cleared"
                  initial={{ scale: 0, rotate: -20 }}
                  animate={{ scale: 1, rotate: -6 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 12 }}
                >
                  Cleared!
                </motion.span>
              )}
            </h2>
            <span className="muted small-14">
              {info.doneCount} of {info.total} topics · {fmtHours(info.hrs)}h logged · Est. {ph.pt} part-time, {ph.ft} full-time
            </span>
            <ProgressBar pct={info.pct} size={8} />
          </div>

          <div className="chips" role="group" aria-label="Filter topics">
            {filters.map((f) => (
              <button
                key={f.key}
                type="button"
                className={`chip pill ${filter === f.key ? 'on' : ''}`}
                aria-pressed={filter === f.key}
                onClick={() => setFilter(f.key)}
              >
                {f.label} <span className="mono chip-count">{f.count}</span>
              </button>
            ))}
          </div>

          <div className="topics">
            {topics.length === 0 && (
              <p className="empty-filter">Nothing here. Every topic in this filter is done. 🎉</p>
            )}
            <AnimatePresence initial={false}>
              {topics.map((t) => (
                <TopicItem key={t.id} topic={t} highlight={t.id === highlightId} onToggle={onToggle} />
              ))}
            </AnimatePresence>
          </div>

          {ph.milestone && <div className="milestone">🚩 {ph.milestone}</div>}

          <div className="project">
            <span className="label-caps">{ph.continuous ? 'Goal' : 'Phase project'}</span>
            <p>{ph.project}</p>
            {ph.refs && <p className="refs">References: <Inline text={ph.refs} /></p>}
          </div>

          <div className="row-between wrap">
            {sel > 0 ? (
              <button type="button" className="btn-ghost" onClick={() => onSelect(sel - 1)}>← {phaseLabel(sel - 1)}</button>
            ) : <span />}
            {sel < PHASES.length - 1 && (
              <button type="button" className="btn-ghost" onClick={() => onSelect(sel + 1)}>{phaseLabel(sel + 1)} →</button>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </main>
  );
}
