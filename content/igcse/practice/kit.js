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
  // A coordinate grid with curves, for graph questions.
  // o.x / o.y = [min, max, minor step, label every n minor steps]; o.curves = [{ f, from, to } | { pts: [[x, y], ...] }];
  // o.dots = [[x, y, label]]; o.xl / o.yl = axis titles; axes go through 0 when 0 is in range, else along the edges.
  const plot = o => {
    const [x0, x1, xs, xe = 1] = o.x, [y0, y1, ys, ye = 1] = o.y, W = o.w || 380, H = o.h || 320, L = 46, R = 16, T = 16, B = 38;
    const X = x => L + (x - x0) / (x1 - x0) * (W - L - R), Y = y => H - B - (y - y0) / (y1 - y0) * (H - T - B), f2 = v => v.toFixed(1);
    const ax = x0 <= 0 && 0 <= x1 ? 0 : x0, ay = y0 <= 0 && 0 <= y1 ? 0 : y0, lab = v => P.show(Math.round(v * 1e6) / 1e6).replace("-", "−");
    let s = "";
    const nx = Math.round((x1 - x0) / xs), ny = Math.round((y1 - y0) / ys);
    for (let i = 0; i <= nx; i++) { const x = x0 + i * xs, maj = Math.round((x - x0) / xs) % xe === 0; s += `<line x1="${f2(X(x))}" y1="${f2(Y(y0))}" x2="${f2(X(x))}" y2="${f2(Y(y1))}" stroke="currentColor" stroke-opacity="${maj ? 0.28 : 0.12}" stroke-width="1"/>`;
      if (maj && Math.abs(x - ax) > 1e-9) s += `<text x="${f2(X(x))}" y="${f2(Y(ay) + 15)}" text-anchor="middle" font-size="12">${lab(x)}</text>`; }
    for (let j = 0; j <= ny; j++) { const y = y0 + j * ys, maj = Math.round((y - y0) / ys) % ye === 0; s += `<line x1="${f2(X(x0))}" y1="${f2(Y(y))}" x2="${f2(X(x1))}" y2="${f2(Y(y))}" stroke="currentColor" stroke-opacity="${maj ? 0.28 : 0.12}" stroke-width="1"/>`;
      if (maj && Math.abs(y - ay) > 1e-9) s += `<text x="${f2(X(ax) - 6)}" y="${f2(Y(y) + 4)}" text-anchor="end" font-size="12">${lab(y)}</text>`; }
    if (ax === 0 && ay === 0) s += `<text x="${f2(X(0) - 6)}" y="${f2(Y(0) + 15)}" text-anchor="end" font-size="12">0</text>`;
    else { if (Math.abs(ax - x0) < 1e-9) s += `<text x="${f2(X(x0))}" y="${f2(Y(ay) + 15)}" text-anchor="middle" font-size="12">${lab(x0)}</text>`; if (Math.abs(ay - y0) < 1e-9 && ax !== x0) s += `<text x="${f2(X(ax) - 6)}" y="${f2(Y(y0) + 4)}" text-anchor="end" font-size="12">${lab(y0)}</text>`; }
    s += `<line x1="${f2(X(x0))}" y1="${f2(Y(ay))}" x2="${f2(X(x1))}" y2="${f2(Y(ay))}" stroke="currentColor" stroke-width="1.6"/><line x1="${f2(X(ax))}" y1="${f2(Y(y0))}" x2="${f2(X(ax))}" y2="${f2(Y(y1))}" stroke="currentColor" stroke-width="1.6"/>`;
    s += `<text x="${f2(X(x1))}" y="${f2(Y(ay) + 30)}" text-anchor="end" font-size="13">${o.xl || "x"}</text><text x="${f2(X(ax) + 6)}" y="${f2(T + 2)}" font-size="13">${o.yl || "y"}</text>`;
    (o.curves || []).forEach(c => {
      let d = "";
      if (c.pts) d = c.pts.map((p, i) => `${i ? "L" : "M"}${f2(X(p[0]))} ${f2(Y(p[1]))}`).join(" ");
      else { const a = c.from != null ? c.from : x0, b = c.to != null ? c.to : x1, n = 240; let pen = false;
        for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n, y = c.f(x); if (!isFinite(y) || y < y0 - 1e-9 || y > y1 + 1e-9) { pen = false; continue; } d += `${pen ? "L" : "M"}${f2(X(x))} ${f2(Y(y))} `; pen = true; } }
      s += `<path d="${d}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"${c.dashed ? ' stroke-dasharray="6 5"' : ""}/>`;
    });
    (o.texts || []).forEach(([x, y, t]) => { s += `<text x="${f2(X(x))}" y="${f2(Y(y) + 5)}" text-anchor="middle" font-size="15" font-weight="700">${t}</text>`; });
    (o.dots || []).forEach(([x, y, t]) => { s += `<circle cx="${f2(X(x))}" cy="${f2(Y(y))}" r="3.5" fill="currentColor"/>`; if (t) s += `<text x="${f2(X(x) + 7)}" y="${f2(Y(y) - 7)}" font-size="13">${t}</text>`; });
    return `<svg class="dg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.label || "Graph"}" style="max-width:${W}px">${s}</svg>`;
  };
  return { tryQ, r2, r6, red, num, dp, money, frac, safe, part, showPart, name, names, unitTxt, plot };
})();
