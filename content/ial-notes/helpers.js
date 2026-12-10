// Diagram helpers for the IAL notes (content/ial-notes/<unit>/ch*.js). Built on window.D (content/diagrams.js).
// IALD.sketch: curves on plain axes, drawn to scale. IALD.tri: a labelled triangle. IALD.grid: a squared graph.
window.IALNOTES = window.IALNOTES || {};
window.IALD = (() => {
  const { svg, t, ln, dot, path, poly, arc, sector, pol, plot, rightAngle, INK, PEN } = window.D;
  const r2 = v => Math.round(v * 100) / 100;
  const FILL = "rgba(29,78,216,0.13)";

  // o: { x: [a, b], y: [c, d], W, H, pad,
  //      xt: [[value, label]], yt: [[value, label]]   tick labels (label defaults to the value),
  //      curves: [{ f, a, b, c, w, dash, lab: [x, y, text, opts] }], para: [{ x: fx, y: fy, t0, t1 }] (parametric),
  //      lines: [[x1, y1, x2, y2, { c, w, dash }]], asy: { x: [..], y: [..] } dashed asymptotes,
  //      shade: [{ top: f, bot: f, a, b }] or [{ pts: [[x, y]...] }], pts: [[x, y, label, dx, dy]], text: [[x, y, s, opts]],
  //      xl, yl axis letters (default x and y) }
  function sketch(o, alt) {
    const W = o.W || 320, H = o.H || 240, pad = o.pad ?? 22;
    const [a, b] = o.x, [c, d] = o.y;
    const X = x => pad + (x - a) * (W - 2 * pad) / (b - a), Y = y => H - pad - (y - c) * (H - 2 * pad) / (d - c);
    const cy = v => Math.max(c - (d - c) * 0.02, Math.min(d + (d - c) * 0.02, v));
    let s = "";
    (o.shade || []).forEach(S => {
      let pts = S.pts;
      if (!pts) {
        pts = [];
        for (let i = 0; i <= 80; i++) { const x = S.a + (S.b - S.a) * i / 80; pts.push([x, cy(S.top(x))]); }
        for (let i = 80; i >= 0; i--) { const x = S.a + (S.b - S.a) * i / 80; pts.push([x, cy(S.bot(x))]); }
      }
      s += poly(pts.map(p => [X(p[0]), Y(p[1])]), { fill: S.fill || FILL, c: "none", w: 0 });
    });
    // Axes through the origin where it is on the picture, otherwise along the edges.
    const ax = c <= 0 && d >= 0 ? Y(0) : Y(c), ay = a <= 0 && b >= 0 ? X(0) : X(a);
    if (o.axes !== false) {
      s += ln(6, ax, W - 8, ax, { arrow: true, w: 1.6 }) + ln(ay, H - 4, ay, 8, { arrow: true, w: 1.6 });
      s += t(W - 6, ax + 14, o.xl || "x", { size: 14, a: "end" }) + t(ay + 9, 12, o.yl || "y", { size: 14, a: "start" });
      if (o.origin !== false && a <= 0 && b >= 0 && c <= 0 && d >= 0) s += t(ay - 7, ax + 12, "O", { size: 12, a: "end" });
    }
    (o.xt || []).forEach(([v, l]) => { s += ln(X(v), ax - 4, X(v), ax + 4, { w: 1.4 }) + t(X(v), ax + 15, l ?? String(v), { size: 12 }); });
    (o.yt || []).forEach(([v, l]) => { s += ln(ay - 4, Y(v), ay + 4, Y(v), { w: 1.4 }) + t(ay - 8, Y(v), l ?? String(v), { size: 12, a: "end" }); });
    const A = o.asy || {};
    (A.x || []).forEach(v => { s += ln(X(v), 8, X(v), H - 6, { dash: "6 5", w: 1.4 }); });
    (A.y || []).forEach(v => { s += ln(6, Y(v), W - 8, Y(v), { dash: "6 5", w: 1.4 }); });
    (o.lines || []).forEach(([x1, y1, x2, y2, st = {}]) => { s += ln(X(x1), Y(y1), X(x2), Y(y2), { c: st.c || INK, w: st.w || 2, dash: st.dash }); });
    const draw = (pt, st) => {
      let dd = "", first = true, prev = null;
      pt.forEach(([x, y]) => {
        if (!isFinite(y) || y < c - (d - c) * 0.05 || y > d + (d - c) * 0.05) { first = true; prev = null; return; }
        const P = [X(x), Y(y)];
        if (prev && Math.abs(P[1] - prev[1]) > H * 0.8) first = true;
        dd += (first ? "M" : "L") + r2(P[0]) + "," + r2(P[1]); first = false; prev = P;
      });
      return path(dd, { c: st.c || PEN, w: st.w || 2.6, dash: st.dash });
    };
    (o.curves || []).forEach(C => {
      const lo = C.a ?? a, hi = C.b ?? b, n = C.n || 240, pt = [];
      for (let i = 0; i <= n; i++) { const x = lo + (hi - lo) * i / n; pt.push([x, C.f(x)]); }
      s += draw(pt, C);
      if (C.lab) s += t(X(C.lab[0]), Y(C.lab[1]), C.lab[2], { size: 13, c: C.c || PEN, b: true, a: "start", ...(C.lab[3] || {}) });
    });
    (o.para || []).forEach(C => {
      const pt = []; for (let i = 0; i <= 200; i++) { const u = C.t0 + (C.t1 - C.t0) * i / 200; pt.push([C.x(u), C.y(u)]); }
      s += draw(pt, C);
    });
    (o.pts || []).forEach(([x, y, l, dx = 7, dy = -11, st = {}]) => {
      s += dot(X(x), Y(y), { r: 3.5, open: st.open });
      if (l) s += t(X(x) + dx, Y(y) + dy, l, { size: 13, a: st.a || (dx < 0 ? "end" : dx === 0 ? "middle" : "start") });
    });
    (o.text || []).forEach(([x, y, l, st = {}]) => { s += t(X(x), Y(y), l, { size: 13, ...st }); });
    return svg(W, H, s, alt, o.max || W);
  }

  // A triangle. P: three [x, y] corners in pixels. o: { v: ["A","B","C"], s: [AB, BC, CA labels], ang: [at A, at B, at C], right: index, W, H }
  function tri(P, o, alt) {
    const W = o.W || 300, H = o.H || 220, g = [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3];
    const out = (p, k) => { const dx = p[0] - g[0], dy = p[1] - g[1], L = Math.hypot(dx, dy) || 1; return [p[0] + dx / L * k, p[1] + dy / L * k]; };
    let s = poly(P, { fill: o.fill || "none", w: 2.2 });
    (o.v || []).forEach((l, i) => { if (l) s += t(...out(P[i], 15), l, { size: 15, b: true }); });
    (o.s || []).forEach((l, i) => {
      if (!l) return;
      const A = P[i], B = P[(i + 1) % 3], m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
      let nx = -(B[1] - A[1]), ny = B[0] - A[0]; const L = Math.hypot(nx, ny);
      nx /= L; ny /= L; if ((m[0] - g[0]) * nx + (m[1] - g[1]) * ny < 0) { nx = -nx; ny = -ny; }
      s += t(m[0] + nx * 16, m[1] + ny * 16, l, { size: 14, c: o.sc && o.sc[i] ? PEN : INK, b: !!(o.sc && o.sc[i]) });
    });
    (o.ang || []).forEach((l, i) => {
      if (!l) return;
      const A = P[i], B = P[(i + 1) % 3], C = P[(i + 2) % 3];
      const a1 = Math.atan2(-(B[1] - A[1]), B[0] - A[0]) * 180 / Math.PI, a2 = Math.atan2(-(C[1] - A[1]), C[0] - A[0]) * 180 / Math.PI;
      let st = a1, en = a2; if (((en - st) % 360 + 360) % 360 > 180) { st = a2; en = a1; }
      const r = o.ar || 24;
      s += arc(A[0], A[1], r, st, en, { w: 1.5, c: o.ac && o.ac[i] ? PEN : INK });
      const mid = st + ((((en - st) % 360) + 360) % 360) / 2;
      s += t(...pol(A[0], A[1], r + 16, mid), l, { size: 13, c: o.ac && o.ac[i] ? PEN : INK, b: !!(o.ac && o.ac[i]) });
    });
    if (o.right != null) {
      const i = o.right, A = P[i], B = P[(i + 1) % 3], C = P[(i + 2) % 3];
      const u = [(B[0] - A[0]) / Math.hypot(B[0] - A[0], B[1] - A[1]), (B[1] - A[1]) / Math.hypot(B[0] - A[0], B[1] - A[1])];
      const v = [(C[0] - A[0]) / Math.hypot(C[0] - A[0], C[1] - A[1]), (C[1] - A[1]) / Math.hypot(C[0] - A[0], C[1] - A[1])];
      s += rightAngle(A[0], A[1], u, v, 12);
    }
    return svg(W, H, s + (o.extra || ""), alt, W);
  }

  // Squared graph paper with numbered axes: D.plot, drawn large.
  const grid = (g, draw, alt) => plot({ xmin: g.x0, xmax: g.x1, ymin: g.y0, ymax: g.y1, u: g.u || 26, xstep: g.xs || 1, ystep: g.ys || 1 }, draw, alt).replace('class="dg"', 'class="dg big"');

  // Notes for one chapter of a unit.
  // A section's tries (Your turn questions) go in one after each worked example, in order; any left over go before the last tip.
  const chapter = (unit, C) => {
    C.secs.forEach(S => {
      if (!S.tries) return;
      const T = S.tries.slice(), out = [];
      S.notes.forEach(b => { out.push(b); if (b.ex && T.length) { const x = T.shift(); if (x) out.push({ try: x }); } });
      if (T.length) { const at = out.length && out[out.length - 1].tip ? out.length - 1 : out.length; out.splice(at, 0, ...T.filter(Boolean).map(x => ({ try: x }))); }
      S.notes = out;
    });
    const L = (window.IALNOTES[unit] = window.IALNOTES[unit] || []); L[C.n - 1] = C;
  };

  return { sketch, tri, grid, chapter, FILL, svg, t, ln, dot, path, poly, arc, sector, pol, rightAngle, INK, PEN };
})();
