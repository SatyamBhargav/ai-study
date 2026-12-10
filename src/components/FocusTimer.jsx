import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const PRESETS = [25, 50, 90];
const TIMER_KEY = 'aiRoadmapTracker.timer';

function loadTimer() {
  try {
    const t = JSON.parse(window.localStorage.getItem(TIMER_KEY));
    if (t && PRESETS.includes(t.preset)) return t;
  } catch { /* ignore */ }
  return { preset: 25, endAt: null, remaining: 25 * 60000 };
}

const mmss = (ms) => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
};

// A Pomodoro-style timer. It keeps running across page reloads, and when it ends
// it logs the time to whichever phase is selected.
export function FocusTimer({ selLabel, onComplete, onLogPartial }) {
  const [timer, setTimer] = useState(loadTimer);
  const [now, setNow] = useState(Date.now());
  const completing = useRef(false);

  const running = timer.endAt != null;
  const total = timer.preset * 60000;
  const remaining = running ? Math.max(0, timer.endAt - now) : timer.remaining;
  const elapsedMin = (total - remaining) / 60000;
  const pct = 1 - remaining / total;

  useEffect(() => {
    try { window.localStorage.setItem(TIMER_KEY, JSON.stringify(timer)); } catch { /* ignore */ }
  }, [timer]);

  useEffect(() => {
    if (!running) return undefined;
    const id = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(id);
  }, [running]);

  // Finish
  useEffect(() => {
    if (running && remaining <= 0 && !completing.current) {
      completing.current = true;
      const preset = timer.preset;
      setTimer({ preset, endAt: null, remaining: preset * 60000 });
      onComplete(preset);
    }
    if (!running) completing.current = false;
  }, [running, remaining, timer.preset, onComplete]);

  // Countdown in the browser tab
  useEffect(() => {
    const base = 'AI Engineer Study Tracker';
    document.title = running ? `⏳ ${mmss(remaining)} · Focus` : base;
    return () => { document.title = base; };
  }, [running, remaining]);

  const toggle = useCallback(() => {
    const n = Date.now();
    setNow(n);
    setTimer((t) => (t.endAt != null
      ? { ...t, endAt: null, remaining: Math.max(0, t.endAt - n) }
      : { ...t, endAt: n + t.remaining }));
  }, []);

  const reset = () => setTimer((t) => ({ preset: t.preset, endAt: null, remaining: t.preset * 60000 }));
  const pick = (p) => setTimer({ preset: p, endAt: null, remaining: p * 60000 });
  const stopAndLog = () => {
    const mins = Math.floor(elapsedMin);
    reset();
    onLogPartial(mins);
  };

  // "F" starts or pauses the timer
  useEffect(() => {
    const onKey = (e) => {
      if (e.target.closest?.('input, textarea, select') || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'f' || e.key === 'F') { e.preventDefault(); toggle(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [toggle]);

  const R = 54;
  const C = 2 * Math.PI * R;

  return (
    <section className="card focus-card" aria-label="Focus timer">
      <div className="row-between">
        <h2 className="label">Focus timer 🍅</h2>
        <div className="chips" role="group" aria-label="Session length">
          {PRESETS.map((p) => (
            <button key={p} type="button" className={`chip ${timer.preset === p ? 'on' : ''}`} onClick={() => pick(p)} disabled={running}>
              {p}m
            </button>
          ))}
        </div>
      </div>

      <div className="focus-body">
        <motion.div
          className={`ring-wrap ${running ? 'is-running' : ''}`}
          animate={running ? { scale: [1, 1.015, 1] } : { scale: 1 }}
          transition={running ? { duration: 2.4, repeat: Infinity, ease: 'easeInOut' } : {}}
        >
          <svg width="140" height="140" viewBox="0 0 140 140" aria-hidden="true">
            <circle cx="70" cy="70" r={R} className="ring-track" />
            <circle
              cx="70" cy="70" r={R}
              className="ring-fill"
              strokeDasharray={C}
              strokeDashoffset={C * (1 - pct)}
              transform="rotate(-90 70 70)"
            />
          </svg>
          <div className="ring-label">
            <span className="mono ring-time" role="timer" aria-live="off">{mmss(remaining)}</span>
            <span className="tiny muted">{running ? 'focus mode' : remaining < total ? 'paused' : 'ready'}</span>
          </div>
        </motion.div>

        <div className="stack-10 focus-actions">
          <button type="button" className="btn-primary" onClick={toggle}>
            {running ? 'Pause' : remaining < total ? 'Resume' : 'Start focus'}
          </button>
          <div className="row-8">
            <button type="button" className="btn-ghost" onClick={reset} disabled={!running && remaining === total}>Reset</button>
            <button type="button" className="btn-ghost" onClick={stopAndLog} disabled={elapsedMin < 1}>Stop &amp; log</button>
          </div>
          <span className="dim small">Logs to <strong className="accent-text">{selLabel}</strong> when it ends. Press <kbd>F</kbd> to start or pause.</span>
        </div>
      </div>
    </section>
  );
}
