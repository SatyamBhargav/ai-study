import { useEffect, useReducer } from 'react';
import { PHASES, ACCENTS } from '../data/roadmap.js';

// Same storage key and shape as the original tracker, plus a few new fields.
export const STORAGE_KEY = 'aiRoadmapTracker.v1';

export const DEFAULT_STATE = {
  done: {},        // { 'phase-topic': true }
  logs: [],        // [{ d: 'YYYY-MM-DD', h: hours, p: phaseIndex, t?: timestamp }]
  goal: 15,
  sel: 0,
  accent: ACCENTS[0].value,
  sound: true,
  unlocked: {},    // { achievementId: 'YYYY-MM-DD' }
  focusCount: 0,
  spins: 0,
};

export function sanitize(raw) {
  const s = raw && typeof raw === 'object' ? raw : {};
  const num = (v, d) => (typeof v === 'number' && Number.isFinite(v) ? v : d);
  return {
    ...DEFAULT_STATE,
    done: s.done && typeof s.done === 'object' ? s.done : {},
    logs: Array.isArray(s.logs)
      ? s.logs.filter((l) => l && typeof l.d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(l.d) && num(l.h, 0) > 0)
      : [],
    goal: Math.min(60, Math.max(1, num(s.goal, 15))),
    sel: Math.min(PHASES.length - 1, Math.max(0, num(s.sel, 0))),
    accent: typeof s.accent === 'string' ? s.accent : DEFAULT_STATE.accent,
    sound: s.sound !== false,
    unlocked: s.unlocked && typeof s.unlocked === 'object' ? s.unlocked : {},
    focusCount: num(s.focusCount, 0),
    spins: num(s.spins, 0),
  };
}

function load() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? sanitize(JSON.parse(raw)) : DEFAULT_STATE;
  } catch {
    return DEFAULT_STATE;
  }
}

function reducer(state, action) {
  switch (action.type) {
    case 'toggleTopic': {
      const done = { ...state.done };
      if (done[action.id]) delete done[action.id]; else done[action.id] = true;
      return { ...state, done };
    }
    case 'select':
      return { ...state, sel: Math.min(PHASES.length - 1, Math.max(0, action.sel)) };
    case 'goal':
      return { ...state, goal: Math.min(60, Math.max(1, action.goal)) };
    case 'log':
      return { ...state, logs: [...state.logs, { d: action.d, h: action.h, p: action.p, t: Date.now() }] };
    case 'undoLog':
      return { ...state, logs: state.logs.slice(0, -1) };
    case 'deleteLog':
      return { ...state, logs: state.logs.filter((_, i) => i !== action.index) };
    case 'accent':
      return { ...state, accent: action.accent };
    case 'sound':
      return { ...state, sound: action.on };
    case 'unlock': {
      const unlocked = { ...state.unlocked };
      action.ids.forEach((id) => { if (!unlocked[id]) unlocked[id] = action.date; });
      return { ...state, unlocked };
    }
    case 'focusDone':
      return { ...state, focusCount: state.focusCount + 1 };
    case 'spin':
      return { ...state, spins: state.spins + 1 };
    case 'import':
      return sanitize(action.data);
    case 'reset':
      return { ...DEFAULT_STATE, accent: state.accent, sound: state.sound };
    default:
      return state;
  }
}

export function useTracker() {
  const [state, dispatch] = useReducer(reducer, undefined, load);

  useEffect(() => {
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { /* storage may be blocked */ }
  }, [state]);

  return [state, dispatch];
}
