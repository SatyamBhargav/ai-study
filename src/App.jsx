import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { PHASES, LEVELS, phaseLabel } from './data/roadmap.js';
import { useTracker } from './state/useTracker.js';
import { computeStats } from './lib/stats.js';
import { ACHIEVEMENTS, earnedIds } from './lib/achievements.js';
import { dayKey, fmtHours } from './lib/dates.js';
import { sfx, setSoundEnabled } from './lib/sound.js';
import { bigCelebration, burstFrom } from './lib/celebrate.js';
import { LevelCard } from './components/LevelCard.jsx';
import { WeekCard } from './components/WeekCard.jsx';
import { StatsPanel } from './components/StatsPanel.jsx';
import { FocusTimer } from './components/FocusTimer.jsx';
import { Heatmap } from './components/Heatmap.jsx';
import { Achievements } from './components/Achievements.jsx';
import { PhaseNav } from './components/PhaseNav.jsx';
import { PhasePanel } from './components/PhasePanel.jsx';
import { SpinPicker } from './components/SpinPicker.jsx';
import { SettingsMenu, ShortcutsModal } from './components/SettingsMenu.jsx';
import { Floaters, Toasts } from './components/Toasts.jsx';

let uid = 0;
const nextId = () => ++uid;

// Re-render once a minute so "today", the week and the streak roll over at midnight.
function useToday() {
  const [key, setKey] = useState(() => dayKey(new Date()));
  useEffect(() => {
    const id = setInterval(() => setKey(dayKey(new Date())), 60000);
    return () => clearInterval(id);
  }, []);
  return key;
}

export default function App() {
  const [state, dispatch] = useTracker();
  const todayKey = useToday();
  const stats = useMemo(() => computeStats(state), [state, todayKey]); // eslint-disable-line react-hooks/exhaustive-deps

  const [toasts, setToasts] = useState([]);
  const [floaters, setFloaters] = useState([]);
  const [spinOpen, setSpinOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [highlightId, setHighlightId] = useState(null);

  const accent = state.accent;
  const sel = state.sel;

  useEffect(() => { setSoundEnabled(state.sound); }, [state.sound]);

  const toast = useCallback((t) => {
    const id = nextId();
    setToasts((ts) => [...ts.slice(-3), { id, ...t }]);
    setTimeout(() => setToasts((ts) => ts.filter((x) => x.id !== id)), t.ms || 4200);
  }, []);

  const float = useCallback((el, text) => {
    const r = el?.getBoundingClientRect?.();
    if (!r) return;
    setFloaters((fs) => [...fs, { id: nextId(), x: r.left + r.width / 2, y: r.top, text }]);
  }, []);

  // ---- Celebrations driven by derived stats ----
  const prevEarned = useRef(null);
  useEffect(() => {
    const earned = earnedIds(stats, state);
    // Badges already earned when the page loads are saved quietly, without a toast.
    if (prevEarned.current === null) prevEarned.current = new Set(earned);
    const fresh = earned.filter((id) => !state.unlocked[id] && !prevEarned.current.has(id));
    earned.forEach((id) => prevEarned.current.add(id));
    const toSave = earned.filter((id) => !state.unlocked[id]);
    if (toSave.length) dispatch({ type: 'unlock', ids: toSave, date: dayKey(new Date()) });
    fresh.forEach((id, i) => {
      const a = ACHIEVEMENTS.find((x) => x.id === id);
      setTimeout(() => { toast({ icon: a.icon, title: `Badge unlocked: ${a.title}`, body: a.desc }); sfx.badge(); }, 500 + i * 700);
    });
  }, [stats, state, dispatch, toast]);

  const prevLevel = useRef(stats.level.index);
  useEffect(() => {
    if (stats.level.index > prevLevel.current) {
      toast({ icon: stats.level.icon, title: `Level up! You’re now a ${stats.level.title}`, body: `Level ${stats.level.number} · ${stats.xp} XP`, ms: 5500 });
      sfx.levelUp();
      bigCelebration(accent);
    }
    prevLevel.current = stats.level.index;
  }, [stats.level, stats.xp, accent, toast]);

  const prevGoalMet = useRef(stats.goalMet);
  useEffect(() => {
    if (stats.goalMet && !prevGoalMet.current) {
      toast({ icon: '🏁', title: 'Weekly goal smashed!', body: `${fmtHours(stats.weekHrs)}h this week. Take a bow.` });
      bigCelebration(accent);
    }
    prevGoalMet.current = stats.goalMet;
  }, [stats.goalMet, stats.weekHrs, accent, toast]);

  // ---- Actions ----
  const selectPhase = useCallback((i) => {
    sfx.click();
    dispatch({ type: 'select', sel: i });
  }, [dispatch]);

  const toggleTopic = useCallback((topic, el) => {
    dispatch({ type: 'toggleTopic', id: topic.id });
    setHighlightId(null);
    if (topic.done) { sfx.uncheck(); return; }
    sfx.check();
    burstFrom(el, accent);
    float(el, `+${LEVELS[topic.lv].xp} XP`);
    const ph = stats.phases[topic.phase];
    if (ph.doneCount + 1 === ph.total) {
      setTimeout(() => {
        bigCelebration(accent);
        toast({ icon: PHASES[topic.phase].emoji, title: `${phaseLabel(topic.phase)} cleared!`, body: `Every topic in ${PHASES[topic.phase].name} is done.`, ms: 5500 });
      }, 350);
    }
  }, [dispatch, accent, float, stats.phases, toast]);

  const logHours = useCallback((h, d, el) => {
    dispatch({ type: 'log', h, d, p: sel });
    sfx.log();
    float(el, `+${fmtHours(h)}h`);
  }, [dispatch, sel, float]);

  const onFocusComplete = useCallback((mins) => {
    const h = Math.round((mins / 60) * 100) / 100;
    dispatch({ type: 'log', h, d: dayKey(new Date()), p: sel });
    dispatch({ type: 'focusDone' });
    sfx.bell();
    bigCelebration(accent);
    toast({ icon: '🍅', title: `${mins}-minute focus session done!`, body: `Logged ${fmtHours(h)}h to ${phaseLabel(sel)}. Stretch, sip some water.`, ms: 6000 });
  }, [dispatch, sel, accent, toast]);

  const onFocusPartial = useCallback((mins) => {
    if (mins < 1) return;
    const h = Math.round((mins / 60) * 100) / 100;
    dispatch({ type: 'log', h, d: dayKey(new Date()), p: sel });
    sfx.log();
    toast({ icon: '⏱️', title: `Logged ${mins} minutes`, body: `Added ${fmtHours(h)}h to ${phaseLabel(sel)}.` });
  }, [dispatch, sel, toast]);

  const goToTopic = useCallback((t) => {
    setSpinOpen(false);
    dispatch({ type: 'select', sel: t.p });
    setHighlightId(t.id);
    setTimeout(() => setHighlightId((h) => (h === t.id ? null : h)), 4000);
  }, [dispatch]);

  // ---- Global shortcuts ----
  useEffect(() => {
    const onKey = (e) => {
      if (e.target.closest?.('input, textarea, select') || e.metaKey || e.ctrlKey || e.altKey) return;
      if (spinOpen || helpOpen) return;
      if (e.key === 'ArrowLeft' && sel > 0) { e.preventDefault(); selectPhase(sel - 1); }
      else if (e.key === 'ArrowRight' && sel < PHASES.length - 1) { e.preventDefault(); selectPhase(sel + 1); }
      else if (e.key === 's' || e.key === 'S') { e.preventDefault(); setSpinOpen(true); }
      else if (e.key === '?') { e.preventDefault(); setHelpOpen(true); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [sel, selectPhase, spinOpen, helpOpen]);

  return (
    <div className="app" style={{ '--accent': accent }}>
      <div className="wrap-inner">
        <header className="header">
          <div className="header-text">
            <span className="eyebrow">Study tracker · 15–20 hrs/week</span>
            <h1>AI Engineer Roadmap</h1>
            <p className="muted lead">Tick off topics as you learn them, log your study hours and see how close you are to job-ready.</p>
            <div className="legend">
              <span className="tag tag-C">Core</span>
              <span className="tag tag-I">Important</span>
              <span className="tag tag-O">Optional</span>
            </div>
          </div>
          <div className="header-side">
            <SettingsMenu
              state={state}
              onAccent={(a) => { dispatch({ type: 'accent', accent: a }); sfx.click(); }}
              onSound={(on) => dispatch({ type: 'sound', on })}
              onImport={(data) => dispatch({ type: 'import', data })}
              onReset={() => dispatch({ type: 'reset' })}
              onHelp={() => setHelpOpen(true)}
            />
            <LevelCard level={stats.level} xp={stats.xp} />
          </div>
        </header>

        <div className="row">
          <WeekCard
            stats={stats}
            goal={state.goal}
            selLabel={phaseLabel(sel)}
            hasLogs={state.logs.length > 0}
            onGoal={(g) => dispatch({ type: 'goal', goal: g })}
            onLog={logHours}
            onUndo={() => { dispatch({ type: 'undoLog' }); sfx.uncheck(); }}
          />
          <StatsPanel stats={stats} logs={state.logs} onDelete={(i) => { dispatch({ type: 'deleteLog', index: i }); sfx.uncheck(); }} />
        </div>

        <div className="row">
          <FocusTimer selLabel={phaseLabel(sel)} onComplete={onFocusComplete} onLogPartial={onFocusPartial} />
          <Heatmap byDay={stats.byDay} weekStart={stats.weekStart} />
        </div>

        <Achievements unlocked={state.unlocked} />

        <div className="row start">
          <PhaseNav stats={stats} sel={sel} onSelect={selectPhase} onSpin={() => setSpinOpen(true)} />
          <PhasePanel
            sel={sel}
            done={state.done}
            stats={stats}
            highlightId={highlightId}
            onToggle={toggleTopic}
            onSelect={selectPhase}
          />
        </div>

        <p className="dim small footer">Progress is saved in this browser. Press <kbd>?</kbd> for keyboard shortcuts.</p>
      </div>

      <SpinPicker
        open={spinOpen}
        done={state.done}
        onClose={() => setSpinOpen(false)}
        onLanded={() => dispatch({ type: 'spin' })}
        onGo={goToTopic}
      />
      <ShortcutsModal open={helpOpen} onClose={() => setHelpOpen(false)} />
      <Toasts toasts={toasts} onDismiss={(id) => setToasts((ts) => ts.filter((t) => t.id !== id))} />
      <Floaters items={floaters} onDone={(id) => setFloaters((fs) => fs.filter((f) => f.id !== id))} />
    </div>
  );
}
