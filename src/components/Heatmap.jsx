import { useState } from 'react';
import { addDays, dayKey, fmtDate, fmtHours, startOfDay } from '../lib/dates.js';

const WEEKS = 26;

function level(h) {
  if (!h) return 0;
  if (h < 1) return 1;
  if (h < 2) return 2;
  if (h < 3) return 3;
  return 4;
}

// GitHub-style grid of daily study hours.
export function Heatmap({ byDay, weekStart }) {
  const [hover, setHover] = useState(null);
  const today = startOfDay(new Date());
  const first = addDays(weekStart, -7 * (WEEKS - 1));

  const cols = [];
  for (let w = 0; w < WEEKS; w++) {
    const days = [];
    for (let d = 0; d < 7; d++) {
      const date = addDays(first, w * 7 + d);
      const k = dayKey(date);
      days.push({ k, date, h: byDay[k] || 0, future: date > today });
    }
    const monthStart = days.find((x) => x.date.getDate() === 1);
    cols.push({ days, month: w === 0 || monthStart ? fmtDate(monthStart ? monthStart.date : days[0].date, { month: 'short' }) : '' });
  }

  let active = 0;
  cols.forEach((c) => c.days.forEach((d) => { if (d.h) active++; }));

  return (
    <section className="card heat-card" aria-label="Study activity">
      <div className="row-between">
        <h2 className="label">Activity</h2>
        <span className="dim small">{active} study days in {WEEKS} weeks</span>
      </div>
      <div className="heat">
        <div className="heat-days tiny dim" aria-hidden="true">
          <span /><span>Mon</span><span /><span>Wed</span><span /><span>Fri</span><span /><span />
        </div>
        <div className="heat-grid">
          {cols.map((c, i) => (
            <div key={i} className="heat-col">
              <span className="heat-month tiny dim">{c.month}</span>
              {c.days.map((d) => (
                <span
                  key={d.k}
                  className={`heat-cell l${level(d.h)} ${d.future ? 'future' : ''} ${d.k === dayKey(today) ? 'today' : ''}`}
                  onMouseEnter={() => !d.future && setHover(d)}
                  onMouseLeave={() => setHover(null)}
                  title={d.future ? '' : `${fmtDate(d.date, { weekday: 'short', day: 'numeric', month: 'short' })}: ${fmtHours(d.h)}h`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="row-between">
        <span className="small muted heat-caption">
          {hover
            ? `${fmtDate(hover.date, { weekday: 'long', day: 'numeric', month: 'short' })} · ${fmtHours(hover.h)}h`
            : 'Hover a day to see its hours'}
        </span>
        <span className="heat-legend tiny dim" aria-hidden="true">
          less {[0, 1, 2, 3, 4].map((l) => <span key={l} className={`heat-cell l${l}`} />)} more
        </span>
      </div>
    </section>
  );
}
