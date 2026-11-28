// Year 9 Summer: Column vectors. Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { svg, t, ln, dot, plot, defs } = window.D;
const big = s => s.replace('class="dg"', 'class="dg big"');
const PEN = "#1d4ed8", INK = "#17223b";

// Square grid with vector arrows. arrows: [x, y, a, b, label, {dash, c}] in grid units (y up).
function vg(cols, rows, arrows, label, o = {}) {
  const u = o.u || 24, p = 14, W = cols * u + 2 * p, H = rows * u + 2 * p, X = x => p + x * u, Y = y => p + (rows - y) * u;
  let s = defs;
  for (let i = 0; i <= cols; i++) s += ln(X(i), Y(0), X(i), Y(rows), { c: "#c9d6f0", w: 1 });
  for (let j = 0; j <= rows; j++) s += ln(X(0), Y(j), X(cols), Y(j), { c: "#c9d6f0", w: 1 });
  arrows.forEach(([x, y, a, b, lab, st = {}]) => {
    s += ln(X(x), Y(y), X(x + a), Y(y + b), { w: 2.4, arrow: true, dash: st.dash, c: st.c || INK });
    if (lab) { const L = Math.hypot(a, b), nx = -b / L, ny = a / L, side = st.side || 1, mx = X(x + a / 2) + nx * 15 * side, my = Y(y + b / 2) - ny * 15 * side + 5; s += t(mx, my, lab, { size: 15, b: true }); }
  });
  (o.dots || []).forEach(([x, y, lab]) => s += dot(X(x), Y(y)) + (lab ? t(X(x) - 10, Y(y) + 12, lab, { size: 14, b: true }) : ""));
  return svg(W, H, s, label, o.max || W);
}

NOTES.U632 = {
  notes: [
    { h: "What is a vector?" },
    { p: "A **vector** has a size and a direction. A column vector {{a,b}} tells you the movement: **a** across and **b** up." },
    { key: ["Top number: right (+) or left (−)", "Bottom number: up (+) or down (−)"] },
    { svg: vg(13, 6, [[1, 1, 4, 2, "a"], [12, 1, -3, 4, "b"], [5, 5, 3, -3, "c"]], "Three vectors on a grid: a goes 4 right and 2 up, b goes 3 left and 4 up, c goes 3 right and 3 down."), cap: "a = {{4,2}}, b = {{−3,4}}, c = {{3,−3}}." },
    { ex: { q: "Describe the vector {{−2,5}} in words.", w: ["Top −2: 2 left. Bottom 5: 5 up", "**2 left and 5 up**"] } },
    { h: "The vector between two points" },
    { p: "The vector from A to B is written **AB** with an arrow over it. Subtract the coordinates: B − A." },
    { ex: { q: "A is (1, 2) and B is (5, 1). Write the vector from A to B, and the vector from B to A.", w: ["x: 5 − 1 = 4, y: 1 − 2 = −1", "A to B: **{{4,−1}}**", "B to A is the reverse: **{{−4,1}}**"] } },
    { tip: "The direction matters. {{3,1}} and {{−3,−1}} are the same length but point opposite ways." }
  ],
  sheet: {
    title: "Column Vectors",
    intro: "Top number: across. Bottom number: up or down.",
    toolkit: ["{{a,b}}: a right (+) or left (−),  b up (+) or down (−)", "Vector from A to B = B − A"],
    sections: [
      { name: "Section A – Fluency", cols: true, qs: [
        { q: "Describe {{4,−3}} in words.", a: "4 right, 3 down" },
        { q: "Describe {{−2,5}} in words.", a: "2 left, 5 up" },
        { q: "Describe {{0,−6}} in words.", a: "6 down" },
        { q: "Describe {{−7,0}} in words.", a: "7 left" },
        { q: "Write 3 right, 1 up as a vector.", a: "{{3,1}}" },
        { q: "Write 5 left, 2 down as a vector.", a: "{{−5,−2}}" }
      ] },
      { name: "Section B – Read the grid", note: "Write each vector as a column vector.", svg: big(vg(16, 6, [[1, 1, 3, 2, "p"], [7, 2, -2, 3, "q"], [8, 4, 4, -1, "r"], [14, 5, 0, -3, "s", { side: -1 }], [13, 2, -3, -2, "t"]], "Five vectors on a grid labelled p, q, r, s and t.", { u: 34 })), table: { head: ["Vector", "Column vector"], rows: [
        { cells: ["p", null], ans: [null, "{{3,2}}"] },
        { cells: ["q", null], ans: [null, "{{−2,3}}"] },
        { cells: ["r", null], ans: [null, "{{4,−1}}"] },
        { cells: ["s", null], ans: [null, "{{0,−3}}"] },
        { cells: ["t", null], ans: [null, "{{−3,−2}}"] }
      ] } },
      { name: "Section C – Points and vectors", qs: [
        { q: "A is (2, 3) and B is (6, 1). Write the vector from A to B.", a: "{{4,−2}}" },
        { q: "Write the vector from B to A.", a: "{{−4,2}}" },
        { q: "P is (−1, 4). The vector from P to Q is {{3,−5}}. Find Q.", a: "(2, −1)" },
        { q: "Draw the vector {{−3,4}} starting at the dot.", svg: big(vg(8, 6, [], "An empty grid with a dot.", { dots: [[5, 1, ""]] })), a: "See the diagram", asvg: big(vg(8, 6, [[5, 1, -3, 4, ""]], "The vector 3 left and 4 up drawn from the dot.", { dots: [[5, 1, ""]] })) }
      ] },
      { name: "Section D – Working backwards", qs: [
        { q: "The vector from A to B is {{5,−2}}. B is (3, 3). Find A.", a: "(−2, 5)", w: ["Go backwards from B: 3 − 5, 3 + 2"] },
        { q: "Which two vectors in Section B are the same length but point in opposite directions?", a: "p and t", w: ["{{3,2}} and {{−3,−2}}"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Describe {{−3,2}} in words.", lines: ["3 left, 2 down"], a: "3 left, 2 up", w: ["The bottom number is positive, so it goes up"] },
        { q: "A is (1, 1) and B is (4, 5). Find the vector from A to B.", lines: ["(1 − 4, 1 − 5) = {{−3,−4}}"], a: "{{3,4}}", w: ["Do B − A, not A − B"] }
      ] }
    ],
    ext: { qs: [
      { q: "The vector from (a, b) to (5, 2) is {{3,−4}}. Find a and b.", a: "a = 2, b = 6", w: ["5 − a = 3 and 2 − b = −4"] },
      { q: "Find the length of the vector {{3,4}}.", a: "5", w: ["Pythagoras: √(3² + 4²) = √25"] },
      { q: "The vector from A to B is {{2,1}}. ABCD is a square, labelled anticlockwise. Find the vector from B to C.", a: "{{−1,2}}", w: ["Rotate {{2,1}} through 90° anticlockwise"] }
    ] }
  }
};

NOTES.U903 = {
  notes: [
    { h: "Adding vectors" },
    { p: "To add column vectors, add the top numbers, then add the bottom numbers." },
    { ex: { q: "a = {{3,1}} and b = {{−2,4}}. Find a + b and a − b.", w: ["a + b: 3 + −2 = 1, 1 + 4 = 5, so **{{1,5}}**", "a − b: 3 − −2 = 5, 1 − 4 = −3, so **{{5,−3}}**"] } },
    { svg: vg(6, 6, [[1, 0.5, 3, 1, "a"], [4, 1.5, -2, 4, "b"], [1, 0.5, 1, 5, "a + b", { dash: "6 4", c: PEN, side: -1 }]], "Vector a, then vector b from the end of a. The dashed vector a + b goes straight from the start to the end."), cap: "a + b means 'follow a, then b'. The result goes straight from the start to the finish." },
    { p: "Subtracting b is the same as adding −b: reverse b, then add." },
    { ex: { q: "A ship sails {{3,2}}, then {{4,−5}}, then {{−2,1}}. What single vector takes it from start to finish?", w: ["3 + 4 − 2 = 5", "2 − 5 + 1 = −2", "**{{5,−2}}**"] } },
    { tip: "Take care with negatives: 3 − (−2) = 5, not 1." }
  ],
  sheet: {
    title: "Adding and Subtracting Vectors",
    intro: "Work out the top and bottom numbers separately.",
    toolkit: ["{{a,b}} + {{c,d}} = {{a+c,b+d}}", "{{a,b}} − {{c,d}} = {{a−c,b−d}}"],
    sections: [
      { name: "Section A – Fluency", note: "a = {{3,1}}, b = {{−2,4}}, c = {{5,−3}}. Work out:", cols: true, qs: [
        { q: "a + b", a: "{{1,5}}" },
        { q: "a + c", a: "{{8,−2}}" },
        { q: "b + c", a: "{{3,1}}" },
        { q: "a − b", a: "{{5,−3}}" },
        { q: "c − a", a: "{{2,−4}}" },
        { q: "b − c", a: "{{−7,7}}" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["p", "q", "p + q", "p − q"], rows: [
        { cells: ["{{2,3}}", "{{1,4}}", null, null], ans: [null, null, "{{3,7}}", "{{1,−1}}"] },
        { cells: ["{{−1,5}}", "{{4,−2}}", null, null], ans: [null, null, "{{3,3}}", "{{−5,7}}"] },
        { cells: ["{{6,0}}", "{{−6,2}}", null, null], ans: [null, null, "{{0,2}}", "{{12,−2}}"] },
        { cells: ["{{−3,−4}}", "{{−1,−1}}", null, null], ans: [null, null, "{{−4,−5}}", "{{−2,−3}}"] }
      ] } },
      { name: "Section C – Problems", qs: [
        { q: "Vectors a and b are drawn on the grid. Draw a + b, starting at the dot.", svg: big(vg(10, 6, [[1, 1, 2, 3, "a"], [5, 4, 3, -2, "b"]], "Vector a goes 2 right and 3 up. Vector b goes 3 right and 2 down.", { dots: [[1, 1, ""]] })), a: "{{5,1}}: see the diagram", asvg: big(vg(10, 6, [[1, 1, 2, 3, "a"], [3, 4, 3, -2, "b"], [1, 1, 5, 1, "a + b", { dash: "6 4", c: PEN, side: -1 }]], "a then b from the dot, with a + b dashed.")) },
        { q: "A ship sails {{3,2}}, then {{4,−5}}, then {{−2,1}}. Write one vector for the whole journey.", a: "{{5,−2}}" },
        { q: "What vector takes the ship straight back to the start?", a: "{{−5,2}}" }
      ] },
      { name: "Section D – Working backwards", qs: [
        { q: "a = {{3,−1}} and a + x = {{7,2}}. Find x.", a: "{{4,3}}", w: ["7 − 3 = 4, 2 − −1 = 3"] },
        { q: "p = {{4,2}} and p − q = {{1,6}}. Find q.", a: "{{3,−4}}", w: ["q = p − (p − q)"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out {{3,2}} − {{−1,4}}.", lines: ["{{2,−2}}"], a: "{{4,−2}}", w: ["3 − (−1) = 4, not 2"] },
        { q: "Work out {{2,5}} + {{3,−1}}.", lines: ["{{6,−5}}"], a: "{{5,4}}", w: ["They multiplied. Add: 2 + 3 = 5, 5 + −1 = 4"] }
      ] }
    ],
    ext: { qs: [
      { q: "a = {{1,2}}, b = {{3,−4}}, c = {{−4,2}}. Work out a + b + c. What does your answer tell you?", a: "{{0,0}}: following a, b and c brings you back to the start", w: ["The three vectors make a triangle"] },
      { q: "{{p,3}} + {{4,q}} = {{−1,8}}. Find p and q.", a: "p = −5, q = 5" },
      { q: "Show that a + b = b + a for a = {{2,7}} and b = {{−5,1}}.", a: "Both are {{−3,8}}" }
    ] }
  }
};

NOTES.U564 = {
  notes: [
    { h: "Multiplying by a number" },
    { p: "A **scalar** is just a number. To multiply a vector by a scalar, multiply both parts." },
    { ex: { q: "a = {{3,1}}. Find 3a, −2a and {1/2}a.", w: ["3a = **{{9,3}}**", "−2a = **{{−6,−2}}**", "{1/2}a = **{{1.5,0.5}}**"] } },
    { svg: vg(14, 5, [[1, 1, 3, 1, "a"], [5, 1, 6, 2, "2a"], [13, 4, -3, -1, "−a", { side: -1 }]], "Vector a, then 2a which is twice as long in the same direction, then −a which points the opposite way."), cap: "2a is twice as long as a, in the same direction. −a is the same length, but points the opposite way." },
    { ex: { q: "a = {{3,1}} and b = {{−2,4}}. Find 2a + 3b.", w: ["2a = {{6,2}}, 3b = {{−6,12}}", "**{{0,14}}**"] } },
    { tip: "Multiply both numbers, and watch the signs: −3 × −2 = 6." }
  ],
  sheet: {
    title: "Multiplying Vectors by a Scalar",
    intro: "Multiply the top and the bottom.",
    toolkit: ["k{{a,b}} = {{ka,kb}}"],
    sections: [
      { name: "Section A – Fluency", note: "a = {{2,−3}}. Work out:", cols: true, qs: [
        { q: "3a", a: "{{6,−9}}" },
        { q: "−a", a: "{{−2,3}}" },
        { q: "5a", a: "{{10,−15}}" },
        { q: "−2a", a: "{{−4,6}}" },
        { q: "{1/2}a", a: "{{1,−1.5}}" },
        { q: "0a", a: "{{0,0}}" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Vector v", "2v", "−3v"], rows: [
        { cells: ["{{1,4}}", null, null], ans: [null, "{{2,8}}", "{{−3,−12}}"] },
        { cells: ["{{−2,5}}", null, null], ans: [null, "{{−4,10}}", "{{6,−15}}"] },
        { cells: ["{{0,−3}}", null, null], ans: [null, "{{0,−6}}", "{{0,9}}"] },
        { cells: ["{{4,−1}}", null, null], ans: [null, "{{8,−2}}", "{{−12,3}}"] }
      ] } },
      { name: "Section C – Combining", note: "a = {{3,1}} and b = {{−2,4}}.", qs: [
        { q: "Work out 2a + b.", a: "{{4,6}}" },
        { q: "Work out a − 2b.", a: "{{7,−7}}" },
        { q: "Work out 3a + 2b.", a: "{{5,11}}" },
        { q: "Draw 2a and −b on the grid, each starting at a dot.", svg: big(vg(12, 6, [], "An empty grid with two dots.", { dots: [[1, 1, ""], [10, 5, ""]] })), a: "See the diagram", asvg: big(vg(12, 6, [[1, 1, 6, 2, "2a"], [10, 5, 2, -4, "−b"]], "2a drawn from the first dot, −b from the second.", { dots: [[1, 1, ""], [10, 5, ""]] })) }
      ] },
      { name: "Section D – Working backwards", qs: [
        { q: "k{{3,−2}} = {{−12,8}}. Find k.", a: "k = −4" },
        { q: "2x + {{1,3}} = {{7,−1}}. Find x.", a: "{{3,−2}}", w: ["2x = {{6,−4}}"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out 3{{2,−4}}.", lines: ["{{6,−4}}"], a: "{{6,−12}}", w: ["Multiply the bottom number too"] },
        { q: "Work out −2{{−3,1}}.", lines: ["{{−6,−2}}"], a: "{{6,−2}}", w: ["−2 × −3 = +6"] }
      ] }
    ],
    ext: { qs: [
      { q: "m{{1,2}} + n{{3,1}} = {{7,9}}. Find m and n.", a: "m = 4, n = 1", w: ["m + 3n = 7 and 2m + n = 9"] },
      { q: "a = {{4,3}}. Find the length of a and the length of 3a.", a: "5 and 15", w: ["√(16 + 9) = 5", "3a is 3 times as long"] },
      { q: "Describe how {1/2}a compares with a.", a: "Half as long, in the same direction" }
    ] }
  }
};

NOTES.U660 = {
  notes: [
    { h: "Parallel vectors" },
    { key: ["Two vectors are parallel if one is a multiple of the other."] },
    { svg: vg(12, 5, [[1, 1, 2, 1, "a"], [4, 1, 4, 2, "2a"], [11, 4, -2, -1, "−a", { side: -1 }]], "Three parallel vectors: a, 2a and −a."), cap: "a, 2a and −a are all parallel. −a points the opposite way." },
    { p: "To check, divide top by top and bottom by bottom. If you get the same number, the vectors are parallel." },
    { ex: { q: "Are {{4,6}} and {{6,9}} parallel?", w: ["6 ÷ 4 = 1.5 and 9 ÷ 6 = 1.5", "**Yes**: {{6,9}} = 1.5 × {{4,6}}"] } },
    { ex: { q: "Are {{2,−3}} and {{−6,9}} parallel?", w: ["−6 ÷ 2 = −3 and 9 ÷ −3 = −3", "**Yes**, pointing in opposite directions"] } },
    { ex: { q: "Are {{2,5}} and {{4,9}} parallel?", w: ["4 ÷ 2 = 2 but 9 ÷ 5 = 1.8", "**No**"] } },
    { ex: { q: "Find k so that {{3,k}} is parallel to {{6,8}}.", w: ["{{6,8}} = 2 × {{3,4}}", "**k = 4**"] } },
    { tip: "Parallel vectors can point in opposite directions: a negative multiple is still parallel." }
  ],
  sheet: {
    title: "Parallel Vectors",
    intro: "Show the multiplier each time.",
    toolkit: ["Parallel: one vector is a multiple of the other"],
    sections: [
      { name: "Section A – Fluency", note: "Is each vector parallel to {{2,3}}? Write yes or no.", cols: true, qs: [
        { q: "{{4,6}}", a: "Yes", w: ["× 2"] },
        { q: "{{6,9}}", a: "Yes", w: ["× 3"] },
        { q: "{{3,2}}", a: "No" },
        { q: "{{−2,−3}}", a: "Yes", w: ["× −1"] },
        { q: "{{10,15}}", a: "Yes", w: ["× 5"] },
        { q: "{{4,5}}", a: "No" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Vectors", "Parallel?", "Second = first × ?"], rows: [
        { cells: ["{{1,2}} and {{3,6}}", null, null], ans: [null, "Yes", "3"] },
        { cells: ["{{4,−2}} and {{−2,1}}", null, null], ans: [null, "Yes", "−{1/2}"] },
        { cells: ["{{3,5}} and {{6,9}}", null, null], ans: [null, "No", "—"] },
        { cells: ["{{−6,9}} and {{2,−3}}", null, null], ans: [null, "Yes", "−{1/3}"] },
        { cells: ["{{5,0}} and {{−15,0}}", null, null], ans: [null, "Yes", "−3"] }
      ] } },
      { name: "Section C – Problems", qs: [
        { q: "{{4,k}} is parallel to {{2,5}}. Find k.", a: "k = 10" },
        { q: "{{k,−6}} is parallel to {{3,2}}. Find k.", a: "k = −9", w: ["−6 = 2 × −3, so k = 3 × −3"] },
        { q: "Which of the vectors b, c, d and e are parallel to a?", svg: big(vg(21, 5, [[1, 1, 2, 1, "a"], [4, 4, 6, -3, "e"], [11, 1, 4, 2, "b"], [16, 1, 1, 2, "d"], [20, 3, -2, -1, "c"]], "Vectors a = 2 right 1 up, b = 4 right 2 up, c = 2 left 1 down, d = 1 right 2 up, e = 6 right 3 down.", { u: 30 })), a: "b and c", w: ["a = {{2,1}}, b = {{4,2}} = 2a, c = {{−2,−1}} = −a", "d = {{1,2}} and e = {{6,−3}} are not multiples of a"] }
      ] },
      { name: "Section D – Using parallel vectors", qs: [
        { q: "A is (0, 0), B is (4, 2), C is (5, 5) and D is (1, 3). Use vectors to show that ABCD is a parallelogram.", a: "AB = DC and AD = BC", w: ["A to B: {{4,2}}. D to C: {{4,2}}", "A to D: {{1,3}}. B to C: {{1,3}}", "Both pairs of opposite sides are parallel and equal"] },
        { q: "P is (1, 1), Q is (3, 2) and R is (7, 4). Show that P, Q and R lie on a straight line.", a: "PR = 3 × PQ", w: ["P to Q: {{2,1}}. P to R: {{6,3}} = 3 × {{2,1}}", "Parallel, and both start at P, so they are on one line"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Are {{2,3}} and {{4,5}} parallel?", lines: ["Yes, because 4 − 2 = 2 and 5 − 3 = 2."], a: "No", w: ["Parallel means multiplied, not added: 2 × {{2,3}} = {{4,6}}"] },
        { q: "Are {{3,−1}} and {{−6,2}} parallel?", lines: ["No, they point different ways."], a: "Yes", w: ["{{−6,2}} = −2 × {{3,−1}}: parallel, in opposite directions"] }
      ] }
    ],
    ext: { qs: [
      { q: "Find two vectors parallel to {{3,−4}} with length 10.", a: "{{6,−8}} and {{−6,8}}", w: ["{{3,−4}} has length 5, so multiply by 2 or −2"] },
      { q: "p = {{1,2}} and q = {{3,1}}. Find k so that p + kq is parallel to {{1,1}}.", a: "k = {1/2}", w: ["p + kq = {{1+3k,2+k}}", "The two parts must be equal: 1 + 3k = 2 + k"] },
      { q: "Explain why {{0,5}} and {{0,−2}} are parallel.", a: "Both are vertical", w: ["{{0,−2}} = −0.4 × {{0,5}}"] }
    ] }
  }
};
})();
