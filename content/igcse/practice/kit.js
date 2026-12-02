// Shared helpers for IGCSE practice topics (window.IGK). Load after practice.js and before the topic files.
window.IGK = (() => {
  const P = window.PR;
  const { ri, pick, show, gcd } = P;
  const tryQ = f => { for (let i = 0; i < 800; i++) { const q = f(); if (q) return q; } };
  const r2 = v => Math.round(v * 100) / 100, r6 = v => Math.round(v * 1e6) / 1e6;
  const red = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1; return [n / g, d / g]; };
  const unitTxt = u => !u ? "" : u === "°" ? "°" : " " + u;
  // Answer fields. Each has t (what a student would type) for the tests.
  const num = (v, o = {}) => ({ kind: "num", ans: r6(v), t: String(r6(v)), show: show(r6(v)) + unitTxt(o.unit), ...o });
  const dp = (v, d, o = {}) => { const A = Math.round(v * 10 ** d) / 10 ** d; return { kind: "num", ans: A, dp: d, t: A.toFixed(d), show: A.toFixed(d) + unitTxt(o.unit), ...o }; };
  const money = (v, o = {}) => ({ kind: "num", ans: r2(v), t: r2(v).toFixed(2), show: "£" + r2(v).toFixed(2).replace(/\.00$/, ""), ...o });
  const frac = (n, d, o = {}) => { const [a, b] = red(n, d); return { kind: "frac", ans: [a, b], t: b === 1 ? String(a) : o.mixed && a > b ? `${Math.floor(a / b)} ${a % b}/${b}` : `${a}/${b}`, show: P.fr(a, b, o.mixed), ...o }; };
  // Safe rounding: the value is not close to a rounding boundary at d decimal places.
  const safe = (v, d = 1) => { const f = Math.abs(v * 10 ** d) % 1; return Math.abs(f - 0.5) > 0.03; };
  // A part with one answer box.
  const part = (label, q, field, marks, hint, extra = {}) => ({ label, q, steps: [{ ask: "", ...field, marks, hint, ...extra }] });
  // A "show that" part: worked on paper and ticked from the mark scheme.
  const showPart = (label, q, marks) => ({ label, q, steps: [{ ask: "", kind: "none", show: "", marks }] });
  const NAMES = ["Amir", "Bella", "Chen", "Dana", "Ethan", "Farah", "Gita", "Hassan", "Isla", "Jamal", "Kofi", "Lena", "Maya", "Nikhil", "Omar", "Priya", "Ravi", "Sofia", "Tariq", "Yusuf", "Zara", "Leo", "Aisha", "Ben"];
  const name = () => pick(NAMES);
  const names = n => P.shuffle([...NAMES]).slice(0, n);
  return { tryQ, r2, r6, red, num, dp, money, frac, safe, part, showPart, name, names, unitTxt };
})();
