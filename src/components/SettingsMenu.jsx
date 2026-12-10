import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ACCENTS } from '../data/roadmap.js';
import { dayKey } from '../lib/dates.js';

export function SettingsMenu({ state, onAccent, onSound, onImport, onReset, onHelp }) {
  const [open, setOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [msg, setMsg] = useState('');
  const wrap = useRef(null);
  const file = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => { if (wrap.current && !wrap.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onDown);
    window.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDown); window.removeEventListener('keydown', onKey); };
  }, [open]);

  const exportData = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ai-study-tracker-${dayKey(new Date())}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMsg('Exported.');
  };

  const importData = async (e) => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    try {
      onImport(JSON.parse(await f.text()));
      setMsg('Imported. Welcome back!');
    } catch {
      setMsg('That file isn’t a tracker export.');
    }
  };

  return (
    <div className="settings" ref={wrap}>
      <button type="button" className="icon-btn" aria-label="Keyboard shortcuts" onClick={onHelp}>?</button>
      <button type="button" className="icon-btn" aria-label="Settings" aria-expanded={open} onClick={() => { setConfirmReset(false); setMsg(''); setOpen((o) => !o); }}>
        <motion.span animate={{ rotate: open ? 90 : 0 }} style={{ display: 'inline-block' }}>⚙</motion.span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            className="popover"
            role="dialog"
            aria-label="Settings"
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.16 }}
          >
            <span className="label-caps">Accent</span>
            <div className="row-8">
              {ACCENTS.map((a) => (
                <button
                  key={a.value}
                  type="button"
                  className={`swatch ${state.accent === a.value ? 'on' : ''}`}
                  style={{ background: a.value }}
                  aria-label={`${a.name} accent`}
                  aria-pressed={state.accent === a.value}
                  onClick={() => onAccent(a.value)}
                />
              ))}
            </div>

            <label className="toggle">
              <input type="checkbox" checked={state.sound} onChange={(e) => onSound(e.target.checked)} />
              <span className="toggle-track"><span className="toggle-thumb" /></span>
              Sound effects
            </label>

            <span className="label-caps">Your data</span>
            <div className="row-8 wrap">
              <button type="button" className="btn-ghost sm" onClick={exportData}>Export</button>
              <button type="button" className="btn-ghost sm" onClick={() => file.current?.click()}>Import</button>
              <input ref={file} type="file" accept="application/json,.json" hidden onChange={importData} />
              <button
                type="button"
                className={`btn-ghost sm ${confirmReset ? 'danger' : ''}`}
                onClick={() => {
                  if (!confirmReset) { setConfirmReset(true); return; }
                  onReset(); setConfirmReset(false); setMsg('Fresh start.');
                }}
              >
                {confirmReset ? 'Click again to reset' : 'Reset'}
              </button>
            </div>
            {msg && <span className="small muted">{msg}</span>}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const SHORTCUTS = [
  ['← / →', 'Previous / next phase'],
  ['F', 'Start or pause the focus timer'],
  ['S', 'Roll the dice for your next topic'],
  ['?', 'Show this list'],
  ['Esc', 'Close any popup'],
];

export function ShortcutsModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="modal-backdrop" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-label="Keyboard shortcuts"
            onClick={(e) => e.stopPropagation()}
            initial={{ scale: 0.9, y: 16 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0 }}
          >
            <h2 className="modal-title">Keyboard shortcuts</h2>
            <ul className="shortcut-list">
              {SHORTCUTS.map(([k, d]) => <li key={k}><kbd>{k}</kbd><span>{d}</span></li>)}
            </ul>
            <button type="button" className="btn-ghost" onClick={onClose}>Got it</button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
