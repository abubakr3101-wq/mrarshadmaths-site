// Self-marking practice: Year 8 Midpoints and coordinate problems. One generator per Sparx learning point.
(() => {
  const { ri, pick, show } = window.PR;
  const D = () => window.Y7D;
  const C = (x, y) => `(${show(x)}, ${show(y)})`;
  const nz = (lo, hi) => { let v; do v = ri(lo, hi); while (!v); return v; };
  const mid = (a, b) => (a + b) / 2;
  const P = (x, y, extra = {}) => ({ kind: "pair", ans: [x, y], neg: true, label: "Coordinates", ...extra });
  // A sketch of a line segment between two labelled points, with axes. Not to scale.
  function sketch(A, B, label) {
    const W = 400, H = 220, X = x => 200 + x * 11, Y = y => 110 - y * 9, { svg, ln, t, dot, defs } = window.D;
    let s = defs + ln(10, 110, 380, 110, { arrow: true }) + ln(200, 210, 200, 12, { arrow: true }) + t(386, 110, "x", { a: "start", size: 14 }) + t(200, 6, "y", { size: 14 });
    s += ln(X(A[0]), Y(A[1]), X(B[0]), Y(B[1]), { w: 2.5, c: "#1d4ed8" }) + dot(X(A[0]), Y(A[1])) + dot(X(B[0]), Y(B[1]));
    const lab = (p, other) => { const right = p[0] >= other[0]; return t(X(p[0]) + (right ? 8 : -8), Y(p[1]) + (p[1] >= other[1] ? -12 : 14), C(p[0], p[1]), { size: 14, b: true, a: right ? "start" : "end" }); };
    s += lab(A, B) + lab(B, A);
    return D().big(svg(W, H, s, label + " Sketch, not drawn to scale.", W));
  }
  const W1 = (A, B) => [`x: ~(${show(A[0])} + ${show(B[0])}) ÷ 2 = ${show(mid(A[0], B[0]))}~`, `y: ~(${show(A[1])} + ${show(B[1])}) ÷ 2 = ${show(mid(A[1], B[1]))}~`, `**${C(mid(A[0], B[0]), mid(A[1], B[1]))}**`];
  const M = (A, B, q, sk = true) => ({ q: q || "Work out the coordinates of the midpoint of the line segment.", ...(sk ? { svg: sketch(A, B, `Line segment from ${C(...A)} to ${C(...B)}.`) } : {}), ...P(mid(A[0], B[0]), mid(A[1], B[1])), hint: "Add the x-coordinates and halve. Then add the y-coordinates and halve.", w: W1(A, B) });
  const grid = (pts, poly, label, o = {}) => D().big(window.D.plot({ xmin: o.x0 ?? -1, xmax: o.x1 ?? 9, ymin: o.y0 ?? -1, ymax: o.y1 ?? 9, u: 24 }, Pl => (poly ? Pl.poly(poly) : "") + pts.map(p => Pl.pt(p[0], p[1], p[2], { b: true })).join(""), label));

  window.PRACTICE["y8-midpoints"] = {
    M622: [
      () => { const y = nz(-6, 6), x = nz(2, 12) * (Math.random() < 0.5 ? 1 : -1); return M([0, y], [x, y]); },
      () => { const x = nz(-6, 6), y = nz(2, 12) * (Math.random() < 0.5 ? 1 : -1); return M([x, 0], [x, y]); },
      () => { const h = Math.random() < 0.5, a = nz(-6, 6), b = nz(-8, 8); let c; do c = nz(-8, 8); while (c === b); return h ? M([b, a], [c, a]) : M([a, b], [a, c]); },
      () => { const x1 = ri(1, 5), y1 = ri(1, 5), x2 = x1 + ri(1, 7), y2 = y1 + ri(1, 7); return M([x1, y1], [x2, y2]); },
      () => { const x1 = ri(1, 5), y1 = ri(4, 9), x2 = x1 + ri(1, 7), y2 = ri(1, y1 - 1); return M([x1, y1], [x2, y2]); },
      () => { const x1 = -ri(1, 7), y1 = pick([-1, 1]) * ri(1, 7), x2 = ri(1, 7), y2 = -Math.sign(y1) * ri(1, 7); return M([x1, y1], [x2, y2]); },
      () => { const A = [ri(-9, 9), ri(-9, 9)], B = [ri(-9, 9), ri(-9, 9)]; if (A[0] === B[0] && A[1] === B[1]) return window.PRACTICE["y8-midpoints"].M622[6](); return M(A, B, `Work out the midpoint of ${C(...A)} and ${C(...B)}.`, false); }
    ],
    M311: [
      () => { const x = ri(0, 3), y = ri(0, 3), w = ri(2, 6), h = ri(2, 5), R = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]; return { q: "Work out the area of the rectangle. Each square is 1 unit by 1 unit.", svg: grid(R.map(p => [...p, C(...p)]).filter((_, i) => i === 0 || i === 2), R, `Rectangle with corners ${C(x, y)} and ${C(x + w, y + h)}.`), kind: "num", ans: w * h, unit: "units²", hint: "Use the coordinates to work out the width and the height.", w: [`Width: ~${x + w} − ${x} = ${w}~, height: ~${y + h} − ${y} = ${h}~`, `~${w} × ${h} = ${w * h}~`, `**${w * h} units²**`] }; },
      () => { const x = ri(0, 2), y = ri(0, 2), b = ri(2, 7), h = ri(2, 6), top = [x + ri(0, b), y + h], T = [[x, y], [x + b, y], top]; return { q: "Work out the area of the triangle. Each square is 1 unit by 1 unit.", svg: grid(T.map(p => [...p, C(...p)]), T, `Triangle with vertices ${T.map(p => C(...p)).join(", ")}.`), kind: "num", ans: b * h / 2, unit: "units²", hint: "Area of a triangle = base × height ÷ 2.", w: [`Base: ~${x + b} − ${x} = ${b}~, height: ~${y + h} − ${y} = ${h}~`, `~${b} × ${h} ÷ 2 = ${show(b * h / 2)}~`, `**${show(b * h / 2)} units²**`] }; },
      () => { const x = ri(0, 3), y = ri(0, 3), w = ri(2, 5), h = ri(2, 5), R = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], k = ri(0, 3), labs = R.map((p, i) => [...p, i === k ? "D" : C(...p)]); return { q: "Three corners of a rectangle are shown. Work out the coordinates of the fourth corner, D.", svg: grid(labs.map((p, i) => i === k ? [p[0], p[1], "D"] : p), R, "Rectangle with three corners labelled and the fourth labelled D."), ...P(...R[k]), hint: "D has the same x-coordinate as one corner and the same y-coordinate as another.", w: [`D lines up with its neighbours: x = ${R[k][0]}, y = ${R[k][1]}.`, `**${C(...R[k])}**`] }; },
      () => { const ax = ri(0, 2), ay = ri(0, 2), bx = ax + ri(3, 5), sx = ri(1, 3), h = ri(2, 5), A = [ax, ay], B = [bx, ay], Cc = [bx + sx, ay + h], Dd = [ax + sx, ay + h]; return { q: "ABCD is a parallelogram. Work out the coordinates of D.", svg: grid([[...A, "A " + C(...A)], [...B, "B " + C(...B)], [...Cc, "C " + C(...Cc)], [...Dd, "D"]], [A, B, Cc, Dd], "Parallelogram ABCD with A, B and C labelled.", { x1: 11 }), ...P(...Dd), hint: "To get from B to C you move the same way as from A to D.", w: [`B to C: ${sx} right, ${h} up.`, `A to D is the same: ~${C(...A)} → ${C(...Dd)}~`, `**${C(...Dd)}**`] }; },
      () => { const x = ri(-5, 3), y = ri(-5, 3), w = 2 * ri(1, 4) + pick([0, 1]), h = 2 * ri(1, 4) + pick([0, 1]); return { q: `A rectangle has opposite corners at ${C(x, y)} and ${C(x + w, y + h)}. Work out the coordinates of the centre of the rectangle.`, ...P(x + w / 2, y + h / 2), hint: "The centre is the midpoint of a diagonal.", w: W1([x, y], [x + w, y + h]) }; },
      () => { const A = [ri(-6, 4), ri(-6, 4)], Mx = A[0] + ri(1, 5) / (Math.random() < 0.5 ? 1 : 2), My = A[1] + ri(1, 5) / (Math.random() < 0.5 ? 1 : 2), Cc = [2 * Mx - A[0], 2 * My - A[1]]; return { q: `The centre of a rectangle is at ${C(Mx, My)}. One corner is at ${C(...A)}. Work out the coordinates of the opposite corner.`, ...P(...Cc), hint: "The centre is halfway along the diagonal, so go the same distance again.", w: [`From the corner to the centre: ${show(Mx - A[0])} across, ${show(My - A[1])} up.`, `Go the same again: ~${C(...Cc)}~`, `**${C(...Cc)}**`] }; }
    ]
  };
})();
