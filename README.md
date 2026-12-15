# AI Engineer Study Tracker

An interactive React version of the AI Engineer Roadmap study tracker. Tick off topics, log study hours, run focus sessions, and level up as you go.

## Run it

You need Node.js 20 or newer.

```bash
npm install
npm run dev       # open the local URL it prints
```

Production build:

```bash
npm run build     # outputs to dist/
npm run preview   # serves the built app locally
```

`dist/` is a static site, so you can deploy it to Netlify, Vercel, GitHub Pages, Cloudflare Pages or any static host.

## What it does

Everything from the original tracker:
- 9 phases with all their Core, Important and Optional topics, phase projects and the "start applying" milestone
- Topic filters (All, Core, Important, Optional, To do)
- Weekly hours goal (1–60h), hours logging, undo, and an 8-week bar chart with a goal line
- Overall %, job-ready core % (Core topics in Phases 0–4), total hours, study streak, recent sessions
- Saved in the browser's localStorage, using the same `aiRoadmapTracker.v1` key and format as the original

New:
- **Study resources.** Open the resources row on any topic for the best pick and extras.
- **XP and levels.** Topics give 30, 20 or 10 XP by level, and each hour studied gives 5 XP. There are 12 levels, from *Curious Human* to *AI Engineer*.
- **17 badges** for streaks, hours, focus sessions, cleared phases, job-ready and more, each saved with the date you earned it
- **Focus timer** (25, 50 or 90 minutes). It keeps running if you reload, shows the countdown in the browser tab, and logs the time to the selected phase when it ends. "Stop & log" saves a partial session.
- **"What next?" dice.** It picks a random unfinished Core topic from your earliest unfinished phase and takes you straight to it.
- **Activity heatmap** of the last 26 weeks
- **Celebrations:** confetti, floating "+XP" labels and toasts when you tick a topic, clear a phase, level up or hit your weekly goal
- Log hours to past days, quick-hour chips, delete any session
- Sound effects made with the Web Audio API (no audio files), which you can mute
- Three accent colours (Sky, Amber, Mint)
- Export or import your progress as JSON, and reset
- Keyboard shortcuts: `←` `→` change phase, `F` starts or pauses the timer, `S` rolls the dice, `?` lists the shortcuts
- Respects "reduce motion" and works on phones

## Project layout

```
src/
  data/roadmap.js         phases, topics and resources (edit this to change the roadmap)
  state/useTracker.js     reducer and localStorage persistence
  lib/stats.js            all derived numbers: progress, weeks, streaks, XP
  lib/levels.js           XP rules and level titles
  lib/achievements.js     badge definitions
  lib/suggest.js          how the dice picks a topic
  lib/sound.js            synthesised sound effects
  lib/celebrate.js        confetti
  components/             UI pieces (WeekCard, StatsPanel, FocusTimer, Heatmap,
                          Achievements, PhaseNav, PhasePanel, SpinPicker, ...)
  styles.css              all styling, built on CSS variables
```

To add a topic, add a `['C' | 'I' | 'O', 'Title', 'Description', [resources]]` row to a phase in `roadmap.js`. Each resource is one line of Markdown, and at least one starts with `**Best:**`. The site does not read `docs/ai_roadmap.md`, so copy any resource you change there into `roadmap.js` too, then run `npm test` to check the links are well formed. Progress is keyed by position (`phase-index`), so add new topics at the end of a phase to keep existing ticks lined up.

Built with React 19, Vite, Framer Motion and canvas-confetti. Fonts (Inter, Space Grotesk, JetBrains Mono) are bundled through Fontsource, so the app works offline.
