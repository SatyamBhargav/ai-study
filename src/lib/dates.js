// Small date helpers. Dates are stored as local YYYY-MM-DD keys, as in the original tracker.

const pad = (n) => String(n).padStart(2, '0');

export const dayKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

export const parseKey = (k) => {
  const [y, m, d] = k.split('-').map(Number);
  return new Date(y, m - 1, d);
};

export const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

export const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

// Weeks start on Monday.
export const weekStart = (d) => addDays(startOfDay(d), -((d.getDay() + 6) % 7));

export const fmtHours = (h) => String(Math.round(h * 100) / 100);

export const fmtDate = (d, opts = { day: 'numeric', month: 'short' }) => d.toLocaleDateString('en-IN', opts);
