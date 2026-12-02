// Diagrams for IGCSE geometry practice (window.IGGEO). Every diagram is an inline SVG that fits its box.
// Diagrams are drawn to look right, but like exam diagrams they are "not drawn accurately".
window.IGGEO = (() => {
  const f = v => Math.round(v * 10) / 10;
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  // Fit a set of points into a W×H box (y up in maths, down in SVG).
  function fit(pts, W, H, pad) {
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const s = Math.min((W - 2 * pad) / (x1 - x0 || 1), (H - 2 * pad) / (y1 - y0 || 1));
    const ox = (W - s * (x1 - x0)) / 2, oy = (H - s * (y1 - y0)) / 2;
    return p => [ox + (p[0] - x0) * s, H - (oy + (p[1] - y0) * s)];
  }
  const txt = (p, t, anchor = "middle", size = 15) => `<text x="${f(p[0])}" y="${f(p[1] + 5)}" text-anchor="${anchor}" font-size="${size}">${esc(t)}</text>`;
  const unit = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [dx / l, dy / l]; };
  const add = (p, v, k) => [p[0] + v[0] * k, p[1] + v[1] * k];
  // Polygon diagram. P: { A: [x, y], ... } in maths units. opts:
  //   order: ["A","B","C"] (the outline), extra: [["A","D"], ...] (more lines, e.g. a diagonal or height)
  //   arrows: [["O","A"]] (vector arrowheads), sides: { AB: "8 cm" }, angles: { A: "40°" }, right: ["B"], hide: ["D"] (vertex letters not shown), dashed: [["A","D"]]
  function poly(P, o = {}) {
    const W = o.w || 320, H = o.h || 230, pad = o.pad || 34;
    const names = Object.keys(P), T = fit(names.map(n => P[n]), W, H, pad), Q = {};
    names.forEach(n => Q[n] = T(P[n]));
    const order = o.order || names, cen = order.reduce((c, n) => [c[0] + Q[n][0] / order.length, c[1] + Q[n][1] / order.length], [0, 0]);
    let s = `<path d="M${order.map(n => f(Q[n][0]) + " " + f(Q[n][1])).join(" L")} Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>`;
    (o.extra || []).forEach(([a, b]) => s += `<line x1="${f(Q[a][0])}" y1="${f(Q[a][1])}" x2="${f(Q[b][0])}" y2="${f(Q[b][1])}" stroke="currentColor" stroke-width="2"/>`);
    (o.dashed || []).forEach(([a, b]) => s += `<line x1="${f(Q[a][0])}" y1="${f(Q[a][1])}" x2="${f(Q[b][0])}" y2="${f(Q[b][1])}" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 5"/>`);
    // Arrowheads at the middle of a side, pointing from the first point to the second (vectors).
    (o.arrows || []).forEach(([a, b]) => { const m = [(Q[a][0] + Q[b][0]) / 2, (Q[a][1] + Q[b][1]) / 2], u = unit(Q[a], Q[b]), n = [-u[1], u[0]], tip = add(m, u, 6);
      s += `<path d="M${f(tip[0] - u[0] * 11 + n[0] * 6)} ${f(tip[1] - u[1] * 11 + n[1] * 6)} L${f(tip[0])} ${f(tip[1])} L${f(tip[0] - u[0] * 11 - n[0] * 6)} ${f(tip[1] - u[1] * 11 - n[1] * 6)}" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>`; });
    // Neighbours of each vertex along all drawn lines (for angle marks).
    const nb = n => { const out = []; const segs = order.map((m, i) => [m, order[(i + 1) % order.length]]).concat(o.extra || []); segs.forEach(([a, b]) => { if (a === n) out.push(b); if (b === n) out.push(a); }); return out; };
    (o.right || []).forEach(n => {
      const [a, b] = o.rightAt && o.rightAt[n] ? o.rightAt[n] : nb(n), u = unit(Q[n], Q[a]), v = unit(Q[n], Q[b]), k = 13;
      const p1 = add(Q[n], u, k), p2 = add(p1, v, k), p3 = add(Q[n], v, k);
      s += `<path d="M${f(p1[0])} ${f(p1[1])} L${f(p2[0])} ${f(p2[1])} L${f(p3[0])} ${f(p3[1])}" fill="none" stroke="currentColor" stroke-width="1.5"/>`;
    });
    Object.entries(o.angles || {}).forEach(([key, lab]) => {
      // key "A" (between its two outline neighbours) or "BAC" (vertex in the middle).
      const n = key.length === 3 ? key[1] : key, [a, b] = key.length === 3 ? [key[0], key[2]] : nb(n);
      const u = unit(Q[n], Q[a]), v = unit(Q[n], Q[b]), r = 22, p1 = add(Q[n], u, r), p2 = add(Q[n], v, r);
      const cross = u[0] * v[1] - u[1] * v[0];
      s += `<path d="M${f(p1[0])} ${f(p1[1])} A${r} ${r} 0 0 ${cross > 0 ? 1 : 0} ${f(p2[0])} ${f(p2[1])}" fill="none" stroke="currentColor" stroke-width="1.5"/>`;
      const bis = unit([0, 0], [u[0] + v[0], u[1] + v[1]]);
      s += txt(add(Q[n], bis, r + 16), lab, "middle", 14);
    });
    Object.entries(o.sides || {}).forEach(([key, lab]) => {
      const a = Q[key[0]], b = Q[key[1]], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      let nrm = [-(b[1] - a[1]), b[0] - a[0]]; const l = Math.hypot(...nrm) || 1; nrm = [nrm[0] / l, nrm[1] / l];
      const ref = o.inside && o.inside.includes(key) ? null : cen;
      if (ref && (m[0] - ref[0]) * nrm[0] + (m[1] - ref[1]) * nrm[1] < 0) nrm = [-nrm[0], -nrm[1]];
      const p = add(m, nrm, 16 + Math.abs(nrm[0]) * lab.length * 4);
      s += o.bold ? txt(p, lab).replace("<text ", '<text font-weight="700" ') : txt(p, lab);
    });
    names.filter(n => !(o.hide || []).includes(n)).forEach(n => {
      const d = unit(cen, Q[n]);
      s += txt(add(Q[n], d, 15), n, "middle", 16);
    });
    return `<svg class="dg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.label || "Diagram")}" style="max-width:${W}px">${s}</svg>`;
  }
  // A circle with points on it at the given angles (degrees, anticlockwise from east), plus the centre O.
  // lines: [["A","B"], ...]; tangent: { at: "A", len: 1.4 } draws the tangent line at A; extra points: { T: [x, y] }.
  function circle(pts, o = {}) {
    const W = o.w || 300, H = o.h || 270, R = 1;
    const P = {}; Object.entries(pts).forEach(([n, a]) => P[n] = [Math.cos(a * Math.PI / 180) * R, Math.sin(a * Math.PI / 180) * R]);
    if (o.centre !== false) P.O = [0, 0];
    Object.assign(P, o.points || {});
    const all = Object.values(P).concat([[-1.15, -1.15], [1.15, 1.15]]);
    const T = fit(all, W, H, 22), Q = {};
    Object.keys(P).forEach(n => Q[n] = T(P[n]));
    const c = T([0, 0]), rr = Math.abs(T([1, 0])[0] - c[0]);
    let s = `<circle cx="${f(c[0])}" cy="${f(c[1])}" r="${f(rr)}" fill="none" stroke="currentColor" stroke-width="2"/>`;
    if (o.centre !== false) s += `<circle cx="${f(c[0])}" cy="${f(c[1])}" r="2.5" fill="currentColor"/>`;
    (o.lines || []).forEach(([a, b]) => s += `<line x1="${f(Q[a][0])}" y1="${f(Q[a][1])}" x2="${f(Q[b][0])}" y2="${f(Q[b][1])}" stroke="currentColor" stroke-width="2"/>`);
    (o.tangents || []).forEach(t => {
      const a = pts[t.at] * Math.PI / 180, d = [-Math.sin(a), Math.cos(a)], p = P[t.at], L = t.len || 1.1;
      const e1 = T([p[0] + d[0] * L, p[1] + d[1] * L]), e2 = T([p[0] - d[0] * (t.back ?? L), p[1] - d[1] * (t.back ?? L)]);
      s += `<line x1="${f(e1[0])}" y1="${f(e1[1])}" x2="${f(e2[0])}" y2="${f(e2[1])}" stroke="currentColor" stroke-width="2"/>`;
    });
    Object.entries(o.angles || {}).forEach(([key, lab]) => {
      const n = key[1], u = unit(Q[n], Q[key[0]]), v = unit(Q[n], Q[key[2]]), r = o.r || 20, p1 = add(Q[n], u, r), p2 = add(Q[n], v, r);
      const cross = u[0] * v[1] - u[1] * v[0];
      s += `<path d="M${f(p1[0])} ${f(p1[1])} A${r} ${r} 0 0 ${cross > 0 ? 1 : 0} ${f(p2[0])} ${f(p2[1])}" fill="none" stroke="currentColor" stroke-width="1.5"/>`;
      const bis = unit([0, 0], [u[0] + v[0], u[1] + v[1]]);
      s += txt(add(Q[n], bis, r + 15 + Math.max(0, String(lab).length - 4) * 3.2), lab, "middle", 14);
    });
    Object.keys(P).filter(n => !(o.hide || []).includes(n)).forEach(n => {
      let d = unit(c, Q[n]);
      if (n === "O") { const sum = (o.lines || []).filter(l => l.includes("O")).map(l => unit(c, Q[l[0] === "O" ? l[1] : l[0]])).reduce((m, u) => [m[0] + u[0], m[1] + u[1]], [0, 0]);
        d = Math.hypot(...sum) > 0.3 ? unit(sum, [0, 0]) : [0.7, 0.7]; }
      s += txt(add(Q[n], d, n === "O" ? 12 : 15), n, "middle", 16);
    });
    return `<svg class="dg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.label || "Circle diagram")}" style="max-width:${W}px">${s}</svg>`;
  }
  return { poly, circle, fit };
})();
