import { AnimatePresence, motion } from 'framer-motion';

export function Toasts({ toasts, onDismiss }) {
  return (
    <div className="toasts" aria-live="polite">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.button
            type="button"
            key={t.id}
            className="toast"
            onClick={() => onDismiss(t.id)}
            layout
            initial={{ opacity: 0, x: 60, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 60, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 380, damping: 28 }}
          >
            <span className="toast-icon" aria-hidden="true">{t.icon}</span>
            <span className="toast-text">
              <strong>{t.title}</strong>
              {t.body && <span>{t.body}</span>}
            </span>
          </motion.button>
        ))}
      </AnimatePresence>
    </div>
  );
}

// "+30 XP" labels that float up from wherever you clicked.
export function Floaters({ items, onDone }) {
  return (
    <div className="floaters" aria-hidden="true">
      <AnimatePresence>
        {items.map((f) => (
          <motion.span
            key={f.id}
            className="floater"
            style={{ left: f.x, top: f.y }}
            initial={{ opacity: 0, y: 0, scale: 0.7 }}
            animate={{ opacity: [0, 1, 1, 0], y: -56, scale: 1 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            onAnimationComplete={() => onDone(f.id)}
          >
            {f.text}
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  );
}
