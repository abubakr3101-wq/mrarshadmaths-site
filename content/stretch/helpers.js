// Diagram helpers for the Year 8 Accelerated stretch and challenge sheets (window.SD). Built on window.D.
// Shapes are drawn to scale from real coordinates (in units, y up), so they match their labels.
window.SD = (() => {
  const { svg, t, ln, poly, rightAngle, arc, ticks } = window.D;
  const big = s => s.replace('class="dg"', 'class="dg big"');
  const unit = (a, b) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; };

  // One polygon, already in screen pixels. o:
  //   sides: [label for edge i → i+1]   verts: [vertex names]   angles: { i: "label" } (arc in the corner)
  //   right: [vertex indexes]           ticks: { i: n } (n marks on edge i)   fill, dash
  function body(P, o) {
    const n = P.length;
    const cx = P.reduce((a, p) => a + p[0], 0) / n, cy = P.reduce((a, p) => a + p[1], 0) / n;
    let s = n === 2 ? ln(P[0][0], P[0][1], P[1][0], P[1][1], { w: 2.2, dash: o.dash }) : poly(P, { fill: o.fill || "none", w: 2.2, dash: o.dash });
    (o.sides || []).forEach((lab, i) => {
      if (!lab) return;
      const a = P[i], b = P[(i + 1) % n], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
      let nx = -(b[1] - a[1]), ny = b[0] - a[0]; const L = Math.hypot(nx, ny); nx /= L; ny /= L;
      if ((mx - cx) * nx + (my - cy) * ny < 0) { nx = -nx; ny = -ny; }
      const off = 13 + Math.abs(nx) * lab.length * 3.7;
      s += t(mx + nx * off, my + ny * (off + 1), lab, { size: 15 });
    });
    (o.verts || []).forEach((lab, i) => {
      if (!lab) return;
      const [x, y] = P[i], dx = x - cx, dy = y - cy, L = Math.hypot(dx, dy) || 1;
      s += t(x + dx / L * 17, y + dy / L * 17, lab, { size: 15, b: true });
    });
    (o.right || []).forEach(i => { const v = P[i]; s += rightAngle(v[0], v[1], unit(v, P[(i + 1) % n]), unit(v, P[(i - 1 + n) % n]), 13); });
    Object.entries(o.angles || {}).forEach(([i, lab]) => {
      i = +i; const v = P[i], u1 = unit(v, P[(i + 1) % n]), u2 = unit(v, P[(i - 1 + n) % n]);
      let from = Math.atan2(-u1[1], u1[0]) * 180 / Math.PI, to = Math.atan2(-u2[1], u2[0]) * 180 / Math.PI;
      if (((to - from) % 360 + 360) % 360 > 180) [from, to] = [to, from];
      const span = ((to - from) % 360 + 360) % 360, r = o.arcR || (span < 40 ? 34 : 22);
      s += arc(v[0], v[1], r, from, to, { w: 1.6 });
      const bx = u1[0] + u2[0], by = u1[1] + u2[1], L = Math.hypot(bx, by) || 1, d = r + 10 + lab.length * 2.6;
      s += t(v[0] + bx / L * d, v[1] + by / L * d, lab, { size: 14 });
    });
    Object.entries(o.ticks || {}).forEach(([i, m]) => { const a = P[+i], b = P[(+i + 1) % n]; s += ticks(a[0], a[1], b[0], b[1], m); });
    return s;
  }

  // shapes: [[pts, o], ...] drawn on one canvas, to one scale. g: { scale (px per unit), pad, maxw, extra(X, Y) }
  function fig(shapes, g, label) {
    const k = g.scale || 30, pad = g.pad || 40, all = shapes.flatMap(s => s[0]).concat(g.also || []);
    const x0 = Math.min(...all.map(p => p[0])), y1 = Math.max(...all.map(p => p[1]));
    const X = x => pad + (x - x0) * k, Y = y => pad + (y1 - y) * k;
    const W = (Math.max(...all.map(p => p[0])) - x0) * k + 2 * pad, H = (y1 - Math.min(...all.map(p => p[1]))) * k + 2 * pad;
    let s = shapes.map(([pts, o]) => body(pts.map(p => [X(p[0]), Y(p[1])]), o || {})).join("");
    if (g.extra) s += g.extra(X, Y);
    const out = svg(W, H, s, label, g.maxw || Math.min(W, 440));
    // Small, narrow diagrams stay their own size (the "big" class stretches a diagram to the column width).
    return W >= 220 && W >= H * 0.8 ? big(out) : out;
  }
  const shape = (pts, o, label) => fig([[pts, o]], o, label);

  // Triangle from three side lengths a = BC, b = CA, c = AB (drawn to scale). Returns points [A, B, C] with B at the origin.
  function triSSS(a, b, c) {
    const Cx = a, Ax = (a * a + c * c - b * b) / (2 * a), Ay = Math.sqrt(Math.max(0, c * c - Ax * Ax));
    return [[Ax, Ay], [0, 0], [Cx, 0]];
  }
  // Triangle from two sides and the angle between them, at B: BA = c, BC = a, angle B (degrees).
  function triSAS(c, B, a) {
    const r = B * Math.PI / 180;
    return [[c * Math.cos(r), c * Math.sin(r)], [0, 0], [a, 0]];
  }
  return { fig, shape, triSSS, triSAS, big };
})();
