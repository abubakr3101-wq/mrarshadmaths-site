// Self-marking practice: Year 7 Area. One generator per Sparx learning point.
(() => {
  const { ri, pick, show } = window.PR;
  const D = () => window.Y7D;
  const r6 = v => Math.round(v * 1e6) / 1e6;
  const cm = v => v == null ? null : typeof v === "string" ? v : `${show(v)} cm`;
  const R = (w, h, x = 0, y = 0) => [[x, y + h], [x + w, y + h], [x + w, y], [x, y]];
  const grid = (o, lab) => D().shp({ grid: true, u: 24, ...o }, lab + " Drawn on a centimetre square grid.");
  const note = "Each square is 1 cm by 1 cm.";
  const ht = (x, top, base, lab, dir = [1, 0], left) => ({ a: [x, top], b: [x, base], dash: true, lab, dx: left ? -8 : 8, a2: left ? "end" : "start", ra: dir });
  // L-shape: upright a wide, H tall; foot b tall, W wide. Sides: top a, inner down H−b, inner across W−a, right end b, bottom W, left H.
  const Lpts = (W, H, a, b) => [[0, 0], [a, 0], [a, H - b], [W, H - b], [W, H], [0, H]];
  const Lshape = () => { const W = ri(7, 14), H = ri(7, 12), a = ri(2, W - 4), b = ri(2, H - 4); return { W, H, a, b, pts: Lpts(W, H, a, b), s: [a, H - b, W - a, b, W, H] }; };
  const cm2 = v => `**${show(v)} cm²**`;

  window.PRACTICE["y7-area-y7"] = {
    M900: [
      () => { const w = ri(2, 8), h = ri(2, 6);
        return { q: "Work out the area of the rectangle. " + note, svg: grid({ pts: R(w, h) }, `Rectangle ${w} by ${h} squares.`), kind: "num", ans: w * h, unit: "cm²", hint: "Count the squares inside. Count one row, then multiply by the number of rows.", w: [`${h} rows of ${w} squares`, `~${w} × ${h} = ${w * h}~`, cm2(w * h)] }; },
      () => { const W = ri(4, 8), H = ri(4, 7), a = ri(1, W - 2), b = ri(1, H - 2), A = a * (H - b) + W * b;
        return { q: "Work out the area of the shape. " + note, svg: grid({ pts: Lpts(W, H, a, b) }, "L-shape on a grid."), kind: "num", ans: A, unit: "cm²", hint: "Count the squares. Split the shape into two rectangles to help.", w: [`~${a} × ${H - b} = ${a * (H - b)}~ and ~${W} × ${b} = ${W * b}~`, `~${a * (H - b)} + ${W * b} = ${A}~`, cm2(A)] }; },
      () => { const h = pick([2, 3, 4]), w = ri(2, 5), whole = w * h + h * (h - 1) / 2, A = r6(whole + h / 2);
        const pts = [[0, h], [h + w, h], [h + w, 0], [h, 0]];
        return { q: "Work out the area of the shape. " + note, svg: grid({ pts }, "Shape made of whole squares and half squares."), kind: "num", ans: A, unit: "cm²", hint: "Count the whole squares. Then count the half squares: two halves make one whole.", w: [`Whole squares: ${whole}`, `Half squares: ${h}, which make ${show(h / 2)} whole square${h === 2 ? "" : "s"}`, `~${whole} + ${show(h / 2)} = ${show(A)}~`, cm2(A)] }; },
      () => { const w = ri(5, 9), h = ri(4, 7), hw = ri(1, w - 3), hh = ri(1, h - 3), A = w * h - hw * hh;
        return { q: "Work out the shaded area. " + note, svg: grid({ pts: R(w, h), holes: [{ pts: R(hw, hh, ri(1, w - hw - 1), ri(1, h - hh - 1)) }] }, "Rectangle with a rectangular hole."), kind: "num", ans: A, unit: "cm²", hint: "Work out the whole rectangle, then take away the hole.", w: [`~${w} × ${h} = ${w * h}~`, `Hole: ~${hw} × ${hh} = ${hw * hh}~`, `~${w * h} − ${hw * hh} = ${A}~`, cm2(A)] }; }
    ],
    M390: [
      () => { const w = ri(3, 9), h = ri(2, 6);
        return { q: "Work out the area of the rectangle.", svg: D().shp({ pts: R(w, h), grid: true, gm: 0, u: 30, pad: 46, labs: [cm(w), cm(h), null, null] }, `Rectangle ${w} cm by ${h} cm with a grid inside.`), kind: "num", ans: w * h, unit: "cm²", hint: "Area of a rectangle = length × width.", w: [`~${w} × ${h} = ${w * h}~`, cm2(w * h)] }; },
      () => { const w = ri(4, 15), h = ri(2, 12);
        return { q: "Work out the area of the rectangle.", svg: D().shp({ pts: R(w, h), labs: [cm(w), cm(h), null, null], ra: true }, `Rectangle ${w} cm by ${h} cm.`), kind: "num", ans: w * h, unit: "cm²", hint: "Area of a rectangle = length × width.", w: [`~${w} × ${h} = ${w * h}~`, cm2(w * h)] }; },
      () => { const w = ri(4, 15), h = ri(2, 12);
        return { q: "Work out the area of the rectangle.", svg: D().shp({ pts: R(w, h), labs: [cm(w), cm(h), cm(w), cm(h)], ra: true }, `Rectangle ${w} cm by ${h} cm with all sides labelled.`), kind: "num", ans: w * h, unit: "cm²", hint: "You only need one length and one width. Multiply them; don't add all four sides.", w: [`~${w} × ${h} = ${w * h}~`, cm2(w * h)] }; },
      () => { const s = ri(2, 12);
        return { q: `A square has sides of ${s} cm. Work out its area.`, kind: "num", ans: s * s, unit: "cm²", hint: "All the sides of a square are the same length.", w: [`~${s} × ${s} = ${s * s}~`, cm2(s * s)] }; },
      () => { const w = ri(3, 12), h = ri(2, 12), A = w * h;
        return { q: `The area of this rectangle is ${A} cm². Work out the missing length.`, svg: D().shp({ pts: R(w, h), labs: [cm(w), "?", null, null], ra: true }, `Rectangle with length ${w} cm and an unknown width.`), kind: "num", ans: h, unit: "cm", hint: "Length × width = area, so divide the area by the length you know.", w: [`~${A} ÷ ${w} = ${h}~`, `**${h} cm**`] }; }
    ],
    M269: [
      () => { const L = Lshape(), A1 = L.a * (L.H - L.b), A2 = L.W * L.b;
        return { q: "The shape has been split into two rectangles. Work out its area.", svg: D().shp({ pts: L.pts, labs: L.s.map(cm), ra: true, segs: [{ a: [0, L.H - L.b], b: [L.a, L.H - L.b], dash: true, w: 1.6 }] }, "L-shape split by a dashed line into two rectangles."), kind: "num", ans: A1 + A2, unit: "cm²", hint: "Work out the area of each rectangle, then add them.", w: [`Top: ~${L.a} × ${L.H - L.b} = ${A1}~`, `Bottom: ~${L.W} × ${L.b} = ${A2}~`, `~${A1} + ${A2} = ${A1 + A2}~`, cm2(A1 + A2)] }; },
      () => { const w = ri(8, 15), h = ri(6, 11), hw = ri(2, w - 4), hh = ri(2, h - 4), A = w * h - hw * hh;
        return { q: "Work out the shaded area.", svg: D().shp({ pts: R(w, h), labs: [cm(w), cm(h), null, null], holes: [{ pts: R(hw, hh, ri(1, w - hw - 1), ri(1, h - hh - 1)), labs: [cm(hw), cm(hh), null, null] }] }, "Rectangle with a rectangular hole."), kind: "num", ans: A, unit: "cm²", hint: "Big rectangle take away the hole.", w: [`~${w} × ${h} = ${w * h}~`, `Hole: ~${hw} × ${hh} = ${hw * hh}~`, `~${w * h} − ${hw * hh} = ${A}~`, cm2(A)] }; },
      () => { const W = ri(8, 14), t = ri(2, 4), sw = ri(2, W - 4), sh = ri(3, 8), x = (W - sw) / 2;
        const pts = [[0, 0], [W, 0], [W, t], [x + sw, t], [x + sw, t + sh], [x, t + sh], [x, t], [0, t]], A1 = W * t, A2 = sw * sh;
        return { q: "Work out the area of the T-shape.", svg: D().shp({ pts, labs: [cm(W), cm(t), null, cm(sh), cm(sw), null, null, null], ra: true }, "T-shape."), kind: "num", ans: A1 + A2, unit: "cm²", hint: "Split the T into a top bar and a stem. Find each area and add.", w: [`Top bar: ~${W} × ${t} = ${A1}~`, `Stem: ~${sw} × ${sh} = ${A2}~`, `~${A1} + ${A2} = ${A1 + A2}~`, cm2(A1 + A2)] }; },
      () => { const L = Lshape(), A1 = L.a * (L.H - L.b), A2 = L.W * L.b;
        return { q: "Work out the area of the shape.", svg: D().shp({ pts: L.pts, labs: L.s.map(cm), ra: true }, "L-shape with all six sides labelled."), kind: "num", ans: A1 + A2, unit: "cm²", hint: "Split it into two rectangles with one line. Pick the two lengths that belong to each rectangle.", w: [`Top: ~${L.a} × ${L.H - L.b} = ${A1}~`, `Bottom: ~${L.W} × ${L.b} = ${A2}~`, `~${A1} + ${A2} = ${A1 + A2}~`, cm2(A1 + A2)] }; },
      () => { const L = Lshape(), labs = L.s.map(cm); labs[5] = null; const A1 = L.a * (L.H - L.b), A2 = L.W * L.b;
        return { q: "Work out the area of the shape.", svg: D().shp({ pts: L.pts, labs, ra: true }, "L-shape with the left side not labelled."), kind: "num", ans: A1 + A2, unit: "cm²", hint: "Split it into two rectangles. You may need to add two lengths to find a missing one.", w: [`Left side: ~${L.H - L.b} + ${L.b} = ${L.H}~ (not needed if you split across)`, `Top: ~${L.a} × ${L.H - L.b} = ${A1}~`, `Bottom: ~${L.W} × ${L.b} = ${A2}~`, `~${A1} + ${A2} = ${A1 + A2}~`, cm2(A1 + A2)] }; },
      () => { const L = Lshape(), labs = L.s.map(cm); labs[1] = null; const A1 = L.a * (L.H - L.b), A2 = L.W * L.b;
        return { q: "Work out the area of the shape.", svg: D().shp({ pts: L.pts, labs, ra: true }, "L-shape with one inside side not labelled."), kind: "num", ans: A1 + A2, unit: "cm²", hint: "Find the missing length by subtracting, then split into two rectangles.", w: [`Missing side: ~${L.H} − ${L.b} = ${L.H - L.b}~`, `Top: ~${L.a} × ${L.H - L.b} = ${A1}~`, `Bottom: ~${L.W} × ${L.b} = ${A2}~`, `~${A1} + ${A2} = ${A1 + A2}~`, cm2(A1 + A2)] }; }
    ],
    M610: [
      () => { const b = ri(3, 12), h = 2 * ri(2, 6), A = b * h / 2;
        return { q: "Work out the area of the triangle.", svg: D().shp({ pts: [[0, h], [b, h], [0, 0]], labs: [cm(b), null, cm(h)], ra: [0] }, `Right-angled triangle with base ${b} cm and height ${h} cm.`), kind: "num", ans: A, unit: "cm²", hint: "Area of a triangle = base × height ÷ 2.", w: [`~${b} × ${h} ÷ 2 = ${A}~`, cm2(A)] }; },
      () => { const b = 2 * ri(3, 7), h = ri(3, 9), p = ri(1, b - 1), A = b * h / 2;
        return { q: "Work out the area of the triangle.", svg: D().shp({ pts: [[0, h], [b, h], [p, 0]], labs: [cm(b), null, null], segs: [ht(p, 0, h, cm(h))] }, `Triangle with base ${b} cm and perpendicular height ${h} cm.`), kind: "num", ans: A, unit: "cm²", hint: "Area = base × perpendicular height ÷ 2. The height is the dashed line at right angles to the base.", w: [`~${b} × ${h} ÷ 2 = ${A}~`, cm2(A)] }; },
      () => { const b = 2 * ri(3, 7), h = ri(3, 9), p = ri(1, b - 1), A = b * h / 2, s1 = Math.round(Math.hypot(p, h) * 10) / 10, s2 = Math.round(Math.hypot(b - p, h) * 10) / 10;
        return { q: "Work out the area of the triangle.", svg: D().shp({ pts: [[0, h], [b, h], [p, 0]], labs: [cm(b), cm(s2), cm(s1)], segs: [ht(p, 0, h, cm(h))] }, `Triangle with base ${b} cm, sloping sides ${s1} cm and ${s2} cm, and perpendicular height ${h} cm.`), kind: "num", ans: A, unit: "cm²", hint: "Only use the base and the perpendicular height. Ignore the sloping sides.", w: [`Base ${b} cm, perpendicular height ${h} cm`, `~${b} × ${h} ÷ 2 = ${A}~`, cm2(A)] }; },
      () => { const b = 2 * ri(2, 5), h = ri(3, 7), e = ri(2, 4), A = b * h / 2;
        return { q: "Work out the area of the triangle.", svg: D().shp({ pts: [[0, h], [b, h], [b + e, 0]], labs: [cm(b), null, null], segs: [{ a: [b, h], b: [b + e, h], dash: true, w: 1.4 }, ht(b + e, 0, h, cm(h), [-1, 0])] }, `Obtuse triangle with base ${b} cm. The perpendicular height, ${h} cm, is outside the triangle.`), kind: "num", ans: A, unit: "cm²", hint: "The perpendicular height can be outside the triangle. Still use base × height ÷ 2.", w: [`~${b} × ${h} ÷ 2 = ${A}~`, cm2(A)] }; },
      () => { const b = ri(3, 12), h = ri(2, 10), A = r6(b * h / 2);
        return { q: `A triangle has a base of ${b} cm and an area of ${show(A)} cm². Work out its perpendicular height.`, kind: "num", ans: h, unit: "cm", hint: "Base × height ÷ 2 = area. So base × height = 2 × area.", w: [`~${show(A)} × 2 = ${b * h}~`, `~${b * h} ÷ ${b} = ${h}~`, `**${h} cm**`] }; }
    ],
    M996: [
      () => { const w = 2 * ri(2, 6), h = ri(3, 8), t = ri(2, 6), Ar = w * h, At = w * t / 2;
        return { q: "Work out the area of the shape.", svg: D().shp({ pts: [[0, t], [w / 2, 0], [w, t], [w, t + h], [0, t + h]], labs: [null, null, cm(h), cm(w), null], segs: [{ a: [0, t], b: [w, t], dash: true, w: 1.4 }, ht(w / 2, 0, t, cm(t))], ra: [3, 4] }, `House shape: a ${w} cm by ${h} cm rectangle with a triangle of height ${t} cm on top.`), kind: "num", ans: Ar + At, unit: "cm²", hint: "Find the rectangle and the triangle separately, then add.", w: [`Rectangle: ~${w} × ${h} = ${Ar}~`, `Triangle: ~${w} × ${t} ÷ 2 = ${At}~`, `~${Ar} + ${At} = ${Ar + At}~`, cm2(Ar + At)] }; },
      () => { const w = ri(9, 14), h = ri(7, 10), tb = 2 * ri(2, 3), th = ri(2, h - 3), x = ri(1, w - tb - 1), y = ri(1, h - th - 1), A = w * h - tb * th / 2;
        return { q: "Work out the shaded area.", svg: D().shp({ pts: R(w, h), labs: [cm(w), cm(h), null, null], holes: [{ pts: [[x, y + th], [x + tb, y + th], [x + tb / 2, y]], labs: [cm(tb), null, null] }], segs: [ht(x + tb / 2, y, y + th, cm(th))] }, `Rectangle ${w} cm by ${h} cm with a triangular hole: base ${tb} cm, height ${th} cm.`), kind: "num", ans: A, unit: "cm²", hint: "Rectangle take away the triangle.", w: [`Rectangle: ~${w} × ${h} = ${w * h}~`, `Triangle: ~${tb} × ${th} ÷ 2 = ${tb * th / 2}~`, `~${w * h} − ${tb * th / 2} = ${show(A)}~`, cm2(A)] }; },
      () => { const s = 2 * ri(2, 6), t = ri(2, 6), As = s * s, At = s * t / 2;
        return { q: "The shape is made from a square and a triangle. Work out its area.", svg: D().shp({ pts: [[0, t], [s / 2, 0], [s, t], [s, t + s], [0, t + s]], labs: [null, null, null, cm(s), null], segs: [{ a: [0, t], b: [s, t], dash: true, w: 1.4 }, ht(s / 2, 0, t, cm(t))], ticks: [[2, 1], [3, 1], [4, 1]], ra: [3, 4] }, `A square of side ${s} cm with a triangle of height ${t} cm on top.`), kind: "num", ans: As + At, unit: "cm²", hint: "It's a square, so every side is the same length. Use that to find the base of the triangle too.", w: [`Square: ~${s} × ${s} = ${As}~`, `Triangle: ~${s} × ${t} ÷ 2 = ${At}~`, `~${As} + ${At} = ${As + At}~`, cm2(As + At)] }; },
      () => { const a = ri(3, 8), e = 2 * ri(1, 3), h = ri(3, 8), W = a + e, Ar = a * h, At = e * h / 2;
        return { q: "Work out the area of the shape.", svg: D().shp({ pts: [[0, 0], [a, 0], [W, h], [0, h]], labs: [cm(a), null, cm(W), cm(h)], segs: [{ a: [a, 0], b: [a, h], dash: true, w: 1.4 }], ra: [0, 3] }, `Shape made from a ${a} cm by ${h} cm rectangle and a right-angled triangle. The bottom is ${W} cm.`), kind: "num", ans: Ar + At, unit: "cm²", hint: "Split it into a rectangle and a triangle. Find the triangle's base by subtracting.", w: [`Triangle base: ~${W} − ${a} = ${e}~`, `Rectangle: ~${a} × ${h} = ${Ar}~`, `Triangle: ~${e} × ${h} ÷ 2 = ${At}~`, `~${Ar} + ${At} = ${Ar + At}~`, cm2(Ar + At)] }; }
    ]
  };
})();
