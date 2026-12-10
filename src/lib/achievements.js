// Badges unlock once and stay unlocked, with the date you earned them.

export const ACHIEVEMENTS = [
  { id: 'first-session', icon: '🌱', title: 'First steps', desc: 'Log your first study session', test: (s) => s.sessions >= 1 },
  { id: 'first-topic', icon: '✅', title: 'Hello, world', desc: 'Tick off your first topic', test: (s) => s.overallDone >= 1 },
  { id: 'streak-3', icon: '🔥', title: 'On fire', desc: 'Study 3 days in a row', test: (s) => s.bestStreak >= 3 },
  { id: 'streak-7', icon: '⚡', title: 'Week warrior', desc: 'Study 7 days in a row', test: (s) => s.bestStreak >= 7 },
  { id: 'streak-30', icon: '🌋', title: 'Unstoppable', desc: 'Study 30 days in a row', test: (s) => s.bestStreak >= 30 },
  { id: 'goal-met', icon: '🏆', title: 'Goal crusher', desc: 'Hit your weekly hours goal', test: (s) => s.everMetGoal },
  { id: 'deep-work', icon: '🧘', title: 'Deep work', desc: 'Study 4+ hours in a single day', test: (s) => s.maxDay >= 4 },
  { id: 'focus-1', icon: '🍅', title: 'Tomato timer', desc: 'Finish a focus session', test: (s, x) => x.focusCount >= 1 },
  { id: 'focus-10', icon: '🎧', title: 'In the zone', desc: 'Finish 10 focus sessions', test: (s, x) => x.focusCount >= 10 },
  { id: 'spin', icon: '🎲', title: 'Feeling lucky', desc: 'Let the dice pick your next topic', test: (s, x) => x.spins >= 1 },
  { id: 'hours-10', icon: '⏱️', title: 'Ten-hour club', desc: 'Log 10 hours in total', test: (s) => s.totalHrs >= 10 },
  { id: 'hours-50', icon: '🚀', title: 'Fifty and flying', desc: 'Log 50 hours in total', test: (s) => s.totalHrs >= 50 },
  { id: 'hours-100', icon: '💯', title: 'Century', desc: 'Log 100 hours in total', test: (s) => s.totalHrs >= 100 },
  { id: 'hours-300', icon: '🏔️', title: 'Summit', desc: 'Log 300 hours in total', test: (s) => s.totalHrs >= 300 },
  { id: 'phase-done', icon: '🎓', title: 'Phase cleared', desc: 'Finish every topic in a phase', test: (s) => s.phases.some((p) => p.complete) },
  { id: 'job-ready', icon: '💼', title: 'Job-ready', desc: 'Finish every Core topic in Phases 0–4', test: (s) => s.jobTotal > 0 && s.jobDone === s.jobTotal },
  { id: 'completionist', icon: '👑', title: 'Completionist', desc: 'Tick off every single topic', test: (s) => s.overallDone === s.overallTotal },
];

export function earnedIds(stats, extra) {
  return ACHIEVEMENTS.filter((a) => a.test(stats, extra)).map((a) => a.id);
}
