// Small helpers that draw accurate SVG diagrams for the notes.
// Every helper returns an SVG string. Colours: ink for the main drawing, pen blue for
// construction marks and highlights, so diagrams read the same as the rest of the site.
window.D = (() => {
  const INK = "#17223b", PEN = "#1d4ed8", SOFT = "#e6edfd", HI = "#fde65a", GREY = "#9aa6bf";
  const r2 = v => Math.round(v * 100) / 100;
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

  function svg(w, h, body, label, maxw) {
    w = Math.ceil(w); h = Math.ceil(h);
    return `<svg class="dg" viewBox="0 0 ${w} ${h}" style="max-width:${Math.ceil(maxw || w)}px" role="img" aria-label="${esc(label)}">${body}</svg>`;
  }
  function t(x, y, s, o = {}) {
    return `<text x="${r2(x)}" y="${r2(y)}" font-size="${o.size || 15}" text-anchor="${o.a || "middle"}" fill="${o.c || INK}" font-weight="${o.b ? 700 : 400}" dominant-baseline="middle">${esc(s)}</text>`;
  }
  function ln(x1, y1, x2, y2, o = {}) {
    return `<line x1="${r2(x1)}" y1="${r2(y1)}" x2="${r2(x2)}" y2="${r2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ""} stroke-linecap="round"${o.arrow ? ` marker-end="url(#ah${o.c === PEN ? "b" : ""})"` : ""}/>`;
  }
  function dot(x, y, o = {}) {
    return `<circle cx="${r2(x)}" cy="${r2(y)}" r="${o.r || 3.5}" fill="${o.open ? "#fff" : (o.c || INK)}" stroke="${o.c || INK}" stroke-width="2"/>`;
  }
  function poly(pts, o = {}) {
    return `<polygon points="${pts.map(p => r2(p[0]) + "," + r2(p[1])).join(" ")}" fill="${o.fill || "none"}" stroke="${o.c || INK}" stroke-width="${o.w || 2}" stroke-linejoin="round"${o.dash ? ` stroke-dasharray="${o.dash}"` : ""}/>`;
  }
  function path(d, o = {}) {
    return `<path d="${d}" fill="${o.fill || "none"}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ""} stroke-linecap="round" stroke-linejoin="round"${o.arrow ? ` marker-end="url(#ah${o.c === PEN ? "b" : ""})"` : ""}/>`;
  }
  // Arrowhead markers (ink and blue).
  const defs = `<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${INK}"/></marker><marker id="ahb" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${PEN}"/></marker></defs>`;

  // Point at angle a (degrees, measured anticlockwise from east, maths convention) on a circle.
  const pol = (cx, cy, r, a) => [cx + r * Math.cos(a * Math.PI / 180), cy - r * Math.sin(a * Math.PI / 180)];
  // Arc from angle a1 to a2 (anticlockwise, degrees) around (cx, cy).
  function arc(cx, cy, r, a1, a2, o = {}) {
    const [x1, y1] = pol(cx, cy, r, a1), [x2, y2] = pol(cx, cy, r, a2);
    const sweep = ((a2 - a1) % 360 + 360) % 360;
    return path(`M${r2(x1)},${r2(y1)} A${r},${r} 0 ${sweep > 180 ? 1 : 0} 0 ${r2(x2)},${r2(y2)}`, o);
  }
  // Filled sector.
  function sector(cx, cy, r, a1, a2, o = {}) {
    const [x1, y1] = pol(cx, cy, r, a1), [x2, y2] = pol(cx, cy, r, a2);
    const sweep = ((a2 - a1) % 360 + 360) % 360;
    return path(`M${cx},${cy} L${r2(x1)},${r2(y1)} A${r},${r} 0 ${sweep > 180 ? 1 : 0} 0 ${r2(x2)},${r2(y2)} Z`, o);
  }
  // Right-angle marker at corner (x, y) between unit directions u and v (screen coords).
  function rightAngle(x, y, u, v, s = 12) {
    const p1 = [x + u[0] * s, y + u[1] * s], p3 = [x + v[0] * s, y + v[1] * s], p2 = [x + (u[0] + v[0]) * s, y + (u[1] + v[1]) * s];
    return path(`M${r2(p1[0])},${r2(p1[1])} L${r2(p2[0])},${r2(p2[1])} L${r2(p3[0])},${r2(p3[1])}`, { w: 1.6 });
  }
  // Small tick marks across a segment (equal-length marks).
  function ticks(x1, y1, x2, y2, n = 1, o = {}) {
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, L = Math.hypot(x2 - x1, y2 - y1);
    const ux = (x2 - x1) / L, uy = (y2 - y1) / L, nx = -uy, ny = ux;
    let s = "";
    for (let k = 0; k < n; k++) {
      const off = (k - (n - 1) / 2) * 6, cx = mx + ux * off, cy = my + uy * off;
      s += ln(cx - nx * 7, cy - ny * 7, cx + nx * 7, cy + ny * 7, { w: 1.8, c: o.c });
    }
    return s;
  }

  // Coordinate grid. o = {xmin,xmax,ymin,ymax, u (px per unit), xstep, ystep, xlab, ylab, labels:true}
  // draw(P) receives P.x(), P.y() to place extra marks in graph units.
  function plot(o, draw, label) {
    const u = o.u || 30, ux = o.ux || u, uy = o.uy || u, pad = o.pad || 34;
    const W = (o.xmax - o.xmin) * ux + pad * 2, H = (o.ymax - o.ymin) * uy + pad * 2;
    const X = x => pad + (x - o.xmin) * ux, Y = y => pad + (o.ymax - y) * uy;
    const xs = o.xstep || 1, ys = o.ystep || 1, gx = o.gx || xs, gy = o.gy || ys;
    let s = defs;
    for (let x = o.xmin; x <= o.xmax + 1e-9; x += gx) s += ln(X(x), Y(o.ymin), X(x), Y(o.ymax), { c: "#c9d6f0", w: 1 });
    for (let y = o.ymin; y <= o.ymax + 1e-9; y += gy) s += ln(X(o.xmin), Y(y), X(o.xmax), Y(y), { c: "#c9d6f0", w: 1 });
    const ax = Math.min(Math.max(0, o.ymin), o.ymax), ay = Math.min(Math.max(0, o.xmin), o.xmax);
    s += ln(X(o.xmin), Y(ax), X(o.xmax) + 14, Y(ax), { arrow: true });
    s += ln(X(ay), Y(o.ymin), X(ay), Y(o.ymax) - 14, { arrow: true });
    if (o.labels !== false) {
      for (let x = o.xmin; x <= o.xmax + 1e-9; x += xs) if (Math.abs(x) > 1e-9 || o.zero) s += t(X(x), Y(ax) + 14, r2(x), { size: 12 });
      for (let y = o.ymin; y <= o.ymax + 1e-9; y += ys) if (Math.abs(y) > 1e-9) s += t(X(ay) - 8, Y(y), r2(y), { size: 12, a: "end" });
      if (!o.zero && o.xmin <= 0 && o.ymin <= 0) s += t(X(0) - 8, Y(0) + 13, "0", { size: 12, a: "end" });
    }
    s += t(X(o.xmax) + 22, Y(ax), o.xlab || "x", { a: "start", size: 14 });
    s += t(X(ay), Y(o.ymax) - 24, o.ylab || "y", { size: 14 });
    const P = {
      x: X, y: Y,
      fn(f, a = o.xmin, b = o.xmax, st = {}) {
        let d = "", n = 120;
        for (let i = 0; i <= n; i++) { const xv = a + (b - a) * i / n, yv = f(xv); d += (i ? "L" : "M") + r2(X(xv)) + "," + r2(Y(yv)); }
        return path(d, { c: st.c || PEN, w: st.w || 2.5, dash: st.dash });
      },
      seg(x1, y1, x2, y2, st = {}) { return ln(X(x1), Y(y1), X(x2), Y(y2), { c: st.c || PEN, w: st.w || 2.5, dash: st.dash, arrow: st.arrow }); },
      pt(x, y, lab, st = {}) { return dot(X(x), Y(y), { c: st.c || INK, open: st.open }) + (lab ? t(X(x) + (st.dx ?? 8), Y(y) + (st.dy ?? -10), lab, { a: st.a || "start", size: 13, c: st.c, b: st.b }) : ""); },
      poly(pts, st = {}) { return poly(pts.map(p => [X(p[0]), Y(p[1])]), { c: st.c || PEN, fill: st.fill || "rgba(29,78,216,0.12)", w: st.w || 2.2, dash: st.dash }); },
      text(x, y, s2, st = {}) { return t(X(x), Y(y), s2, st); }
    };
    if (draw) s += draw(P);
    return svg(W + 20, H + 6, s, label, o.maxw || Math.min(W + 20, 560));
  }

  // Number line with optional circles and shaded ranges.
  // o = {min,max,step, pts:[{v,open}], range:[from,to] (use null for "goes on"), label}
  function numberLine(o, label) {
    const u = o.u || 46, pad = 36, W = (o.max - o.min) * u + pad * 2, y = 42;
    const X = v => pad + (v - o.min) * u;
    let s = defs + ln(pad - 22, y, W - pad + 22, y, {});
    for (let v = o.min; v <= o.max + 1e-9; v += o.step || 1) { s += ln(X(v), y - 7, X(v), y + 7, {}); s += t(X(v), y + 24, r2(v), { size: 14 }); }
    (o.ranges || (o.range ? [o.range] : [])).forEach(rg => {
      const a = rg[0] == null ? pad - 22 : X(rg[0]), b = rg[1] == null ? W - pad + 22 : X(rg[1]);
      s += rg[0] == null
        ? ln(b, y - 16, a, y - 16, { c: PEN, w: 3.5, arrow: true })
        : ln(a, y - 16, b, y - 16, { c: PEN, w: 3.5, arrow: rg[1] == null });
    });
    (o.pts || []).forEach(p => { s += ln(X(p.v), y - 16, X(p.v), y, { c: PEN, w: 1.5 }); s += dot(X(p.v), y - 16, { r: 6, open: p.open, c: PEN }); });
    return svg(W, 76, s, label, Math.min(W, 560));
  }


  // A labelled sector. o = {ang (true angle in degrees), start, r (px), rLab, aLab, arcLab, shade, arcBlue}
  function sectorFig(o, label) {
    const R = o.r || 90, ang = o.ang, st = o.start ?? (90 - ang / 2);
    const pts = [];
    for (let k = 0; k <= 36; k++) pts.push(pol(0, 0, R, st + ang * k / 36));
    pts.push([0, 0]);
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
    const pad = 34, minx = Math.min(...xs) - pad, maxx = Math.max(...xs) + pad, miny = Math.min(...ys) - pad, maxy = Math.max(...ys) + pad;
    const W = maxx - minx, H = maxy - miny, cx = -minx, cy = -miny;
    const [ax, ay] = pol(cx, cy, R, st), [bx, by] = pol(cx, cy, R, st + ang);
    let s = sector(cx, cy, R, st, st + ang, { fill: o.shade === false ? "none" : "rgba(29,78,216,0.10)", w: 2 });
    if (o.arcBlue !== false) s += arc(cx, cy, R, st, st + ang, { c: PEN, w: 4 });
    const ar = Math.min(26, R * 0.3);
    s += arc(cx, cy, ar, st, st + ang, { w: 1.5 });
    if (o.aLab) { const [tx, ty] = pol(cx, cy, ar + (ang < 60 ? 22 : 16), st + ang / 2); s += t(tx, ty, o.aLab, { size: 14 }); }
    if (o.rLab) { const mid = pol(cx, cy, R * 0.6, st), nrm = pol(0, 0, 20, st - 90); s += t(mid[0] + nrm[0], mid[1] + nrm[1], o.rLab, { size: 14 }); }
    if (o.arcLab) { const [tx, ty] = pol(cx, cy, R + 18, st + ang / 2); s += t(tx, ty, o.arcLab, { size: 14, c: PEN, b: true }); }
    s += dot(cx, cy, { r: 2.5 });
    return svg(W, H, s, label, o.maxw || W);
  }


  // Fraction bar: n equal parts, first k shaded. o = {w, h, labels:[...] under each part, total label}
  function bar(n, k, o = {}) {
    const W = o.w || 360, H = o.h || 44, x0 = 10, y0 = 10, pw = W / n;
    let s = "";
    for (let i = 0; i < n; i++) s += `<rect x="${r2(x0 + i * pw)}" y="${y0}" width="${r2(pw)}" height="${H}" fill="${i < k ? "rgba(29,78,216,0.28)" : "#fff"}" stroke="${INK}" stroke-width="1.6"/>`;
    if (o.labels) o.labels.forEach((l, i) => { if (l) s += t(x0 + (i + 0.5) * pw, y0 + H / 2, l, { size: 14 }); });
    if (o.total) s += path(`M${x0},${y0 + H + 10} v6 H${x0 + W} v-6`, { w: 1.4 }) + t(x0 + W / 2, y0 + H + 30, o.total, { size: 14 });
    return svg(W + 20, H + (o.total ? 50 : 20), s, o.label || `A bar split into ${n} equal parts with ${k} shaded`, W + 20);
  }
  // Pie: n equal sectors, first k shaded.
  function pie(n, k, o = {}) {
    const R = o.r || 60, c = R + 8;
    let s = "";
    for (let i = 0; i < n; i++) s += sector(c, c, R, 90 - (i + 1) * 360 / n, 90 - i * 360 / n, { fill: i < k ? "rgba(29,78,216,0.28)" : "#fff", w: 1.6 });
    return svg(2 * c, 2 * c, s, o.label || `A circle split into ${n} equal parts with ${k} shaded`, 2 * c);
  }
  // Grid of squares: rows x cols, first k shaded (row by row).
  function grid(rows, cols, k, o = {}) {
    const u = o.u || 18, x0 = 6, y0 = 6;
    let s = "";
    for (let i = 0; i < rows * cols; i++) { const r = Math.floor(i / cols), c = i % cols; s += `<rect x="${x0 + c * u}" y="${y0 + r * u}" width="${u}" height="${u}" fill="${i < k ? "rgba(29,78,216,0.28)" : "#fff"}" stroke="${INK}" stroke-width="1"/>`; }
    return svg(cols * u + 12, rows * u + 12, s, o.label || `A ${rows} by ${cols} grid with ${k} squares shaded`, cols * u + 12);
  }
  // Labelled boxes joined by arrows (flow / conversion diagrams). boxes: [{x,y,w,h,text}], arrows: [{from:[x,y], to:[x,y], label, lx, ly}]
  function flow(W, H, boxes, arrows, label) {
    let s = defs;
    boxes.forEach(b => { s += `<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="10" fill="${b.fill || SOFT}" stroke="${INK}" stroke-width="2"/>` + t(b.x + b.w / 2, b.y + b.h / 2, b.text, { size: 16, b: true }); });
    arrows.forEach(a => { s += path(a.d || `M${a.from[0]},${a.from[1]} L${a.to[0]},${a.to[1]}`, { c: PEN, w: 2, arrow: true }); if (a.label) s += t(a.lx, a.ly, a.label, { size: 13, c: PEN, a: a.a || "middle" }); });
    return svg(W, H, s, label, W);
  }
  // Number line with labelled points above. o = {min,max,step,minor, pts:[{v,lab}]}
  function markLine(o, label) {
    const W = o.w || 520, pad = 30, y = 52, X = v => pad + (v - o.min) / (o.max - o.min) * (W - 2 * pad);
    let s = ln(pad - 10, y, W - pad + 10, y, {});
    if (o.minor) for (let v = o.min; v <= o.max + 1e-9; v += o.minor) s += ln(X(v), y - 4, X(v), y + 4, { w: 1 });
    for (let v = o.min; v <= o.max + 1e-9; v += o.step) { s += ln(X(v), y - 8, X(v), y + 8, {}); s += t(X(v), y + 22, o.fmt ? o.fmt(v) : r2(v), { size: 13 }); }
    (o.pts || []).forEach((p, i) => { const up = i % 2 ? 34 : 18; s += ln(X(p.v), y - up + 6, X(p.v), y, { c: PEN, w: 1.4 }) + dot(X(p.v), y, { c: PEN, r: 3.5 }) + t(X(p.v), y - up - 2, p.lab, { size: 13, c: PEN, b: true }); });
    return svg(W, y + 36, s, label, W);
  }


  // Frequency tree: total, two first branches, each splitting in two. Values can be numbers, "?" or "" (blank box).
  // o = {total, a:[v1,v2], aLab:[l1,l2], b:[[v11,v12],[v21,v22]], bLab:[l1,l2]}
  function freqTree(o, label) {
    const bw = 58, bh = 32, box = (x, y, v) => `<rect x="${x - bw / 2}" y="${y - bh / 2}" width="${bw}" height="${bh}" rx="4" fill="#fff" stroke="${INK}" stroke-width="1.8"/>` + (v === "" || v == null ? "" : t(x, y, v, { size: 15, b: true }));
    const X0 = 40, X1 = 210, X2 = 400, ys = [[150], [80, 220], [40, 120, 180, 260]];
    let s = "";
    const join = (x1, y1, x2, y2, lab) => ln(x1 + bw / 2, y1, x2 - bw / 2, y2, { w: 1.6 }) + (lab ? t(x1 + bw / 2 + (x2 - x1 - bw) * 0.5, y1 + (y2 - y1) * 0.5 + (y2 < y1 ? -16 : 18), lab, { size: 13, c: PEN, b: true }) : "");
    s += join(X0, 150, X1, 80, o.aLab[0]) + join(X0, 150, X1, 220, o.aLab[1]);
    [0, 1].forEach(i => { s += join(X1, ys[1][i], X2, ys[2][2 * i], o.bLab[0]) + join(X1, ys[1][i], X2, ys[2][2 * i + 1], o.bLab[1]); });
    s += box(X0, 150, o.total);
    [0, 1].forEach(i => { s += box(X1, ys[1][i], o.a[i]); s += box(X2, ys[2][2 * i], o.b[i][0]) + box(X2, ys[2][2 * i + 1], o.b[i][1]); });
    return svg(440, 290, s, label || "A frequency tree", 440);
  }
  // Spinner: equal sectors with text labels. labs: array of labels going clockwise from the top.
  function spinner(labs, o = {}) {
    const n = labs.length, R = o.r || 70, c = R + 10;
    let s = "";
    labs.forEach((l, i) => {
      const a1 = 90 - (i + 1) * 360 / n, a2 = 90 - i * 360 / n;
      s += sector(c, c, R, a1, a2, { fill: o.fills ? o.fills[i] : "#fff", w: 1.6 });
      const [x, y] = pol(c, c, R * 0.62, (a1 + a2) / 2); s += t(x, y, l, { size: 14, b: true });
    });
    s += dot(c, c, { r: 3 }) + ln(c, c, c + R * 0.25, c - R * 0.45, { w: 2.5 });
    return svg(2 * c, 2 * c, s, o.label || "A spinner with sections " + labs.join(", "), 2 * c);
  }

  return { freqTree, spinner, bar, pie, grid, flow, markLine, sectorFig, INK, PEN, SOFT, HI, GREY, svg, t, ln, dot, poly, path, arc, sector, pol, rightAngle, ticks, plot, numberLine, defs };
})();
