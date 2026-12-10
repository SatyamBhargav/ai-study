import { PHASES, topicId } from '../data/roadmap.js';

// Suggest a topic from the earliest phase that still has Core work left, Core first.
export function pickCandidates(done) {
  const undone = [];
  PHASES.forEach((ph, p) => ph.topics.forEach((t, i) => {
    if (!done[topicId(p, i)]) undone.push({ id: topicId(p, i), p, i, lv: t[0], t: t[1], d: t[2] });
  }));
  const order = PHASES.map((ph, p) => p).sort((a, b) => (PHASES[a].continuous ? 1 : 0) - (PHASES[b].continuous ? 1 : 0) || a - b);
  for (const p of order) {
    const core = undone.filter((u) => u.p === p && u.lv === 'C');
    if (core.length) return { pool: undone, picks: core };
  }
  return { pool: undone, picks: undone };
}
