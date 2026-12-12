// Year 9 Summer: Column vectors (Sparx U632, U903, U564, U660). Style guide: docs/worksheet-style.md
// Each topic follows the Sparx learning points in order. [[AB]] shows AB with an arrow above it.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { svg, t, ln, dot, defs } = window.D;
const big = s => s.replace('class="dg"', 'class="dg big"');
const INK = "#17223b";

// Square grid with vector arrows, in grid units (y up).
// arrows: [x, y, a, b, label, {dash, side}]   o = {u, dots: [[x, y, label, dx, dy]], segs: [[x1, y1, x2, y2]]}
function vg(cols, rows, arrows, label, o = {}) {
  const u = o.u || 30, p = 16, W = cols * u + 2 * p, H = rows * u + 2 * p, X = x => p + x * u, Y = y => p + (rows - y) * u;
  let s = defs;
  for (let i = 0; i <= cols; i++) s += ln(X(i), Y(0), X(i), Y(rows), { c: "#c9d6f0", w: 1 });
  for (let j = 0; j <= rows; j++) s += ln(X(0), Y(j), X(cols), Y(j), { c: "#c9d6f0", w: 1 });
  (o.segs || []).forEach(([a, b, c, d]) => s += ln(X(a), Y(b), X(c), Y(d), { w: 2 }));
  arrows.forEach(([x, y, a, b, lab, st = {}]) => {
    s += ln(X(x), Y(y), X(x + a), Y(y + b), { w: 2.4, arrow: true, dash: st.dash, c: INK });
    if (lab) { const L = Math.hypot(a, b), nx = -b / L, ny = a / L, side = st.side || 1, mx = X(x + a / 2) + nx * 16 * side, my = Y(y + b / 2) - ny * 16 * side + 5; s += t(mx, my, lab, { size: 16, b: true }); }
  });
  (o.dots || []).forEach(([x, y, lab, dx = -12, dy = 14]) => s += dot(X(x), Y(y), { c: INK }) + (lab ? t(X(x) + dx, Y(y) + dy, lab, { size: 15, b: true }) : ""));
  return big(svg(W, H, s, label, o.max || W));
}

// ======================= U632 Understanding column vectors =======================
NOTES.U632 = (() => {
  const sA = vg(14, 6, [[1, 1, 2, 4, "a"], [5, 2, 5, 2, "b"], [11, 1, 1, 5, "c", { side: -1 }]], "Vector a goes 2 right and 4 up. Vector b goes 5 right and 2 up. Vector c goes 1 right and 5 up.");
  const sC = vg(19, 6, [[4, 1, -3, 2, "f", { side: -1 }], [5, 5, 4, -3, "g"], [12, 5, -2, -4, "h", { side: -1 }], [18, 2, -5, 1, "k", { side: -1 }]], "Vector f goes 3 left and 2 up. Vector g goes 4 right and 3 down. Vector h goes 2 left and 4 down. Vector k goes 5 left and 1 up.");
  const sE = vg(14, 7, [[1, 6, 4, 0, "p"], [7, 6, 0, -3, "q"], [13, 1, -5, 0, "r"], [11, 2, 0, 5, "s", { side: -1 }]], "Vector p goes 4 right. Vector q goes 3 down. Vector r goes 5 left. Vector s goes 5 up.");
  const sF = vg(13, 7, [], "Points A at (1, 1), B at (5, 4), C at (8, 6) and D at (11, 2) on a grid.", { dots: [[1, 1, "A"], [5, 4, "B", 0, -14], [8, 6, "C", 0, -14], [11, 2, "D", 14, 14]] });
  const blank = (c, r, x, y) => vg(c, r, [], "An empty grid with a starting dot.", { dots: [[x, y]] });

  return {
    notes: [
      { h: "1. Writing a column vector from a diagram" },
      { p: "A **vector** is a movement. A column vector {{x,y}} has two numbers: the **top** number is how far **across** (right) and the **bottom** number is how far **up**." },
      { ex: { q: "Write the vector **a** as a column vector.", svg: vg(7, 6, [[1, 1, 3, 4, "a", { side: -1 }]], "Vector a from (1, 1) to (4, 5)."), w: ["Start at the tail (the end without the arrowhead)", "Count across to the arrowhead: 3 right", "Count up: 4 up", "**a** = **{{3,4}}**"] } },
      { h: "2. Drawing a vector on a grid" },
      { ex: { q: "Draw the vector **c** = {{4,2}} on the grid.", svg: vg(7, 5, [[1, 1, 4, 2, "c", { side: -1 }]], "Vector c drawn from (1, 1), 4 right and 2 up.", { dots: [[1, 1]] }), w: ["Start at any point on the grid", "Go 4 squares right, then 2 squares up", "Draw a straight line with an arrowhead at the end"] } },
      { h: "3. Negative components" },
      { list: ["Top number **positive**: move **right**. Top number **negative**: move **left**.", "Bottom number **positive**: move **up**. Bottom number **negative**: move **down**."] },
      { ex: { q: "Write the vector **a** as a column vector.", svg: vg(7, 5, [[5, 1, -4, 3, "a"]], "Vector a from (5, 1) to (1, 4)."), w: ["From the tail: 4 left, so the top number is −4", "3 up, so the bottom number is 3", "**a** = **{{−4,3}}**"] } },
      { h: "4. Drawing a vector with negative components" },
      { ex: { q: "Draw the vector **d** = {{3,−4}} on the grid.", svg: vg(6, 6, [[1, 5, 3, -4, "d"]], "Vector d drawn from (1, 5), 3 right and 4 down.", { dots: [[1, 5]] }), w: ["Top 3: go 3 right", "Bottom −4: go 4 down", "Arrowhead at the end"] } },
      { h: "5. Horizontal and vertical vectors" },
      { p: "If the vector does not move across, the top number is **0**. If it does not move up or down, the bottom number is **0**." },
      { ex: { q: "Write **p** and **q** as column vectors.", svg: vg(9, 5, [[1, 4, 5, 0, "p"], [7, 4, 0, -3, "q"]], "Vector p goes 5 right. Vector q goes 3 down."), w: ["**p** goes 5 right and 0 up: **{{5,0}}**", "**q** goes 0 across and 3 down: **{{0,−3}}**"] } },
      { h: "6. The vectors [[AB]] and [[BA]]" },
      { p: "[[AB]] means the vector **from A to B**. [[BA]] goes the other way, from B to A. The numbers are the same, but the signs change." },
      { ex: { q: "Write [[PQ]] and [[QP]] as column vectors.", svg: vg(8, 6, [], "Point P at (1, 5) and point Q at (6, 2).", { dots: [[1, 5, "P", 0, -14], [6, 2, "Q", 14, 14]] }), w: ["P to Q: 5 right and 3 down, so [[PQ]] = **{{5,−3}}**", "Q to P: 5 left and 3 up, so [[QP]] = **{{−5,3}}**"] } },
      { tip: "Always count from the **tail** to the **arrowhead**, or from the **first** letter to the **second** letter." }
    ],
    sheet: {
      title: "Column Vectors",
      intro: "Top number: across. Bottom number: up or down.",
      toolkit: ["{{x,y}}: x right (+) or left (−), y up (+) or down (−)", "[[AB]]: from A to B      [[BA]]: from B to A"],
      sections: [
        { name: "Section A – Write the vector", note: "Write each vector as a column vector.", svg: sA, cols: true, qs: [
          { q: "**a**", a: "{{2,4}}" },
          { q: "**b**", a: "{{5,2}}" },
          { q: "**c**", a: "{{1,5}}" }
        ] },
        { name: "Section B – Draw the vector", cols: true, qs: [
          { q: "Draw **d** = {{3,2}} from the dot.", svg: blank(6, 5, 1, 1), a: "See the diagram", asvg: vg(6, 5, [[1, 1, 3, 2, "d", { side: -1 }]], "d drawn 3 right and 2 up.", { dots: [[1, 1]] }) },
          { q: "Draw **e** = {{1,4}} from the dot.", svg: blank(6, 5, 2, 0), a: "See the diagram", asvg: vg(6, 5, [[2, 0, 1, 4, "e", { side: -1 }]], "e drawn 1 right and 4 up.", { dots: [[2, 0]] }) }
        ] },
        { name: "Section C – Negative components", note: "Write each vector as a column vector.", svg: sC, cols: true, qs: [
          { q: "**f**", a: "{{−3,2}}" },
          { q: "**g**", a: "{{4,−3}}" },
          { q: "**h**", a: "{{−2,−4}}" },
          { q: "**k**", a: "{{−5,1}}" }
        ] },
        { name: "Section D – Draw with negatives", cols: true, qs: [
          { q: "Draw **m** = {{−3,4}} from the dot.", svg: blank(6, 6, 4, 1), a: "See the diagram", asvg: vg(6, 6, [[4, 1, -3, 4, "m", { side: -1 }]], "m drawn 3 left and 4 up.", { dots: [[4, 1]] }) },
          { q: "Draw **n** = {{2,−5}} from the dot.", svg: blank(6, 6, 2, 5), a: "See the diagram", asvg: vg(6, 6, [[2, 5, 2, -5, "n"]], "n drawn 2 right and 5 down.", { dots: [[2, 5]] }) }
        ] },
        { name: "Section E – Horizontal and vertical", note: "Write each vector as a column vector.", svg: sE, cols: true, qs: [
          { q: "**p**", a: "{{4,0}}" },
          { q: "**q**", a: "{{0,−3}}" },
          { q: "**r**", a: "{{−5,0}}" },
          { q: "**s**", a: "{{0,5}}" }
        ] },
        { name: "Section F – Vectors between points", note: "Write each vector as a column vector.", svg: sF, cols: true, qs: [
          { q: "[[AB]]", a: "{{4,3}}" },
          { q: "[[BA]]", a: "{{−4,−3}}" },
          { q: "[[CD]]", a: "{{3,−4}}" },
          { q: "[[DC]]", a: "{{−3,4}}" }
        ] },
        { name: "Section G – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
          { q: "Write **v** as a column vector.", svg: vg(6, 4, [[4, 1, -3, 2, "v", { side: -1 }]], "Vector v goes 3 left and 2 up."), lines: ["**v** = {{2,−3}}"], a: "{{−3,2}}", w: ["The numbers are the wrong way round: across goes on top", "3 left is −3, 2 up is 2"] },
          { q: "Use the grid in Section F. Write [[BA]] as a column vector.", lines: ["[[BA]] = {{4,3}}"], a: "{{−4,−3}}", w: ["{{4,3}} is [[AB]]. From B to A goes 4 left and 3 down"] },
          { q: "Write the vector '4 squares down' as a column vector.", lines: ["{{−4,0}}"], a: "{{0,−4}}", w: ["Down is the bottom number. There is no movement across, so the top number is 0"] }
        ] }
      ],
      ext: { qs: [
        { q: "Write [[PQ]], [[QR]] and [[RP]] as column vectors.", svg: vg(8, 7, [], "Triangle PQR with P at (1, 1), Q at (6, 2) and R at (3, 6).", { dots: [[1, 1, "P"], [6, 2, "Q", 14, 14], [3, 6, "R", 0, -14]], segs: [[1, 1, 6, 2], [6, 2, 3, 6], [3, 6, 1, 1]] }), a: "[[PQ]] = {{5,1}}, [[QR]] = {{−3,4}}, [[RP]] = {{−2,−5}}", w: ["P to Q: 5 right, 1 up", "Q to R: 3 left, 4 up", "R to P: 2 left, 5 down"] },
        { q: "[[AB]] = {{4,−3}} and [[BC]] = {{−6,1}}. Mark B and C on the grid. Then write [[AC]] as a column vector.", svg: vg(9, 6, [], "A grid with point A at (3, 5).", { dots: [[3, 5, "A", 0, -14]] }), a: "[[AC]] = {{−2,−2}}", w: ["B is 4 right and 3 down from A: (7, 2)", "C is 6 left and 1 up from B: (1, 3)", "A to C: 2 left and 2 down"], asvg: vg(9, 6, [[3, 5, 4, -3, ""], [7, 2, -6, 1, ""], [3, 5, -2, -2, "", { dash: "6 4" }]], "A to B, B to C, and the dashed vector A to C.", { dots: [[3, 5, "A", 0, -14], [7, 2, "B", 14, 14], [1, 3, "C", -14, 0]] }) },
        { q: "A robot starts at the dot. It moves {{2,3}}, then {{4,0}}, then {{0,−5}}, then {{−3,1}}. Draw its path. Write one column vector from the start to the finish.", svg: vg(9, 7, [], "A grid with a starting dot at (1, 2).", { dots: [[1, 2]] }), a: "{{3,−1}}", w: ["Across: 2 + 4 + 0 − 3 = 3", "Up: 3 + 0 − 5 + 1 = −1"], asvg: vg(9, 7, [[1, 2, 2, 3, ""], [3, 5, 4, 0, ""], [7, 5, 0, -5, ""], [7, 0, -3, 1, ""], [1, 2, 3, -1, "", { dash: "6 4" }]], "The robot's path and the dashed vector from start to finish.", { dots: [[1, 2]] }) }
      ] }
    }
  };
})();

// ======================= U903 Adding and subtracting column vectors =======================
NOTES.U903 = (() => {
  const sA = vg(13, 5, [[1, 1, 2, 3, "a", { side: -1 }], [5, 1, 4, 1, "b", { side: -1 }], [11, 1, 1, 2, "c", { side: -1 }]], "Vector a goes 2 right and 3 up. Vector b goes 4 right and 1 up. Vector c goes 1 right and 2 up.");
  return {
    notes: [
      { h: "1. Adding two vectors from a diagram" },
      { p: "Write each vector as a column vector first. Then add." },
      { ex: { q: "Calculate **a** + **b**. Give your answer as a column vector.", svg: vg(10, 6, [[1, 1, 3, 1, "a", { side: -1 }], [6, 1, 1, 4, "b", { side: -1 }]], "Vector a goes 3 right and 1 up. Vector b goes 1 right and 4 up."), w: ["**a** = {{3,1}} and **b** = {{1,4}}", "Add the tops: 3 + 1 = 4. Add the bottoms: 1 + 4 = 5", "**a** + **b** = **{{4,5}}**"] } },
      { svg: vg(6, 6, [[1, 1, 3, 1, "a", { side: -1 }], [4, 2, 1, 4, "b", { side: -1 }], [1, 1, 4, 5, "a + b", { dash: "6 4" }]], "Vector a, then b starting where a ends. The dashed vector a + b goes from the start of a to the end of b."), cap: "a + b means 'do a, then do b'. It goes straight from the start to the finish." },
      { h: "2. Adding column vectors" },
      { ex: { q: "Calculate {{2,5}} + {{6,1}}.", w: ["Top: 2 + 6 = 8", "Bottom: 5 + 1 = 6", "**{{8,6}}**"] } },
      { h: "3. Subtracting column vectors" },
      { ex: { q: "Calculate {{8,5}} − {{3,2}}.", w: ["Top: 8 − 3 = 5", "Bottom: 5 − 2 = 3", "**{{5,3}}**"] } },
      { h: "4. Adding with vector letters" },
      { p: "Vectors are often named with bold letters such as **a** and **b**. Replace each letter with its column vector, then add." },
      { ex: { q: "**a** = {{5,2}} and **b** = {{3,6}}. Calculate **a** + **b**.", w: ["{{5,2}} + {{3,6}}", "**{{8,8}}**"] } },
      { h: "5. Subtracting with vector letters" },
      { ex: { q: "**a** = {{7,4}} and **b** = {{2,4}}. Calculate **a** − **b**.", w: ["{{7,4}} − {{2,4}}", "**{{5,0}}**"] } },
      { h: "6. Negative numbers" },
      { ex: { q: "**a** = {{4,−2}}, **b** = {{−6,3}} and **c** = {{−1,−5}}. Calculate (a) **a** − **b** (b) **b** + **c**.", w: ["(a) Top: 4 − (−6) = 10. Bottom: −2 − 3 = −5. So **{{10,−5}}**", "(b) Top: −6 + (−1) = −7. Bottom: 3 + (−5) = −2. So **{{−7,−2}}**"] } },
      { tip: "Subtracting a negative is the same as adding: 4 − (−6) = 4 + 6 = 10." }
    ],
    sheet: {
      title: "Adding and Subtracting Vectors",
      intro: "Work out the top and the bottom separately.",
      toolkit: ["{{a,b}} + {{c,d}} = {{a+c,b+d}}      {{a,b}} − {{c,d}} = {{a−c,b−d}}"],
      sections: [
        { name: "Section A – From a diagram", note: "Give each answer as a column vector.", svg: sA, cols: true, qs: [
          { q: "**a** + **b**", a: "{{6,4}}", w: ["{{2,3}} + {{4,1}}"] },
          { q: "**b** + **c**", a: "{{5,3}}", w: ["{{4,1}} + {{1,2}}"] },
          { q: "**a** + **c**", a: "{{3,5}}", w: ["{{2,3}} + {{1,2}}"] }
        ] },
        { name: "Section B – Adding", cols: true, qs: [
          { q: "{{3,1}} + {{2,4}}", a: "{{5,5}}" },
          { q: "{{6,2}} + {{1,7}}", a: "{{7,9}}" },
          { q: "{{5,0}} + {{4,3}}", a: "{{9,3}}" },
          { q: "{{12,5}} + {{3,8}}", a: "{{15,13}}" }
        ] },
        { name: "Section C – Subtracting", cols: true, qs: [
          { q: "{{9,6}} − {{4,2}}", a: "{{5,4}}" },
          { q: "{{7,8}} − {{7,3}}", a: "{{0,5}}" },
          { q: "{{10,4}} − {{3,1}}", a: "{{7,3}}" },
          { q: "{{6,9}} − {{2,9}}", a: "{{4,0}}" }
        ] },
        { name: "Section D – Using vector letters", note: "**p** = {{4,3}}, **q** = {{2,1}} and **r** = {{7,5}}. Calculate each answer as a column vector.", cols: true, qs: [
          { q: "**p** + **q**", a: "{{6,4}}" },
          { q: "**q** + **r**", a: "{{9,6}}" },
          { q: "**r** − **p**", a: "{{3,2}}" },
          { q: "**r** − **q**", a: "{{5,4}}" }
        ] },
        { name: "Section E – Negative numbers", note: "**a** = {{5,−2}}, **b** = {{−3,4}} and **c** = {{−1,−6}}. Calculate each answer as a column vector.", cols: true, qs: [
          { q: "**a** + **b**", a: "{{2,2}}" },
          { q: "**b** + **c**", a: "{{−4,−2}}" },
          { q: "**a** − **b**", a: "{{8,−6}}", w: ["5 − (−3) = 8, −2 − 4 = −6"] },
          { q: "**c** − **a**", a: "{{−6,−4}}", w: ["−1 − 5 = −6, −6 − (−2) = −4"] },
          { q: "**b** − **c**", a: "{{−2,10}}", w: ["−3 − (−1) = −2, 4 − (−6) = 10"] },
          { q: "**a** + **b** + **c**", a: "{{1,−4}}" }
        ] },
        { name: "Section F – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
          { q: "Calculate {{5,3}} − {{−2,1}}.", lines: ["{{3,2}}"], a: "{{7,2}}", w: ["5 − (−2) = 5 + 2 = 7, not 3"] },
          { q: "Calculate {{4,−3}} + {{−1,−2}}.", lines: ["{{3,−1}}"], a: "{{3,−5}}", w: ["−3 + (−2) = −5, not −1"] },
          { q: "**a** = {{6,2}} and **b** = {{1,5}}.", lines: ["**a** − **b** and **b** − **a** are both {{5,3}}."], a: "**a** − **b** = {{5,−3}} and **b** − **a** = {{−5,3}}", w: ["2 − 5 = −3, not 3", "**b** − **a** points the opposite way, so every sign changes"] }
        ] }
      ],
      ext: { qs: [
        { q: "Draw **a** + **b** and **a** − **b**, each starting at a dot. Write each as a column vector.", svg: vg(14, 7, [[1, 3, 3, 2, "a", { side: -1 }], [6, 5, 1, -3, "b"]], "Vector a goes 3 right and 2 up. Vector b goes 1 right and 3 down. Two dots at (9, 4) and (11, 1).", { dots: [[9, 4], [11, 1]] }), a: "**a** + **b** = {{4,−1}}, **a** − **b** = {{2,5}}", w: ["**a** = {{3,2}} and **b** = {{1,−3}}", "{{3,2}} + {{1,−3}} = {{4,−1}}", "{{3,2}} − {{1,−3}} = {{2,5}}"], asvg: vg(14, 7, [[1, 3, 3, 2, "a", { side: -1 }], [6, 5, 1, -3, "b"], [9, 4, 4, -1, "a + b"], [11, 1, 2, 5, "a − b", { side: -1 }]], "a + b drawn from (9, 4) and a − b drawn from (11, 1).", { dots: [[9, 4], [11, 1]] }) },
        { q: "The vectors **a**, **b** and **c** make a triangle. Calculate **a** + **b** + **c**. Explain your answer.", svg: vg(7, 6, [[2, 1, 4, 1, "a", { side: -1 }], [6, 2, -1, 3, "b", { side: -1 }], [5, 5, -3, -4, "c", { side: -1 }]], "Vector a goes 4 right and 1 up, b goes 1 left and 3 up, c goes 3 left and 4 down, making a triangle."), a: "{{0,0}}", w: ["{{4,1}} + {{−1,3}} + {{−3,−4}} = {{0,0}}", "Following **a**, then **b**, then **c** brings you back to where you started"] },
        { q: "The diagram shows **p** and **p** + **q**, starting at the same point. Find **q** as a column vector, and draw it on the grid.", svg: vg(9, 7, [[1, 3, 2, 3, "p", { side: -1 }], [1, 3, 5, -1, "p + q", { dash: "6 4", side: -1 }]], "Vector p goes 2 right and 3 up. The dashed vector p + q goes 5 right and 1 down from the same start."), a: "**q** = {{3,−4}}", w: ["**p** = {{2,3}} and **p** + **q** = {{5,−1}}", "**q** = {{5,−1}} − {{2,3}} = {{3,−4}}", "**q** goes from the end of **p** to the end of **p** + **q**"], asvg: vg(9, 7, [[1, 3, 2, 3, "p", { side: -1 }], [1, 3, 5, -1, "p + q", { dash: "6 4", side: -1 }], [3, 6, 3, -4, "q"]], "q drawn from the end of p to the end of p + q.") }
      ] }
    }
  };
})();

// ======================= U564 Multiplying column vectors by a scalar =======================
NOTES.U564 = (() => ({
  notes: [
    { h: "1. Multiplying by a scalar" },
    { p: "A **scalar** is a number. To multiply a vector by a scalar, multiply **both** numbers in the vector." },
    { ex: { q: "**a** = {{4,1}}. Write 3**a** as a column vector.", svg: vg(15, 4, [[1, 1, 4, 1, "a", { side: -1 }], [1, 2, 12, 3, "3a"]], "Vector a goes 4 right and 1 up. Vector 3a goes 12 right and 3 up, three times as long in the same direction."), w: ["3 × 4 = 12 and 3 × 1 = 3", "3**a** = **{{12,3}}**", "3**a** is 3 times as long as **a**, in the same direction"] } },
    { h: "2. Vectors with negative numbers" },
    { ex: { q: "**t** = {{−2,5}}. Write 3**t** as a column vector.", w: ["3 × −2 = −6 and 3 × 5 = 15", "**{{−6,15}}**"] } },
    { h: "3. A negative scalar" },
    { p: "Multiplying by a negative number changes every sign. The new vector points the **opposite** way." },
    { ex: { q: "**h** = {{3,−4}}. Write −2**h** as a column vector.", w: ["−2 × 3 = −6 and −2 × −4 = 8", "**{{−6,8}}**"] } },
    { h: "4. A fraction as the scalar" },
    { ex: { q: "**a** = {{12,8}}. Write {1/4}**a** as a column vector.", w: ["{1/4} of 12 is 3, and {1/4} of 8 is 2", "**{{3,2}}**"] } },
    { h: "5. Multiply, then add" },
    { ex: { q: "**a** = {{−3,2}} and **b** = {{5,1}}. Write 2**a** + **b** as a column vector.", w: ["2**a** = {{−6,4}}", "{{−6,4}} + {{5,1}}", "**{{−1,5}}**"] } },
    { h: "6. Multiply, then subtract" },
    { ex: { q: "**a** = {{0,4}} and **b** = {{3,−2}}. Write 3**a** − 2**b** as a column vector.", w: ["3**a** = {{0,12}} and 2**b** = {{6,−4}}", "{{0,12}} − {{6,−4}}", "Top: 0 − 6 = −6. Bottom: 12 − (−4) = 16", "**{{−6,16}}**"] } },
    { tip: "Do the multiplying first, then add or subtract. Watch the signs: 12 − (−4) = 16." }
  ],
  sheet: {
    title: "Multiplying Vectors by a Scalar",
    intro: "Multiply the top and the bottom.",
    toolkit: ["k{{x,y}} = {{kx,ky}}      Multiply first, then add or subtract"],
    sections: [
      { name: "Section A – Multiplying", note: "**a** = {{3,2}} and **b** = {{5,1}}. Write each as a column vector.", cols: true, qs: [
        { q: "2**a**", a: "{{6,4}}" },
        { q: "4**a**", a: "{{12,8}}" },
        { q: "3**b**", a: "{{15,3}}" },
        { q: "6**b**", a: "{{30,6}}" }
      ] },
      { name: "Section B – Negative numbers", note: "**c** = {{−2,4}} and **d** = {{5,−3}}. Write each as a column vector.", cols: true, qs: [
        { q: "3**c**", a: "{{−6,12}}" },
        { q: "5**c**", a: "{{−10,20}}" },
        { q: "2**d**", a: "{{10,−6}}" },
        { q: "4**d**", a: "{{20,−12}}" }
      ] },
      { name: "Section C – Negative scalars", note: "**e** = {{4,−1}} and **f** = {{−3,6}}. Write each as a column vector.", cols: true, qs: [
        { q: "−2**e**", a: "{{−8,2}}" },
        { q: "−5**e**", a: "{{−20,5}}" },
        { q: "−**f**", a: "{{3,−6}}" },
        { q: "−3**f**", a: "{{9,−18}}" }
      ] },
      { name: "Section D – Fractions", note: "**g** = {{10,6}} and **h** = {{−12,9}}. Write each as a column vector.", cols: true, qs: [
        { q: "{1/2}**g**", a: "{{5,3}}" },
        { q: "{1/3}**h**", a: "{{−4,3}}" },
        { q: "{2/3}**h**", a: "{{−8,6}}", w: ["{1/3}**h** = {{−4,3}}, then double it"] },
        { q: "{3/2}**g**", a: "{{15,9}}", w: ["{1/2}**g** = {{5,3}}, then multiply by 3"] }
      ] },
      { name: "Section E – Multiply, then add", note: "**p** = {{2,−1}} and **q** = {{−3,4}}. Write each as a column vector.", cols: true, qs: [
        { q: "3**p** + **q**", a: "{{3,1}}", w: ["{{6,−3}} + {{−3,4}}"] },
        { q: "**p** + 2**q**", a: "{{−4,7}}", w: ["{{2,−1}} + {{−6,8}}"] },
        { q: "4**p** + 3**q**", a: "{{−1,8}}", w: ["{{8,−4}} + {{−9,12}}"] }
      ] },
      { name: "Section F – Multiply, then subtract", note: "Use **p** and **q** from Section E.", cols: true, qs: [
        { q: "2**p** − **q**", a: "{{7,−6}}", w: ["{{4,−2}} − {{−3,4}}"] },
        { q: "3**q** − 2**p**", a: "{{−13,14}}", w: ["{{−9,12}} − {{4,−2}}"] },
        { q: "5**p** − 4**q**", a: "{{22,−21}}", w: ["{{10,−5}} − {{−12,16}}"] }
      ] },
      { name: "Section G – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out 3{{2,−4}}.", lines: ["{{6,−4}}"], a: "{{6,−12}}", w: ["Multiply the bottom number too: 3 × −4 = −12"] },
        { q: "Work out −2{{−3,1}}.", lines: ["{{−6,−2}}"], a: "{{6,−2}}", w: ["−2 × −3 = +6"] },
        { q: "Work out {1/2}{{8,−6}}.", lines: ["{{16,−12}}"], a: "{{4,−3}}", w: ["Multiplying by {1/2} halves each number. It does not double it"] },
        { q: "**a** = {{1,3}} and **b** = {{4,−2}}. Work out 2**a** − **b**.", lines: ["2**a** = {{2,6}}", "2**a** − **b** = {{−2,4}}"], a: "{{−2,8}}", w: ["6 − (−2) = 8, not 4"] }
      ] }
    ],
    ext: { qs: [
      { q: "Draw 2**a** + **b** and **a** − 2**b**, each starting at a dot. Write each as a column vector.", svg: vg(16, 7, [[1, 1, 2, 1, "a", { side: -1 }], [5, 1, -1, 2, "b"]], "Vector a goes 2 right and 1 up. Vector b goes 1 left and 2 up. Two dots at (7, 1) and (11, 5).", { dots: [[7, 1], [11, 5]] }), a: "2**a** + **b** = {{3,4}}, **a** − 2**b** = {{4,−3}}", w: ["**a** = {{2,1}} and **b** = {{−1,2}}", "2**a** + **b** = {{4,2}} + {{−1,2}} = {{3,4}}", "**a** − 2**b** = {{2,1}} − {{−2,4}} = {{4,−3}}"], asvg: vg(16, 7, [[1, 1, 2, 1, "a", { side: -1 }], [5, 1, -1, 2, "b"], [7, 1, 3, 4, "2a + b", { side: -1 }], [11, 5, 4, -3, "a − 2b"]], "2a + b drawn from (7, 1), and a − 2b drawn from (11, 5).", { dots: [[7, 1], [11, 5]] }) },
      { q: "The diagram shows **a** and **v**. **v** = k**a**. Find k.", svg: vg(10, 6, [[1, 4, 2, -1, "a"], [9, 1, -6, 3, "v"]], "Vector a goes 2 right and 1 down. Vector v goes 6 left and 3 up."), a: "k = −3", w: ["**a** = {{2,−1}} and **v** = {{−6,3}}", "−6 ÷ 2 = −3 and 3 ÷ −1 = −3", "**v** is 3 times as long as **a**, in the opposite direction"] },
      { q: "The diagram shows **a**, **b** and **r**. **r** = m**a** + n**b**. Find m and n.", svg: vg(9, 10, [[1, 1, 1, 2, "a", { side: -1 }], [4, 1, 3, 1, "b", { side: -1 }], [1, 1, 7, 9, "r", { dash: "6 4" }]], "Vector a goes 1 right and 2 up. Vector b goes 3 right and 1 up. The dashed vector r goes 7 right and 9 up."), a: "m = 4, n = 1", w: ["**a** = {{1,2}}, **b** = {{3,1}}, **r** = {{7,9}}", "m + 3n = 7 and 2m + n = 9", "Try n = 1: m = 4, and 2 × 4 + 1 = 9 ✓"] }
    ] }
  }
}))();

// ======================= U660 Identifying parallel vectors =======================
NOTES.U660 = (() => {
  const sA = vg(16, 6, [[1, 1, 1, 2, "p", { side: -1 }], [3, 1, 2, 4, "a", { side: -1 }], [7, 2, 2, 1, "b", { side: -1 }], [10, 0, 3, 6, "c", { side: -1 }], [13, 1, 2, 3, "d", { side: -1 }]], "Vector p goes 1 right and 2 up. a goes 2 right and 4 up. b goes 2 right and 1 up. c goes 3 right and 6 up. d goes 2 right and 3 up.");
  const sC = vg(19, 5, [[1, 3, 2, -1, "m"], [8, 1, -4, 2, "e"], [9, 4, 4, -2, "f"], [14, 1, 1, 2, "g", { side: -1 }], [19, 4, -2, -1, "k"]], "Vector m goes 2 right and 1 down. e goes 4 left and 2 up. f goes 4 right and 2 down. g goes 1 right and 2 up. k goes 2 left and 1 down.");
  return {
    notes: [
      { h: "1. Parallel vectors in a diagram" },
      { p: "**Parallel** vectors go in the same direction. One is a **multiple** of the other, so it may be longer or shorter." },
      { ex: { q: "Which vector is parallel to **h**?", svg: vg(15, 5, [[1, 1, 2, 1, "h", { side: -1 }], [4, 1, 1, 3, "a", { side: -1 }], [7, 1, 3, 2, "b", { side: -1 }], [11, 1, 4, 2, "c", { side: -1 }]], "h goes 2 right and 1 up. a goes 1 right and 3 up. b goes 3 right and 2 up. c goes 4 right and 2 up."), w: ["**h** = {{2,1}}", "**c** = {{4,2}} = 2 × {{2,1}}", "**c** is parallel to **h**"] } },
      { h: "2. Parallel column vectors" },
      { p: "Look for the number that multiplies the top **and** the bottom of the first vector to give the second." },
      { ex: { q: "Which of these are parallel to {{2,5}}? {{4,10}}, {{5,2}}, {{6,15}}, {{3,6}}", w: ["{{4,10}} = 2 × {{2,5}}: parallel", "{{5,2}}: the numbers are swapped, not parallel", "{{6,15}} = 3 × {{2,5}}: parallel", "{{3,6}}: 3 ÷ 2 = 1.5 but 6 ÷ 5 = 1.2, not parallel", "**{{4,10}} and {{6,15}}**"] } },
      { h: "3. Opposite directions in a diagram" },
      { p: "A vector in the **opposite** direction is also parallel. It is a **negative** multiple." },
      { ex: { q: "Which vectors are parallel to **k**?", svg: vg(14, 5, [[1, 1, 1, 2, "k", { side: -1 }], [5, 4, -2, -4, "c", { side: -1 }], [7, 1, 2, 1, "d", { side: -1 }], [12, 1, 1, 2, "e", { side: -1 }]], "k goes 1 right and 2 up. c goes 2 left and 4 down. d goes 2 right and 1 up. e goes 1 right and 2 up."), w: ["**k** = {{1,2}}", "**c** = {{−2,−4}} = −2 × {{1,2}}: parallel, opposite direction", "**e** = {{1,2}}: parallel, same direction", "**c and e**"] } },
      { h: "4. Opposite directions with column vectors" },
      { ex: { q: "Which of these are parallel to {{2,6}}? {{1,3}}, {{−4,−12}}, {{−1,3}}, {{3,9}}", w: ["{{1,3}} = {1/2} × {{2,6}}", "{{−4,−12}} = −2 × {{2,6}}", "{{−1,3}}: the top changed sign but the bottom did not, not parallel", "{{3,9}} = 1.5 × {{2,6}}", "**{{1,3}}, {{−4,−12}} and {{3,9}}**"] } },
      { h: "5. Drawing a longer parallel vector" },
      { ex: { q: "**b** = 2**a**. Draw **b** and write it as a column vector.", svg: vg(11, 4, [[1, 1, 3, 1, "a", { side: -1 }], [5, 1, 6, 2, "b", { side: -1 }]], "a goes 3 right and 1 up. b goes 6 right and 2 up."), w: ["**a** = {{3,1}}", "**b** = 2 × {{3,1}} = **{{6,2}}**", "Draw 6 right and 2 up: twice as long, same direction"] } },
      { h: "6. Writing one vector in terms of another" },
      { ex: { q: "**a** = {{2,−3}}. Vector **b** is parallel to **a**, in the same direction and three times as long. (a) Write **b** in terms of **a**. (b) Write **b** as a column vector.", w: ["(a) **b** = 3**a**", "(b) 3 × {{2,−3}} = **{{6,−9}}**"] } },
      { h: "7. The same length, opposite direction" },
      { ex: { q: "**h** = {{−4,1}}. Vector **t** is parallel to **h**, in the opposite direction, and the same length. (a) Write **t** in terms of **h**. (b) Write **t** as a column vector.", w: ["(a) Opposite direction, same length: **t** = −**h**", "(b) −1 × {{−4,1}} = **{{4,−1}}**"] } },
      { h: "8. Parallel algebraic vectors" },
      { p: "**a** and **b** are not parallel. A vector is parallel to **a** only if it is a number times **a**. A vector is parallel to **a** + **b** if it is a number times (**a** + **b**)." },
      { ex: { q: "**a** and **b** are not parallel. From the list 2**a**, **a** + 2**b**, 4**a** + 4**b**, −3**a**, 5**b**, write down all the vectors parallel to (a) **a** (b) **a** + **b**.", w: ["(a) 2**a** and −3**a** are multiples of **a**: **2a and −3a**", "(b) 4**a** + 4**b** = 4(**a** + **b**): **4a + 4b**", "**a** + 2**b** is not a multiple of **a** + **b**: the numbers in front are different"] } },
      { tip: "Factorise to check: 4**a** + 4**b** = 4(**a** + **b**), so it is parallel to **a** + **b**." }
    ],
    sheet: {
      title: "Parallel Vectors",
      intro: "Parallel means one vector is a multiple of the other.",
      toolkit: ["Parallel: multiply the top and the bottom by the same number", "Opposite direction: a negative number"],
      sections: [
        { name: "Section A – Parallel vectors in a diagram", qs: [
          { q: "Which vectors are parallel to **p**?", svg: sA, a: "**a** and **c**", w: ["**p** = {{1,2}}, **a** = {{2,4}} = 2**p**, **c** = {{3,6}} = 3**p**"] }
        ] },
        { name: "Section B – Parallel column vectors", qs: [
          { q: "Which of these are parallel to {{3,1}}? {{6,2}}, {{1,3}}, {{9,3}}, {{6,4}}", a: "{{6,2}} and {{9,3}}", w: ["× 2 and × 3"] },
          { q: "Which of these are parallel to {{4,6}}? {{2,3}}, {{6,4}}, {{8,12}}, {{6,8}}", a: "{{2,3}} and {{8,12}}", w: ["× {1/2} and × 2"] }
        ] },
        { name: "Section C – Opposite directions in a diagram", qs: [
          { q: "Which vectors are parallel to **m**?", svg: sC, a: "**e** and **f**", w: ["**m** = {{2,−1}}", "**e** = {{−4,2}} = −2**m** (opposite direction)", "**f** = {{4,−2}} = 2**m**"] }
        ] },
        { name: "Section D – Opposite directions with column vectors", qs: [
          { q: "Which of these are parallel to {{2,−5}}? {{−2,5}}, {{4,−10}}, {{5,−2}}, {{−6,−15}}", a: "{{−2,5}} and {{4,−10}}", w: ["× −1 and × 2"] },
          { q: "Which of these are parallel to {{−3,4}}? {{6,−8}}, {{−9,12}}, {{3,4}}, {{−3,−4}}", a: "{{6,−8}} and {{−9,12}}", w: ["× −2 and × 3"] }
        ] },
        { name: "Section E – Drawing parallel vectors", qs: [
          { q: "**b** = 3**a**. Draw **b** from the dot and write it as a column vector.", svg: vg(9, 5, [[1, 3, 2, 1, "a", { side: -1 }]], "a goes 2 right and 1 up. A starting dot at (2, 0).", { dots: [[2, 0]] }), a: "**b** = {{6,3}}", asvg: vg(9, 5, [[1, 3, 2, 1, "a", { side: -1 }], [2, 0, 6, 3, "b"]], "b drawn 6 right and 3 up.", { dots: [[2, 0]] }) },
          { q: "**d** = 2**c**. Draw **d** from the dot and write it as a column vector.", svg: vg(7, 6, [[2, 1, -1, 2, "c"]], "c goes 1 left and 2 up. A starting dot at (5, 1).", { dots: [[5, 1]] }), a: "**d** = {{−2,4}}", asvg: vg(7, 6, [[2, 1, -1, 2, "c"], [5, 1, -2, 4, "d"]], "d drawn 2 left and 4 up.", { dots: [[5, 1]] }) }
        ] },
        { name: "Section F – One vector in terms of another", qs: [
          { q: "**p** = {{1,−3}}. **q** is parallel to **p**, in the same direction and four times as long. (a) Write **q** in terms of **p**. (b) Write **q** as a column vector.", a: "(a) **q** = 4**p** (b) {{4,−12}}" },
          { q: "**a** = {{4,2}}. **b** is parallel to **a**, in the same direction and half as long. (a) Write **b** in terms of **a**. (b) Write **b** as a column vector.", a: "(a) **b** = {1/2}**a** (b) {{2,1}}" }
        ] },
        { name: "Section G – Opposite directions", qs: [
          { q: "**f** = {{3,2}}. **g** is parallel to **f**, in the opposite direction and the same length. (a) Write **g** in terms of **f**. (b) Write **g** as a column vector.", a: "(a) **g** = −**f** (b) {{−3,−2}}" },
          { q: "**u** = {{−1,4}}. **v** is parallel to **u**, in the opposite direction and twice as long. (a) Write **v** in terms of **u**. (b) Write **v** as a column vector.", a: "(a) **v** = −2**u** (b) {{2,−8}}" }
        ] },
        { name: "Section H – Algebraic vectors", note: "**a** and **b** are not parallel. Use this list: 4**a**, 2**a** + **b**, 3**a** + 3**b**, −**a**, 2**b**, −2**a** − 2**b**", qs: [
          { q: "Write down all the vectors in the list that are parallel to 2**a**.", a: "4**a** and −**a**" },
          { q: "Write down all the vectors in the list that are parallel to **a** + **b**.", a: "3**a** + 3**b** and −2**a** − 2**b**", w: ["3(**a** + **b**) and −2(**a** + **b**)"] }
        ] },
        { name: "Section I – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
          { q: "Are {{2,3}} and {{4,5}} parallel?", lines: ["Yes, because 4 − 2 = 2 and 5 − 3 = 2."], a: "No", w: ["Parallel means multiplied, not added: 2 × {{2,3}} = {{4,6}}"] },
          { q: "Are {{3,−1}} and {{−6,2}} parallel?", lines: ["No, because they point in different directions."], a: "Yes", w: ["{{−6,2}} = −2 × {{3,−1}}: parallel, in opposite directions"] },
          { q: "**h** = {{2,−5}}. **t** is in the opposite direction to **h** and the same length.", lines: ["**t** = {{−2,−5}}"], a: "{{−2,5}}", w: ["**t** = −**h**, so both signs change"] }
        ] }
      ],
      ext: { qs: [
        { q: "Use vectors to show that ABCD is a parallelogram.", svg: vg(9, 7, [], "Quadrilateral ABCD with A at (1, 1), B at (6, 2), C at (8, 6) and D at (3, 5).", { dots: [[1, 1, "A"], [6, 2, "B", 14, 14], [8, 6, "C", 14, -6], [3, 5, "D", -12, -8]], segs: [[1, 1, 6, 2], [6, 2, 8, 6], [8, 6, 3, 5], [3, 5, 1, 1]] }), a: "[[AB]] = [[DC]] and [[AD]] = [[BC]]", w: ["[[AB]] = {{5,1}} and [[DC]] = {{5,1}}", "[[AD]] = {{2,4}} and [[BC]] = {{2,4}}", "Both pairs of opposite sides are parallel (and equal), so ABCD is a parallelogram"] },
        { q: "Use vectors to show that P, Q and R lie on a straight line.", svg: vg(10, 6, [], "Points P at (1, 1), Q at (3, 2) and R at (9, 5).", { dots: [[1, 1, "P"], [3, 2, "Q", 0, -14], [9, 5, "R", 0, -14]] }), a: "[[PR]] = 4[[PQ]]", w: ["[[PQ]] = {{2,1}} and [[PR]] = {{8,4}} = 4 × {{2,1}}", "So [[PQ]] and [[PR]] are parallel", "They both start at P, so P, Q and R are on one straight line"] },
        { q: "The diagram shows **a**, **b** and the vector **c** = {{1,1}}. Find the number k so that **a** + k**b** is parallel to **c**.", svg: vg(9, 5, [[1, 1, 2, 1, "a", { side: -1 }], [4, 1, 1, 3, "b", { side: -1 }], [7, 1, 1, 1, "c", { side: -1 }]], "a goes 2 right and 1 up. b goes 1 right and 3 up. c goes 1 right and 1 up."), a: "k = {1/2}", w: ["**a** + k**b** = {{2+k,1+3k}}", "Parallel to {{1,1}} means the top and bottom are equal", "2 + k = 1 + 3k, so 1 = 2k", "k = {1/2}, giving {{2.5,2.5}}"] }
      ] }
    }
  };
})();
// In the answers, bold marks the final answer, so vector letters are plain there.
const plain = v => String(v).replace(/\*\*/g, "");
["U632", "U903", "U564", "U660"].forEach(c => {
  const S = NOTES[c].sheet;
  [...S.sections, S.ext].forEach(sec => (sec.qs || []).forEach(Q => { if (Q.a) Q.a = plain(Q.a); if (Q.w) Q.w = Q.w.map(plain); }));
});
// Shared with the end of topic tests.
window.Y9V = { vg };
// ---------- Your turn ----------
const CV = (a, b, n = "") => [[(n ? n + ": " : "") + "Top number", a], [(n ? n + ": " : "") + "Bottom number", b]];
const ABC = ["A", "B", "C"];
NOTES.U632.t = [
  ["Write the vector **a** as a column vector.", CV(4, 3), "Count from the tail to the arrowhead: across first, then up.", ["Start at the tail", "4 right and 3 up", "a = {{4,3}}"], { svg: vg(7, 6, [[1, 1, 4, 3, "a", { side: -1 }]], "Vector a goes 4 right and 3 up.") }],
  ["Which arrow shows the vector {{2,3}}?", { pick: ABC, i: 1 }, "Top 2: 2 right. Bottom 3: 3 up.", ["A goes 3 right and 2 up: the numbers are swapped", "B goes 2 right and 3 up", "C goes 2 right and 3 down", "B"], { svg: vg(10, 5, [[1, 1, 3, 2, "A", { side: -1 }], [4, 1, 2, 3, "B", { side: -1 }], [7, 4, 2, -3, "C"]], "A goes 3 right and 2 up. B goes 2 right and 3 up. C goes 2 right and 3 down.") }],
  ["Write the vector **a** as a column vector.", CV(-4, 2), "Going left makes the top number negative.", ["From the tail: 4 left, so the top number is −4", "2 up, so the bottom number is 2", "a = {{−4,2}}"], { svg: vg(7, 5, [[5, 1, -4, 2, "a"]], "Vector a goes 4 left and 2 up.") }],
  ["Which arrow shows the vector {{2,−3}}?", { pick: ABC, i: 0 }, "Top 2: 2 right. Bottom −3: 3 down.", ["A goes 2 right and 3 down", "B goes 2 right and 3 up", "C goes 2 left and 3 down", "A"], { svg: vg(10, 5, [[1, 4, 2, -3, "A"], [4, 1, 2, 3, "B", { side: -1 }], [9, 4, -2, -3, "C"]], "A goes 2 right and 3 down. B goes 2 right and 3 up. C goes 2 left and 3 down.") }],
  ["Write **p** and **q** as column vectors.", [...CV(0, 4, "p"), ...CV(-6, 0, "q")], "A vector that only goes up has 0 on top.", ["p goes 0 across and 4 up: {{0,4}}", "q goes 6 left and 0 up: {{−6,0}}"], { svg: vg(9, 5, [[1, 0, 0, 4, "p", { side: -1 }], [8, 2, -6, 0, "q"]], "Vector p goes 4 up. Vector q goes 6 left.") }],
  ["Write [[PQ]] and [[QP]] as column vectors.", [...CV(6, 2, "PQ"), ...CV(-6, -2, "QP")], "[[PQ]] goes from P to Q. [[QP]] goes back the other way.", ["P to Q: 6 right and 2 up, so [[PQ]] = {{6,2}}", "Q to P: 6 left and 2 down, so [[QP]] = {{−6,−2}}"], { svg: vg(8, 6, [], "Point P at (1, 2) and point Q at (7, 4).", { dots: [[1, 2, "P", 0, -14], [7, 4, "Q", 0, -14]] }) }]
];
NOTES.U632.g = [["In a column vector, the top number is the movement [?across|right], and the bottom number is the movement [?up].", "A negative top number means move [?left]. A negative bottom number means move [?down]."], ["across", "up", "left", "down"]];

NOTES.U903.t = [
  ["Calculate **a** + **b**. Give your answer as a column vector.", CV(5, 4), "Write a and b as column vectors first, then add the tops and add the bottoms.", ["a = {{2,3}} and b = {{3,1}}", "Tops: 2 + 3 = 5. Bottoms: 3 + 1 = 4", "a + b = {{5,4}}"], { svg: vg(10, 5, [[1, 1, 2, 3, "a", { side: -1 }], [5, 1, 3, 1, "b", { side: -1 }]], "Vector a goes 2 right and 3 up. Vector b goes 3 right and 1 up.") }],
  ["Calculate {{4,3}} + {{1,5}}.", CV(5, 8), "Add the tops, then add the bottoms.", ["Top: 4 + 1 = 5", "Bottom: 3 + 5 = 8", "{{5,8}}"]],
  ["Calculate {{9,7}} − {{4,3}}.", CV(5, 4), "Subtract the tops, then subtract the bottoms.", ["Top: 9 − 4 = 5", "Bottom: 7 − 3 = 4", "{{5,4}}"]],
  ["**a** = {{6,1}} and **b** = {{2,5}}. Calculate **a** + **b**.", CV(8, 6), "Add the tops and add the bottoms.", ["{{6,1}} + {{2,5}}", "{{8,6}}"]],
  ["**a** = {{5,3}} and **b** = {{5,1}}. Calculate **a** − **b**.", CV(0, 2), "5 − 5 = 0.", ["{{5,3}} − {{5,1}}", "{{0,2}}"]],
  ["**a** = {{3,−4}}, **b** = {{−5,2}} and **c** = {{−2,−3}}. Calculate **a** − **b** and **b** + **c**.", [...CV(8, -6, "a − b"), ...CV(-7, -1, "b + c")], "Subtracting a negative is the same as adding.", ["a − b: top 3 − (−5) = 8, bottom −4 − 2 = −6, so {{8,−6}}", "b + c: top −5 + (−2) = −7, bottom 2 + (−3) = −1, so {{−7,−1}}"]]
];
NOTES.U903.g = [["To add two column vectors, add the [?top] numbers and add the bottom numbers.", "4 − (−3) is the same as 4 [?+|plus] 3."], ["top", "+", "−"]];

NOTES.U564.t = [
  ["**a** = {{3,2}}. Write 2**a** as a column vector.", CV(6, 4), "Multiply both numbers by 2.", ["2 × 3 = 6 and 2 × 2 = 4", "2a = {{6,4}}", "2a is twice as long as a, in the same direction"], { svg: vg(12, 6, [[1, 1, 3, 2, "a", { side: -1 }], [5, 1, 6, 4, "2a", { side: -1 }]], "Vector a goes 3 right and 2 up. Vector 2a goes 6 right and 4 up.") }],
  ["**t** = {{−3,4}}. Write 4**t** as a column vector.", CV(-12, 16), "Multiply both numbers by 4.", ["4 × −3 = −12 and 4 × 4 = 16", "{{−12,16}}"]],
  ["**h** = {{2,−5}}. Write −3**h** as a column vector.", CV(-6, 15), "Negative × negative is positive.", ["−3 × 2 = −6 and −3 × −5 = 15", "{{−6,15}}"]],
  ["**a** = {{10,15}}. Write {1/5}**a** as a column vector.", CV(2, 3), "Find one fifth of each number.", ["{1/5} of 10 is 2, and {1/5} of 15 is 3", "{{2,3}}"]],
  ["**a** = {{−2,3}} and **b** = {{4,1}}. Write 3**a** + **b** as a column vector.", CV(-2, 10), "Work out 3a first, then add b.", ["3a = {{−6,9}}", "{{−6,9}} + {{4,1}}", "{{−2,10}}"]],
  ["**a** = {{0,5}} and **b** = {{2,−3}}. Write 2**a** − 3**b** as a column vector.", CV(-6, 19), "Multiply first. Watch the signs when you subtract.", ["2a = {{0,10}} and 3b = {{6,−9}}", "Top: 0 − 6 = −6. Bottom: 10 − (−9) = 19", "{{−6,19}}"]]
];
NOTES.U564.g = [["To multiply a vector by a number, multiply [?both] numbers in the vector.", "Multiplying by a negative number reverses the [?direction]."], ["both", "direction", "length"]];

NOTES.U660.t = [
  ["Which vector is parallel to **h**?", "b", "Look for a vector that is a multiple of h.", ["h = {{3,1}}", "b = {{6,2}} = 2 × {{3,1}}", "b is parallel to h"], { label: "Letter", svg: vg(17, 5, [[1, 1, 3, 1, "h", { side: -1 }], [5, 1, 1, 3, "a", { side: -1 }], [7, 1, 6, 2, "b", { side: -1 }], [14, 1, 2, 3, "c", { side: -1 }]], "h goes 3 right and 1 up. a goes 1 right and 3 up. b goes 6 right and 2 up. c goes 2 right and 3 up.") }],
  ["Which of these are parallel to {{3,4}}? A {{6,8}}, B {{4,3}}, C {{9,12}}, D {{5,6}}", { set: "A, C" }, "Is each one the same multiple of 3 and of 4?", ["A: {{6,8}} = 2 × {{3,4}}: parallel", "B: the numbers are swapped, not parallel", "C: {{9,12}} = 3 × {{3,4}}: parallel", "D: 5 ÷ 3 is not the same as 6 ÷ 4, not parallel", "A and C"], { label: "Letters (like A, B)" }],
  ["Which vectors are parallel to **k**?", { set: "c, e" }, "A parallel vector can point the opposite way.", ["k = {{2,1}}", "c = {{−4,−2}} = −2 × {{2,1}}: parallel, opposite direction", "d = {{1,2}}: not parallel", "e = {{2,1}}: parallel, same direction", "c and e"], { label: "Letters (like a, b)", svg: vg(14, 5, [[1, 1, 2, 1, "k", { side: -1 }], [8, 3, -4, -2, "c"], [9, 1, 1, 2, "d", { side: -1 }], [11, 1, 2, 1, "e", { side: -1 }]], "k goes 2 right and 1 up. c goes 4 left and 2 down. d goes 1 right and 2 up. e goes 2 right and 1 up.") }],
  ["Which of these are parallel to {{3,9}}? A {{1,3}}, B {{−2,−6}}, C {{−1,3}}, D {{4,12}}", { set: "A, B, D" }, "Divide each top by 3 and each bottom by 9: are they equal?", ["A: {{1,3}} = {1/3} × {{3,9}}", "B: {{−2,−6}} = −{2/3} × {{3,9}}", "C: only the top changed sign, not parallel", "D: {{4,12}} = {4/3} × {{3,9}}", "A, B and D"], { label: "Letters (like A, B)" }],
  ["**b** = 3**a**. Write **b** as a column vector.", CV(6, 3), "Write a as a column vector, then multiply by 3.", ["a = {{2,1}}", "b = 3 × {{2,1}} = {{6,3}}", "b is 3 times as long, in the same direction"], { svg: vg(5, 4, [[1, 1, 2, 1, "a", { side: -1 }]], "a goes 2 right and 1 up.") }],
  ["**a** = {{3,−1}}. Vector **b** is parallel to **a**, in the same direction and four times as long. Write **b** in terms of **a**, then as a column vector.", [["b in terms of a", "4a|b = 4a|b=4a"], ...CV(12, -4, "b")], "Four times as long, same direction: multiply by 4.", ["b = 4a", "4 × {{3,−1}} = {{12,−4}}"]],
  ["**h** = {{5,−2}}. Vector **t** is parallel to **h**, in the opposite direction, and the same length. Write **t** in terms of **h**, then as a column vector.", [["t in terms of h", "−h|-h|t = −h|t=-h|t = -h|-1h"], ...CV(-5, 2, "t")], "Opposite direction, same length: multiply by −1.", ["t = −h", "−1 × {{5,−2}} = {{−5,2}}"]],
  ["**a** and **b** are not parallel. From the list 3**a**, 2**a** + **b**, 5**a** + 5**b**, −**a**, 4**b**, write down all the vectors parallel to **a**, and all those parallel to **a** + **b**.", [["Parallel to a", { set: "3a, −a" }], ["Parallel to a + b", "5a + 5b|5(a + b)"]], "Parallel to a means a number × a. Parallel to a + b means a number × (a + b).", ["3a and −a are multiples of a", "5a + 5b = 5(a + b)", "2a + b is not a multiple of a + b: the numbers in front are different"]]
];
NOTES.U660.g = [["Two vectors are parallel if one is a [?multiple] of the other.", "−2**a** is parallel to **a** but points in the [?opposite] direction."], ["multiple", "opposite", "same"]];
})();
