import confetti from 'canvas-confetti';

const reduced = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

// A small burst from an element, used when a topic is ticked off.
export function burstFrom(el, color) {
  if (reduced()) return;
  const r = el?.getBoundingClientRect?.();
  const origin = r
    ? { x: (r.left + r.width / 2) / window.innerWidth, y: (r.top + r.height / 2) / window.innerHeight }
    : { x: 0.5, y: 0.5 };
  confetti({
    particleCount: 28, spread: 55, startVelocity: 22, gravity: 0.9, ticks: 120, scalar: 0.7,
    origin, colors: [color, '#ECEEF2', '#F5B544', '#7DD3A8'],
  });
}

// The big one: phase cleared, level up, weekly goal met.
export function bigCelebration(color) {
  if (reduced()) return;
  const colors = [color, '#F5B544', '#7DD3A8', '#ECEEF2', '#FF8FA3'];
  const end = Date.now() + 900;
  (function frame() {
    confetti({ particleCount: 6, angle: 60, spread: 60, origin: { x: 0, y: 0.75 }, colors });
    confetti({ particleCount: 6, angle: 120, spread: 60, origin: { x: 1, y: 0.75 }, colors });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
  confetti({ particleCount: 90, spread: 100, startVelocity: 38, origin: { y: 0.45 }, colors });
}
