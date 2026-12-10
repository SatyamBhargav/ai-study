// Everything the UI shows is derived from the saved state here, in one pure function.
import { PHASES, LEVELS, topicId } from '../data/roadmap.js';
import { addDays, dayKey, parseKey, startOfDay, weekStart } from './dates.js';
import { XP_PER_HOUR, levelFor } from './levels.js';

export function computeStats(state, now = new Date()) {
  const { done, logs, goal } = state;

  // Topics and XP
  let overallDone = 0, overallTotal = 0, jobDone = 0, jobTotal = 0, topicXp = 0;
  const phaseHrs = PHASES.map(() => 0);
  logs.forEach((l) => { if (phaseHrs[l.p] != null) phaseHrs[l.p] += l.h; });

  const phases = PHASES.map((ph, i) => {
    let d = 0, core = 0, coreDone = 0;
    ph.topics.forEach((t, ti) => {
      const isDone = !!done[topicId(i, ti)];
      overallTotal++;
      if (t[0] === 'C') core++;
      if (isDone) {
        d++; overallDone++; topicXp += LEVELS[t[0]].xp;
        if (t[0] === 'C') coreDone++;
      }
      if (i <= 4 && t[0] === 'C') { jobTotal++; if (isDone) jobDone++; }
    });
    return {
      doneCount: d,
      total: ph.topics.length,
      pct: Math.round((d / ph.topics.length) * 100),
      hrs: phaseHrs[i],
      complete: d === ph.topics.length,
      coreComplete: core > 0 && coreDone === core,
    };
  });

  // Hours by day
  const byDay = {};
  logs.forEach((l) => { byDay[l.d] = (byDay[l.d] || 0) + l.h; });

  // Last 8 weeks
  const today = startOfDay(now);
  const ws = weekStart(today);
  const weeks = [];
  for (let i = 7; i >= 0; i--) {
    const start = addDays(ws, -7 * i);
    let h = 0;
    for (let k = 0; k < 7; k++) h += byDay[dayKey(addDays(start, k))] || 0;
    weeks.push({ start, h, current: i === 0 });
  }
  const weekHrs = weeks[7].h;

  let daysThisWeek = 0;
  for (let i = 0; i < 7; i++) if (byDay[dayKey(addDays(ws, i))]) daysThisWeek++;

  // Current streak counts today if studied, otherwise runs back from yesterday.
  let streak = 0;
  let c = today;
  if (!byDay[dayKey(c)]) c = addDays(c, -1);
  while (byDay[dayKey(c)]) { streak++; c = addDays(c, -1); }

  // Best streak ever
  const keys = Object.keys(byDay).sort();
  let best = 0, run = 0, prev = null;
  keys.forEach((k) => {
    const d = parseKey(k);
    run = prev && dayKey(addDays(prev, 1)) === k ? run + 1 : 1;
    best = Math.max(best, run);
    prev = d;
  });

  const totalHrs = logs.reduce((a, l) => a + l.h, 0);
  const maxDay = Object.values(byDay).reduce((a, b) => Math.max(a, b), 0);
  const xp = topicXp + Math.round(totalHrs * XP_PER_HOUR);

  return {
    phases,
    overallDone,
    overallTotal,
    overallPct: overallTotal ? Math.round((overallDone / overallTotal) * 100) : 0,
    jobDone,
    jobTotal,
    jobPct: jobTotal ? Math.round((jobDone / jobTotal) * 100) : 0,
    byDay,
    weeks,
    weekStart: ws,
    weekHrs,
    weekPct: Math.min(100, Math.round((weekHrs / goal) * 100)),
    goalMet: weekHrs >= goal,
    everMetGoal: weeks.some((w) => w.h >= goal),
    daysThisWeek,
    streak,
    bestStreak: Math.max(best, streak),
    totalHrs,
    maxDay,
    sessions: logs.length,
    xp,
    level: levelFor(xp),
  };
}
