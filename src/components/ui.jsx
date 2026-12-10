import { useEffect, useRef, useState } from 'react';

// Counts smoothly from the previous value to the new one.
export function AnimatedNumber({ value, decimals = 0, duration = 600 }) {
  const [shown, setShown] = useState(value);
  const from = useRef(value);

  useEffect(() => {
    const start = performance.now();
    const a = from.current;
    const b = value;
    if (a === b) return undefined;
    let raf;
    const step = (t) => {
      const k = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - k, 3);
      setShown(a + (b - a) * eased);
      if (k < 1) raf = requestAnimationFrame(step);
      else from.current = b;
    };
    raf = requestAnimationFrame(step);
    return () => { cancelAnimationFrame(raf); from.current = b; };
  }, [value, duration]);

  const f = Math.pow(10, decimals);
  return <>{String(Math.round(shown * f) / f)}</>;
}

export function ProgressBar({ pct, size = 6, className = '' }) {
  return (
    <div className={`bar ${className}`} style={{ height: size }} role="presentation">
      <div className="bar-fill" style={{ width: `${Math.max(0, Math.min(100, pct))}%`, height: size }} />
    </div>
  );
}

export function LevelTag({ lv }) {
  const name = { C: 'Core', I: 'Important', O: 'Optional' }[lv];
  return <span className={`tag tag-${lv}`}>{name}</span>;
}
