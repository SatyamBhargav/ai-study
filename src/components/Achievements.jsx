import { motion } from 'framer-motion';
import { ACHIEVEMENTS } from '../lib/achievements.js';
import { fmtDate, parseKey } from '../lib/dates.js';

export function Achievements({ unlocked }) {
  const count = ACHIEVEMENTS.filter((a) => unlocked[a.id]).length;

  return (
    <section className="card badge-card" aria-label="Badges">
      <div className="row-between">
        <h2 className="label">Badges</h2>
        <span className="mono small muted">{count}/{ACHIEVEMENTS.length}</span>
      </div>
      <ul className="badges">
        {ACHIEVEMENTS.map((a) => {
          const on = !!unlocked[a.id];
          const when = on ? `Earned ${fmtDate(parseKey(unlocked[a.id]), { day: 'numeric', month: 'short', year: 'numeric' })}` : 'Locked';
          return (
            <motion.li
              key={a.id}
              className={`badge ${on ? 'on' : 'off'}`}
              title={`${a.title}: ${a.desc} (${when})`}
              whileHover={{ y: -3, scale: 1.06 }}
              tabIndex={0}
              aria-label={`${a.title}. ${a.desc}. ${when}.`}
            >
              <span className="badge-icon" aria-hidden="true">{on ? a.icon : '🔒'}</span>
              <span className="badge-name">{a.title}</span>
              <span className="badge-tip" role="tooltip">{a.desc}<br /><em>{when}</em></span>
            </motion.li>
          );
        })}
      </ul>
    </section>
  );
}
