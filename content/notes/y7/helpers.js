// Year 7 shared diagram helpers (window.Y7D). Built on window.D.
window.Y7D = (() => {
  const { svg, t, ln, dot, path, poly, defs, rightAngle, ticks, arc, INK, PEN } = window.D;
  const big = s => s.replace('class="dg"', 'class="dg big"');
  const r2 = v => Math.round(v * 1000) / 1000;
  const fmtN = v => { const s = String(r2(v)); return s.startsWith("-") ? "−" + s.slice(1) : s; };

  // Number line. o = {min, max, step, u (px per step), labels: "all" | [values], box: value | [values],
  // arrow: value (arrow pointing down at it), jumps: [[from, to, label]], marks: [[value, text]], minor: n (small ticks per step)}
  function nline(o, label) {
    const step = o.step || 1, n = Math.round((o.max - o.min) / step), u = o.u || Math.min(84, 480 / n), pad = 34;
    const W = n * u + pad * 2, top = o.jumps ? 56 : (o.arrow != null || o.box != null ? 50 : 20), y = top + 10;
    const X = v => pad + (v - o.min) / step * u;
    let s = defs + ln(pad - 20, y, W - pad + 20, y) + `<path d="M${W - pad + 26},${y} l-9,-5 l0,10 z" fill="${INK}"/><path d="M${pad - 26},${y} l9,-5 l0,10 z" fill="${INK}"/>`;
    const labs = o.labels === "all" || !o.labels ? null : o.labels.map(r2);
    for (let k = 0; k <= n; k++) {
      const v = r2(o.min + k * step), x = X(v);
      s += ln(x, y - 8, x, y + 8);
      if (o.minor) for (let j = 1; j < o.minor; j++) if (k < n) { const xm = x + u * j / o.minor; s += ln(xm, y - 4, xm, y + 4, { w: 1.4 }); }
      const boxes = o.box == null ? [] : [].concat(o.box).map(r2);
      if (boxes.includes(v)) s += `<rect x="${x - 20}" y="${y + 14}" width="40" height="26" fill="#fff" stroke="${INK}" stroke-width="1.8"/>`;
      else if (!labs || labs.includes(v)) s += t(x, y + 26, fmtN(v), { size: 14 });
    }
    if (o.arrow != null) { const x = X(o.arrow); s += ln(x, y - 44, x, y - 10, { w: 2.2, arrow: true }); }
    (o.marks || []).forEach(m => { s += dot(X(m[0]), y, { r: 4.5 }) + (m[1] ? t(X(m[0]), y - 18, m[1], { size: 14, b: true }) : ""); });
    (o.jumps || []).forEach(j => {
      const a = X(j[0]), b = X(j[1]), h = Math.min(40, Math.abs(b - a) * 0.5 + 10);
      s += path(`M${a},${y - 4} Q${(a + b) / 2},${y - 4 - h * 1.6} ${b},${y - 4}`, { c: PEN, w: 2, arrow: true });
      if (j[2]) s += t((a + b) / 2, y - 6 - h * 0.85, j[2], { size: 13, c: PEN, b: true });
    });
    return big(svg(W, y + 44, s, label, Math.min(W, 560)));
  }

  // Thermometer. o = {min, max, step (label every), reading}
  function thermo(o, label) {
    const n = (o.max - o.min), u = o.u || 14, x = 60, top = 20, H = n * u, Y = v => top + (o.max - v) * u;
    let s = `<rect x="${x - 8}" y="${top - 10}" width="16" height="${H + 20}" rx="8" fill="#fff" stroke="${INK}" stroke-width="2"/>`;
    s += `<circle cx="${x}" cy="${top + H + 22}" r="15" fill="${INK}"/>`;
    if (o.reading != null) s += `<rect x="${x - 4}" y="${Y(o.reading)}" width="8" height="${top + H + 12 - Y(o.reading)}" fill="${INK}"/>`;
    for (let v = o.min; v <= o.max; v++) {
      const lab = v % (o.step || 5) === 0;
      s += ln(x + 8, Y(v), x + (lab ? 20 : 14), Y(v), { w: lab ? 1.8 : 1.2 });
      if (lab) s += t(x + 26, Y(v), fmtN(v), { size: 13, a: "start" });
    }
    s += t(x + 54, top - 8, "°C", { size: 13 });
    return big(svg(130, top + H + 44, s, label, 130));
  }

  // Column method. o = {nums: ["417", "321"], op: "+", ans: "738", carry: "  1 " (aligned like the numbers, drawn small under the answer line)}
  // Numbers are lined up by their decimal points.
  function column(o, label) {
    const all = o.nums.concat(o.ans != null ? [o.ans] : [], o.carry ? [o.carry] : []);
    const parts = v => { const i = v.indexOf("."); return i < 0 ? [v, ""] : [v.slice(0, i), v.slice(i)]; };
    const mi = Math.max(...all.map(v => parts(v)[0].length)), mf = Math.max(...all.map(v => parts(v)[1].length));
    const cw = 24, x0 = 44, lh = 32, W = x0 + (mi + mf) * cw + 24;
    const row = (v, y, st) => { const [a, b] = parts(v); let r = ""; [...(a + b)].forEach((ch, k) => { if (ch !== " " && !(st.c && ch === ".")) r += t(x0 + (mi - a.length + k) * cw + cw / 2, y, ch, st); }); return r; };
    let s = "", y = 22;
    o.nums.forEach((v, i) => { s += row(v, y, { size: 20 }); if (i === o.nums.length - 1) s += t(x0 - 18, y, o.op || "+", { size: 20 }); y += lh; });
    const lineY = y - lh / 2 - 2; s += ln(x0 - 28, lineY, W - 10, lineY, { w: 2 });
    if (o.ans != null) { s += row(o.ans, y + 2, { size: 20, b: true }); }
    const line2 = y + lh / 2; s += ln(x0 - 28, line2, W - 10, line2, { w: 2 });
    if (o.carry) s += row(o.carry, line2 + 12, { size: 13, c: PEN, b: true });
    return big(svg(W, line2 + (o.carry ? 24 : 8), s, label, W));
  }

  // Short division ("bus stop"). o = {d: "4", n: "512", q: "128", carry: {1: "1", 2: "3"}} (carry digits by position in n)
  // q is lined up character by character with n (use a space where nothing is written).
  function busStop(o, label) {
    const cw = 26, dW = String(o.d).length * 12 + 18, x0 = 16 + dW, yq = 26, yn = 64;
    const xs = []; let x = x0; [...o.n].forEach(ch => { const w = ch === "." ? 12 : cw; xs.push(x + w / 2); x += w; });
    const W = x + 18;
    let s = t(x0 - 12, yn, o.d, { size: 21, a: "end" });
    s += path(`M${x0 - 4},${yn + 16} L${x0 - 4},${yn - 20} L${W - 8},${yn - 20}`, { w: 2.2 });
    [...o.n].forEach((ch, k) => { s += t(xs[k], yn, ch, { size: 21 }); if (o.carry && o.carry[k]) s += t(xs[k] - 9, yn - 9, o.carry[k], { size: 12, c: PEN, b: true, a: "end" }); });
    if (o.q) [...o.q].forEach((ch, k) => { if (ch !== " ") s += t(xs[k], yq, ch, { size: 21, b: true }); });
    return big(svg(W, 86, s, label, W));
  }

  // Function machine. steps: ["× −4", "+ 3"], input and output text ("?" or "" for a blank).
  function machine(steps, input, output, label) {
    const bw = 84, gap = 44, iw = 54, h = 50, y = 14;
    let x = 4, s = defs;
    const box = (txt, w, dashed) => { const r = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${dashed ? 0 : 8}" fill="${dashed ? "#fff" : "rgba(29,78,216,0.10)"}" stroke="${INK}" stroke-width="2"/>` + (txt ? t(x + w / 2, y + h / 2, txt, { size: 18, b: !dashed }) : ""); x += w; return r; };
    const arrow = () => { const r = ln(x + 4, y + h / 2, x + gap - 6, y + h / 2, { arrow: true }); x += gap; return r; };
    s += box(input, iw, true);
    steps.forEach(st => { s += arrow() + box(st, bw); });
    s += arrow() + box(output, iw, true);
    return big(svg(x + 4, h + 28, s, label, x + 4));
  }

  // Analogue clock. o = {h, m, hands: "both" | "hour" | "none", r}. clocks([o, o], label) draws several side by side, each with an optional cap.
  function clockBody(o, ox, r) {
    const cx = ox + r + 10, cy = r + 10, P = (rad, deg) => [cx + rad * Math.sin(deg * Math.PI / 180), cy - rad * Math.cos(deg * Math.PI / 180)];
    let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="${INK}" stroke-width="2.5"/>`;
    for (let k = 0; k < 60; k++) { const big5 = k % 5 === 0, [a, b] = P(r - (big5 ? 9 : 5), k * 6), [c, d] = P(r - 1.5, k * 6); s += ln(a, b, c, d, { w: big5 ? 2 : 1 }); }
    for (let k = 1; k <= 12; k++) { const [a, b] = P(r - 20, k * 30); s += t(a, b + 1, String(k), { size: Math.round(r / 4.6) }); }
    const hands = o.hands || "both";
    if (hands !== "none") {
      const [hx, hy] = P(r * 0.46, ((o.h % 12) + (hands === "hour" ? 0 : o.m / 60)) * 30); s += ln(cx, cy, hx, hy, { w: 5 });
      if (hands === "both") { const [mx, my] = P(r * 0.84, o.m * 6); s += ln(cx, cy, mx, my, { w: 2.6 }); }
    }
    s += dot(cx, cy, { r: 4 });
    if (o.cap) s += t(cx, 2 * r + 34, o.cap, { size: 15, b: true });
    return s;
  }
  function clock(o, label) { const r = o.r || 70, W = 2 * r + 20; return big(svg(W, W + (o.cap ? 30 : 0), clockBody(o, 0, r), label, W)); }
  function clocks(list, label) {
    const r = list[0].r || 64, w = 2 * r + 20, gap = 30, W = list.length * w + (list.length - 1) * gap, cap = list.some(o => o.cap);
    return big(svg(W, w + (cap ? 30 : 0), list.map((o, i) => clockBody(o, i * (w + gap), r)).join(""), label, W));
  }

  // Calendar for one month. o = {title, start (0 = Monday), days, circle: [dates], box: [dates]}
  function cal(o, label) {
    const cw = 40, rh = 30, x0 = 6, y0 = 34, names = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
    const rows = Math.ceil((o.start + o.days) / 7), W = x0 * 2 + cw * 7, H = y0 + rh * (rows + 1) + 6;
    let s = `<rect x="${x0}" y="4" width="${cw * 7}" height="${H - 8}" fill="#fff" stroke="${INK}" stroke-width="2"/>`;
    s += t(W / 2, 20, o.title, { size: 15, b: true }) + ln(x0, y0, x0 + cw * 7, y0, { w: 1.5 });
    names.forEach((n, i) => { s += t(x0 + cw * i + cw / 2, y0 + rh / 2, n, { size: 13, b: true }); });
    for (let d = 1; d <= o.days; d++) {
      const k = o.start + d - 1, x = x0 + (k % 7) * cw + cw / 2, y = y0 + rh * (Math.floor(k / 7) + 1) + rh / 2;
      if ((o.circle || []).includes(d)) s += `<circle cx="${x}" cy="${y}" r="13" fill="none" stroke="${INK}" stroke-width="2"/>`;
      if ((o.box || []).includes(d)) s += `<rect x="${x - 15}" y="${y - 12}" width="30" height="24" fill="none" stroke="${INK}" stroke-width="2"/>`;
      s += t(x, y, String(d), { size: 14 });
    }
    return big(svg(W, H, s, label, W));
  }

  // Measuring jug. o = {max, label (every), minor (every), level, unit}
  function jug(o, label) {
    const n = o.max / o.minor, u = o.u || Math.min(16, 260 / n), x = 40, w = 90, top = 18, H = n * u, Y = v => top + H - v / o.minor * u;
    let s = "";
    if (o.level != null) s += `<rect x="${x}" y="${Y(o.level)}" width="${w}" height="${top + H - Y(o.level)}" fill="rgba(29,78,216,0.16)"/>` + ln(x, Y(o.level), x + w, Y(o.level), { w: 1.5, c: PEN });
    s += path(`M${x},${top - 10} L${x},${top + H + 8} L${x + w},${top + H + 8} L${x + w},${top - 10}`, { w: 2.5 });
    s += path(`M${x + w},${top + 10} q22,0 22,22 l0,${Math.max(20, H * 0.45)} q0,22 -22,22`, { w: 2.5 });
    for (let k = 0; k <= n; k++) {
      const v = k * o.minor, lab = Math.abs(v / o.label - Math.round(v / o.label)) < 1e-9;
      if (v === 0) continue;
      s += ln(x, Y(v), x + (lab ? 22 : 12), Y(v), { w: lab ? 2 : 1.3 });
      if (lab) s += t(x - 6, Y(v), fmtN(v), { size: 12, a: "end" });
    }
    s += t(x + w / 2, top + H + 24, o.unit || "ml", { size: 13 });
    return big(svg(x + w + 32, top + H + 36, s, label, x + w + 32));
  }

  // Weighing scale dial. o = {max, label (every), minor (every), reading, unit}
  function dial(o, label) {
    const r = 118, cx = r + 14, cy = r + 14, a0 = -135, a1 = 135, A = v => a0 + (a1 - a0) * v / o.max, P = (rad, deg) => [cx + rad * Math.sin(deg * Math.PI / 180), cy - rad * Math.cos(deg * Math.PI / 180)];
    let s = `<circle cx="${cx}" cy="${cy}" r="${r + 8}" fill="#fff" stroke="${INK}" stroke-width="2.5"/>`;
    const n = Math.round(o.max / o.minor), mid = o.max / o.minor % 2 === 0;
    for (let k = 0; k <= n; k++) {
      const v = k * o.minor, lab = Math.abs(v / o.label - Math.round(v / o.label)) < 1e-9, half = !lab && Math.abs(v / (o.label / 2) - Math.round(v / (o.label / 2))) < 1e-9, [a, b] = P(r - (lab ? 16 : half ? 11 : 7), A(v)), [c, d] = P(r, A(v));
      s += ln(a, b, c, d, { w: lab ? 2.2 : 1.1 });
      if (lab) { const [e, f] = P(r - 34, A(v)); s += t(e, f, fmtN(v), { size: 15 }); }
    }
    if (o.reading != null) { const [a, b] = P(r - 3, A(o.reading)), [e, f] = P(18, A(o.reading) + 180); s += ln(e, f, a, b, { w: 2.4, c: PEN }); }
    s += dot(cx, cy, { r: 6 }) + t(cx, cy + 62, o.unit || "g", { size: 18, b: true });
    return big(svg(2 * cx, 2 * cy - 10, s, label, 2 * cx));
  }

  // Ruler / tape measure. o = {min (cm, default 0), max (cm), from, to (object ends in cm), u (px per cm)}
  function ruler(o, label) {
    const mn = o.min || 0, span = o.max - mn, u = o.u || Math.min(56, 470 / span), x0 = 20, top = o.to != null ? 40 : 8, W = x0 * 2 + span * u, X = v => x0 + (v - mn) * u;
    let s = `<rect x="${x0 - 10}" y="${top}" width="${span * u + 20}" height="44" fill="#fff" stroke="${INK}" stroke-width="2"/>`;
    for (let k = 0; k <= Math.round(span * 10); k++) { const x = X(mn + k / 10), cm = k % 10 === 0, half = k % 5 === 0; s += ln(x, top, x, top + (cm ? 16 : half ? 11 : 7), { w: cm ? 1.8 : 1 }); if (cm) s += t(x, top + 30, String(mn + k / 10), { size: 14 }); }
    s += t(W - x0 - 4, top + 38, "cm", { size: 10, a: "end" });
    if (o.to != null) { const f = o.from != null ? o.from : mn, xf = o.from != null ? X(f) : 2; s += `<rect x="${xf}" y="${top - 26}" width="${X(o.to) - xf}" height="18" rx="${o.from != null ? 4 : 0}" fill="rgba(29,78,216,0.16)" stroke="${INK}" stroke-width="2"/>` + (o.from != null ? ln(X(f), top - 8, X(f), top, { w: 1, dash: "3 3" }) : "") + ln(X(o.to), top - 8, X(o.to), top, { w: 1, dash: "3 3" }); }
    return big(svg(W, top + 52, s, label, W));
  }

  // Put several diagrams side by side in one SVG, each with an optional caption underneath.
  function side(list, caps, label, gap = 36) {
    const parts = list.map(g => { const m = g.match(/viewBox="(-?[\d.]+) (-?[\d.]+) ([\d.]+) ([\d.]+)"/); return { vx: +m[1], vy: +m[2], w: +m[3], h: +m[4], body: g.replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "") }; });
    const H = Math.max(...parts.map(p => p.h)), capH = caps ? 30 : 0; let x = 0, s = "";
    parts.forEach((p, i) => { s += `<svg x="${x}" y="${H - p.h}" width="${p.w}" height="${p.h}" viewBox="${p.vx} ${p.vy} ${p.w} ${p.h}" overflow="visible">${p.body}</svg>`; if (caps) s += t(x + p.w / 2, H + 16, caps[i], { size: 19, b: true }); x += p.w + gap; });
    const W = x - gap; return big(svg(W, H + capH, s, label, W));
  }

  // Polygon in grid units (y downwards). o = {pts, u, grid (true: squared background), gm (grid margin in units), fill,
  // labs: [text per side, side i joins pts[i] to pts[i+1]], ra: true (mark convex right angles) | [vertex indices],
  // ticks: [[side, n]], par: [[side, n]] (parallel arrows), holes: [{pts, labs, ra}], segs: [{a, b, dash, lab, dx, dy, c}],
  // vl: [vertex labels], dots: [[x, y, text]], maxw}
  function inside(p, pts) { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > p[1]) !== (yj > p[1]) && p[0] < (xj - xi) * (p[1] - yi) / (yj - yi) + xi) c = !c; } return c; }
  function parMark(a, b, c, d, k) {
    const L = Math.hypot(c - a, d - b), fl = (c - a) < -1e-6 || (Math.abs(c - a) < 1e-6 && d < b) ? -1 : 1, ux = fl * (c - a) / L, uy = fl * (d - b) / L, nx = -uy, ny = ux; let r = "";
    for (let j = 0; j < k; j++) { const cx = (a + c) / 2 + ux * (j * 8 - (k - 1) * 4 + 4), cy = (b + d) / 2 + uy * (j * 8 - (k - 1) * 4 + 4); r += path(`M${cx - 7 * ux + 6 * nx},${cy - 7 * uy + 6 * ny} L${cx},${cy} L${cx - 7 * ux - 6 * nx},${cy - 7 * uy - 6 * ny}`, { w: 2 }); }
    return r;
  }
  // Arc for the angle at V between rays to A and B (screen coords), with a label. Draws the angle under 180° unless reflex is true.
  function angArc(V, A, B, lab, r = 22, _in, reflex) {
    const ang = P => Math.atan2(-(P[1] - V[1]), P[0] - V[0]) * 180 / Math.PI;
    let a1 = ang(A), a2 = ang(B), d = ((a2 - a1) % 360 + 360) % 360;
    if ((d > 180) !== !!reflex) { [a1, a2] = [a2, a1]; d = 360 - d; }
    const mid = (a1 + d / 2) * Math.PI / 180, lr = r + (lab && lab.length > 3 ? 22 : 16);
    let out = "";
    if (Math.abs(d - 90) < 0.01 && !reflex) { const u1 = [Math.cos(a1 * Math.PI / 180), -Math.sin(a1 * Math.PI / 180)], u2 = [Math.cos(a2 * Math.PI / 180), -Math.sin(a2 * Math.PI / 180)]; out += rightAngle(V[0], V[1], u1, u2, 13); }
    else out += arc(V[0], V[1], r, a1, a2, { w: 1.6 });
    if (lab) out += t(V[0] + lr * Math.cos(mid), V[1] - lr * Math.sin(mid), lab, { size: 15 });
    return out;
  }
  // Rays from one point. o = {rays: [angles in degrees, anticlockwise from east], len, arcs: [[fromAngle, toAngle, label, r]] (anticlockwise from first to second), dots, pts: [[angle, "A"]] (letter at the end of a ray), ctr: "B"}
  function rays(o, label) {
    const L = o.len || 110, c = [L + 40, L + 30], E = a => [c[0] + L * Math.cos(a * Math.PI / 180), c[1] - L * Math.sin(a * Math.PI / 180)];
    let s = "";
    (o.arcs || []).forEach(([a1, a2, lab, r]) => { const rr = r || 28, d = ((a2 - a1) % 360 + 360) % 360, mid = (a1 + d / 2) * Math.PI / 180, lr = rr + (lab && lab.length > 3 ? 24 : 16);
      if (Math.abs(d - 90) < 0.01 && !lab) { s += rightAngle(c[0], c[1], [Math.cos(a1 * Math.PI / 180), -Math.sin(a1 * Math.PI / 180)], [Math.cos(a2 * Math.PI / 180), -Math.sin(a2 * Math.PI / 180)], 14); }
      else s += arc(c[0], c[1], rr, a1, a2, { w: 1.6 });
      if (lab) s += t(c[0] + lr * Math.cos(mid), c[1] - lr * Math.sin(mid), lab, { size: 15 }); });
    o.rays.forEach(a => { const [x, y] = E(a); s += ln(c[0], c[1], x, y, { w: 2.2 }); });
    (o.pts || []).forEach(([a, lab]) => { const [x, y] = E(a); s += t(x + 16 * Math.cos(a * Math.PI / 180), y - 16 * Math.sin(a * Math.PI / 180), lab, { size: 15, b: true }); });
    if (o.ctr) s += t(c[0] + (o.ctrd || [-14, 16])[0], c[1] + (o.ctrd || [-14, 16])[1], o.ctr, { size: 15, b: true });
    s += dot(c[0], c[1], { r: 2.5 });
    // Crop to what is drawn.
    const xs = [c[0] - 30, c[0] + 30], ys = [c[1] - 30, c[1] + 30]; o.rays.forEach(a => { const [x, y] = E(a); xs.push(x); ys.push(y); });
    if (o.crop) { xs.push(c[0] - L, c[0] + L); ys.push(c[1] - L); if (o.crop === "full") ys.push(c[1] + L); }
    const x0 = Math.min(...xs) - 24, x1 = Math.max(...xs) + 24, y0 = Math.min(...ys) - 24, y1 = Math.max(...ys) + 24;
    return big(`<svg class="dg" viewBox="${Math.round(x0)} ${Math.round(y0)} ${Math.round(x1 - x0)} ${Math.round(y1 - y0)}" style="max-width:${Math.round(x1 - x0)}px" role="img" aria-label="${label}">${s}</svg>`);
  }
  // Protractor with an angle drawn from the right-hand zero line. o = {deg, R, arm: false to hide the angle}
  function protractor(o, label) {
    const R = o.R || 170, cx = R + 46, cy = R + 20, P = (r, a) => [cx + r * Math.cos(a * Math.PI / 180), cy - r * Math.sin(a * Math.PI / 180)];
    let s = `<path d="M${cx - R},${cy} A${R},${R} 0 0 1 ${cx + R},${cy} Z" fill="rgba(29,78,216,0.06)" stroke="${INK}" stroke-width="2"/>`;
    for (let a = 0; a <= 180; a++) { const len = a % 10 === 0 ? 12 : a % 5 === 0 ? 8 : 4, [x1, y1] = P(R, a), [x2, y2] = P(R - len, a); s += ln(x1, y1, x2, y2, { w: a % 10 === 0 ? 1.4 : 0.8 }); }
    const rt = (x, y, a, str, size, c) => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="${size}" text-anchor="middle" dominant-baseline="middle" fill="${c}" transform="rotate(${90 - a} ${x.toFixed(1)} ${y.toFixed(1)})">${str}</text>`;
    for (let a = 0; a <= 180; a += 10) { const aa = a === 0 ? 3 : a === 180 ? 177 : a, [x, y] = P(R - 24, aa), [x2, y2] = P(R - 44, aa); if (a !== 180) s += rt(x, y, a, String(a), 13, INK); if (a !== 0) s += rt(x2, y2, a, String(180 - a), 11, PEN); }
    s += ln(cx - R, cy, cx + R, cy, { w: 1.4 }) + `<circle cx="${cx}" cy="${cy}" r="4" fill="none" stroke="${INK}" stroke-width="1.6"/>`;
    if (o.arm !== false) { const a = o.left ? 180 - o.deg : o.deg, [x, y] = P(R + 26, a); s += ln(cx, cy, o.left ? cx - R - 26 : cx + R + 26, cy, { w: 2.6 }) + ln(cx, cy, x, y, { w: 2.6 }); }
    return big(svg(2 * cx + 30, cy + 14, s, label, 2 * cx + 30));
  }

  function shp(o, label) {
    const all = o.pts.concat(...(o.holes || []).map(h => h.pts), (o.segs || []).flatMap(g => [g.a, g.b]), (o.dots || []).map(d => [d[0], d[1]]));
    const xs = all.map(p => p[0]), ys = all.map(p => p[1]), mnx = Math.min(...xs), mxx = Math.max(...xs), mny = Math.min(...ys), mxy = Math.max(...ys);
    const gm = o.grid ? (o.gm ?? 1) : 0, span = Math.max(mxx - mnx + 2 * gm, mxy - mny + 2 * gm), u = o.u || Math.min(o.grid ? 30 : 46, 240 / span), pad = o.pad ?? (o.grid && !o.labs ? 8 : 46);
    const X = x => pad + (x - mnx + gm) * u, Y = y => pad + (y - mny + gm) * u, S = p => [X(p[0]), Y(p[1])];
    const W = 2 * pad + (mxx - mnx + 2 * gm) * u, H = 2 * pad + (mxy - mny + 2 * gm) * u;
    let s = defs;
    if (o.grid) {
      for (let x = Math.floor(mnx - gm); x <= Math.ceil(mxx + gm); x++) s += ln(X(x), Y(mny - gm), X(x), Y(mxy + gm), { c: "#9fb3d9", w: 1 });
      for (let y = Math.floor(mny - gm); y <= Math.ceil(mxy + gm); y++) s += ln(X(mnx - gm), Y(y), X(mxx + gm), Y(y), { c: "#9fb3d9", w: 1 });
    }
    const sideLabs = (pts, labs, flip) => {
      let r = ""; (labs || []).forEach((lab, i) => {
        if (lab == null || lab === "") return; const P = pts[i], Q = pts[(i + 1) % pts.length], L = Math.hypot(Q[0] - P[0], Q[1] - P[1]);
        let n = [(Q[1] - P[1]) / L, -(Q[0] - P[0]) / L]; const m = [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2];
        if (inside([m[0] + n[0] * 0.05, m[1] + n[1] * 0.05], pts) !== !!flip) n = [-n[0], -n[1]];
        const a = n[0] > 0.45 ? "start" : n[0] < -0.45 ? "end" : "middle", off = a === "middle" ? 16 : 9, [mx, my] = S(m);
        r += t(mx + n[0] * off, my + n[1] * off, lab, { size: 17, a });
      }); return r;
    };
    const ras = (pts, which) => {
      let r = ""; const n = pts.length, area = pts.reduce((a, p, i) => a + p[0] * pts[(i + 1) % n][1] - pts[(i + 1) % n][0] * p[1], 0);
      pts.forEach((p, i) => {
        const A = pts[(i + n - 1) % n], B = pts[(i + 1) % n], d1 = [A[0] - p[0], A[1] - p[1]], d2 = [B[0] - p[0], B[1] - p[1]], L1 = Math.hypot(...d1), L2 = Math.hypot(...d2);
        const dotp = (d1[0] * d2[0] + d1[1] * d2[1]) / L1 / L2, cr = d1[0] * d2[1] - d1[1] * d2[0];
        const want = which === true ? Math.abs(dotp) < 1e-6 && cr * area < 0 : (which || []).includes(i);
        if (want) { const [x, y] = S(p); r += rightAngle(x, y, [d1[0] / L1, d1[1] / L1], [d2[0] / L2, d2[1] / L2], 11); }
      }); return r;
    };
    if (o.pts.length) s += poly(o.pts.map(S), { fill: o.fill || "rgba(29,78,216,0.10)", w: 2.4 });
    (o.holes || []).forEach(h => { s += poly(h.pts.map(S), { fill: "#fff", w: 2.4 }) + sideLabs(h.pts, h.labs, !h.out) + ras(h.pts, h.ra); });
    s += sideLabs(o.pts, o.labs) + ras(o.pts, o.ra);
    (o.ticks || []).forEach(([i, k]) => { const [a, b] = S(o.pts[i]), [c, d] = S(o.pts[(i + 1) % o.pts.length]); s += ticks(a, b, c, d, k); });
    (o.par || []).forEach(([i, k]) => { const [a, b] = S(o.pts[i]), [c, d] = S(o.pts[(i + 1) % o.pts.length]); s += parMark(a, b, c, d, k); });
    (o.segs || []).forEach(g => { const [a, b] = S(g.a), [c, d] = S(g.b); s += ln(a, b, c, d, { dash: g.dash ? "6 5" : null, w: g.w || 2, c: g.c }); if (g.lab) { const lx = (a + c) / 2 + (g.dx || 0), ly = (b + d) / 2 + (g.dy || 0), tw = g.lab.length * 8.6 + 6, an = g.a2 || "middle", rx = an === "start" ? lx - 3 : an === "end" ? lx - tw + 3 : lx - tw / 2; s += `<rect x="${rx}" y="${ly - 11}" width="${tw}" height="22" rx="4" fill="#fff" fill-opacity="0.85"/>` + t(lx, ly, g.lab, { size: 17, a: an }); } if (g.ra) { const L = Math.hypot(c - a, d - b); s += rightAngle(c, d, [(a - c) / L, (b - d) / L], g.ra, 10); } if (g.tick) s += ticks(a, b, c, d, g.tick); if (g.par) s += parMark(a, b, c, d, g.par); if (g.ends) s += dot(a, b, { r: 3.5 }) + dot(c, d, { r: 3.5 }); if (g.la) s += t(a + (g.lad || [-12, 0])[0], b + (g.lad || [-12, 0])[1], g.la, { size: 15, b: true }); if (g.lb) s += t(c + (g.lbd || [12, 0])[0], d + (g.lbd || [12, 0])[1], g.lb, { size: 15, b: true }); });
    (o.vl || []).forEach((lab, i) => { if (!lab) return; const [x, y] = S(o.pts[i]), [cx, cy] = S([(mnx + mxx) / 2, (mny + mxy) / 2]), side = Math.abs(x - cx) < 0.15 * (W - 2 * pad) ? 0 : x < cx ? -1 : 1, up = Math.abs(y - cy) < 0.15 * (H - 2 * pad) ? 0 : y < cy ? -1 : 1; const ov = (o.vlo || {})[i]; s += ov ? t(x + ov[0], y + ov[1], lab, { size: 15, b: true, a: "start" }) : t(x + side * 7, y + (up ? up * 13 : 0), lab, { size: 15, b: true, a: side < 0 ? "end" : side > 0 ? "start" : "middle" }); });
    (o.dots || []).forEach(([x, y, lab]) => { const [a, b] = S([x, y]); s += dot(a, b, { r: 4 }) + (lab ? t(a + 8, b - 12, lab, { size: 14, a: "start", b: true }) : ""); });
    (o.angs || []).forEach(([i, lab, rr]) => { const n = o.pts.length, V = S(o.pts[i]), A = S(o.pts[(i + n - 1) % n]), B2 = S(o.pts[(i + 1) % n]);
      let ar = 0; for (let k = 0; k < n; k++) { const p = o.pts[k], q = o.pts[(k + 1) % n]; ar += p[0] * q[1] - q[0] * p[1]; }
      const cr = (V[0] - A[0]) * (B2[1] - V[1]) - (V[1] - A[1]) * (B2[0] - V[0]);
      s += angArc(V, A, B2, lab, rr || 22, inside, cr * ar < 0); });
    if (o.extra) s += o.extra(S, u);
    return big(svg(W, H, s, label, o.maxw || W));
  }
  // Points of a regular polygon with n sides and circumradius r (units), centred at (cx, cy), one vertex at the top.
  const reg = (n, r = 3, cx = 0, cy = 0, rot = 0) => Array.from({ length: n }, (_, i) => { const a = (rot + 360 * i / n - 90) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });

  // Factor tree: split off the smallest prime at each step. Primes are circled.
  function ftree(n, label) {
    const sp = m => { for (let p = 2; p * p <= m; p++) if (m % p === 0) return p; return m; };
    let s = "", x = 60, y = 24, m = n, k = 0; const dy = 58, dx = 38;
    const node = (x, y, v, circ) => (circ ? `<circle cx="${x}" cy="${y}" r="17" fill="#fff" stroke="${INK}" stroke-width="2"/>` : "") + t(x, y, String(v), { size: 18, b: circ });
    s += node(x, y, m, sp(m) === m);
    while (sp(m) !== m) {
      const p = sp(m), q = m / p, ny = y + dy;
      s += ln(x - 6, y + 14, x - dx + 6, ny - 16, { w: 1.8 }) + ln(x + 6, y + 14, x + dx - 6, ny - 16, { w: 1.8 });
      s += node(x - dx, ny, p, true) + node(x + dx, ny, q, sp(q) === q);
      x += dx; y = ny; m = q; k++;
    }
    return big(svg(x + 50, y + 28, s, label, x + 50));
  }

  return { nline, thermo, column, busStop, machine, clock, clocks, cal, jug, dial, ruler, side, shp, reg, ftree, rays, protractor, angArc, big, fmtN };
})();
