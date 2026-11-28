// Year 9 Summer: Transforming shapes. Style guide: docs/worksheet-style.md
// Every image shape is computed from the transformation, so the answers match the drawings.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { plot } = window.D;
const big = s => s.replace('class="dg"', 'class="dg big"');
const num = v => String(v).replace("-", "−");
const pt = p => `(${num(p[0])}, ${num(p[1])})`;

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

// Grid with shapes. shapes: [{p, l, at, dash}], lines: [["x", k, label] | ["y", k, label] | ["yx"] | ["ynx"]],
// dots: [[x, y, label]], arrows: [[x1, y1, x2, y2]].
function grid(o, shapes, extra = {}) {
  const x0 = o.x0 ?? -6, x1 = o.x1 ?? 6, y0 = o.y0 ?? -6, y1 = o.y1 ?? 6;
  return plot({ xmin: x0, xmax: x1, ymin: y0, ymax: y1, u: o.u || 22 }, P => {
    let s = "";
    (extra.lines || []).forEach(([k, v, lab]) => {
      const st = { dash: "6 4", w: 2 };
      if (k === "x") { s += P.seg(v, y0, v, y1, st); s += P.text(v + 0.2, y1 - 0.5, lab || `x = ${num(v)}`, { size: 13, b: true, a: "start" }); }
      if (k === "y") { s += P.seg(x0, v, x1, v, st); s += P.text(x1 - 0.2, v + 0.5, lab || `y = ${num(v)}`, { size: 13, b: true, a: "end" }); }
      if (k === "yx") { const lo = Math.max(x0, y0), hi = Math.min(x1, y1); s += P.seg(lo, lo, hi, hi, st); s += P.text(hi - 0.3, hi - 1, "y = x", { size: 13, b: true, a: "end" }); }
      if (k === "ynx") { const lo = Math.max(x0, -y1), hi = Math.min(x1, -y0); s += P.seg(lo, -lo, hi, -hi, st); s += P.text(hi - 0.3, -hi + 1, "y = −x", { size: 13, b: true, a: "end" }); }
    });
    shapes.forEach(sh => { s += P.poly(sh.p, { dash: sh.dash }); if (sh.l) { const [cx, cy] = sh.at || mid(sh.p); s += P.text(cx, cy, sh.l, { size: 14, b: true }); } });
    (extra.arrows || []).forEach(([a, b, c, d]) => s += P.seg(a, b, c, d, { arrow: true, w: 2 }));
    (extra.dots || []).forEach(([x, y, lab]) => s += P.pt(x, y, lab, { b: true, dx: 7, dy: 13, a: "start" }));
    return s;
  }, o.label || "Shapes on a coordinate grid.");
}

// ---------- shapes ----------
const triA = [[1, 1], [4, 1], [1, 3]];
const Lsh = [[1, 1], [3, 1], [3, 2], [2, 2], [2, 4], [1, 4]];
const LshAt = [1.5, 2];

NOTES.U196 = (() => {
  const A = [[1, 4], [3, 4], [1, 6]], B = tr(A, 4, -3);
  const P = [[-5, 3], [-3, 3], [-3, 5], [-5, 4]], Q = tr(P, 6, -2);
  const sA = [[-4, 1], [-2, 1], [-2, 3]], sB = tr(sA, 3, -2);
  const Pq = [[2, 3], [4, 3], [4, 5], [3, 6]], Qq = tr(Pq, -6, -7);
  const mA = [[1, 1], [3, 1], [3, 3]], mB = tr(mA, 5, 0);
  return {
    notes: [
      { h: "What is a translation?" },
      { p: "A **translation** moves every point of a shape the same distance in the same direction. The shape is not rotated, reflected or resized." },
      { svg: grid({ x0: 0, x1: 8, y0: 0, y1: 7, label: "Triangle A translated 4 right and 3 down to triangle B." }, [{ p: A, l: "A" }, { p: B, l: "B" }], { arrows: [[1, 4, 5, 1]] }), cap: "A is translated by {{4,−3}} to B: every corner moves 4 right and 3 down." },
      { key: ["Column vector {{a,b}}", "Top number: right (+) or left (−)", "Bottom number: up (+) or down (−)"] },
      { ex: { q: "Translate the point (2, 5) by {{3,−4}}.", w: ["x: 2 + 3 = 5", "y: 5 − 4 = 1", "**(5, 1)**"] } },
      { ex: { q: "Describe the single transformation that maps P onto Q.", svg: grid({ x0: -6, x1: 4, y0: -1, y1: 6, label: "Quadrilateral P on the left and Q to the right and lower." }, [{ p: P, l: "P" }, { p: Q, l: "Q" }]), w: ["Pick one corner of P and find the same corner on Q", "(−5, 3) → (1, 1): 6 right, 2 down", "**Translation by {{6,−2}}**"] } },
      { tip: "Count from a corner of the first shape to the **same** corner of the image, not to the nearest edge." }
    ],
    sheet: {
      title: "Translation",
      intro: "Write vectors as column vectors.",
      toolkit: ["{{a,b}}: a right (+) or left (−),  b up (+) or down (−)"],
      sections: [
        { name: "Section A – Fluency", note: "Translate each point by the vector.", cols: true, qs: [
          { q: "(3, 1) by {{2,4}}", a: "(5, 5)" },
          { q: "(−2, 5) by {{4,−3}}", a: "(2, 2)" },
          { q: "(0, −3) by {{−5,1}}", a: "(−5, −2)" },
          { q: "(6, 2) by {{−6,−2}}", a: "(0, 0)" },
          { q: "(−1, −4) by {{0,7}}", a: "(−1, 3)" },
          { q: "(4, 4) by {{−3,0}}", a: "(1, 4)" }
        ] },
        { name: "Section B – Complete the table", table: { head: ["Point", "Vector", "Image"], rows: [
          { cells: ["(2, 3)", "{{4,1}}", null], ans: [null, null, "(6, 4)"] },
          { cells: ["(5, −1)", null, "(1, 2)"], ans: [null, "{{−4,3}}", null] },
          { cells: [null, "{{−2,5}}", "(0, 0)"], ans: ["(2, −5)", null, null] },
          { cells: ["(−3, −3)", "{{3,−2}}", null], ans: [null, null, "(0, −5)"] },
          { cells: ["(1, 6)", null, "(1, −2)"], ans: [null, "{{0,−8}}", null] }
        ] } },
        { name: "Section C – On a grid", qs: [
          { q: "Translate shape A by {{3,−2}}. Label the image B.", svg: big(grid({}, [{ p: sA, l: "A", at: [1.6, 1.5] }])), a: "See the diagram", w: ["Each corner moves 3 right and 2 down"], asvg: big(grid({}, [{ p: sA, l: "A", at: [1.6, 1.5] }, { p: sB, l: "B" }])) },
          { q: "Describe fully the single transformation that maps P onto Q.", svg: big(grid({}, [{ p: Pq, l: "P" }, { p: Qq, l: "Q" }])), a: "Translation by {{−6,−7}}", w: ["(2, 3) → (−4, −4): 6 left, 7 down"] }
        ] },
        { name: "Section D – Working backwards", qs: [
          { q: "Use the diagram in question 13. Describe the translation that maps Q onto P.", a: "Translation by {{6,7}}", w: ["The reverse of {{−6,−7}}"] },
          { q: "Shape C is translated by {{2,5}} to give shape D. A corner of D is at (7, 3). Where was this corner on C?", a: "(5, −2)", w: ["Undo the move: 7 − 2 = 5, 3 − 5 = −2"] },
          { q: "A point is translated by {{3,−1}} and then by {{−5,4}}. Write one vector for the whole move.", a: "{{−2,3}}", w: ["3 + −5 = −2, −1 + 4 = 3"] }
        ] },
        { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
          { q: "Translate (4, 2) by {{−3,5}}.", lines: ["(4 − 5, 2 + 3) = (−1, 5)"], a: "(1, 7)", w: ["The top number changes x and the bottom number changes y: (4 − 3, 2 + 5)"] },
          { q: "Describe the translation that maps A onto B.", svg: big(grid({ x0: 0, x1: 9, y0: 0, y1: 4 }, [{ p: mA, l: "A" }, { p: mB, l: "B" }])), lines: ["Translation by {{7,0}}"], a: "Translation by {{5,0}}", w: ["They counted from the left of A to the right of B", "Corner (1, 1) moves to (6, 1): 5 right"] }
        ] }
      ],
      ext: { qs: [
        { q: "A shape is translated by {{p,q}} and then by {{3,−2}}. Overall it has moved by {{1,4}}. Find p and q.", a: "p = −2, q = 6", w: ["p + 3 = 1", "q − 2 = 4"] },
        { q: "A shape is translated by {{−6,9}}. Which vector moves it back to where it started?", a: "{{6,−9}}" },
        { q: "Show that translating by {{a,b}} then {{c,d}} ends in the same place as translating by {{c,d}} then {{a,b}}.", a: "Both give (x + a + c, y + b + d)", w: ["Start at (x, y). Either order adds a and c to x, and b and d to y", "Addition can be done in any order"] }
      ] }
    }
  };
})();

NOTES.U799 = (() => {
  const A = [[0, 1], [2, 1], [0, 4]], B = refX(A, 3);
  const T = [[4, 1], [4, 3], [2, 1]], Ti = refYX(T);
  const sA = [[-4, 1], [-2, 1], [-2, 2], [-3, 2], [-3, 4], [-4, 4]], sB = refX(sA, 1);
  const sC = [[2, -2], [5, -2], [2, -4]], sCi = refYX(sC);
  const P = [[-5, 1], [-2, 1], [-5, 3]], Q = refY(P, -1);
  return {
    notes: [
      { h: "What is a reflection?" },
      { p: "A **reflection** maps a shape across a mirror line. Each point ends up the same distance from the mirror line, on the other side. The image is the same size." },
      { svg: grid({ x0: -1, x1: 7, y0: 0, y1: 5, label: "Triangle A reflected in the line x = 3 to make triangle B." }, [{ p: A, l: "A" }, { p: B, l: "B" }], { lines: [["x", 3]] }), cap: "Reflection in the line x = 3. The corner (0, 1) is 3 left of the line, so its image (6, 1) is 3 right." },
      { h: "Mirror lines to know" },
      { table: { head: ["Line", "What it looks like"], rows: [["x = a", "vertical, through a on the x-axis"], ["y = b", "horizontal, through b on the y-axis"], ["the x-axis", "the line y = 0"], ["the y-axis", "the line x = 0"], ["y = x", "diagonal through (0, 0), (1, 1), (2, 2)"], ["y = −x", "diagonal through (0, 0), (1, −1), (2, −2)"]] } },
      { svg: grid({ x0: -1, x1: 5, y0: -1, y1: 5, label: "A triangle and its reflection in the line y = x." }, [{ p: T, l: "" }, { p: Ti, l: "" }], { lines: [["yx"]] }), cap: "In the line y = x the coordinates swap: (4, 1) → (1, 4)." },
      { ex: { q: "Reflect (5, 2) in the line x = 3.", w: ["(5, 2) is 2 to the right of x = 3", "Go 2 to the left of the line: **(1, 2)**"] } },
      { ex: { q: "Reflect (−1, 4) in the line y = 1.", w: ["(−1, 4) is 3 above y = 1", "Go 3 below the line: **(−1, −2)**"] } },
      { tip: "x = 3 is a **vertical** line (every point on it has x-coordinate 3). y = 3 is **horizontal**. These are easy to mix up." }
    ],
    sheet: {
      title: "Reflection",
      intro: "Use a ruler. Check each image is the same distance from the mirror line.",
      toolkit: ["x = a: vertical line      y = b: horizontal line", "y = x: (x, y) → (y, x)"],
      sections: [
        { name: "Section A – Fluency", note: "Reflect each point in the line given.", cols: true, qs: [
          { q: "(3, 5) in the x-axis", a: "(3, −5)" },
          { q: "(−4, 2) in the y-axis", a: "(4, 2)" },
          { q: "(2, 6) in x = 4", a: "(6, 6)" },
          { q: "(5, −1) in y = 2", a: "(5, 5)" },
          { q: "(1, 4) in y = x", a: "(4, 1)" },
          { q: "(3, −2) in y = −x", a: "(2, −3)", w: ["(x, y) → (−y, −x)"] }
        ] },
        { name: "Section B – Name the line", note: "Write the equation of the line through the two points.", table: { head: ["Points", "Equation of the line"], rows: [
          { cells: ["(2, −1) and (2, 5)", null], ans: [null, "x = 2"] },
          { cells: ["(−3, 4) and (6, 4)", null], ans: [null, "y = 4"] },
          { cells: ["(1, 1) and (5, 5)", null], ans: [null, "y = x"] },
          { cells: ["(0, −3) and (7, −3)", null], ans: [null, "y = −3"] },
          { cells: ["(−2, 2) and (3, −3)", null], ans: [null, "y = −x"] }
        ] } },
        { name: "Section C – On a grid", qs: [
          { q: "Reflect shape A in the line x = 1. Label the image B.", svg: big(grid({}, [{ p: sA, l: "A", at: [-3.5, 1.5] }], { lines: [["x", 1]] })), a: "See the diagram", asvg: big(grid({}, [{ p: sA, l: "A", at: [-3.5, 1.5] }, { p: sB, l: "B", at: [5.5, 1.5] }], { lines: [["x", 1]] })) },
          { q: "Reflect shape C in the line y = x. Label the image D.", svg: big(grid({}, [{ p: sC, l: "C" }], { lines: [["yx"]] })), a: "See the diagram", w: ["Swap the coordinates: (2, −2) → (−2, 2), (5, −2) → (−2, 5), (2, −4) → (−4, 2)"], asvg: big(grid({}, [{ p: sC, l: "C" }, { p: sCi, l: "D" }], { lines: [["yx"]] })) },
          { q: "Describe fully the single transformation that maps P onto Q.", svg: big(grid({}, [{ p: P, l: "P" }, { p: Q, l: "Q" }])), a: "Reflection in the line y = −1", w: ["Matching corners (−5, 1) and (−5, −3) are the same distance from y = −1"] }
        ] },
        { name: "Section D – Working backwards", qs: [
          { q: "After a reflection in the line y = 2, a point is at (4, −3). Where did it start?", a: "(4, 7)", w: ["−3 is 5 below y = 2, so it started 5 above"] },
          { q: "The point (1, 3) is reflected onto (7, 3). Find the equation of the mirror line.", a: "x = 4", w: ["The mirror line is halfway: (1 + 7) ÷ 2 = 4"] },
          { q: "(2, 5) is reflected in the x-axis. The image is then reflected in the y-axis. Where does it end up?", a: "(−2, −5)", w: ["(2, 5) → (2, −5) → (−2, −5)"] }
        ] },
        { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
          { q: "Reflect (2, 3) in the line x = 4.", lines: ["(2, 5)"], a: "(6, 3)", w: ["x = 4 is vertical, so only x changes", "(2, 3) is 2 left of the line, so the image is 2 right of it"] },
          { q: "Describe the transformation that maps (1, 4) onto (4, 1).", lines: ["A reflection"], a: "Reflection in the line y = x", w: ["A reflection must give the mirror line"] }
        ] }
      ],
      ext: { qs: [
        { q: "Reflect the point (a, b) in the line x = 5.", a: "(10 − a, b)", w: ["The distance from the line is a − 5, so the image is at 5 − (a − 5)"] },
        { q: "Reflect (3, 1) in the x-axis, then reflect the image in the y-axis. Which single transformation does the same?", a: "Rotation 180° about (0, 0)", w: ["(3, 1) → (3, −1) → (−3, −1)", "Both signs change: a rotation of 180° about the origin"] },
        { q: "A triangle and its reflection share one corner. What can you say about that corner?", a: "It lies on the mirror line", w: ["Only points on the mirror line stay where they are"] }
      ] }
    }
  };
})();

NOTES.U696 = (() => {
  const nL = rotCW(Lsh);
  const C = [[3, 3], [6, 3], [6, 5]], Ci = rot180(C, [1, 2]);
  const P = [[2, 1], [5, 1], [2, 3]], Q = rotACW(P, [0, -1]);
  return {
    notes: [
      { h: "What is a rotation?" },
      { p: "A **rotation** moves every point of a shape through the same angle about a fixed point called the **centre of rotation**. The shape stays the same size." },
      { key: ["To describe a rotation give:", "1. the angle (90°, 180°, ...)", "2. the direction: clockwise or anticlockwise", "3. the centre, as a coordinate"] },
      { svg: grid({ x0: -1, x1: 5, y0: -4, y1: 5, label: "An L-shape A rotated 90 degrees clockwise about the origin to B." }, [{ p: Lsh, l: "A", at: LshAt }, { p: nL, l: "B", at: [2, -1.5] }], { dots: [[0, 0, ""]] }), cap: "Shape A rotated 90° clockwise about (0, 0) gives B." },
      { h: "Using tracing paper" },
      { steps: ["Trace the shape and mark the centre on the tracing paper.", "Hold the centre still with your pencil point.", "Rotate the tracing paper through the angle, in the right direction. 90° is a quarter of a full turn.", "Draw the image where the tracing now sits."] },
      { h: "Rotating about the origin" },
      { table: { head: ["Rotation about (0, 0)", "(x, y) becomes"], rows: [["90° clockwise", "(y, −x)"], ["90° anticlockwise", "(−y, x)"], ["180°", "(−x, −y)"]] } },
      { ex: { q: "Rotate (3, 1) 90° anticlockwise about (0, 0).", w: ["(x, y) → (−y, x)", "**(−1, 3)**"] } },
      { ex: { q: "Rotate (4, 2) through 180° about (1, 1).", w: ["From (1, 1), the point is 3 right and 1 up", "Go 3 left and 1 down from (1, 1): **(−2, 0)**"] } },
      { tip: "90° clockwise is the same as 270° anticlockwise. A 180° rotation is the same both ways, so it needs no direction." }
    ],
    sheet: {
      title: "Rotation",
      intro: "Tracing paper is allowed.",
      toolkit: ["Give: angle, direction, centre", "About (0, 0): 90° clockwise (y, −x)      90° anticlockwise (−y, x)      180° (−x, −y)"],
      sections: [
        { name: "Section A – Fluency", note: "Rotate each point about (0, 0).", cols: true, qs: [
          { q: "(2, 5), 90° clockwise", a: "(5, −2)" },
          { q: "(3, 1), 90° anticlockwise", a: "(−1, 3)" },
          { q: "(4, −2), 180°", a: "(−4, 2)" },
          { q: "(−3, 2), 90° clockwise", a: "(2, 3)" },
          { q: "(−1, −4), 90° anticlockwise", a: "(4, −1)" },
          { q: "(0, 6), 180°", a: "(0, −6)" }
        ] },
        { name: "Section B – Complete the table", table: { head: ["Point", "Rotation", "Image"], rows: [
          { cells: ["(4, 1)", "90° clockwise about (0, 0)", null], ans: [null, null, "(1, −4)"] },
          { cells: ["(2, 3)", "180° about (0, 0)", null], ans: [null, null, "(−2, −3)"] },
          { cells: ["(5, 0)", "90° anticlockwise about (0, 0)", null], ans: [null, null, "(0, 5)"] },
          { cells: [null, "90° clockwise about (0, 0)", "(3, −2)"], ans: ["(2, 3)", null, null] },
          { cells: ["(3, 3)", "180° about (2, 1)", null], ans: [null, null, "(1, −1)"] }
        ] } },
        { name: "Section C – On a grid", qs: [
          { q: "Rotate shape A 90° clockwise about (0, 0). Label the image B.", svg: big(grid({}, [{ p: Lsh, l: "A", at: LshAt }], { dots: [[0, 0, ""]] })), a: "See the diagram", w: ["Corners: (1, 1) → (1, −1), (3, 1) → (1, −3), (1, 4) → (4, −1)"], asvg: big(grid({}, [{ p: Lsh, l: "A", at: LshAt }, { p: nL, l: "B", at: [2, -1.5] }], { dots: [[0, 0, ""]] })) },
          { q: "Rotate shape C through 180° about the point (1, 2). Label the image D.", svg: big(grid({}, [{ p: C, l: "C" }], { dots: [[1, 2, "(1, 2)"]] })), a: "See the diagram", w: ["(3, 3) → (−1, 1), (6, 3) → (−4, 1), (6, 5) → (−4, −1)"], asvg: big(grid({}, [{ p: C, l: "C" }, { p: Ci, l: "D" }], { dots: [[1, 2, "(1, 2)"]] })) },
          { q: "Describe fully the single transformation that maps P onto Q.", svg: big(grid({}, [{ p: P, l: "P" }, { p: Q, l: "Q" }])), a: "Rotation 90° anticlockwise about (0, −1)", w: ["Try centres with tracing paper: (0, −1) works", "(2, 1) → (−2, 1), (5, 1) → (−2, 4)"] }
        ] },
        { name: "Section D – Working backwards", qs: [
          { q: "A point is rotated 90° clockwise about (0, 0) and lands on (−4, 3). Where did it start?", a: "(−3, −4)", w: ["Undo it: rotate (−4, 3) 90° anticlockwise", "(−y, x) = (−3, −4)"] },
          { q: "A shape is rotated 90° clockwise, then 180°, about the same centre. Describe one rotation that does the same.", a: "90° anticlockwise (or 270° clockwise) about that centre", w: ["90 + 180 = 270° clockwise"] }
        ] },
        { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
          { q: "Rotate (3, 1) 90° clockwise about (0, 0).", lines: ["(−1, 3)"], a: "(1, −3)", w: ["(−1, 3) is the anticlockwise answer", "Clockwise: (x, y) → (y, −x)"] },
          { q: "Describe the transformation that maps P onto Q in question 14.", lines: ["Rotation 90°"], a: "Rotation 90° anticlockwise about (0, −1)", w: ["A rotation needs the angle, the direction and the centre"] }
        ] }
      ],
      ext: { qs: [
        { q: "The point (a, b) is rotated 90° anticlockwise about (0, 0) twice. Where does it end up?", a: "(−a, −b)", w: ["First rotation: (−b, a). Second rotation: (−a, −b)", "The same as a 180° rotation"] },
        { q: "A square has corners (1, 1), (3, 1), (3, 3) and (1, 3). A 90° rotation maps it onto itself. Find the centre.", a: "(2, 2)", w: ["The centre of the square"] },
        { q: "A rotation maps (2, 0) to (0, 2) and (4, 0) to (0, 4). Describe it fully.", a: "Rotation 90° anticlockwise about (0, 0)", w: ["(x, y) → (−y, x) works for both points"] }
      ] }
    }
  };
})();

NOTES.U519 = (() => {
  const A = [[2, 2], [4, 2], [2, 3]], Ai = enl(A, 2, [1, 1]);
  const sA = [[2, 1], [4, 1], [2, 2]], sAi = enl(sA, 2);
  const B = [[2, 3], [3, 3], [3, 4]], Bi = enl(B, 3, [1, 2]);
  const P = [[3, 2], [4, 2], [3, 4]], Q = enl(P, 2, [2, 1]);
  const rays = (S, c, k) => S.map(p => [c[0], c[1], c[0] + k * (p[0] - c[0]), c[1] + k * (p[1] - c[1])]);
  const g = (shapes, extra) => grid({ x0: 0, x1: 10, y0: 0, y1: 9, u: 20 }, shapes, extra);
  return {
    notes: [
      { h: "What is an enlargement?" },
      { p: "An enlargement changes the **size** of a shape but not its shape. Every length is multiplied by the **scale factor**, and every corner moves along a line from the **centre of enlargement**." },
      { key: ["To describe an enlargement give:", "1. the scale factor", "2. the centre of enlargement"] },
      { svg: plot({ xmin: 0, xmax: 8, ymin: 0, ymax: 6, u: 26 }, P => rays(A, [1, 1], 2).map(r => P.seg(...r, { dash: "4 4", w: 1.4, c: "#17223b" })).join("") + P.poly(A) + P.poly(Ai) + P.text(3.05, 2.25, "A", { size: 13, b: true }) + P.text(4.2, 3.6, "B", { size: 14, b: true }) + P.pt(1, 1, "(1, 1)", { b: true, dx: 6, dy: 12, a: "start" }), "Triangle A enlarged by scale factor 2 from centre (1, 1) to give triangle B, with lines from the centre through each corner."), cap: "Scale factor 2, centre (1, 1). Each corner of B is twice as far from the centre as the matching corner of A." },
      { steps: ["Draw lines from the centre through each corner.", "Count how far each corner is from the centre: across and up.", "Multiply both distances by the scale factor.", "Plot the new corners from the centre and join them up."] },
      { ex: { q: "Enlarge (3, 2) by scale factor 3, centre (0, 0).", w: ["From (0, 0), multiply both coordinates by 3", "**(9, 6)**"] } },
      { ex: { q: "Enlarge (4, 3) by scale factor 2, centre (2, 1).", w: ["From the centre: 2 right, 2 up", "Double it: 4 right, 4 up", "(2 + 4, 1 + 4) **= (6, 5)**"] } },
      { ex: { q: "A side of 3 cm becomes 12 cm after an enlargement. Find the scale factor.", w: ["Scale factor = new ÷ old", "12 ÷ 3 **= 4**"] } },
      { p: "A scale factor between 0 and 1 makes the shape **smaller**. It is still called an enlargement." },
      { tip: "Lengths are multiplied by the scale factor, but areas are not. With scale factor 2, the area becomes 4 times bigger." }
    ],
    sheet: {
      title: "Enlargement",
      intro: "Use a ruler. Draw lines from the centre to help you.",
      toolkit: ["New length = old length × scale factor", "Scale factor = new length ÷ old length"],
      sections: [
        { name: "Section A – Fluency", cols: true, qs: [
          { q: "Enlarge (2, 3) by scale factor 2, centre (0, 0).", a: "(4, 6)" },
          { q: "Enlarge (1, 4) by scale factor 3, centre (0, 0).", a: "(3, 12)" },
          { q: "Enlarge (6, 8) by scale factor {1/2}, centre (0, 0).", a: "(3, 4)" },
          { q: "A 5 cm side, scale factor 4. Find the new length.", a: "20 cm" },
          { q: "A 9 cm side, scale factor {1/3}. Find the new length.", a: "3 cm" },
          { q: "A side goes from 6 cm to 15 cm. Find the scale factor.", a: "2.5", w: ["15 ÷ 6"] }
        ] },
        { name: "Section B – Complete the table", table: { head: ["Original length", "Scale factor", "New length"], rows: [
          { cells: ["4 cm", "3", null], ans: [null, null, "12 cm"] },
          { cells: ["7 cm", null, "21 cm"], ans: [null, "3", null] },
          { cells: [null, "2", "18 cm"], ans: ["9 cm", null, null] },
          { cells: ["10 cm", "0.5", null], ans: [null, null, "5 cm"] },
          { cells: ["8 cm", null, "2 cm"], ans: [null, "0.25", null] },
          { cells: [null, "1.5", "12 cm"], ans: ["8 cm", null, null] }
        ] } },
        { name: "Section C – On a grid", qs: [
          { q: "Enlarge shape A by scale factor 2, centre (0, 0). Label the image B.", svg: big(g([{ p: sA, l: "A", at: [1.6, 1.5] }])), a: "See the diagram", w: ["Corners (2, 1), (4, 1), (2, 2) → (4, 2), (8, 2), (4, 4)"], asvg: big(g([{ p: sA, l: "A", at: [1.6, 1.5] }, { p: sAi, l: "B" }])) },
          { q: "Enlarge shape C by scale factor 3, centre (1, 2). Label the image D.", svg: big(g([{ p: B, l: "C", at: [3.5, 3.3] }], { dots: [[1, 2, "(1, 2)"]] })), a: "See the diagram", w: ["(2, 3) is 1 right, 1 up from the centre → 3 right, 3 up: (4, 5)", "(3, 3) → (7, 5), (3, 4) → (7, 8)"], asvg: big(g([{ p: B, l: "C", at: [3.5, 3.3] }, { p: Bi, l: "D", at: [6, 6] }], { dots: [[1, 2, "(1, 2)"]] })) },
          { q: "Describe fully the single transformation that maps P onto Q.", svg: big(g([{ p: P, l: "P", at: [3.35, 2.6] }, { p: Q, l: "Q", at: [4.8, 4.2] }])), a: "Enlargement, scale factor 2, centre (2, 1)", w: ["Lengths double: the base goes from 1 to 2", "Lines through matching corners meet at (2, 1)"] }
        ] },
        { name: "Section D – Working backwards", qs: [
          { q: "Shape Q is an enlargement of shape P with scale factor 3. Q has a side of 15 cm. How long is that side on P?", a: "5 cm", w: ["15 ÷ 3"] },
          { q: "After an enlargement with scale factor 2, centre (0, 0), a point is at (8, 6). Where did it start?", a: "(4, 3)", w: ["Halve both coordinates"] },
          { q: "Enlarge (5, 7) by scale factor {1/2}, centre (1, 3).", a: "(3, 5)", w: ["From the centre: 4 right, 4 up", "Halve it: 2 right, 2 up"] }
        ] },
        { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
          { q: "Enlarge (2, 5) by scale factor 3, centre (1, 1).", lines: ["(2 × 3, 5 × 3) = (6, 15)"], a: "(4, 13)", w: ["Multiplying the coordinates only works when the centre is (0, 0)", "From (1, 1): 1 right, 4 up → 3 right, 12 up: (1 + 3, 1 + 12)"] },
          { q: "A rectangle 2 cm by 3 cm is enlarged by scale factor 2. Find the new area.", lines: ["2 × 3 = 6, 6 × 2 = 12 cm²"], a: "24 cm²", w: ["The new rectangle is 4 cm by 6 cm", "4 × 6 = 24"] }
        ] }
      ],
      ext: { qs: [
        { q: "A triangle has area 5 cm². It is enlarged by scale factor 3. Find its new area.", a: "45 cm²", w: ["Area is multiplied by 3 × 3 = 9", "5 × 9"] },
        { q: "An enlargement maps (1, 1) to (3, 5) and (2, 1) to (5, 5). Find the scale factor and the centre.", a: "Scale factor 2, centre (−1, −3)", w: ["The gap of 1 between the points becomes 2, so scale factor 2", "Centre (a, b): a + 2(1 − a) = 3, so a = −1", "b + 2(1 − b) = 5, so b = −3"] },
        { q: "Show that an enlargement with scale factor 1 does not move a shape.", a: "Shown", w: ["Each corner's distance from the centre is multiplied by 1", "So every corner stays where it is"] }
      ] }
    }
  };
})();

NOTES.M881 = (() => {
  const A = [[2, 1], [5, 1], [2, 3]], B = tr(A, 1, 3), C = refY(A, 0), D = rotACW(A), E = rot180(A);
  const many = big(grid({}, [{ p: A, l: "A" }, { p: B, l: "B" }, { p: C, l: "C" }, { p: D, l: "D" }, { p: E, l: "E" }], {}));
  const nA = [[-5, 3], [-2, 3], [-5, 5]], nB = tr(nA, 7, 0), nC = refX(nA, 0), nD = rot180(nA);
  const small = [[1, 1], [3, 1], [1, 2]], bigQ = enl(small, 3);
  return {
    notes: [
      { h: "Describing a single transformation" },
      { table: { head: ["Transformation", "Details you must give"], rows: [["Translation", "the column vector"], ["Reflection", "the equation of the mirror line"], ["Rotation", "the angle, the direction and the centre"], ["Enlargement", "the scale factor and the centre"]] } },
      { p: "First decide which type it is:" },
      { list: ["Same size, same way round, moved: **translation**", "Same size, a mirror image: **reflection**", "Same size, rotated about a point: **rotation**", "Different size: **enlargement**"] },
      { svg: grid({ label: "Triangle A with three images: B to the right, C reflected in the y-axis, D rotated 180 degrees about the origin." }, [{ p: nA, l: "A", at: [-4.2, 3.6] }, { p: nB, l: "B", at: [2.8, 3.6] }, { p: nC, l: "C", at: [4.2, 3.6] }, { p: nD, l: "D", at: [4.2, -3.6] }]), cap: "A to B: translation by {{7,0}}. A to C: reflection in the y-axis. A to D: rotation 180° about (0, 0)." },
      { ex: { q: "Describe fully the single transformation that maps A onto C.", w: ["Same size and a mirror image, so a reflection", "The mirror line is halfway between them: the y-axis", "**Reflection in the y-axis (x = 0)**"] } },
      { ex: { q: "Describe fully the single transformation that maps A onto D.", w: ["Same size and upside down, so a rotation", "**Rotation 180° about (0, 0)**"] } },
      { tip: "Never describe a single transformation as two moves, like 'reflect then translate'. Give one transformation with **all** of its details." }
    ],
    sheet: {
      title: "Mixed Transformations",
      intro: "Describe each transformation fully.",
      toolkit: ["Translation: vector      Reflection: mirror line", "Rotation: angle, direction, centre      Enlargement: scale factor, centre"],
      sections: [
        { name: "Section A – Fluency", note: "Name the transformation.", cols: true, qs: [
          { q: "Keeps the same size and the same way round, but moves.", a: "Translation" },
          { q: "Changes the size.", a: "Enlargement" },
          { q: "Needs a scale factor and a centre.", a: "Enlargement" },
          { q: "Needs a mirror line.", a: "Reflection" },
          { q: "Needs an angle, a direction and a centre.", a: "Rotation" },
          { q: "Is described by a column vector.", a: "Translation" }
        ] },
        { name: "Section B – Complete the table", note: "Find the image of (3, 2) each time.", table: { head: ["Transformation", "Image of (3, 2)"], rows: [
          { cells: ["Translation by {{−4,1}}", null], ans: [null, "(−1, 3)"] },
          { cells: ["Reflection in y = 1", null], ans: [null, "(3, 0)"] },
          { cells: ["Rotation 90° clockwise about (0, 0)", null], ans: [null, "(2, −3)"] },
          { cells: ["Enlargement, scale factor 2, centre (1, 1)", null], ans: [null, "(5, 3)"] },
          { cells: ["Reflection in y = x", null], ans: [null, "(2, 3)"] },
          { cells: ["Rotation 180° about (0, 0)", null], ans: [null, "(−3, −2)"] }
        ] } },
        { name: "Section C – Describe it", note: "Use the diagram for questions 13 to 16. Describe fully the single transformation that maps A onto each shape.", qs: [
          { q: "A onto B", svg: many, a: "Translation by {{1,3}}" },
          { q: "A onto C", a: "Reflection in the x-axis (y = 0)" },
          { q: "A onto D", a: "Rotation 90° anticlockwise about (0, 0)", w: ["(5, 1) → (−1, 5)"] },
          { q: "A onto E", a: "Rotation 180° about (0, 0)" }
        ] },
        { name: "Section D – Working backwards", qs: [
          { q: "Describe fully the single transformation that maps P onto Q.", svg: big(grid({ x0: 0, x1: 9, y0: 0, y1: 7 }, [{ p: small, l: "P" }, { p: bigQ, l: "Q" }])), a: "Enlargement, scale factor 3, centre (0, 0)", w: ["Lengths are 3 times as long", "Lines through matching corners meet at (0, 0)"] },
          { q: "In the diagram for question 13, describe fully the single transformation that maps D onto A.", a: "Rotation 90° clockwise about (0, 0)", w: ["The reverse of A onto D"] },
          { q: "Reflect A in the x-axis, then reflect the image in the y-axis. Which shape do you end on, and which single transformation is this?", a: "E: rotation 180° about (0, 0)", w: ["(5, 1) → (5, −1) → (−5, −1)"] }
        ] },
        { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
          { q: "Describe the transformation that maps A onto C (question 13 diagram).", lines: ["Reflection in x = 0"], a: "Reflection in the x-axis (y = 0)", w: ["x = 0 is the y-axis. The mirror line here is horizontal: y = 0"] },
          { q: "Describe the transformation that maps A onto D (question 13 diagram).", lines: ["Rotation 90° about (0, 0)"], a: "Rotation 90° anticlockwise about (0, 0)", w: ["The direction is missing"] }
        ] }
      ],
      ext: { qs: [
        { q: "The square with corners (1, 1), (3, 1), (3, 3), (1, 3) is mapped onto the square with corners (1, −1), (3, −1), (3, −3), (1, −3). Find two different single transformations that do this.", a: "Reflection in the x-axis, or translation by {{0,−4}}", w: ["Rotation 90° clockwise about (0, 0) and rotation 180° about (2, 0) also work", "Any two correct answers"] },
        { q: "A shape is rotated 90° clockwise about (0, 0) and then reflected in the line y = x. Which single transformation is this?", a: "Reflection in the y-axis", w: ["(1, 0) → (0, −1) → (−1, 0)", "(0, 1) → (1, 0) → (0, 1)", "x changes sign, y stays: reflection in x = 0"] },
        { q: "Explain why a translation followed by another translation is always a single translation.", a: "Add the vectors", w: ["{{a,b}} then {{c,d}} moves every point a + c across and b + d up", "That is one translation by {{a+c,b+d}}"] }
      ] }
    }
  };
})();
})();
