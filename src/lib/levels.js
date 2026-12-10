// XP and levels. Topics give XP by level (Core 30, Important 20, Optional 10) and every
// hour studied gives 5 XP, so both learning and showing up count.

export const XP_PER_HOUR = 5;

export const LEVEL_TITLES = [
  { xp: 0, title: 'Curious Human', icon: '🥚' },
  { xp: 100, title: 'Prompt Padawan', icon: '🐣' },
  { xp: 250, title: 'Token Tinkerer', icon: '🔧' },
  { xp: 500, title: 'Pydantic Pupil', icon: '📐' },
  { xp: 800, title: 'API Wrangler', icon: '🤠' },
  { xp: 1200, title: 'Embedding Explorer', icon: '🧭' },
  { xp: 1700, title: 'RAG Ranger', icon: '🏹' },
  { xp: 2300, title: 'Eval Enforcer', icon: '🧪' },
  { xp: 3000, title: 'Agent Architect', icon: '🏗️' },
  { xp: 3800, title: 'Guardrail Guardian', icon: '🛡️' },
  { xp: 4700, title: 'Production Pro', icon: '🚀' },
  { xp: 5800, title: 'AI Engineer', icon: '🧙' },
];

export function levelFor(xp) {
  let i = 0;
  while (i + 1 < LEVEL_TITLES.length && xp >= LEVEL_TITLES[i + 1].xp) i++;
  const cur = LEVEL_TITLES[i];
  const next = LEVEL_TITLES[i + 1] || null;
  const into = xp - cur.xp;
  const span = next ? next.xp - cur.xp : 1;
  return {
    index: i,
    number: i + 1,
    ...cur,
    next,
    pct: next ? Math.min(100, Math.round((into / span) * 100)) : 100,
    toNext: next ? next.xp - xp : 0,
  };
}
