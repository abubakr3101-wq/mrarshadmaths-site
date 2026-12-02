// Self-marking practice: Year 7 Coordinates and shapes. One generator per Sparx learning point.
(() => {
  const { ri, pick, show, shuffle } = window.PR;
  const D = () => window.Y7D;
  const C = (x, y) => `(${show(x)}, ${show(y)})`;
  const nz = (lo, hi) => { let v; do v = ri(lo, hi); while (!v); return v; };
  const grid = (pts, label, o = {}) => D().big(window.D.plot({ xmin: o.x0 ?? -5, xmax: o.x1 ?? 5, ymin: o.y0 ?? -5, ymax: o.y1 ?? 5, u: o.u || 26, xstep: o.xs, ystep: o.ys, gx: o.gx, gy: o.gy }, P => pts.map(p => P.pt(p[0], p[1], p[2], { b: true })).join("") + (o.poly ? P.poly(o.poly) : ""), label));
  const sk = (pts, show2, label) => D().shp({ pts: pts.map(p => [p[0], -p[1]]), u: 26, pad: 64, vl: pts.map((p, i) => show2 && !show2[i] ? "?" : C(p[0], p[1])) }, label + " Sketch, not drawn to scale.");
  const LET = "ABCDEF";
  const across = "Go across first (x), then up or down (y).";
  const distinctPts = (n, f) => { const out = []; while (out.length < n) { const p = f(); if (!out.some(q => q[0] === p[0] && q[1] === p[1])) out.push(p); } return out; };

  window.PRACTICE["y7-coordinates-y7"] = {
    M618: [
      () => { const x = nz(-5, 5), y = nz(-5, 5);
        return { q: "Write down the coordinates of point A.", svg: grid([[x, y, "A"]], "Coordinate grid with point A."), kind: "pair", neg: true, ans: [x, y], hint: across, w: [`Across ${show(x)}, ${y > 0 ? "up" : "down"} ${Math.abs(y)}`, `**${C(x, y)}**`] }; },
      () => { const onX = Math.random() < 0.5, v = nz(-5, 5), [x, y] = onX ? [v, 0] : [0, v];
        return { q: "Write down the coordinates of point P.", svg: grid([[x, y, "P"]], "Coordinate grid with point P on an axis."), kind: "pair", neg: true, ans: [x, y], hint: "A point on the x-axis has y-coordinate 0. A point on the y-axis has x-coordinate 0.", w: [onX ? "It is on the x-axis, so y = 0." : "It is on the y-axis, so x = 0.", `**${C(x, y)}**`] }; },
      () => { const y = nz(-4, 4), k = ri(2, 3), pts = distinctPts(6 - k, () => { let q; do q = ri(-5, 5); while (q === y); return [ri(-5, 5), q]; });
        distinctPts(k, () => [ri(-5, 5), y]).forEach(p => pts.splice(ri(0, pts.length), 0, p));
        const named = pts.map((p, i) => [p[0], p[1], LET[i]]), ans = named.filter(p => p[1] === y).map(p => p[2]);
        return { q: `Choose the ${ans.length} points with a y-coordinate of ${show(y)}.`, svg: grid(named, "Coordinate grid with points A to F."), kind: "pick", opts: LET.split(""), ans, pickN: ans.length, hint: "The y-coordinate tells you how far up or down. All the points with the same y-coordinate are on one horizontal line.", w: [`They all lie on the horizontal line y = ${show(y)}.`, `**${ans.join(", ")}**`] }; },
      () => { const pts = distinctPts(4, () => [nz(-5, 5), nz(-5, 5)]), named = pts.map((p, i) => [p[0], p[1], LET[i]]), t = pick(named);
        return { q: `Which point is at ${C(t[0], t[1])}?`, svg: grid(named, "Coordinate grid with points A to D."), kind: "pick", opts: LET.slice(0, 4).split(""), ans: [t[2]], hint: across, w: [`Across ${show(t[0])}, ${t[1] > 0 ? "up" : "down"} ${Math.abs(t[1])}`, `**${t[2]}**`] }; },
      () => { const pts = distinctPts(4, () => Math.random() < 0.5 ? [nz(-5, 5), 0] : [0, nz(-5, 5)]), named = pts.map((p, i) => [p[0], p[1], LET[i]]), t = pick(named);
        return { q: `Which point is at ${C(t[0], t[1])}?`, svg: grid(named, "Coordinate grid with points A to D on the axes."), kind: "pick", opts: LET.slice(0, 4).split(""), ans: [t[2]], hint: "Across first, then up or down. A 0 means you don't move that way.", w: [t[0] === 0 ? "x = 0, so it is on the y-axis." : "y = 0, so it is on the x-axis.", `**${t[2]}**`] }; },
      () => { const s = pick([2, 5, 10]), x = nz(-4, 4) * s, y = nz(-4, 4) * s;
        return { q: "Write down the coordinates of point B. Look carefully at the scale.", svg: grid([[x, y, "B"]], `Coordinate grid going up in ${s}s with point B.`, { x0: -4 * s, x1: 4 * s, y0: -4 * s, y1: 4 * s, xs: s, ys: s, u: 30 / s }), kind: "pair", neg: true, ans: [x, y], hint: `Each square on these axes is worth ${s}, not 1.`, w: [`Each square is ${s}.`, `**${C(x, y)}**`] }; }
    ],
    M230: [
      () => { const x1 = ri(-6, 1), y1 = ri(-6, 1), w = ri(3, 9), h = ri(2, 8), pts = [[x1, y1], [x1 + w, y1], [x1 + w, y1 + h], [x1, y1 + h]];
        return { q: "Here is a sketch of a rectangle. Work out its area and its perimeter.", svg: sk(pts, null, "Rectangle with its four corners labelled."), kind: "multi", parts: [{ label: "Area", ans: w * h, unit: "units²" }, { label: "Perimeter", ans: 2 * (w + h), unit: "units" }], hint: "Subtract the x-coordinates to find the width, and the y-coordinates to find the height.", w: [`Width: ~${show(x1 + w)} − ${br(x1)} = ${w}~`, `Height: ~${show(y1 + h)} − ${br(y1)} = ${h}~`, `Area: ~${w} × ${h} = ${w * h}~, perimeter: ~2 × (${w} + ${h}) = ${2 * (w + h)}~`, `**${w * h} and ${2 * (w + h)}**`] }; },
      () => { const x1 = ri(-4, 0), y1 = ri(-4, 0), w = ri(2, 5), h = ri(2, 5), pts = [[x1, y1], [x1 + w, y1], [x1 + w, y1 + h], [x1, y1 + h]], k = ri(0, 3), named = pts.map((p, i) => i === k ? null : [p[0], p[1], LET[i]]).filter(Boolean);
        return { q: `A, B, C and D are the corners of a rectangle. Write down the coordinates of ${LET[k]}.`, svg: grid(named, "Coordinate grid with three corners of a rectangle."), kind: "pair", neg: true, ans: pts[k], hint: "Opposite sides of a rectangle are parallel. The missing corner shares its x-coordinate with one corner and its y-coordinate with another.", w: [`**${C(...pts[k])}**`] }; },
      () => { const cx = ri(-2, 2), top = ri(2, 4), mid = ri(0, 1), bot = -ri(2, 4), half = ri(1, 3), pts = [[cx, top], [cx + half, mid], [cx, bot], [cx - half, mid]], k = pick([1, 3]), named = pts.map((p, i) => i === k ? null : [p[0], p[1], LET[i]]).filter(Boolean);
        return { q: `ABCD is a kite. AC is a line of symmetry. Write down the coordinates of ${LET[k]}.`, svg: grid(named, "Coordinate grid with three corners of a kite."), kind: "pair", neg: true, ans: pts[k], hint: "B and D are reflections of each other in the line of symmetry AC.", w: [`${LET[4 - k]} is ${half} to the ${k === 1 ? "left" : "right"} of the line AC, so ${LET[k]} is ${half} to the ${k === 1 ? "right" : "left"}.`, `**${C(...pts[k])}**`] }; },
      () => { const s = ri(3, 8), x1 = -ri(1, s - 1), y1 = ri(1, 5), pts = [[x1, y1], [x1 + s, y1], [x1 + s, y1 + s], [x1, y1 + s]], k = pick([2, 3]);
        return { q: "Here is a sketch of a square. Work out the coordinates of the missing corner.", svg: sk(pts, pts.map((_, i) => i !== k), "Square with one corner unknown."), kind: "pair", neg: true, ans: pts[k], hint: "All sides of a square are the same length. Find the side length from the bottom two corners.", w: [`Side length: ~${show(x1 + s)} − ${br(x1)} = ${s}~`, `**${C(...pts[k])}**`] }; },
      () => { const x1 = -ri(2, 7), y1 = -ri(2, 6), x2 = ri(2, 7), y2 = ri(2, 6), pts = [[x1, y1], [x2, y1], [x2, y2], [x1, y2]];
        return { q: "Here is a sketch of a rectangle. Two corners are given. Work out the coordinates of the other two corners, P and Q.", svg: D().shp({ pts: pts.map(p => [p[0], -p[1]]), u: 26, pad: 64, vl: [C(x1, y1), "P", C(x2, y2), "Q"] }, "Rectangle sketch with opposite corners given. Not drawn to scale."), kind: "multi", parts: [{ label: "P", kind: "pair", neg: true, ans: [x2, y1] }, { label: "Q", kind: "pair", neg: true, ans: [x1, y2] }], hint: "Corners on the same horizontal side share a y-coordinate. Corners on the same vertical side share an x-coordinate.", w: [`P is below ${C(x2, y2)} and level with ${C(x1, y1)}.`, `**P ${C(x2, y1)}, Q ${C(x1, y2)}**`] }; },
      () => { const x1 = ri(-6, 0), y1 = ri(-6, 0), w = ri(3, 9), h = ri(2, 8), pts = [[x1, y1], [x1 + w, y1], [x1 + w, y1 + h], [x1, y1 + h]], P = 2 * (w + h);
        return { q: `A rectangle has opposite corners at ${C(x1, y1)} and ${C(x1 + w, y1 + h)}. Its sides are parallel to the axes. Work out its perimeter.`, svg: D().shp({ pts: pts.map(p => [p[0], -p[1]]), u: 26, pad: 64, vl: [C(x1, y1), "", C(x1 + w, y1 + h), ""] }, "Rectangle sketch with opposite corners given. Not drawn to scale."), kind: "num", ans: P, unit: "units", hint: "Find the width from the x-coordinates and the height from the y-coordinates.", w: [`Width: ${w}, height: ${h}`, `~2 × (${w} + ${h}) = ${P}~`, `**${P} units**`] }; },
      () => { const a = ri(-3, 2), s = ri(2, 5), b = a + s, up = Math.random() < 0.5, y = up ? s : -s;
        return { q: `A square has one side from ${C(a, 0)} to ${C(b, 0)} on the x-axis. The square is ${up ? "above" : "below"} the x-axis. Write down the coordinates of the other two corners.`, kind: "multi", parts: [{ label: `${up ? "Above" : "Below"} ${C(a, 0)}`, kind: "pair", neg: true, ans: [a, y] }, { label: `${up ? "Above" : "Below"} ${C(b, 0)}`, kind: "pair", neg: true, ans: [b, y] }], hint: "Find the side length first. The other corners are that far straight up or down.", w: [`Side length: ~${show(b)} − ${br(a)} = ${s}~`, `**${C(a, y)} and ${C(b, y)}**`] }; },
      () => { const x = ri(-3, 3), y = ri(-3, 3), w = ri(2, 6), h = ri(2, 6), dir = pick(["right", "left"]), vd = pick(["above", "below"]), X = dir === "right" ? x + w : x - w, Y = vd === "above" ? y + h : y - h;
        return { q: `A rectangle is ${w} units wide and ${h} units tall. One corner is at ${C(x, y)}. The rectangle is to the ${dir} of this corner and ${vd} it. Work out the coordinates of the opposite corner.`, kind: "pair", neg: true, ans: [X, Y], hint: "Move across by the width and up or down by the height.", w: [`x: ~${show(x)} ${dir === "right" ? "+" : "−"} ${w} = ${show(X)}~`, `y: ~${show(y)} ${vd === "above" ? "+" : "−"} ${h} = ${show(Y)}~`, `**${C(X, Y)}**`] }; }
    ]
  };
  function br(v) { return v < 0 ? `(${show(v)})` : show(v); }
})();
