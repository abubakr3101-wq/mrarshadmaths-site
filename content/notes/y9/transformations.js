// Year 9 Summer: Transforming shapes. Style guide: docs/worksheet-style.md
// Every image shape is computed from the transformation, so the answers match the drawings.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { plot, svg, t, ln, dot, poly } = window.D;
const INKC = "#111", FILL = "rgba(0,0,0,0.07)";
const big = s => s.replace('class="dg"', 'class="dg big"');
const num = v => String(v).replace("-", "−");

// Transformations of a list of points.
const tr = (S, a, b) => S.map(([x, y]) => [x + a, y + b]);
const refX = (S, k) => S.map(([x, y]) => [2 * k - x, y]);      // in the line x = k
const refY = (S, k) => S.map(([x, y]) => [x, 2 * k - y]);      // in the line y = k
const refYX = S => S.map(([x, y]) => [y, x]);                   // in y = x
const refYNX = S => S.map(([x, y]) => [-y, -x]);                // in y = −x
const rotCW = (S, [a, b] = [0, 0]) => S.map(([x, y]) => [a + (y - b), b - (x - a)]);
const rotACW = (S, [a, b] = [0, 0]) => S.map(([x, y]) => [a - (y - b), b + (x - a)]);
const rot180 = (S, [a, b] = [0, 0]) => S.map(([x, y]) => [2 * a - x, 2 * b - y]);
const enl = (S, k, [a, b] = [0, 0]) => S.map(([x, y]) => [a + k * (x - a), b + k * (y - b)]);
const mid = S => [S.reduce((s, p) => s + p[0], 0) / S.length, S.reduce((s, p) => s + p[1], 0) / S.length];

// Coordinate grid with shapes. shapes: [{p, l, at, dash}], lines: [["x", k] | ["y", k] | ["yx"] | ["ynx"]],
// dots: [[x, y, label]], vl: vertex letters [[x, y, letter, dx, dy]], rays: [[x1, y1, x2, y2]].
function grid(o, shapes, extra = {}) {
  const x0 = o.x0 ?? -6, x1 = o.x1 ?? 6, y0 = o.y0 ?? -6, y1 = o.y1 ?? 6;
  return plot({ xmin: x0, xmax: x1, ymin: y0, ymax: y1, u: o.u || 22 }, P => {
    let s = "";
    const st = { dash: "6 4", w: 2, c: INKC };
    (extra.lines || []).forEach(([k, v, lab]) => {
      if (k === "x") { s += P.seg(v, y0, v, y1, st); s += P.text(v + 0.2, y1 - 0.5, lab || `x = ${num(v)}`, { size: 13, b: true, a: "start" }); }
      if (k === "y") { s += P.seg(x0, v, x1, v, st); s += P.text(x1 - 0.2, v >= 0 ? v + 0.5 : v - 0.5, lab || `y = ${num(v)}`, { size: 13, b: true, a: "end" }); }
      if (k === "yx") { const lo = Math.max(x0, y0), hi = Math.min(x1, y1); s += P.seg(lo, lo, hi, hi, st); s += P.text(hi - 1.5, hi - 0.4, "y = x", { size: 13, b: true, a: "end" }); }
      if (k === "ynx") { const lo = Math.max(x0, -y1), hi = Math.min(x1, -y0); s += P.seg(lo, -lo, hi, -hi, st); s += P.text(hi - 1.5, -hi + 0.4, "y = −x", { size: 13, b: true, a: "end" }); }
    });
    (extra.rays || []).forEach(r => s += P.seg(...r, { dash: "4 4", w: 1.3, c: INKC }));
    shapes.forEach(sh => { s += P.poly(sh.p, { c: INKC, fill: FILL, dash: sh.dash }); if (sh.l) { const [cx, cy] = sh.at || mid(sh.p); s += P.text(cx, cy, sh.l, { size: 14, b: true }); } });
    (extra.vl || []).forEach(([x, y, lab, dx = -10, dy = 10]) => s += `<text x="${(P.x(x) + dx).toFixed(1)}" y="${(P.y(y) + dy).toFixed(1)}" font-size="13" font-weight="700" text-anchor="middle" dominant-baseline="middle">${lab}</text>`);
    (extra.dots || []).forEach(([x, y, lab, dx = 7, dy = -11, a = "start"]) => s += P.pt(x, y, lab, { b: true, dx, dy, a }));
    return s;
  }, o.label || "Shapes on a coordinate grid.");
}

// Plain squared grid (no axes). y goes up. shapes: [{p, l, at, dash}]; lines: [[x1, y1, x2, y2]]; dots: [[x, y, label]].
function sqBody(o, shapes, extra = {}) {
  const S = o.u || 20, W = o.w, H = o.h, X = x => x * S, Y = y => (H - y) * S;
  let s = "";
  for (let i = 0; i <= W; i++) s += ln(X(i), 0, X(i), Y(0), { c: "#c9d6f0", w: 1 });
  for (let j = 0; j <= H; j++) s += ln(0, Y(j), X(W), Y(j), { c: "#c9d6f0", w: 1 });
  (extra.lines || []).forEach(([a, b, c, d]) => s += ln(X(a), Y(b), X(c), Y(d), { dash: "6 4", w: 2, c: INKC }));
  shapes.forEach(sh => { s += poly(sh.p.map(([x, y]) => [X(x), Y(y)]), { c: INKC, fill: FILL, w: 2.2, dash: sh.dash }); if (sh.l) { const [cx, cy] = sh.at || mid(sh.p); s += t(X(cx), Y(cy), sh.l, { size: 14, b: true }); } });
  (extra.dots || []).forEach(([x, y, lab]) => s += dot(X(x), Y(y), { r: 4 }) + (lab ? t(X(x) + 7, Y(y) - 10, lab, { size: 13, b: true, a: "start" }) : ""));
  return { s, W: W * S, H: H * S };
}
const sq = (o, shapes, extra) => { const b = sqBody(o, shapes, extra); return svg(b.W + 4, b.H + 4, `<g transform="translate(2,2)">${b.s}</g>`, o.label || "Shapes on a squared grid.", o.max || b.W + 4); };
// Several small grids side by side, each with a letter above it.
function panels(list, label) {
  let s = "", x = 0, H = 0;
  list.forEach(([lab, o, shapes, extra]) => { const b = sqBody(o, shapes, extra); s += t(x + b.W / 2, 12, lab, { size: 15, b: true }) + `<g transform="translate(${x},26)">${b.s}</g>`; x += b.W + 18; H = Math.max(H, b.H); });
  return svg(x - 14, H + 30, `<g transform="translate(2,0)">${s}</g>`, label, x);
}

// Shapes for squared grids: {p: points, at: label point}.
const sh = (p, at) => ({ p, at });
const mapS = (S, f) => ({ p: f(S.p), at: f([S.at])[0] });
const mv = (S, a, b, l) => ({ ...mapS(S, q => tr(q, a, b)), l });
const norm = S => { const mx = Math.min(...S.p.map(q => q[0])), my = Math.min(...S.p.map(q => q[1])); return mapS(S, q => tr(q, -mx, -my)); };
const R90 = S => norm(mapS(S, q => rotCW(q)));
const R180 = S => norm(mapS(S, q => rot180(q)));
const R270 = S => norm(mapS(S, q => rotACW(q)));
const MIR = S => norm(mapS(S, q => refX(q, 0)));
const FLIP = S => norm(mapS(S, q => refY(q, 0)));
const SCALE = (S, k) => mapS(S, q => enl(q, k));
const L0 = sh([[0, 0], [2, 0], [2, 1], [1, 1], [1, 3], [0, 3]], [0.5, 0.5]);   // L-shape, 2 wide, 3 tall
const T0 = sh([[0, 0], [3, 0], [0, 2]], [0.8, 0.6]);                             // right-angled triangle, 3 by 2
const lab = (S, l) => ({ ...S, l });

const DESC = { tr: "Translation: the column vector", ref: "Reflection: the equation of the mirror line", rot: "Rotation: the angle, the direction and the centre", enl: "Enlargement: the scale factor and the centre" };

// ======================= U196 Translation =======================
NOTES.U196 = (() => {
  const nId = sq({ w: 15, h: 6, label: "Shape P and three other shapes A, B and C on a squared grid. A is the same way round as P." }, [mv(L0, 1, 2, "P"), mv(L0, 5, 1, "A"), mv(MIR(L0), 9, 2, "B"), mv(R180(L0), 12, 1, "C")]);
  const sId = sq({ w: 17, h: 8, label: "Triangle Q and six triangles A to F. A, C and E are the same way round as Q." }, [mv(T0, 1, 5, "Q"), mv(T0, 5, 1, "A"), mv(MIR(T0), 5, 5, "B"), mv(T0, 9, 5, "C"), mv(R90(T0), 9, 1, "D"), mv(T0, 13, 1, "E"), mv(R180(T0), 13, 5, "F")]);
  const nHV = sq({ w: 11, h: 8, label: "Triangle M. Triangle A is 6 squares to the right of M. Triangle B is 4 squares above M." }, [mv(T0, 1, 1, "M"), mv(T0, 7, 1, "A"), mv(T0, 1, 5, "B")]);
  const sHV = sq({ w: 9, h: 9, label: "L-shape T. Shape A is 5 squares to the right of T. Shape B is 4 squares above T." }, [mv(L0, 1, 1, "T"), mv(L0, 6, 1, "A"), mv(L0, 1, 5, "B")]);
  const nDesc = sq({ w: 8, h: 7, label: "Triangle P and triangle T, which is 3 squares right and 4 squares up from P." }, [mv(T0, 1, 1, "P"), mv(T0, 4, 4, "T")]);
  const Tn = mv(T0, 3, 5, "T");
  const nDraw = sq({ w: 11, h: 10, label: "Triangle T, its image A after a translation of 4 right and 2 up, and its image B after 1 left and 4 down." }, [Tn, mv(Tn, 4, 2, "A"), mv(Tn, -1, -4, "B")]);
  const D = [[1, 1], [3, 1], [3, 3]], D2 = tr(D, -4, 2);
  const g2 = (shapes, label) => grid({ x0: -6, x1: 6, y0: 0, y1: 6, u: 20, label }, shapes);
  const Q4 = [[-5, 1], [-2, 1], [-2, 3], [-4, 4]], Q4i = tr(Q4, 4, -2);
  const sD1 = mv(T0, 4, 4, "H"), sD2 = mv(L0, 5, 3, "K");
  const K = [[-5, 1], [-3, 1], [-5, 4]], L = [[2, 4], [4, 4], [4, 6], [2, 5]];
  const F1 = [[1, 1], [4, 1], [4, 3], [2, 4]], F2 = [[-4, 4], [-2, 4], [-2, 1]];
  const eP = [[-3, -2], [0, -2], [-3, 2]], eA = [[-5, 2], [-3, 2], [-5, 5]], eB = [[-4, 1], [-2, 1], [-2, 4], [-3, 4]];
  return {
    notes: [
      { h: "1. Which shapes are translations?" },
      { p: "A **translation** slides a shape. Every point moves the same distance in the same direction. The image is the same size and the **same way round**: it is not rotated or reflected." },
      { ex: { q: "Which of the shapes A, B and C are translations of shape P?", svg: nId, w: ["B is a mirror image of P, so it has been reflected", "C has been rotated 180°", "**Only A** is the same way round"] } },
      { h: "2. Moving across or up" },
      { key: ["A column vector {{a,b}} describes a translation.", "Top number: right (+) or left (−).", "Bottom number: up (+) or down (−)."] },
      { ex: { q: "(a) What vector translates M to A? (b) What vector translates M to B?", svg: nHV, w: ["(a) Pick a corner of M and count to the same corner of A: 6 right, 0 up: **{{6,0}}**", "(b) 0 across, 4 up: **{{0,4}}**"] } },
      { h: "3. Describing a translation" },
      { p: "To describe a translation fully, write **\"A translation by the vector\"** and give the column vector." },
      { ex: { q: "Describe fully the transformation from shape P to shape T.", svg: nDesc, w: ["Choose one corner of P and find the same corner on T", "It moves 3 right and 4 up", "**A translation by the vector {{3,4}}**"] } },
      { h: "4. Translating with negative numbers" },
      { ex: { q: "Translate triangle T by {{4,2}} and label it A. Then translate T by {{−1,−4}} and label it B.", svg: nDraw, w: ["{{4,2}}: move every corner 4 right and 2 up", "{{−1,−4}}: move every corner 1 left and 4 down"] } },
      { h: "5. Describing a translation on a coordinate grid" },
      { ex: { q: "Describe fully the transformation from shape D to shape E.", svg: g2([{ p: D, l: "D" }, { p: D2, l: "E" }], "Triangle D with corners (1, 1), (3, 1), (3, 3) and triangle E with corners (−3, 3), (−1, 3), (−1, 5)."), w: ["The corner (1, 1) moves to (−3, 3)", "x: 1 → −3 is 4 left. y: 1 → 3 is 2 up", "**A translation by the vector {{−4,2}}**"] } },
      { h: "6. Translating on a four-quadrant grid" },
      { ex: { q: "Translate shape ABCD by the vector {{4,−2}}.", svg: big(grid({ label: "Quadrilateral ABCD and its image after a translation of 4 right and 2 down." }, [{ p: Q4, l: "" }, { p: Q4i, l: "", dash: "6 4" }], { vl: [[-5, 1, "A", -10, 10], [-2, 1, "B", 10, 10], [-2, 3, "C", 10, -6], [-4, 4, "D", -8, -10]] })), w: ["Move each corner 4 right and 2 down", "A (−5, 1) → (−1, −1), B (−2, 1) → (2, −1), C (−2, 3) → (2, 1), D (−4, 4) → (0, 2)", "The image is shown dashed"] } },
      { tip: "Count from a corner of the first shape to the **same** corner of the image, not to the nearest edge." }
    ],
    sheet: {
      title: "Translation",
      intro: "Write vectors as column vectors.",
      toolkit: ["{{a,b}}: a right (+) or left (−),  b up (+) or down (−)", "Describe: A translation by the vector {{a,b}}"],
      sections: [
        { name: "Section A – Spot the translations", qs: [
          { q: "Which of the triangles A to F are translations of triangle Q?", svg: big(sId), a: "A, C and E", w: ["B and F are reflections or rotations: they are not the same way round", "D has been rotated"] }
        ] },
        { name: "Section B – Across or up", note: "Use the diagram.", svg: sHV, cols: 2, qs: [
          { q: "What vector translates shape T to shape A?", a: "{{5,0}}" },
          { q: "What vector translates shape T to shape B?", a: "{{0,4}}" },
          { q: "What vector translates shape A to shape T?", a: "{{−5,0}}", w: ["5 to the left"] },
          { q: "What vector translates shape B to shape T?", a: "{{0,−4}}", w: ["4 down"] }
        ] },
        { name: "Section C – Describe the translation", note: "Describe fully the transformation from the first shape to the second.", cols: 2, qs: [
          { q: "A to B", svg: sq({ w: 10, h: 5, label: "Triangle A and triangle B, 5 right and 1 up from A." }, [mv(T0, 1, 1, "A"), mv(T0, 6, 2, "B")]), a: "A translation by the vector {{5,1}}" },
          { q: "C to D", svg: sq({ w: 7, h: 8, label: "L-shape C and L-shape D, 3 right and 3 up from C." }, [mv(L0, 1, 1, "C"), mv(L0, 4, 4, "D")]), a: "A translation by the vector {{3,3}}" }
        ] },
        { name: "Section D – Translate the shape", qs: [
          { q: "Translate triangle H by {{3,1}} and label it A. Then translate H by {{−2,−3}} and label it B.", svg: big(sq({ w: 11, h: 8, label: "Triangle H on a squared grid." }, [sD1])), a: "See the diagram", w: ["{{3,1}}: 3 right, 1 up", "{{−2,−3}}: 2 left, 3 down"], asvg: big(sq({ w: 11, h: 8 }, [sD1, mv(sD1, 3, 1, "A"), mv(sD1, -2, -3, "B")])) },
          { q: "Translate shape K by {{−4,2}} and label it A. Then translate K by {{2,−3}} and label it B.", svg: big(sq({ w: 10, h: 9, label: "L-shape K on a squared grid." }, [sD2])), a: "See the diagram", w: ["{{−4,2}}: 4 left, 2 up", "{{2,−3}}: 2 right, 3 down"], asvg: big(sq({ w: 10, h: 9 }, [sD2, mv(sD2, -4, 2, "A"), mv(sD2, 2, -3, "B")])) }
        ] },
        { name: "Section E – Describe on a coordinate grid", note: "Describe fully the transformation from the first shape to the second.", cols: 2, qs: [
          { q: "K to L", svg: g2([{ p: K, l: "K" }, { p: tr(K, 6, 1), l: "L" }], "Triangle K and triangle L on a coordinate grid."), a: "A translation by the vector {{6,1}}", w: ["(−5, 1) → (1, 2)"] },
          { q: "M to N", svg: g2([{ p: L, l: "M" }, { p: tr(L, -7, -3), l: "N" }], "Quadrilateral M and quadrilateral N on a coordinate grid."), a: "A translation by the vector {{−7,−3}}", w: ["(2, 4) → (−5, 1)"] }
        ] },
        { name: "Section F – Translate on a coordinate grid", qs: [
          { q: "Translate shape S by the vector {{−5,1}}.", svg: big(grid({}, [{ p: F1, l: "S" }])), a: "See the diagram", w: ["Corners: (−4, 2), (−1, 2), (−1, 4), (−3, 5)"], asvg: big(grid({}, [{ p: F1, l: "S" }, { p: tr(F1, -5, 1), l: "", dash: "6 4" }])) },
          { q: "Translate triangle T by the vector {{3,−4}}.", svg: big(grid({}, [{ p: F2, l: "T" }])), a: "See the diagram", w: ["Corners: (−1, 0), (1, 0), (1, −3)"], asvg: big(grid({}, [{ p: F2, l: "T" }, { p: tr(F2, 3, -4), l: "", dash: "6 4" }])) }
        ] },
        { name: "Section G – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
          { q: "Describe fully the transformation from A to B.", svg: sq({ w: 10, h: 6, label: "Triangle A and triangle B, 5 right and 2 up from A." }, [mv(T0, 1, 1, "A"), mv(T0, 6, 3, "B")]), lines: ["A translation by the vector {{2,5}}"], a: "A translation by the vector {{5,2}}", w: ["The top number is the move across, the bottom number is the move up"] },
          { q: "Translate the point (−2, 3) by {{−3,4}}.", lines: ["(−2 + 3, 3 + 4) = (1, 7)"], a: "(−5, 7)", w: ["−3 means 3 to the left: −2 − 3 = −5"] }
        ] }
      ],
      ext: { qs: [
        { q: "Shape P is translated by the vector {{k,2k}}. Its corner R lands on the point X. Find k.", svg: big(grid({ y0: -4, y1: 7, label: "Triangle P with corner R at (−3, −2), and a point X at (1, 6)." }, [{ p: eP, l: "P", at: [-2, -0.6] }], { dots: [[-3, -2, ""], [1, 6, "X"]], vl: [[-3, -2, "R", -10, 10]] })), a: "k = 4", w: ["R (−3, −2) moves to X (1, 6): 4 right and 8 up", "k = 4 and 2k = 8 ✓"] },
        { q: "Shape A is translated by {{4,−3}} to give shape B (not drawn). Shape B is then translated to give shape C. Find the vector that translates B to C.", svg: big(grid({ label: "Triangle A and triangle C on a coordinate grid." }, [{ p: eA, l: "A" }, { p: tr(eA, 7, -6), l: "C" }])), a: "{{3,−3}}", w: ["A to C: (−5, 2) → (2, −4) is {{7,−6}}", "7 − 4 = 3 and −6 − (−3) = −3"] },
        { q: "Shape B is the image of shape A after a translation by {{−5,6}}. Draw shape A.", svg: big(grid({ label: "Shape B on a coordinate grid." }, [{ p: eB, l: "B" }])), a: "See the diagram", w: ["Undo the move: 5 right and 6 down", "A has corners (1, −5), (3, −5), (3, −2), (2, −2)"], asvg: big(grid({}, [{ p: eB, l: "B" }, { p: tr(eB, 5, -6), l: "A" }])) }
      ] }
    }
  };
})();

// ======================= U799 Reflection =======================
NOTES.U799 = (() => {
  const W = mv(L0, 1, 1, "W"), wl = [[5, 0, 5, 5]];
  const nId = panels([
    ["A", { w: 10, h: 5, u: 16 }, [W, mv(L0, 6, 1, "")], { lines: wl }],
    ["B", { w: 10, h: 5, u: 16 }, [W, { ...mapS(W, q => refX(q, 5)), l: "" }], { lines: wl }],
    ["C", { w: 10, h: 5, u: 16 }, [W, mv(R180(L0), 6, 1, "")], { lines: wl }]
  ], "Three grids A, B and C. Each shows shape W, a dashed mirror line, and a possible image.");
  const G = mv(T0, 1, 2, "G"), gl = [[5, 0, 5, 5]];
  const sId = panels([
    ["A", { w: 10, h: 5, u: 14 }, [G, mv(T0, 6, 2, "")], { lines: gl }],
    ["B", { w: 10, h: 5, u: 14 }, [G, mv(R180(T0), 6, 2, "")], { lines: gl }],
    ["C", { w: 10, h: 5, u: 14 }, [G, { ...mapS(G, q => refX(q, 5)), l: "" }], { lines: gl }],
    ["D", { w: 10, h: 5, u: 14 }, [G, mv(MIR(T0), 6, 0, "")], { lines: gl }]
  ], "Four grids A to D. Each shows triangle G, a dashed mirror line, and a possible image.");
  const nT = [[1, 1], [4, 1], [1, 3]];
  const sR = [[-5, 1], [-2, 1], [-2, 3], [-4, 3]], sS = [[2, 2], [5, 2], [2, 5]];
  const nH = [[1, 2], [3, 2], [1, 5]];
  const sM = [[1, 3], [4, 3], [1, 5]], sN = [[1, -2], [3, -2], [3, 1]];
  const nP = [[-5, 1], [-2, 1], [-5, 3]];
  const sC = [[2, 1], [5, 1], [2, 4]], sE = [[-4, -1], [-1, -3], [-4, -4]];
  const nA = [[-4, 1], [-2, 1], [-4, 4]];
  const sB = [[-5, 1], [-3, 1], [-3, 4]], sF = [[1, 4], [4, 4], [1, 6]];
  const iA = [[5, 4], [3, 1], [8, 2]], iB = [[7, 5], [3, 7], [6, 9]];
  const yA = [[3, 1], [6, 1], [5, 3], [3, 3]];
  const yH = [[1, 3], [3, 3], [1, 5]];
  const gS = [[2, -1], [5, -1], [5, -3]], gE = [[2, 1], [5, 1], [5, 2]], gK = [[1, 3], [4, 3], [1, 5]];
  const mP = [[1, 5], [4, 5], [1, 7]];
  const e1 = [[3, 2], [5, 2], [3, 4]], e1b = refX(e1, 1), e1c = refY(e1b, -1);
  const e2 = [[1, 1], [4, 4], [4, 1]];
  const e3 = [[-4, 1], [-2, 1], [-4, 4]];
  const g = (o, shapes, extra) => big(grid(o, shapes, extra));
  return {
    notes: [
      { h: "1. Which shape is a reflection?" },
      { p: "A **reflection** reflects a shape in a mirror line. The image is a mirror image, the same size, and each point is the **same distance** from the mirror line as before, on the other side." },
      { ex: { q: "Which option shows a reflection of shape W in the dashed line?", svg: big(nId), w: ["A is the same way round: a translation", "C has been rotated 180°: a rotation", "**B**: a mirror image, the same distance from the line"] } },
      { h: "2. Reflecting in an axis" },
      { key: ["The x-axis is the line y = 0 (across).", "The y-axis is the line x = 0 (up and down)."] },
      { ex: { q: "Reflect triangle T in the x-axis.", svg: g({ label: "Triangle T above the x-axis and its reflection below it." }, [{ p: nT, l: "T" }, { p: refY(nT, 0), l: "", dash: "6 4" }]), w: ["Each corner goes the same distance below the x-axis as it was above", "(1, 1) → (1, −1), (4, 1) → (4, −1), (1, 3) → (1, −3)"] } },
      { h: "3. Reflecting in x = a or y = b" },
      { p: "The line **x = a** is vertical. The line **y = b** is horizontal. Draw the mirror line first." },
      { ex: { q: "Reflect shape H in the line x = 4.", svg: g({ x0: 0, x1: 9, y0: 0, y1: 6, label: "Triangle H to the left of the line x = 4 and its reflection to the right." }, [{ p: nH, l: "H" }, { p: refX(nH, 4), l: "", dash: "6 4" }], { lines: [["x", 4]] }), w: ["x = 4 is a vertical line through 4 on the x-axis", "(3, 2) is 1 left of the line, so its image is 1 right: (5, 2)", "(1, 2) is 3 left, so its image is 3 right: (7, 2)"] } },
      { h: "4. Describing a reflection in an axis" },
      { ex: { q: "Describe fully the transformation from shape P to shape Q.", svg: g({ y0: -1, y1: 5, label: "Triangle P on the left and its mirror image Q on the right of the y-axis." }, [{ p: nP, l: "P" }, { p: refX(nP, 0), l: "Q" }]), w: ["Q is a mirror image of P, the same distance from the y-axis", "**A reflection in the y-axis**"] } },
      { h: "5. Describing any reflection" },
      { ex: { q: "Describe fully the transformation from shape A to shape A′.", svg: g({ y0: -1, y1: 5, label: "Triangle A and its mirror image A prime." }, [{ p: nA, l: "A" }, { p: refX(nA, 1), l: "A′" }]), w: ["Matching corners (−2, 1) and (4, 1) are the same distance from the mirror line", "Halfway between x = −2 and x = 4 is x = 1", "**A reflection in the line x = 1**"] } },
      { h: "6. When the mirror line touches the shape" },
      { p: "A point **on** the mirror line does not move. It is called **invariant**." },
      { ex: { q: "(a) Reflect shape A in the line x = 5. (b) One vertex is invariant. Write down its coordinates.", svg: g({ x0: 0, x1: 10, y0: 0, y1: 6, label: "Triangle A crossing the line x = 5 with one corner on the line, and its reflection shown dashed." }, [{ p: iA, l: "A", at: [5.3, 2.4] }, { p: refX(iA, 5), l: "", dash: "6 4" }], { lines: [["x", 5]] }), w: ["(a) Reflect each corner: (3, 1) → (7, 1), (8, 2) → (2, 2)", "(b) (5, 4) is on the mirror line, so it stays put: **(5, 4)**"] } },
      { h: "7. Reflecting in y = x" },
      { p: "The line **y = x** goes diagonally through (0, 0), (1, 1), (2, 2). To reflect in it, **swap** the coordinates: (x, y) → (y, x)." },
      { ex: { q: "Reflect shape ABCD in the line y = x.", svg: g({ label: "Quadrilateral ABCD and its reflection in the line y = x, shown dashed." }, [{ p: yA, l: "" }, { p: refYX(yA), l: "", dash: "6 4" }], { lines: [["yx"]], vl: [[3, 1, "A", -8, 10], [6, 1, "B", 10, -10], [5, 3, "C", 10, -8], [3, 3, "D", 10, 12]] }), w: ["A (3, 1) → (1, 3), B (6, 1) → (1, 6), C (5, 3) → (3, 5)", "D (3, 3) is on the line, so it stays put"] } },
      { h: "8. Describing a reflection in y = x or y = −x" },
      { p: "The line **y = −x** goes through (0, 0), (1, −1), (2, −2). Reflecting in it: (x, y) → (−y, −x)." },
      { ex: { q: "Describe fully the transformation from shape H to shape H′.", svg: g({ label: "Triangle H in the top right and triangle H prime in the bottom left." }, [{ p: yH, l: "H" }, { p: refYNX(yH), l: "H′" }]), w: ["(1, 3) → (−3, −1): the coordinates swap and both change sign", "**A reflection in the line y = −x**"] } },
      { tip: "x = 3 is a **vertical** line (every point on it has x-coordinate 3). y = 3 is **horizontal**. These are easy to mix up." }
    ],
    sheet: {
      title: "Reflection",
      intro: "Use a ruler. Check each image is the same distance from the mirror line.",
      toolkit: ["x = a: vertical line      y = b: horizontal line", "y = x: (x, y) → (y, x)      y = −x: (x, y) → (−y, −x)"],
      sections: [
        { name: "Section A – Which is a reflection?", qs: [
          { q: "Which option shows a reflection of triangle G in the dashed line?", svg: big(sId), a: "C", w: ["A is a translation and B is a rotation", "D is a mirror image but in the wrong place: it is not the same distance from the line"] }
        ] },
        { name: "Section B – Reflect in an axis", qs: [
          { q: "Reflect shape R in the y-axis.", svg: g({}, [{ p: sR, l: "R" }]), a: "See the diagram", w: ["(−5, 1) → (5, 1), (−2, 1) → (2, 1), (−2, 3) → (2, 3), (−4, 3) → (4, 3)"], asvg: g({}, [{ p: sR, l: "R" }, { p: refX(sR, 0), l: "", dash: "6 4" }]) },
          { q: "Reflect triangle S in the x-axis.", svg: g({}, [{ p: sS, l: "S" }]), a: "See the diagram", w: ["(2, 2) → (2, −2), (5, 2) → (5, −2), (2, 5) → (2, −5)"], asvg: g({}, [{ p: sS, l: "S" }, { p: refY(sS, 0), l: "", dash: "6 4" }]) }
        ] },
        { name: "Section C – Reflect in x = a or y = b", qs: [
          { q: "Draw the line y = 2. Reflect triangle M in the line y = 2.", svg: g({}, [{ p: sM, l: "M" }]), a: "See the diagram", w: ["(1, 3) → (1, 1), (4, 3) → (4, 1), (1, 5) → (1, −1)"], asvg: g({}, [{ p: sM, l: "M" }, { p: refY(sM, 2), l: "", dash: "6 4" }], { lines: [["y", 2]] }) },
          { q: "Draw the line x = −1. Reflect triangle N in the line x = −1.", svg: g({}, [{ p: sN, l: "N" }]), a: "See the diagram", w: ["(1, −2) → (−3, −2), (3, −2) → (−5, −2), (3, 1) → (−5, 1)"], asvg: g({}, [{ p: sN, l: "N" }, { p: refX(sN, -1), l: "", dash: "6 4" }], { lines: [["x", -1]] }) }
        ] },
        { name: "Section D – Describe a reflection in an axis", note: "Describe fully the transformation from the first shape to the second.", cols: 2, qs: [
          { q: "C to D", svg: grid({ x0: -1, x1: 6, y0: -5, y1: 5, u: 20, label: "Triangle C above the x-axis and triangle D below it." }, [{ p: sC, l: "C" }, { p: refY(sC, 0), l: "D" }]), a: "A reflection in the x-axis" },
          { q: "E to F", svg: grid({ x0: -5, x1: 5, y0: -5, y1: 1, u: 20, label: "Triangle E left of the y-axis and triangle F right of it." }, [{ p: sE, l: "E" }, { p: refX(sE, 0), l: "F" }]), a: "A reflection in the y-axis" }
        ] },
        { name: "Section E – Describe any reflection", note: "Describe fully the transformation from the first shape to the second.", cols: 2, qs: [
          { q: "B to B′", svg: grid({ x0: -6, x1: 4, y0: -1, y1: 5, u: 20, label: "Triangle B and triangle B prime." }, [{ p: sB, l: "B" }, { p: refX(sB, -1), l: "B′" }]), a: "A reflection in the line x = −1", w: ["Halfway between x = −3 and x = 1"] },
          { q: "F to F′", svg: grid({ x0: -1, x1: 5, y0: -1, y1: 7, u: 20, label: "Triangle F and triangle F prime." }, [{ p: sF, l: "F" }, { p: refY(sF, 3), l: "F′" }]), a: "A reflection in the line y = 3", w: ["Halfway between y = 4 and y = 2"] }
        ] },
        { name: "Section F – Invariant points", qs: [
          { q: "Reflect shape B in the line y = 5. Label the image B′.", svg: g({ x0: 0, x1: 10, y0: 0, y1: 9 }, [{ p: iB, l: "B" }], { lines: [["y", 5]] }), a: "See the diagram", w: ["(3, 7) → (3, 3), (6, 9) → (6, 1)"], asvg: g({ x0: 0, x1: 10, y0: 0, y1: 9 }, [{ p: iB, l: "B" }, { p: refY(iB, 5), l: "B′", dash: "6 4" }], { lines: [["y", 5]] }) },
          { q: "In the reflection that maps B onto B′, one vertex is invariant. Write down its coordinates.", a: "(7, 5)", w: ["It is on the mirror line, so it does not move"] }
        ] },
        { name: "Section G – Reflections in y = x and y = −x", qs: [
          { q: "Reflect triangle S in the line y = x.", svg: g({}, [{ p: gS, l: "S" }], { lines: [["yx"]] }), a: "See the diagram", w: ["Swap the coordinates: (2, −1) → (−1, 2), (5, −1) → (−1, 5), (5, −3) → (−3, 5)"], asvg: g({}, [{ p: gS, l: "S" }, { p: refYX(gS), l: "", dash: "6 4" }], { lines: [["yx"]] }) },
          { q: "Describe fully the transformation from E to E′.", svg: big(grid({ x0: -1, x1: 6, y0: -1, y1: 6, u: 20, label: "Triangle E and triangle E prime." }, [{ p: gE, l: "E" }, { p: refYX(gE), l: "E′" }])), a: "A reflection in the line y = x", w: ["(2, 1) → (1, 2): the coordinates swap"] },
          { q: "Describe fully the transformation from K to K′.", svg: big(grid({ x0: -6, x1: 5, y0: -5, y1: 6, u: 20, label: "Triangle K and triangle K prime." }, [{ p: gK, l: "K" }, { p: refYNX(gK), l: "K′" }])), a: "A reflection in the line y = −x", w: ["(1, 3) → (−3, −1): swap and change both signs"] }
        ] },
        { name: "Section H – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
          { q: "Reflect the point (2, 3) in the line x = 4.", lines: ["(2, 5)"], a: "(6, 3)", w: ["x = 4 is vertical, so only x changes", "(2, 3) is 2 left of the line, so the image is 2 right of it"] },
          { q: "Describe fully the transformation from P to Q.", svg: big(grid({ x0: -1, x1: 6, y0: -1, y1: 8, u: 20, label: "Triangle P and triangle Q, one above the other." }, [{ p: mP, l: "P" }, { p: refY(mP, 4), l: "Q" }])), lines: ["A reflection in the line x = 4"], a: "A reflection in the line y = 4", w: ["The mirror line is horizontal, so it is y = 4, not x = 4"] }
        ] }
      ],
      ext: { qs: [
        { q: "Reflect shape A in the line x = 1 to give B. Then reflect B in the line y = −1 to give C. Describe fully the single transformation that maps A onto C.", svg: g({ label: "Triangle A with the lines x = 1 and y = −1 drawn." }, [{ p: e1, l: "A" }], { lines: [["x", 1], ["y", -1]] }), a: "A rotation of 180° about (1, −1)", w: ["B: (−1, 2), (−3, 2), (−1, 4)", "C: (−1, −4), (−3, −4), (−1, −6)", "C is A rotated 180° about the point where the lines cross"], asvg: g({}, [{ p: e1, l: "A" }, { p: e1b, l: "B" }, { p: e1c, l: "C" }], { lines: [["x", 1], ["y", -1]] }) },
        { q: "Triangle T is reflected in the line y = x. Which vertices of T are invariant? Explain why.", svg: g({ x0: -1, x1: 6, y0: -1, y1: 6, label: "Triangle T with corners (1, 1), (4, 4) and (4, 1), and the line y = x." }, [{ p: e2, l: "T", at: [3.2, 1.9] }], { lines: [["yx"]] }), a: "(1, 1) and (4, 4)", w: ["Both are on the line y = x, so swapping their coordinates changes nothing", "(4, 1) moves to (1, 4)"] },
        { q: "Shape A is reflected onto shape B. Find the equation of the mirror line.", svg: g({ y0: -1, y1: 5, label: "Triangle A on the left and triangle B on the right." }, [{ p: e3, l: "A" }, { p: refX(e3, 0.5), l: "B" }]), a: "x = 0.5", w: ["The matching corners (−2, 1) and (3, 1) are the same distance from the line", "(−2 + 3) ÷ 2 = 0.5"] }
      ] }
    }
  };
})();

// ======================= U696 Rotation =======================
NOTES.U696 = (() => {
  const nId = sq({ w: 15, h: 5, label: "L-shape P and three shapes A, B and C." }, [mv(L0, 1, 1, "P"), mv(R90(L0), 5, 1, "A"), mv(MIR(L0), 9, 1, "B"), mv(R180(L0), 12, 1, "C")]);
  const sId = sq({ w: 16, h: 8, label: "Triangle P and six triangles A to F." }, [mv(T0, 1, 5, "P"), mv(MIR(T0), 5, 5, "A"), mv(R90(T0), 5, 1, "B"), mv(R180(T0), 9, 5, "C"), mv(MIR(R90(T0)), 9, 1, "D"), mv(R270(T0), 13, 1, "E"), mv(FLIP(T0), 13, 5, "F")]);
  const nAng = (() => { const A = mv(L0, 2, 3, "A"), A2 = { ...mapS(A, q => rotCW(q, [5, 3])), l: "A′" }; return sq({ w: 10, h: 7, label: "L-shape A and its image A prime, rotated 90° clockwise about the marked point." }, [A, A2], { dots: [[5, 3, ""]] }); })();
  const sAng1 = (() => { const H = mv(T0, 1, 1, "H"); return sq({ w: 10, h: 6, label: "Triangle H and its image H prime, with the centre of rotation marked." }, [H, { ...mapS(H, q => rot180(q, [5, 3])), l: "H′" }], { dots: [[5, 3, ""]] }); })();
  const sAng2 = (() => { const K = mv(L0, 1, 1, "K"); return sq({ w: 10, h: 5, label: "L-shape K and its image K prime, with the centre of rotation marked." }, [K, { ...mapS(K, q => rotACW(q, [5, 4])), l: "K′" }], { dots: [[5, 4, ""]] }); })();
  const q1 = (o, shapes, extra) => big(grid({ x0: 0, x1: 10, y0: 0, y1: 10, u: 20, ...o }, shapes, extra));
  const r1 = [[5, 5], [8, 5], [5, 7]], r2 = [[4, 4], [4, 7], [6, 7]];
  const r3 = [[3, 7], [3, 9], [5, 9]], r4 = [[2, 6], [5, 6], [2, 8]], r5 = [[7, 3], [7, 6], [9, 6]];
  const o1 = [[0, 0], [0, 3], [2, 3]], o2 = [[0, 0], [3, 0], [3, 2]];
  const c1 = [[3, 1], [6, 1], [3, 3]], c2 = [[1, 4], [4, 4], [4, 6]];
  const t1 = [[2, 2], [2, 4], [5, 1]], t1i = rotCW(t1, [5, 1]);
  const t2 = [[3, 2], [6, 2], [3, 4]], t2i = rotACW(t2, [3, 2]);
  const b1 = [[2, 2], [5, 2], [2, 4]], b2 = [[5, -2], [7, -2], [5, -5]], b3 = [[-5, -2], [-2, -2], [-5, -4]];
  const m2 = [[2, 3], [5, 3], [2, 5]];
  const e1 = [[3, 3], [5, 3], [3, 6]], e2 = [[1, 2], [4, 2], [1, 4]], e3 = [[3, 2], [5, 2], [3, 5]];
  const g = (o, shapes, extra) => big(grid(o, shapes, extra));
  return {
    notes: [
      { h: "1. Which shapes are rotations?" },
      { p: "A **rotation** turns a shape about a fixed point, the **centre of rotation**. The image is the same size. It is rotated, but it is **not** a mirror image." },
      { ex: { q: "Which of the shapes A, B and C are rotations of shape P?", svg: nId, w: ["A is P rotated 90°", "B is a mirror image of P, so it is a reflection", "C is P rotated 180°", "**A and C**"] } },
      { h: "2. The angle of rotation" },
      { key: ["A quarter turn is 90°.", "A half turn is 180°.", "Say clockwise or anticlockwise for 90°. A 180° turn is the same both ways."] },
      { ex: { q: "Work out the angle and direction of rotation from shape A to shape A′.", svg: nAng, w: ["Trace A, hold the marked point still and turn the tracing paper", "It fits A′ after a rotation of 90° clockwise (the way a clock's hands move)", "**90° clockwise**"] } },
      { h: "3. Rotating 180° when the shape touches the centre" },
      { steps: ["Trace the shape and mark the centre on the tracing paper.", "Hold the centre still with your pencil point.", "Turn the tracing paper through the angle.", "Draw the image where the tracing now sits."] },
      { ex: { q: "Rotate shape A by 180° about the point (5, 5).", svg: q1({ label: "Triangle A with one corner at (5, 5), and its image after a half turn about (5, 5), shown dashed." }, [{ p: r1, l: "A" }, { p: rot180(r1, [5, 5]), l: "", dash: "6 4" }], { dots: [[5, 5, ""]] }), w: ["The corner at (5, 5) stays put", "(8, 5) is 3 right of the centre, so its image is 3 left: (2, 5)", "(5, 7) is 2 above, so its image is 2 below: (5, 3)"] } },
      { h: "4. Rotating 90° when the shape touches the centre" },
      { ex: { q: "Rotate shape T by 90° clockwise about the point (3, 7).", svg: q1({ label: "Triangle T with a corner at (3, 7), and its image after a quarter turn clockwise about (3, 7), shown dashed." }, [{ p: r3, l: "T" }, { p: rotCW(r3, [3, 7]), l: "", dash: "6 4" }], { dots: [[3, 7, ""]] }), w: ["The side going up from (3, 7) now goes right", "(3, 9) → (5, 7) and (5, 9) → (5, 5)"] } },
      { h: "5. Describing a rotation about the origin" },
      { key: ["To describe a rotation give:", "1. the angle, 2. the direction, 3. the centre."] },
      { ex: { q: "Describe fully the transformation from shape C to shape D.", svg: g({ x0: -5, x1: 5, y0: -1, y1: 5, label: "Triangle C and triangle D, both with a corner at the origin." }, [{ p: o1, l: "C" }, { p: rotACW(o1), l: "D" }], { dots: [[0, 0, ""]] }), w: ["The shapes meet at (0, 0), so that is the centre", "The side along the y-axis is rotated to lie along the negative x-axis: a rotation of 90° anticlockwise", "**A rotation 90° anticlockwise about (0, 0)**"] } },
      { h: "6. Rotating about any point" },
      { ex: { q: "Rotate shape C by 180° about the point (2, −1).", svg: g({ label: "Triangle C, the centre (2, −1), and the image after a half turn, shown dashed." }, [{ p: c1, l: "C" }, { p: rot180(c1, [2, -1]), l: "", dash: "6 4" }], { dots: [[2, -1, ""]], vl: [[2, -1, "(2, −1)", 26, 12]] }), w: ["(3, 1) is 1 right and 2 up from the centre, so its image is 1 left and 2 down: (1, −3)", "(6, 1) → (−2, −3) and (3, 3) → (1, −5)"] } },
      { h: "7. Invariant points in a rotation" },
      { p: "The centre of rotation does not move. If a vertex is at the centre, that vertex is **invariant**." },
      { ex: { q: "(a) Describe fully the transformation from triangle ABC to triangle DEC. (b) Write down the coordinates of the invariant vertex.", svg: g({ x0: -1, x1: 9, y0: -1, y1: 6, label: "Triangle ABC and triangle DEC, which share the vertex C at (5, 1)." }, [{ p: t1, l: "" }, { p: t1i, l: "" }], { vl: [[2, 2, "A", -10, 4], [2, 4, "B", -10, -4], [5, 1, "C", 2, 14], [6, 4, "D", -6, -11], [8, 4, "E", 10, -8]] }), w: ["(a) C does not move, so C (5, 1) is the centre", "Trace ABC, hold C still and rotate the tracing paper: it fits DEC after a rotation of 90° clockwise", "**A rotation 90° clockwise about (5, 1)**", "(b) **(5, 1)**"] } },
      { h: "8. Describing a rotation about a point" },
      { p: "If the shapes do not touch, find the centre by trying points with tracing paper." },
      { ex: { q: "Describe fully the transformation from shape B to shape E.", svg: g({ y0: -1, y1: 6, label: "Triangle B and triangle E, which do not touch." }, [{ p: b1, l: "B" }, { p: rotACW(b1, [1, 0]), l: "E" }]), w: ["E is B rotated 90° anticlockwise", "Try centres with tracing paper: (1, 0) works", "(2, 2) is 1 right, 2 up from (1, 0) → 2 left, 1 up: (−1, 1) ✓", "**A rotation 90° anticlockwise about (1, 0)**"] } },
      { tip: "90° clockwise is the same as 270° anticlockwise. A 180° rotation needs no direction." }
    ],
    sheet: {
      title: "Rotation",
      intro: "Tracing paper is allowed.",
      toolkit: ["Describe: angle, direction, centre", "Quarter turn: 90°      Half turn: 180°"],
      sections: [
        { name: "Section A – Spot the rotations", qs: [
          { q: "Which of the triangles A to F are rotations of triangle P?", svg: big(sId), a: "B, C and E", w: ["A, D and F are mirror images of P, so they are reflections"] }
        ] },
        { name: "Section B – The angle of rotation", note: "Work out the angle and direction of rotation from the first shape to the second. The centre is marked.", cols: 2, qs: [
          { q: "H to H′", svg: sAng1, a: "180°" },
          { q: "K to K′", svg: sAng2, a: "90° anticlockwise" }
        ] },
        { name: "Section C – Rotate 180° about a corner", qs: [
          { q: "Rotate shape W by 180° about the point (4, 4).", svg: q1({}, [{ p: r2, l: "W", at: [4.7, 6.2] }], { dots: [[4, 4, ""]] }), a: "See the diagram", w: ["(4, 7) → (4, 1), (6, 7) → (2, 1)"], asvg: q1({}, [{ p: r2, l: "W", at: [4.7, 6.2] }, { p: rot180(r2, [4, 4]), l: "", dash: "6 4" }], { dots: [[4, 4, ""]] }) }
        ] },
        { name: "Section D – Rotate 90° about a corner", qs: [
          { q: "Rotate shape K by 90° anticlockwise about the point (2, 6).", svg: q1({}, [{ p: r4, l: "K" }], { dots: [[2, 6, ""]] }), a: "See the diagram", w: ["(5, 6) → (2, 9), (2, 8) → (0, 6)"], asvg: q1({}, [{ p: r4, l: "K" }, { p: rotACW(r4, [2, 6]), l: "", dash: "6 4" }], { dots: [[2, 6, ""]] }) },
          { q: "Rotate shape P by 90° clockwise about the point (7, 3).", svg: q1({}, [{ p: r5, l: "P", at: [7.6, 5] }], { dots: [[7, 3, ""]] }), a: "See the diagram", w: ["(7, 6) → (10, 3), (9, 6) → (10, 1)"], asvg: q1({}, [{ p: r5, l: "P", at: [7.6, 5] }, { p: rotCW(r5, [7, 3]), l: "", dash: "6 4" }], { dots: [[7, 3, ""]] }) }
        ] },
        { name: "Section E – Describe a rotation about the origin", qs: [
          { q: "Describe fully the transformation from shape D to shape F.", svg: g({ x0: -1, x1: 5, y0: -4, y1: 4, label: "Triangle D and triangle F, both with a corner at the origin." }, [{ p: o2, l: "D" }, { p: rotCW(o2), l: "F" }], { dots: [[0, 0, ""]] }), a: "A rotation 90° clockwise about (0, 0)" }
        ] },
        { name: "Section F – Rotate about a point", qs: [
          { q: "Rotate shape S by 180° about the point (−1, 3).", svg: g({ y0: -1, y1: 7 }, [{ p: c2, l: "S" }], { dots: [[-1, 3, ""]], vl: [[-1, 3, "(−1, 3)", -28, -12]] }), a: "See the diagram", w: ["(1, 4) → (−3, 2), (4, 4) → (−6, 2), (4, 6) → (−6, 0)"], asvg: g({ y0: -1, y1: 7 }, [{ p: c2, l: "S" }, { p: rot180(c2, [-1, 3]), l: "", dash: "6 4" }], { dots: [[-1, 3, ""]], vl: [[-1, 3, "(−1, 3)", -28, -12]] }) }
        ] },
        { name: "Section G – Invariant points", note: "Use the diagram.", svg: big(grid({ x0: -1, x1: 7, y0: -1, y1: 6, label: "Triangle ABC and triangle ADE, which share the vertex A at (3, 2)." }, [{ p: t2, l: "" }, { p: t2i, l: "" }], { vl: [[3, 2, "A", 6, 14], [6, 2, "B", 10, 10], [3, 4, "C", 10, -4], [3, 5, "D", 10, -6], [1, 2, "E", -10, 10]] })), qs: [
          { q: "Describe fully the transformation from triangle ABC to triangle ADE.", a: "A rotation 90° anticlockwise about (3, 2)", w: ["A stays put, so A is the centre", "AB goes right from A; AD goes up from A: a quarter turn anticlockwise"] },
          { q: "Write down the coordinates of the invariant vertex.", a: "(3, 2)" }
        ] },
        { name: "Section H – Describe a rotation about a point", note: "Describe fully the transformation from the first shape to the second.", qs: [
          { q: "C to H", svg: g({ label: "Triangle C and triangle H." }, [{ p: b2, l: "C" }, { p: rotACW(b2, [2, -2]), l: "H" }]), a: "A rotation 90° anticlockwise about (2, −2)", w: ["(5, −2) is 3 right of (2, −2) → 3 up: (2, 1) ✓"] },
          { q: "S to T", svg: g({ label: "Triangle S and triangle T." }, [{ p: b3, l: "S" }, { p: rotCW(b3, [-1, 0]), l: "T" }]), a: "A rotation 90° clockwise about (−1, 0)", w: ["(−2, −2) is 1 left, 2 down from (−1, 0) → 2 left, 1 up: (−3, 1) ✓"] }
        ] },
        { name: "Section I – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
          { q: "Rotate the point (3, 1) by 90° clockwise about (0, 0).", lines: ["(−1, 3)"], a: "(1, −3)", w: ["(−1, 3) is the anticlockwise answer", "Clockwise: (x, y) → (y, −x)"] },
          { q: "Describe fully the transformation from P to Q.", svg: big(grid({ x0: -4, x1: 6, y0: -1, y1: 6, u: 20, label: "Triangle P and triangle Q." }, [{ p: m2, l: "P" }, { p: rotACW(m2, [1, 1]), l: "Q" }])), lines: ["A rotation of 90°"], a: "A rotation 90° anticlockwise about (1, 1)", w: ["A rotation needs the angle, the direction and the centre"] }
        ] }
      ],
      ext: { qs: [
        { q: "Shape A is rotated 90° clockwise about (1, 1). The image is rotated 90° clockwise about (1, 1) again. Describe fully the single transformation that maps A onto the final shape.", svg: g({ label: "Triangle A and the point (1, 1)." }, [{ p: e1, l: "A" }], { dots: [[1, 1, "(1, 1)"]] }), a: "A rotation of 180° about (1, 1)", w: ["90° + 90° = 180° about the same centre", "Final corners: (−1, −1), (−3, −1), (−1, −4)"], asvg: g({}, [{ p: e1, l: "A" }, { p: rotCW(e1, [1, 1]), l: "", dash: "6 4" }, { p: rot180(e1, [1, 1]), l: "" }], { dots: [[1, 1, "(1, 1)"]] }) },
        { q: "Describe fully the transformation from shape P to shape Q.", svg: g({ label: "Triangle P and triangle Q." }, [{ p: e2, l: "P" }, { p: rotCW(e2, [-4, 3]), l: "Q" }]), a: "A rotation 90° clockwise about (−4, 3)", w: ["Q is P rotated 90° clockwise", "(1, 2) is 5 right, 1 down from (−4, 3) → 1 left, 5 down: (−5, −2) ✓"] },
        { q: "Shape A is rotated 90° anticlockwise about (0, 0), then the image is translated by {{4,0}}. Show that this is a single rotation, and find its centre.", svg: g({ label: "Triangle A with corners (3, 2), (5, 2) and (3, 5)." }, [{ p: e3, l: "A" }]), a: "A rotation 90° anticlockwise about (2, 2)", w: ["Rotate: (3, 2) → (−2, 3). Translate: → (2, 3)", "The final shape is A rotated 90° anticlockwise", "The centre doesn't move: (−y + 4, x) = (x, y) gives x = y = 2"], asvg: g({}, [{ p: e3, l: "A" }, { p: rotACW(e3, [2, 2]), l: "" }], { dots: [[2, 2, "(2, 2)", -8, 12, "end"]] }) }
      ] }
    }
  };
})();

// ======================= U519 Enlargement =======================
NOTES.U519 = (() => {
  const tri = (w, h) => sh([[0, 0], [w, 0], [0, h]], [w * 0.28, h * 0.3]);
  const nId = sq({ w: 15, h: 6, label: "Triangle P, 2 by 1, and triangles A (4 by 2), B (3 by 2) and C (6 by 3)." }, [{ ...mv(tri(2, 1), 1, 4, "P"), at: [1.5, 5.45] }, mv(tri(4, 2), 1, 1, "A"), mv(tri(3, 2), 5, 3, "B"), mv(tri(6, 3), 9, 1, "C")]);
  const sId = sq({ w: 15, h: 7, label: "Triangle P, 2 by 1, and triangles A (4 by 2), B (3 by 2), C (1 by a half), D (2 by 2) and E (6 by 3)." }, [{ ...mv(tri(2, 1), 1, 5, "P"), at: [1.5, 6.45] }, { ...mv(tri(1, 0.5), 4, 5, "C"), at: [4.4, 6.1] }, mv(tri(4, 2), 6, 4, "A"), mv(tri(2, 2), 12, 4, "D"), mv(tri(3, 2), 1, 1, "B"), mv(tri(6, 3), 6, 0, "E")]);
  const Y0 = sh([[0, 0], [2, 0], [2, 1], [1, 1], [1, 2], [0, 2]], [0.5, 0.5]);
  const F0 = sh([[0, 0], [3, 0], [3, 1], [1, 1], [1, 2], [0, 2]], [0.5, 0.5]);
  const rays = (S, c, k) => S.map(p => [c[0], c[1], c[0] + k * (p[0] - c[0]), c[1] + k * (p[1] - c[1])]);
  const q1 = (o, shapes, extra) => big(grid({ x0: 0, x1: 10, y0: 0, y1: 10, u: 20, ...o }, shapes, extra));
  const nT = [[1, 1], [3, 1], [1, 2]], sN = [[1, 2], [3, 2], [3, 3]];
  const nR = [[4, 4], [5, 4], [4, 6]], sK = [[3, 2], [4, 2], [4, 4]], sA = [[6, 3], [7, 3], [7, 5]];
  const nABC = [[6, 2], [7, 2], [6, 4]], sABC = [[2, 5], [3, 5], [3, 6]];
  const nH = [[2, 2], [3, 2], [2, 3]], sR = [[4, 5], [5, 5], [4, 6]];
  const nB = [[2, 1], [8, 1], [2, 5]], sKf = [[1, 4], [7, 4], [1, 7]];
  const nP = [[6, 4], [9, 4], [6, 10]], sAf = [[0, 6], [4, 6], [0, 10]];
  const mH = [[5, 5], [6, 5], [5, 6]];
  const eA = [[1, 1], [2, 1], [1, 3]];
  return {
    notes: [
      { h: "1. Which shapes are enlargements?" },
      { p: "In an **enlargement** every length is multiplied by the same number, the **scale factor**. The shape stays the same shape and the same way round. A scale factor between 0 and 1 makes it **smaller**, but it is still called an enlargement." },
      { ex: { q: "Which of the triangles A, B and C are enlargements of triangle P?", svg: nId, w: ["P is 2 across and 1 up", "A: 4 and 2, both × 2 ✓", "B: 3 and 2: × 1.5 and × 2, not the same ✗", "C: 6 and 3, both × 3 ✓", "**A and C**"] } },
      { h: "2. Enlarging without a centre" },
      { ex: { q: "Enlarge shape Y by a scale factor of 3.", svg: sq({ w: 11, h: 7, label: "L-shape Y and its enlargement, three times as big." }, [mv(Y0, 1, 1, "Y"), { ...mv(SCALE(Y0, 3), 4, 0, ""), dash: "6 4" }]), w: ["Multiply every length by 3", "The sides of 2 become 6 and the sides of 1 become 3"] } },
      { h: "3. Finding the scale factor" },
      { key: ["Scale factor = new length ÷ old length"] },
      { ex: { q: "Calculate the scale factor of enlargement from shape L to shape T.", svg: sq({ w: 11, h: 5, label: "Rectangle L, 2 by 1, and rectangle T, 6 by 3." }, [mv(sh([[0, 0], [2, 0], [2, 1], [0, 1]], [1, 0.5]), 1, 1, "L"), mv(sh([[0, 0], [6, 0], [6, 3], [0, 3]], [3, 1.5]), 4, 1, "T")]), w: ["Matching sides: 2 → 6", "6 ÷ 2 **= 3**"] } },
      { h: "4. Enlarging from the origin" },
      { p: "With centre (0, 0), each corner's distance from the origin is multiplied by the scale factor, so just **multiply the coordinates**." },
      { ex: { q: "Enlarge triangle T by scale factor 3, centre (0, 0).", svg: q1({ y1: 7, label: "Triangle T and its enlargement by scale factor 3 from the origin, with dashed lines from the origin through the corners." }, [{ p: nT, l: "T", at: [3.4, 1.7] }, { p: enl(nT, 3), l: "", dash: "6 4" }], { rays: rays(nT, [0, 0], 3) }), w: ["(1, 1) → (3, 3), (3, 1) → (9, 3), (1, 2) → (3, 6)"] } },
      { h: "5. Finding the centre of enlargement" },
      { steps: ["Join each corner of the image to the matching corner of the original.", "Carry the lines on past the smaller shape.", "The lines all cross at the centre of enlargement."] },
      { ex: { q: "Work out the coordinates of the centre of the enlargement from shape R to shape Q.", svg: q1({ label: "Triangle R and triangle Q with dashed lines through matching corners meeting at (2, 3)." }, [{ p: nR, l: "R", at: [3.4, 5.4] }, { p: enl(nR, 2, [2, 3]), l: "Q" }], { rays: rays(nR, [2, 3], 2) }), w: ["Draw lines through matching corners", "They meet at **(2, 3)**"] } },
      { h: "6. Enlarging from any centre" },
      { steps: ["Count from the centre to a corner: across and up.", "Multiply both by the scale factor.", "Count that far from the centre and plot the new corner.", "Repeat for each corner and join them up."] },
      { ex: { q: "Enlarge triangle ABC by scale factor 2, centre (5, 1).", svg: q1({ y1: 8, label: "Triangle ABC, the centre (5, 1), and the enlargement by scale factor 2, shown dashed." }, [{ p: nABC, l: "" }, { p: enl(nABC, 2, [5, 1]), l: "", dash: "6 4" }], { dots: [[5, 1, ""]], rays: rays(nABC, [5, 1], 2) }), w: ["(6, 2) is 1 right, 1 up from (5, 1) → 2 right, 2 up: (7, 3)", "(7, 2) → (9, 3) and (6, 4) → (7, 7)"] } },
      { h: "7. Describing an enlargement" },
      { key: ["To describe an enlargement give:", "1. the scale factor, 2. the centre."] },
      { ex: { q: "Describe fully the transformation from shape H to shape K.", svg: q1({ x1: 8, y1: 8, label: "Triangle H and triangle K, three times as big." }, [{ p: nH, l: "H", at: [3.3, 2.9] }, { p: enl(nH, 3, [1, 1]), l: "K" }]), w: ["Lengths: 1 → 3, so scale factor 3", "Lines through matching corners meet at (1, 1)", "**An enlargement, scale factor 3, centre (1, 1)**"] } },
      { h: "8. Fractional scale factors" },
      { p: "A scale factor of {1/2} halves every distance from the centre." },
      { ex: { q: "Enlarge triangle B by scale factor {1/2}, centre (10, 9).", svg: q1({ x1: 11, label: "Triangle B, the centre (10, 9), and the image half the size, shown dashed." }, [{ p: nB, l: "B" }, { p: enl(nB, 0.5, [10, 9]), l: "", dash: "6 4" }], { dots: [[10, 9, ""]], rays: rays(nB, [10, 9], 1) }), w: ["(2, 1) is 8 left, 8 down from (10, 9) → halve: 4 left, 4 down: (6, 5)", "(8, 1) → (9, 5) and (2, 5) → (6, 7)"] } },
      { h: "9. Describing a fractional enlargement" },
      { ex: { q: "Describe fully the transformation from shape P to shape F.", svg: q1({ label: "Triangle P and the smaller triangle F." }, [{ p: nP, l: "P" }, { p: enl(nP, 1 / 3, [3, 1]), l: "F", at: [5.2, 3.4] }]), w: ["Lengths: 3 → 1, so scale factor {1/3}", "Lines through matching corners meet at (3, 1)", "**An enlargement, scale factor {1/3}, centre (3, 1)**"] } },
      { tip: "The scale factor is new ÷ old. If the image is **smaller**, the scale factor is less than 1." }
    ],
    sheet: {
      title: "Enlargement",
      intro: "Use a ruler. Draw lines from the centre to help you.",
      toolkit: ["Scale factor = new length ÷ old length", "Describe: scale factor and centre"],
      sections: [
        { name: "Section A – Spot the enlargements", qs: [
          { q: "Which of the triangles A to E are enlargements of triangle P?", svg: big(sId), a: "A, C and E", w: ["A: × 2. C: × {1/2}. E: × 3", "B and D are stretched more one way than the other"] }
        ] },
        { name: "Section B – Enlarge without a centre", qs: [
          { q: "Enlarge shape F by a scale factor of 2.", svg: big(sq({ w: 12, h: 6 }, [mv(F0, 1, 1, "F")])), a: "See the diagram", w: ["Every length doubles: 3 → 6, 2 → 4, 1 → 2"], asvg: big(sq({ w: 12, h: 6 }, [mv(F0, 1, 1, "F"), { ...mv(SCALE(F0, 2), 5, 1, ""), dash: "6 4" }])) }
        ] },
        { name: "Section C – Find the scale factor", note: "Calculate the scale factor of enlargement from the first shape to the second.", cols: 2, qs: [
          { q: "P to M", svg: sq({ w: 12, h: 6, label: "Rectangle P, 2 by 1, and rectangle M, 8 by 4." }, [mv(sh([[0, 0], [2, 0], [2, 1], [0, 1]], [1, 0.5]), 1, 1, "P"), mv(sh([[0, 0], [8, 0], [8, 4], [0, 4]], [4, 2]), 4, 1, "M")]), a: "4", w: ["8 ÷ 2"] },
          { q: "A to B", svg: sq({ w: 11, h: 5, label: "Triangle A, 2 by 1, and triangle B, 6 by 3." }, [mv(tri(2, 1), 1, 1, "A"), mv(tri(6, 3), 4, 1, "B")]), a: "3", w: ["6 ÷ 2"] }
        ] },
        { name: "Section D – Enlarge from the origin", qs: [
          { q: "Enlarge triangle N by scale factor 2, centre (0, 0).", svg: q1({ x1: 8, y1: 7 }, [{ p: sN, l: "N", at: [3.6, 2.5] }]), a: "See the diagram", w: ["(1, 2) → (2, 4), (3, 2) → (6, 4), (3, 3) → (6, 6)"], asvg: q1({ x1: 8, y1: 7 }, [{ p: sN, l: "N", at: [3.6, 2.5] }, { p: enl(sN, 2), l: "", dash: "6 4" }], { rays: rays(sN, [0, 0], 2) }) }
        ] },
        { name: "Section E – Find the centre", note: "Work out the coordinates of the centre of enlargement from the first shape to the second.", qs: [
          { q: "K to P", svg: q1({ y1: 8 }, [{ p: sK, l: "K", at: [3.0, 3.4] }, { p: enl(sK, 2, [1, 1]), l: "P", at: [6.3, 4.3] }]), a: "(1, 1)", w: ["Lines through matching corners meet at (1, 1)"], asvg: q1({ y1: 8 }, [{ p: sK, l: "K", at: [3.0, 3.4] }, { p: enl(sK, 2, [1, 1]), l: "P", at: [6.3, 4.3] }], { rays: rays(sK, [1, 1], 2), dots: [[1, 1, ""]] }) },
          { q: "A to C", svg: q1({ y1: 9 }, [{ p: sA, l: "A", at: [7.6, 4] }, { p: enl(sA, 2, [8, 2]), l: "C", at: [5.3, 5.3] }]), a: "(8, 2)", w: ["Lines through matching corners meet at (8, 2)"], asvg: q1({ y1: 9 }, [{ p: sA, l: "A", at: [7.6, 4] }, { p: enl(sA, 2, [8, 2]), l: "C", at: [5.3, 5.3] }], { rays: rays(sA, [8, 2], 2), dots: [[8, 2, ""]] }) }
        ] },
        { name: "Section F – Enlarge from any centre", qs: [
          { q: "Enlarge triangle ABC by scale factor 3, centre (1, 5).", svg: q1({ y1: 9 }, [{ p: sABC, l: "" }], { dots: [[1, 5, ""]], vl: [[2, 5, "A", -6, 12], [3, 5, "B", 8, 12], [3, 6, "C", 8, -8]] }), a: "See the diagram", w: ["A (2, 5) is 1 right of (1, 5) → 3 right: (4, 5)", "B (3, 5) → (7, 5) and C (3, 6) → (7, 8)"], asvg: q1({ y1: 9 }, [{ p: sABC, l: "" }, { p: enl(sABC, 3, [1, 5]), l: "", dash: "6 4" }], { dots: [[1, 5, ""]], rays: rays(sABC, [1, 5], 3) }) }
        ] },
        { name: "Section G – Describe the enlargement", qs: [
          { q: "Describe fully the transformation from shape R to shape M.", svg: q1({ x1: 9, y1: 8 }, [{ p: sR, l: "R", at: [3.5, 5.6] }, { p: enl(sR, 2, [2, 7]), l: "M", at: [6.6, 3.6] }]), a: "An enlargement, scale factor 2, centre (2, 7)", w: ["Lengths: 1 → 2", "Lines through matching corners meet at (2, 7)"] }
        ] },
        { name: "Section H – Fractional scale factors", qs: [
          { q: "Enlarge triangle K by scale factor {1/3}, centre (10, 1).", svg: q1({ x1: 11, y1: 8 }, [{ p: sKf, l: "K" }], { dots: [[10, 1, ""]] }), a: "See the diagram", w: ["(1, 4) is 9 left, 3 up from (10, 1) → 3 left, 1 up: (7, 2)", "(7, 4) → (9, 2) and (1, 7) → (7, 3)"], asvg: q1({ x1: 11, y1: 8 }, [{ p: sKf, l: "K" }, { p: enl(sKf, 1 / 3, [10, 1]), l: "", dash: "6 4" }], { dots: [[10, 1, ""]], rays: rays(sKf, [10, 1], 1) }) }
        ] },
        { name: "Section I – Describe a fractional enlargement", qs: [
          { q: "Describe fully the transformation from shape A to shape M.", svg: q1({ x1: 11 }, [{ p: sAf, l: "A" }, { p: enl(sAf, 0.5, [10, 2]), l: "M", at: [5.6, 4.6] }]), a: "An enlargement, scale factor {1/2}, centre (10, 2)", w: ["Lengths: 4 → 2, so {1/2}", "Lines through matching corners meet at (10, 2)"] }
        ] },
        { name: "Section J – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
          { q: "Enlarge the point (2, 5) by scale factor 3, centre (1, 1).", lines: ["(2 × 3, 5 × 3) = (6, 15)"], a: "(4, 13)", w: ["Multiplying the coordinates only works when the centre is (0, 0)", "From (1, 1): 1 right, 4 up → 3 right, 12 up: (1 + 3, 1 + 12)"] },
          { q: "Describe fully the transformation from P to Q.", svg: big(grid({ x0: 0, x1: 10, y0: 0, y1: 10, u: 20, label: "Triangle P and the larger triangle Q." }, [{ p: mH, l: "P", at: [4.4, 5.7] }, { p: enl(mH, 2, [3, 3]), l: "Q" }])), lines: ["An enlargement, scale factor 2"], a: "An enlargement, scale factor 2, centre (3, 3)", w: ["An enlargement needs the scale factor and the centre"] }
        ] }
      ],
      ext: { qs: [
        { q: "Q is an enlargement of P. How many times bigger is the area of Q than the area of P?", svg: sq({ w: 11, h: 5, label: "Triangle P, 2 by 1, and triangle Q, 6 by 3." }, [{ ...mv(tri(2, 1), 1, 1, "P"), at: [1.5, 2.45] }, mv(tri(6, 3), 4, 1, "Q")]), a: "9 times", w: ["Scale factor 3", "Area of P = 1, area of Q = 9: 3 × 3 = 9"] },
        { q: "Shape A is enlarged by scale factor 2, centre (0, 0). The image is enlarged by scale factor {1/2}, centre (4, 2). Describe fully the single transformation that maps A onto the final shape.", svg: big(grid({ x0: 0, x1: 8, y0: 0, y1: 7, label: "Triangle A, the origin and the point (4, 2)." }, [{ p: eA, l: "A", at: [2.2, 2.5] }], { dots: [[4, 2, "(4, 2)"]] })), a: "A translation by the vector {{2,1}}", w: ["First: (1, 1) → (2, 2), (2, 1) → (4, 2), (1, 3) → (2, 6)", "Then halve the distances from (4, 2): (3, 2), (4, 2), (3, 4)", "Each corner of A has moved 2 right and 1 up"], asvg: big(grid({ x0: 0, x1: 8, y0: 0, y1: 7 }, [{ p: eA, l: "A", at: [2.2, 2.5] }, { p: enl(eA, 2), l: "", dash: "6 4" }, { p: tr(eA, 2, 1), l: "" }], { dots: [[4, 2, "(4, 2)"]] })) },
        { q: "An enlargement with scale factor 3 maps the point X onto the point Y. Find the centre of enlargement.", svg: big(grid({ x0: -2, x1: 9, y0: 0, y1: 12, u: 18, label: "Point X at (2, 5) and point Y at (8, 11)." }, [], { dots: [[2, 5, "X (2, 5)"], [8, 11, "Y (8, 11)"]] })), a: "(−1, 2)", w: ["The centre C, X and Y lie on one line, and CY = 3 × CX", "So XY = 2 × CX. XY is 6 across and 6 up, so CX is 3 across and 3 up", "C = (2 − 3, 5 − 3)"] }
      ] }
    }
  };
})();

// ======================= M881 Mixed transformations =======================
NOTES.M881 = (() => {
  const pair = (A, B, w, h, label) => sq({ w, h, label }, [A, B]);
  const tA = pair(mv(L0, 1, 1, "A"), mv(R90(L0), 5, 1, "B"), 9, 5, "L-shape A and shape B, which is A rotated 90°.");
  const tB = pair(mv(T0, 1, 1, "A"), mv(T0, 5, 2, "B"), 9, 5, "Triangle A and triangle B, the same way round.");
  const tC = pair(mv(tri0(), 1, 1, "A"), mv(SCALE(tri0(), 2), 4, 1, "B"), 9, 5, "Triangle A and the larger triangle B.");
  const tD = sq({ w: 9, h: 5, label: "L-shape A, a dashed line, and its mirror image B." }, [mv(L0, 1, 1, "A"), { ...mapS(mv(L0, 1, 1), q => refX(q, 4.5)), l: "B", at: [7.5, 1.5] }], { lines: [[4.5, 0, 4.5, 5]] });
  function tri0() { return sh([[0, 0], [2, 0], [0, 2]], [0.55, 0.55]); }
  const q1 = (o, shapes, extra) => big(grid({ x0: 0, x1: 10, y0: 0, y1: 9, u: 20, ...o }, shapes, extra));
  const nR = [[1, 1], [3, 1], [1, 4]], bT = [[2, 1], [5, 1], [2, 3]], bR = [[1, 1], [4, 1], [1, 2]];
  const nRot = [[7, 4], [10, 4], [7, 6]], cE = [[2, 2], [3, 2], [2, 3]], cR = [[6, 1], [9, 1], [6, 3]];
  const A = [[2, 1], [5, 1], [2, 3]];
  const e1 = [[1, 1], [3, 1], [3, 3], [1, 3]], e2 = [[2, -1], [5, -1], [2, -3]];
  const tri306090 = (() => { const P = [[20, 120], [180, 120], [20, 27.6]]; let s = poly(P, { c: INKC, w: 2.2 }); s += `<path d="M20,108 L32,108 L32,120" fill="none" stroke="${INKC}" stroke-width="1.6"/>`; s += t(138, 111, "30°", { size: 14 }) + t(34, 50, "60°", { size: 14 }) + t(100, 136, "4 cm", { size: 14 }); return svg(200, 146, s, "A right-angled triangle with angles 30, 60 and 90 degrees. The side next to the 30 degree angle and the right angle is 4 cm.", 220); })();
  return {
    notes: [
      { h: "1. Naming the transformation" },
      { list: ["Same size, same way round, moved: **translation**", "Same size, a mirror image: **reflection**", "Same size, rotated: **rotation**", "Different size: **enlargement**"] },
      { table: { head: ["Transformation", "Details you must give"], rows: [["Translation", "the column vector"], ["Reflection", "the equation of the mirror line"], ["Rotation", "the angle, the direction and the centre"], ["Enlargement", "the scale factor and the centre"]] } },
      { h: "2. Reflection or translation?" },
      { p: "If the image is the same way round, it is a **translation**. If it is a mirror image, it is a **reflection**: find the line halfway between matching corners." },
      { ex: { q: "Describe fully the transformation from shape A to shape B.", svg: q1({ y1: 6, label: "Triangle A on the left and its mirror image B on the right." }, [{ p: nR, l: "A" }, { p: refX(nR, 5), l: "B" }]), w: ["B is a mirror image of A, so it is a reflection", "Matching corners (3, 1) and (7, 1): halfway is x = 5", "**A reflection in the line x = 5**"] } },
      { h: "3. Rotation or enlargement?" },
      { p: "If the image is a **different size**, it is an **enlargement**. If it is the same size but turned, it is a **rotation**." },
      { ex: { q: "Describe fully the transformation from shape A to shape B.", svg: q1({ x1: 11, label: "Triangle A and triangle B, the same size but rotated." }, [{ p: nRot, l: "A" }, { p: rotACW(nRot, [6, 4]), l: "B" }]), w: ["Same size but rotated 90° anticlockwise: a rotation", "Try centres with tracing paper: (6, 4) works", "**A rotation 90° anticlockwise about (6, 4)**"] } },
      { h: "4. What stays the same?" },
      { table: { head: ["Transformation", "Lengths stay the same?", "Angles stay the same?"], rows: [["Translation", "Yes", "Yes"], ["Reflection", "Yes", "Yes"], ["Rotation", "Yes", "Yes"], ["Enlargement", "No", "Yes"]] } },
      { p: "Translations, reflections and rotations give a **congruent** image. An enlargement gives a **similar** image: the angles stay the same, the lengths change." },
      { tip: "Never describe a single transformation as two moves, like \"reflect then translate\". Give one transformation with **all** of its details." }
    ],
    sheet: {
      title: "Mixed Transformations",
      intro: "Describe each transformation fully.",
      toolkit: ["Translation: vector      Reflection: mirror line", "Rotation: angle, direction, centre      Enlargement: scale factor, centre"],
      sections: [
        { name: "Section A – Name the transformation", note: "Write down the type of transformation that maps shape A onto shape B: enlargement, reflection, translation or rotation.", cols: 2, qs: [
          { q: "", svg: tA, a: "Rotation" },
          { q: "", svg: tB, a: "Translation" },
          { q: "", svg: tC, a: "Enlargement" },
          { q: "", svg: tD, a: "Reflection" }
        ] },
        { name: "Section B – Reflection or translation?", qs: [
          { q: "Describe fully the transformation from shape A to shape B.", svg: q1({}, [{ p: bT, l: "A" }, { p: tr(bT, 1, 5), l: "B" }]), a: "A translation by the vector {{1,5}}", w: ["Same way round: a translation", "(2, 1) → (3, 6)"] },
          { q: "Describe fully the transformation from shape A to shape B.", svg: q1({}, [{ p: bR, l: "A" }, { p: refY(bR, 3), l: "B" }]), a: "A reflection in the line y = 3", w: ["A mirror image: a reflection", "Halfway between y = 1 and y = 5"] }
        ] },
        { name: "Section C – Rotation or enlargement?", qs: [
          { q: "Describe fully the transformation from shape A to shape B.", svg: q1({}, [{ p: cE, l: "A", at: [3.2, 2.8] }, { p: enl(cE, 3, [1, 1]), l: "B" }]), a: "An enlargement, scale factor 3, centre (1, 1)", w: ["Different size: an enlargement", "Lengths 1 → 3. Lines through matching corners meet at (1, 1)"] },
          { q: "Describe fully the transformation from shape A to shape B.", svg: q1({}, [{ p: cR, l: "A" }, { p: rotACW(cR, [5, 3]), l: "B" }]), a: "A rotation 90° anticlockwise about (5, 3)", w: ["Same size, rotated: a rotation", "(6, 1) is 1 right, 2 down from (5, 3) → 2 right, 1 up: (7, 4) ✓"] }
        ] },
        { name: "Section D – What stays the same?", note: "Answer yes or no.", table: { head: ["Question", "Yes or no"], rows: [
          { cells: ["Do the lengths stay the same when a rotation is applied?", null], ans: [null, "Yes"] },
          { cells: ["Do the angles stay the same when a translation is applied?", null], ans: [null, "Yes"] },
          { cells: ["Do the lengths stay the same when an enlargement is applied?", null], ans: [null, "No"] },
          { cells: ["Do the angles stay the same when a reflection is applied?", null], ans: [null, "Yes"] },
          { cells: ["Do the angles stay the same when an enlargement is applied?", null], ans: [null, "Yes"] },
          { cells: ["Do the lengths stay the same when a reflection is applied?", null], ans: [null, "Yes"] }
        ] } },
        { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
          { q: "Describe fully the transformation from A to C.", svg: big(grid({ x0: -1, x1: 6, y0: -4, y1: 4, u: 20, label: "Triangle A above the x-axis and triangle C below it." }, [{ p: A, l: "A" }, { p: refY(A, 0), l: "C" }])), lines: ["A reflection in the line x = 0"], a: "A reflection in the x-axis (y = 0)", w: ["x = 0 is the y-axis. The mirror line here is horizontal: y = 0"] },
          { q: "Do the lengths stay the same when an enlargement is applied?", lines: ["Yes, because the shape looks the same."], a: "No", w: ["The shape is the same but every length is multiplied by the scale factor"] }
        ] }
      ],
      ext: { qs: [
        { q: "Square S is mapped onto square T. Find two different single transformations that do this. Describe each one fully.", svg: big(grid({ y0: -4, y1: 4, label: "Square S with corners (1, 1), (3, 1), (3, 3), (1, 3) and square T with corners (1, −1), (3, −1), (3, −3), (1, −3)." }, [{ p: e1, l: "S" }, { p: refY(e1, 0), l: "T" }])), a: "Any two of: reflection in the x-axis; translation by {{0,−4}}; rotation 90° clockwise about (0, 0); rotation 180° about (2, 0)", w: ["A square looks the same after many transformations, so several answers work"] },
        { q: "Triangle P is rotated 90° clockwise about (0, 0), then the image is reflected in the line y = x. Describe fully the single transformation that maps P onto the final shape.", svg: big(grid({ label: "Triangle P and the line y = x." }, [{ p: e2, l: "P" }], { lines: [["yx"]] })), a: "A reflection in the y-axis", w: ["(5, −1) → (−1, −5) → (−5, −1)", "(2, −3) → (−3, −2) → (−2, −3)", "The final shape is P reflected in the y-axis"], asvg: big(grid({}, [{ p: e2, l: "P" }, { p: rotCW(e2), l: "", dash: "6 4" }, { p: refX(e2, 0), l: "" }], { lines: [["yx"]] })) },
        { q: "This triangle is enlarged by scale factor 2.5 and then rotated 90°. Write down the three angles and the length of the side marked 4 cm in the final triangle.", svg: tri306090, a: "30°, 60°, 90°; 10 cm", w: ["Angles do not change in an enlargement or a rotation", "Lengths are × 2.5 in the enlargement, then unchanged in the rotation", "4 × 2.5 = 10"] }
      ] }
    }
  };
})();
// Shared with the end of topic tests.
window.Y9T = { grid, sq, panels, sh, mapS, mv, norm, mid, tr, refX, refY, refYX, refYNX, rotCW, rotACW, rot180, enl, R90, R180, R270, MIR, FLIP, SCALE, L0, T0, lab };
// ---------- Your turn ----------
const TY = ["Translation", "Reflection", "Rotation", "Enlargement"];
const RD = ["90° clockwise", "90° anticlockwise", "180°"];
const ty = i => ["Type of transformation", { pick: TY, i }];
const VEC = (a, b, w = "") => [[w + "Top number (right +, left −)", a], [w + "Bottom number (up +, down −)", b]];
const PT = (a, label = "Coordinates (like (2, 3))") => ({ kind: "pts", ans: a, label });
const PTS = a => PT(a, "Every corner (like (1, 2), (3, 2), (1, 4))");
const gT = (o, shapes, extra) => big(grid({ x0: 0, x1: 10, y0: 0, y1: 10, u: 20, ...o }, shapes, extra));
const EQ = a => ({ kind: "eqn", ans: a, keys: [], label: "Equation of the mirror line (like x = 2)" });

{
  const yId = sq({ w: 15, h: 6, label: "Shape P and three other shapes A, B and C on a squared grid. B is the same way round as P." }, [mv(L0, 1, 2, "P"), mv(R90(L0), 5, 2, "A"), mv(L0, 9, 1, "B"), mv(MIR(L0), 12, 2, "C")]);
  const yHV = sq({ w: 10, h: 7, label: "Triangle M. Triangle A is 5 squares to the right of M. Triangle B is 3 squares above M." }, [mv(T0, 1, 1, "M"), mv(T0, 6, 1, "A"), mv(T0, 1, 4, "B")]);
  const yDesc = sq({ w: 10, h: 6, label: "Triangle P and triangle T, which is 4 squares right and 2 squares up from P." }, [mv(T0, 1, 1, "P"), mv(T0, 5, 3, "T")]);
  const Tq = [[-2, 1], [0, 1], [-2, 3]];
  const D = [[2, 1], [4, 1], [4, 4]], E = tr(D, -5, 3);
  const Q = [[-5, 2], [-2, 2], [-2, 4], [-4, 5]];
  NOTES.U196.t = [
    ["Which of the shapes A, B and C is a translation of shape P?", "B|only B", "A translation is the same way round: not rotated and not a mirror image.", ["A has been rotated", "C is a mirror image of P, so it has been reflected", "Only B is the same way round"], { svg: yId, label: "Letter" }],
    ["What vector translates M to A? What vector translates M to B?", [...VEC(5, 0, "M to A: "), ...VEC(0, 3, "M to B: ")], "Pick a corner of M and count to the same corner of the other shape.", ["M to A: 5 right, 0 up: {{5,0}}", "M to B: 0 across, 3 up: {{0,3}}"], { svg: yHV }],
    ["Describe fully the transformation from shape P to shape T.", [ty(0), ...VEC(4, 2)], "Choose one corner of P and count to the same corner of T.", ["It is the same way round, so it is a translation", "It moves 4 right and 2 up", "A translation by the vector {{4,2}}"], { svg: yDesc }],
    ["Triangle T has corners (−2, 1), (0, 1) and (−2, 3). Translate T by {{3,2}} to get A, and by {{−2,−4}} to get B. Write down the corners of A and B.", [["Corners of A", PTS(tr(Tq, 3, 2))], ["Corners of B", PTS(tr(Tq, -2, -4))]], "{{3,2}}: add 3 to each x and 2 to each y.", ["{{3,2}}: (−2, 1) → (1, 3), (0, 1) → (3, 3), (−2, 3) → (1, 5)", "{{−2,−4}}: (−2, 1) → (−4, −3), (0, 1) → (−2, −3), (−2, 3) → (−4, −1)"], { svg: big(grid({ label: "Triangle T with corners (−2, 1), (0, 1) and (−2, 3)." }, [{ p: Tq, l: "T", at: [-1.4, 1.6] }])) }],
    ["Describe fully the transformation from shape D to shape E.", [ty(0), ...VEC(-5, 3)], "Follow the corner (2, 1). Where does it go?", ["The corner (2, 1) moves to (−3, 4)", "x: 2 → −3 is 5 left. y: 1 → 4 is 3 up", "A translation by the vector {{−5,3}}"], { svg: big(grid({ x0: -6, x1: 6, y0: 0, y1: 8, u: 20, label: "Triangle D with corners (2, 1), (4, 1), (4, 4) and triangle E with corners (−3, 4), (−1, 4), (−1, 7)." }, [{ p: D, l: "D", at: [3.3, 1.8] }, { p: E, l: "E", at: [-1.7, 4.8] }])) }],
    ["Translate shape ABCD by the vector {{5,−3}}. Write down the corners of the image.", PTS(tr(Q, 5, -3)), "Add 5 to each x-coordinate and subtract 3 from each y-coordinate.", ["Move each corner 5 right and 3 down", "A (−5, 2) → (0, −1), B (−2, 2) → (3, −1), C (−2, 4) → (3, 1), D (−4, 5) → (1, 2)"], { svg: big(grid({ label: "Quadrilateral ABCD with A (−5, 2), B (−2, 2), C (−2, 4), D (−4, 5)." }, [{ p: Q, l: "" }], { vl: [[-5, 2, "A", -10, 10], [-2, 2, "B", 10, 10], [-2, 4, "C", 10, -6], [-4, 5, "D", -8, -10]] })) }]
  ];
  NOTES.U196.g = [["A translation moves a shape without rotating or reflecting it. The image is the same [?size] and the same way round.", "In the vector {{3,−2}}, the top number means 3 [?right] and the bottom number means 2 [?down]."], ["size", "right", "down", "left", "up"]];
}
{
  const W = mv(L0, 1, 1), op = (l, S) => [l, { w: 8, h: 5 }, [{ ...W, l: "W" }, { ...S, l: "" }], { lines: [[4, 0, 4, 5]] }];
  const yW = panels([op("A", mv(R180(L0), 5, 1)), op("B", mv(L0, 5, 1)), op("C", mapS(W, q => refX(q, 4)))], "Three grids A, B and C. Each shows L-shape W, a dashed mirror line, and a possible image.");
  const T = [[2, 1], [5, 1], [2, 4]], H = [[1, 1], [2, 1], [1, 4]], P = [[1, 1], [4, 1], [1, 3]], A = [[1, 3], [4, 3], [1, 5]];
  const iA = [[3, 4], [5, 1], [6, 2]], yA = [[4, 1], [6, 1], [6, 2], [4, 4]], yH = [[1, 4], [1, 6], [3, 6]];
  const gR = (o, shapes, extra) => big(grid(o, shapes, extra));
  NOTES.U799.t = [
    ["Which option shows a reflection of shape W in the dashed line?", { pick: ["A", "B", "C"], i: 2 }, "A reflection is a mirror image, the same distance from the line.", ["A has been rotated 180°", "B is the same way round: a translation", "C is a mirror image, the same distance from the line"], { svg: yW }],
    ["Reflect triangle T in the x-axis. Write down the corners of the image.", PTS(refY(T, 0)), "Each corner goes the same distance below the x-axis.", ["(2, 1) → (2, −1), (5, 1) → (5, −1), (2, 4) → (2, −4)"], { svg: gR({ label: "Triangle T with corners (2, 1), (5, 1) and (2, 4)." }, [{ p: T, l: "T", at: [2.9, 1.9] }]) }],
    ["Reflect shape H in the line x = 3. Write down the corners of the image.", PTS(refX(H, 3)), "(2, 1) is 1 left of the line, so its image is 1 right of it.", ["(2, 1) is 1 left of the line: image (4, 1)", "(1, 1) is 2 left: image (5, 1)", "(1, 4) → (5, 4)"], { svg: gR({ x0: 0, x1: 8, y0: 0, y1: 6, label: "Triangle H with corners (1, 1), (2, 1) and (1, 4), and the line x = 3." }, [{ p: H, l: "H", at: [1.35, 1.8] }], { lines: [["x", 3]] }) }],
    ["Describe fully the transformation from shape P to shape Q.", [ty(1), ["Mirror line", "x-axis|the x-axis|x axis|y = 0|y=0"]], "Q is a mirror image. Which axis is it reflected in?", ["Q is a mirror image of P, the same distance from the x-axis", "A reflection in the x-axis"], { svg: gR({ x0: -1, x1: 6, y0: -4, y1: 4, label: "Triangle P above the x-axis and its mirror image Q below it." }, [{ p: P, l: "P", at: [1.9, 1.7] }, { p: refY(P, 0), l: "Q", at: [1.9, -1.7] }]) }],
    ["Describe fully the transformation from shape A to shape A′.", [ty(1), ["Mirror line", EQ("y = 1")]], "Find the line halfway between matching corners.", ["Matching corners (1, 3) and (1, −1) are the same distance from the mirror line", "Halfway between y = 3 and y = −1 is y = 1", "A reflection in the line y = 1"], { svg: gR({ x0: -1, x1: 6, y0: -4, y1: 6, label: "Triangle A with corners (1, 3), (4, 3), (1, 5) and its mirror image A prime with corners (1, −1), (4, −1), (1, −3)." }, [{ p: A, l: "A", at: [1.9, 3.7] }, { p: refY(A, 1), l: "A′", at: [1.9, -1.7] }]) }],
    ["Reflect shape A in the line y = 4. One vertex is invariant: write down its coordinates.", [["Corners of the image", PTS(refY(iA, 4))], ["Invariant vertex", PT([[3, 4]])]], "A corner on the mirror line does not move.", ["(5, 1) → (5, 7), (6, 2) → (6, 6)", "(3, 4) is on the mirror line, so it stays put"], { svg: gR({ x0: 0, x1: 9, y0: 0, y1: 8, label: "Triangle A with corners (3, 4), (5, 1) and (6, 2), and the line y = 4." }, [{ p: iA, l: "A", at: [4.7, 2.4] }], { lines: [["y", 4]] }) }],
    ["Reflect shape ABCD in the line y = x. Write down the corners of the image.", PTS(refYX(yA)), "Reflecting in y = x swaps the coordinates.", ["A (4, 1) → (1, 4), B (6, 1) → (1, 6), C (6, 2) → (2, 6)", "D (4, 4) is on the line, so it stays put"], { svg: gR({ x0: 0, x1: 7, y0: 0, y1: 7, label: "Quadrilateral ABCD with A (4, 1), B (6, 1), C (6, 2), D (4, 4), and the line y = x." }, [{ p: yA, l: "" }], { lines: [["yx"]], vl: [[4, 1, "A", -8, 10], [6, 1, "B", 10, 10], [6, 2, "C", 10, -8], [4, 4, "D", 12, 4]] }) }],
    ["Describe fully the transformation from shape H to shape H′.", [ty(1), ["Mirror line", EQ("y = x")]], "Compare matching corners: what happens to the coordinates?", ["(1, 4) → (4, 1): the coordinates swap", "A reflection in the line y = x"], { svg: gR({ x0: 0, x1: 7, y0: 0, y1: 7, label: "Triangle H with corners (1, 4), (1, 6), (3, 6) and triangle H prime with corners (4, 1), (6, 1), (6, 3)." }, [{ p: yH, l: "H", at: [1.7, 5.4] }, { p: refYX(yH), l: "H′", at: [5.4, 1.7] }]) }]
  ];
  NOTES.U799.g = [["In a reflection, each point ends up the same [?distance] from the mirror line, on the other side.", "The line x = 4 is a [?vertical] line. The line y = 4 is a [?horizontal] line.", "A point on the mirror line does not move: it is [?invariant]."], ["distance", "vertical", "horizontal", "invariant"]];
}
{
  const yR = sq({ w: 15, h: 6, label: "L-shape P and three shapes A, B and C. A is a mirror image of P, B is P rotated 90 degrees, C is P rotated 180 degrees." }, [mv(L0, 1, 2, "P"), mv(MIR(L0), 5, 2, "A"), mv(R90(L0), 8, 2, "B"), mv(R180(L0), 12, 2, "C")]);
  const K = mv(L0, 1, 3, "K"), yAng = sq({ w: 8, h: 7, label: "L-shape K and its image K prime, rotated 90 degrees anticlockwise about the marked point." }, [K, { ...mapS(K, q => rotACW(q, [4, 3])), l: "K′" }], { dots: [[4, 3, ""]] });
  const r1 = [[4, 4], [7, 4], [4, 6]], r3 = [[2, 6], [2, 8], [4, 8]], o1 = [[0, 0], [0, 2], [3, 2]], c1 = [[2, 1], [5, 1], [2, 2]];
  const t1 = [[2, 2], [2, 5], [4, 2]], t1i = rotACW(t1, [4, 2]), b1 = [[3, 3], [6, 3], [3, 5]];
  const gR = (o, shapes, extra) => big(grid(o, shapes, extra));
  NOTES.U696.t = [
    ["Which of the shapes A, B and C are rotations of shape P?", { set: "B, C" }, "A rotation is turned, but it is not a mirror image.", ["A is a mirror image of P, so it is a reflection", "B is P rotated 90°", "C is P rotated 180°", "B and C"], { svg: yR, label: "Letters (like A, B)" }],
    ["Work out the angle and direction of rotation from shape K to shape K′.", { pick: RD, i: 1 }, "Imagine holding the marked point still and turning K.", ["Hold the marked point still and turn the tracing paper", "It fits K′ after a rotation of 90° anticlockwise"], { svg: yAng }],
    ["Rotate shape A by 180° about the point (4, 4). Write down the corners of the image.", PTS(rot180(r1, [4, 4])), "The corner at the centre stays put. The others end up on the opposite side.", ["The corner at (4, 4) stays put", "(7, 4) is 3 right of the centre, so its image is 3 left: (1, 4)", "(4, 6) is 2 above, so its image is 2 below: (4, 2)"], { svg: gT({ label: "Triangle A with corners (4, 4), (7, 4) and (4, 6)." }, [{ p: r1, l: "A", at: [4.9, 4.6] }], { dots: [[4, 4, ""]] }) }],
    ["Rotate shape T by 90° clockwise about the point (2, 6). Write down the corners of the image.", PTS(rotCW(r3, [2, 6])), "The side going up from (2, 6) will go right.", ["(2, 6) stays put", "The side going up from (2, 6) now goes right: (2, 8) → (4, 6)", "(4, 8) → (4, 4)"], { svg: gT({ label: "Triangle T with corners (2, 6), (2, 8) and (4, 8)." }, [{ p: r3, l: "T", at: [2.6, 7.5] }], { dots: [[2, 6, ""]] }) }],
    ["Describe fully the transformation from shape C to shape D.", [ty(2), ["Angle and direction", { pick: RD, i: 0 }], ["Centre", PT([[0, 0]])]], "Where do the two shapes meet? That point is the centre.", ["The shapes meet at (0, 0), so that is the centre", "The side along the y-axis is rotated to lie along the positive x-axis: 90° clockwise", "A rotation 90° clockwise about (0, 0)"], { svg: gR({ x0: -1, x1: 5, y0: -4, y1: 4, label: "Triangle C with corners (0, 0), (0, 2), (3, 2) and triangle D with corners (0, 0), (2, 0), (2, −3)." }, [{ p: o1, l: "C", at: [0.8, 1.4] }, { p: rotCW(o1), l: "D", at: [1.4, -0.8] }], { dots: [[0, 0, ""]] }) }],
    ["Rotate shape C by 180° about the point (1, −1). Write down the corners of the image.", PTS(rot180(c1, [1, -1])), "Go from the centre to each corner, then go the same distance the opposite way.", ["(2, 1) is 1 right and 2 up from the centre, so its image is 1 left and 2 down: (0, −3)", "(5, 1) → (−3, −3) and (2, 2) → (0, −4)"], { svg: gR({ label: "Triangle C with corners (2, 1), (5, 1), (2, 2), and the point (1, −1)." }, [{ p: c1, l: "C", at: [2.9, 1.35] }], { dots: [[1, -1, ""]], vl: [[1, -1, "(1, −1)", 26, 12]] }) }],
    ["Describe fully the transformation from triangle ABC to triangle DEC.", [ty(2), ["Angle and direction", { pick: RD, i: 1 }], ["Centre", PT([[4, 2]])]], "Which vertex does not move?", ["C does not move, so C (4, 2) is the centre", "Trace ABC, hold C still and rotate: it fits DEC after 90° anticlockwise", "A rotation 90° anticlockwise about (4, 2)"], { svg: gR({ x0: 0, x1: 8, y0: -1, y1: 6, label: "Triangle ABC with A (2, 2), B (2, 5), C (4, 2) and triangle DEC with D (4, 0), E (1, 0), sharing the vertex C." }, [{ p: t1, l: "" }, { p: t1i, l: "" }], { vl: [[2, 2, "A", -10, 4], [2, 5, "B", -10, -4], [4, 2, "C", 10, -8], [4, 0, "D", 10, 10], [1, 0, "E", -8, 10]] }) }],
    ["Describe fully the transformation from shape B to shape E.", [ty(2), ["Angle and direction", { pick: RD, i: 0 }], ["Centre", PT([[2, 1]])]], "Try centres with tracing paper. The centre is the same distance from matching corners.", ["E is B rotated 90° clockwise", "Try (2, 1): (3, 3) is 1 right, 2 up → 2 right, 1 down: (4, 0) ✓", "A rotation 90° clockwise about (2, 1)"], { svg: gR({ x0: -1, x1: 8, y0: -4, y1: 6, label: "Triangle B with corners (3, 3), (6, 3), (3, 5) and triangle E with corners (4, 0), (4, −3), (6, 0)." }, [{ p: b1, l: "B", at: [3.9, 3.6] }, { p: rotCW(b1, [2, 1]), l: "E", at: [4.6, -0.9] }]) }]
  ];
  NOTES.U696.g = [["To describe a rotation, give the angle, the [?direction] and the [?centre].", "A half turn is [?180]°, so it needs no direction."], ["direction", "centre", "180", "90"]];
}
{
  const P0 = sh([[0, 0], [3, 0], [0, 1]], [0.6, 0.3]);
  const yE = sq({ w: 29, h: 5, max: 560, label: "Triangle P, 3 by 1, and triangles A (5 by 2), B (6 by 2) and C (9 by 3)." }, [mv(P0, 1, 1, "P"), { ...mv(sh([[0, 0], [5, 0], [0, 2]], [1, 0.5]), 5, 1), l: "A" }, { ...mv(sh([[0, 0], [6, 0], [0, 2]], [1, 0.5]), 11, 1), l: "B" }, { ...mv(sh([[0, 0], [9, 0], [0, 3]], [1.5, 0.8]), 19, 1), l: "C" }]);
  const F = sh([[0, 0], [3, 0], [3, 1], [1, 1], [1, 2], [0, 2]], [0.5, 0.5]);
  const nT = [[1, 2], [3, 2], [1, 3]], nR = [[5, 5], [6, 5], [5, 7]], nA = [[5, 3], [6, 3], [5, 5]], nH = [[2, 3], [3, 3], [2, 4]], nB = [[3, 1], [9, 1], [3, 5]], nP = [[4, 4], [10, 4], [4, 10]];
  NOTES.U519.t = [
    ["Which of the triangles A, B and C are enlargements of triangle P?", { set: "B, C" }, "Both lengths must be multiplied by the same number.", ["P is 3 across and 1 up", "A: 5 and 2: × {5/3} and × 2, not the same ✗", "B: 6 and 2, both × 2 ✓", "C: 9 and 3, both × 3 ✓", "B and C"], { svg: yE, label: "Letters (like A, B)" }],
    ["Shape F is enlarged by a scale factor of 3. How wide and how tall is the image?", [["Width", 9, { unit: "squares" }], ["Height", 6, { unit: "squares" }]], "Multiply every length by 3.", ["F is 3 squares wide and 2 squares tall", "Width 3 × 3 = 9, height 2 × 3 = 6"], { svg: sq({ w: 6, h: 4, label: "L-shape F, 3 squares wide and 2 squares tall." }, [mv(F, 1, 1, "F")]) }],
    ["Calculate the scale factor of enlargement from shape L to shape T.", 4, "Scale factor = new length ÷ old length.", ["Matching sides: 2 → 8", "8 ÷ 2 = 4"], { svg: sq({ w: 13, h: 6, label: "Rectangle L, 2 by 1, and rectangle T, 8 by 4." }, [mv(sh([[0, 0], [2, 0], [2, 1], [0, 1]], [1, 0.5]), 1, 1, "L"), mv(sh([[0, 0], [8, 0], [8, 4], [0, 4]], [4, 2]), 4, 1, "T")]) }],
    ["Enlarge triangle T by scale factor 2, centre (0, 0). Write down the corners of the image.", PTS(enl(nT, 2)), "From the origin, multiply each coordinate by 2.", ["(1, 2) → (2, 4), (3, 2) → (6, 4), (1, 3) → (2, 6)"], { svg: gT({ y1: 7, label: "Triangle T with corners (1, 2), (3, 2) and (1, 3)." }, [{ p: nT, l: "T", at: [1.6, 2.35] }]) }],
    ["Work out the coordinates of the centre of the enlargement from shape R to shape Q.", PT([[3, 4]]), "Draw straight lines through matching corners. Where do they meet?", ["Draw lines through matching corners", "They meet at (3, 4)"], { svg: gT({ label: "Triangle R with corners (5, 5), (6, 5), (5, 7) and triangle Q with corners (7, 6), (9, 6), (7, 10)." }, [{ p: nR, l: "R", at: [5.35, 5.6] }, { p: enl(nR, 2, [3, 4]), l: "Q" }]) }],
    ["Enlarge triangle ABC by scale factor 2, centre (4, 2). Write down the corners of the image.", PTS(enl(nA, 2, [4, 2])), "Count from the centre to each corner, then double it.", ["(5, 3) is 1 right, 1 up from (4, 2) → 2 right, 2 up: (6, 4)", "(6, 3) → (8, 4) and (5, 5) → (6, 8)"], { svg: gT({ y1: 9, label: "Triangle ABC with corners (5, 3), (6, 3), (5, 5), and the point (4, 2)." }, [{ p: nA, l: "" }], { dots: [[4, 2, ""]], vl: [[5, 3, "A", -8, 10], [6, 3, "B", 10, 10], [5, 5, "C", -8, -8]] }) }],
    ["Describe fully the transformation from shape H to shape K.", [ty(3), ["Scale factor", 2], ["Centre", PT([[1, 2]])]], "Compare matching lengths, then draw lines through matching corners.", ["Lengths: 1 → 2, so scale factor 2", "Lines through matching corners meet at (1, 2)", "An enlargement, scale factor 2, centre (1, 2)"], { svg: gT({ x1: 7, y1: 7, label: "Triangle H with corners (2, 3), (3, 3), (2, 4) and triangle K with corners (3, 4), (5, 4), (3, 6)." }, [{ p: nH, l: "H", at: [2.35, 3.3] }, { p: enl(nH, 2, [1, 2]), l: "K" }]) }],
    ["Enlarge triangle B by scale factor {1/2}, centre (1, 9). Write down the corners of the image.", PTS(enl(nB, 0.5, [1, 9])), "Count from the centre to each corner, then halve it.", ["(3, 1) is 2 right, 8 down from (1, 9) → halve: 1 right, 4 down: (2, 5)", "(9, 1) → (5, 5) and (3, 5) → (2, 7)"], { svg: gT({ label: "Triangle B with corners (3, 1), (9, 1), (3, 5), and the point (1, 9)." }, [{ p: nB, l: "B" }], { dots: [[1, 9, ""]] }) }],
    ["Describe fully the transformation from shape P to shape F.", [ty(3), ["Scale factor", "1/3"], ["Centre", PT([[1, 1]])]], "The image is smaller, so the scale factor is less than 1.", ["Lengths: 6 → 2, so scale factor {1/3}", "Lines through matching corners meet at (1, 1)", "An enlargement, scale factor {1/3}, centre (1, 1)"], { svg: gT({ label: "Triangle P with corners (4, 4), (10, 4), (4, 10) and the smaller triangle F with corners (2, 2), (4, 2), (2, 4)." }, [{ p: nP, l: "P" }, { p: enl(nP, 1 / 3, [1, 1]), l: "F", at: [2.6, 2.6] }]) }]
  ];
  NOTES.U519.g = [["Scale factor = new length ÷ [?old|original] length.", "If the scale factor is between 0 and 1, the image is [?smaller].", "To describe an enlargement, give the scale factor and the [?centre]."], ["old", "smaller", "centre", "bigger"]];
}
{
  const A1 = [[1, 1], [3, 1], [1, 4]], A2 = [[1, 4], [4, 4], [1, 6]];
  NOTES.M881.t = [
    ["Describe fully the transformation from shape A to shape B.", [ty(1), ["Mirror line", EQ("x = 4")]], "Is B a mirror image? Find the line halfway between matching corners.", ["B is a mirror image of A, so it is a reflection", "Matching corners (1, 1) and (7, 1): halfway is x = 4", "A reflection in the line x = 4"], { svg: gT({ y1: 6, label: "Triangle A with corners (1, 1), (3, 1), (1, 4) and its mirror image B with corners (7, 1), (5, 1), (7, 4)." }, [{ p: A1, l: "A", at: [1.6, 1.8] }, { p: refX(A1, 4), l: "B", at: [6.4, 1.8] }]) }],
    ["Describe fully the transformation from shape A to shape B.", [ty(2), ["Angle and direction", { pick: RD, i: 0 }], ["Centre", PT([[5, 3]])]], "Same size but turned: a rotation. Find the centre with tracing paper.", ["Same size but rotated 90° clockwise: a rotation", "Try (5, 3): (4, 4) is 1 left, 1 up → 1 right, 1 up: (6, 4) ✓", "A rotation 90° clockwise about (5, 3)"], { svg: gT({ y1: 9, label: "Triangle A with corners (1, 4), (4, 4), (1, 6) and triangle B with corners (6, 7), (6, 4), (8, 7)." }, [{ p: A2, l: "A", at: [1.9, 4.6] }, { p: rotCW(A2, [5, 3]), l: "B", at: [6.6, 6.1] }]) }]
  ];
  NOTES.M881.g = [["Same size and a mirror image: a [?reflection].", "Same size and turned: a [?rotation].", "A different size: an [?enlargement]."], ["reflection", "rotation", "enlargement", "translation"]];
}
})();
