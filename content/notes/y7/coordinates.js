// Year 7 Spring: Coordinates and shapes. Style guide: docs/worksheet-style.md
// Built to match the Sparx learning points for each code, in order.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { shp, big } = window.Y7D;
const { plot } = window.D;
const fmtC = (x, y) => `(${String(x).replace("-", "−")}, ${String(y).replace("-", "−")})`;
// Coordinate grid from -n to n with labelled points: pts = [[x, y, "A"], ...]
const grid = (pts, label, o = {}) => big(plot({ xmin: o.x0 ?? -5, xmax: o.x1 ?? 5, ymin: o.y0 ?? -5, ymax: o.y1 ?? 5, u: o.u || 30, xstep: o.xs, ystep: o.ys, gx: o.gx, gy: o.gy }, P => pts.map(p => P.pt(p[0], p[1], p[2], { b: true })).join("") + (o.poly ? P.poly(o.poly) : ""), label));
// Sketch of a shape (not on a grid) with its corners labelled by coordinates. pts in real coordinates.
const sk = (pts, label, show) => shp({ pts: pts.map(p => [p[0], -p[1]]), u: 26, pad: 60, vl: pts.map((p, i) => show && !show[i] ? "?" : fmtC(p[0], p[1])) }, label + " Sketch, not drawn to scale.");

// ---------- M618 Reading and plotting coordinates ----------
const A4 = [[3, 2, "A"], [-2, 4, "B"], [-4, -1, "C"], [2, -3, "D"], [0, 3, "E"], [-4, 0, "F"]];
const SHEETA = [[2, 4, "A"], [-3, 1, "B"], [-1, -4, "C"], [4, -2, "D"], [0, -3, "E"], [-5, 0, "F"], [3, 0, "G"], [-2, 5, "H"]];
const SCALE = [[4, 10, "P"], [-6, 15, "Q"], [-8, -5, "R"], [6, -20, "S"]];
NOTES.M618 = {
  notes: [
    { h: "Reading coordinates" },
    { key: ["Coordinates are written (x, y)", "x: how far **across** (right is positive, left is negative)", "y: how far **up or down** (up is positive, down is negative)"] },
    { ex: { q: "Write down the coordinates of A, B, C and D.", svg: grid(A4.slice(0, 4), "Grid from −5 to 5 with points A, B, C and D."), w: ["A: 3 right, 2 up: **(3, 2)**", "B: 2 left, 4 up: **(−2, 4)**", "C: 4 left, 1 down: **(−4, −1)**", "D: 2 right, 3 down: **(2, −3)**"] } },
    { h: "Points on the axes" },
    { ex: { q: "Write down the coordinates of E and F.", svg: grid(A4.slice(4), "Grid with point E on the y-axis and point F on the x-axis."), w: ["E is on the y-axis, so x = 0: **(0, 3)**", "F is on the x-axis, so y = 0: **(−4, 0)**"] } },
    { ex: { q: "Which of these points have a y-coordinate of 2? P(1, 2), Q(2, 1), R(−3, 2), S(2, −2)", w: ["The y-coordinate is the second number", "**P and R**"] } },
    { h: "Plotting points" },
    { p: "Start at the origin (0, 0). Move across by the x-coordinate first, then up or down by the y-coordinate. Mark the point with a small cross or dot." },
    { h: "Scales that are not 1" },
    { ex: { q: "Each grid line here is worth 2. Write down the coordinates of P and Q.", svg: grid(SCALE.slice(0, 2), "Grid from −10 to 10 on the x-axis and −20 to 20 on the y-axis, with points P and Q.", { x0: -10, x1: 10, y0: -20, y1: 20, u: 15, xs: 2, ys: 5, gx: 2, gy: 5 }), w: ["Read the scale on each axis first", "P: **(4, 10)**", "Q: **(−6, 15)**"] } },
    { tip: "Go along the corridor, then up (or down) the stairs: x first, then y." }
  ],
  sheet: {
    title: "Reading and Plotting Coordinates",
    intro: "x first (across), then y (up or down).",
    toolkit: ["(x, y): across first, then up or down", "On the x-axis, y = 0. On the y-axis, x = 0"],
    sections: [
      { name: "Section A – Fluency", note: "Write down the coordinates of each point.", svg: grid(SHEETA, "Grid from −5 to 5 with points A to H."), cols: true, qs: [
        { q: "A", a: "(2, 4)" }, { q: "B", a: "(−3, 1)" }, { q: "C", a: "(−1, −4)" }, { q: "D", a: "(4, −2)" },
        { q: "E", a: "(0, −3)" }, { q: "F", a: "(−5, 0)" }, { q: "G", a: "(3, 0)" }, { q: "H", a: "(−2, 5)" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Point", "x-coordinate", "y-coordinate", "Coordinates"], rows: [
        { cells: ["P", "3", "−5", null], ans: [null, null, null, "(3, −5)"] },
        { cells: ["Q", null, null, "(−4, 2)"], ans: [null, "−4", "2", null] },
        { cells: ["R", "0", "6", null], ans: [null, null, null, "(0, 6)"] },
        { cells: ["S", null, null, "(−7, 0)"], ans: [null, "−7", "0", null] },
        { cells: ["T", "−2", "−2", null], ans: [null, null, null, "(−2, −2)"] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "Plot these points on the grid: A(1, 3), B(−2, 4), C(−3, −2), D(0, −4), E(4, 0)", svg: grid([], "Blank grid from −5 to 5."), a: "See the grid", asvg: grid([[1, 3, "A"], [-2, 4, "B"], [-3, -2, "C"], [0, -4, "D"], [4, 0, "E"]], "Grid with points A to E plotted.") },
        { q: "Which of these points have a y-coordinate of 3? (3, 1), (−2, 3), (3, −3), (0, 3), (5, 3)", a: "(−2, 3), (0, 3) and (5, 3)" },
        { q: "Which of these points lie on the x-axis? (0, 4), (3, 0), (−2, 0), (0, 0), (1, 1)", a: "(3, 0), (−2, 0) and (0, 0)", w: ["Points on the x-axis have y = 0"] }
      ] },
      { name: "Section D – Harder", note: "Read the scales carefully.", svg: grid(SCALE, "Grid from −10 to 10 on the x-axis and −20 to 20 on the y-axis, with points P, Q, R and S.", { x0: -10, x1: 10, y0: -20, y1: 20, u: 15, xs: 2, ys: 5, gx: 2, gy: 5 }), cols: true, qs: [
        { q: "P", a: "(4, 10)" }, { q: "Q", a: "(−6, 15)" }, { q: "R", a: "(−8, −5)" }, { q: "S", a: "(6, −20)" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Write down the coordinates of A.", svg: grid([[-3, 2, "A"]], "Grid with point A, 3 left and 2 up."), lines: ["A = (2, −3)"], a: "(−3, 2)", w: ["The x-coordinate (across) comes first: 3 left is −3", "Then y: 2 up is 2"] },
        { q: "Write down the coordinates of B.", svg: grid([[0, 4, "B"]], "Grid with point B on the y-axis, 4 up."), lines: ["B = (4, 0)"], a: "(0, 4)", w: ["B is on the y-axis, so it has not moved across: x = 0"] }
      ] }
    ],
    ext: { qs: [
      { q: "Point A is at (2, 3). It moves 5 squares left and 4 squares down. What are its new coordinates?", a: "(−3, −1)", w: ["2 − 5 = −3", "3 − 4 = −1"] },
      { q: "Write down the coordinates of a point that is below the x-axis and to the left of the y-axis.", a: "Any point with both coordinates negative, such as (−2, −3)" },
      { q: "What point is exactly halfway between (−4, 2) and (6, 2)?", a: "(1, 2)", w: ["From −4 to 6 is 10", "Half of 10 is 5: −4 + 5 = 1"] },
      { q: "A straight line goes through (−3, −2) and (3, 4). Write down two more points on the line that have whole-number coordinates.", a: "Any two of (−2, −1), (−1, 0), (0, 1), (1, 2), (2, 3)", w: ["Each step 1 right goes 1 up"] }
    ] }
  }
};

// ---------- M230 Solving shape problems involving coordinates ----------
NOTES.M230 = {
  notes: [
    { h: "Lengths from coordinates" },
    { p: "For a horizontal side, subtract the x-coordinates. For a vertical side, subtract the y-coordinates." },
    { ex: { q: "Work out the perimeter and area of the rectangle.", svg: sk([[1, 5], [7, 5], [7, 1], [1, 1]], "Rectangle with corners (1, 5), (7, 5), (7, 1) and (1, 1)."), w: ["Width: 7 − 1 = 6      Height: 5 − 1 = 4", "Perimeter: 6 + 4 + 6 + 4 = **20 units**", "Area: 6 × 4 = **24 square units**"] } },
    { h: "Finding a missing corner" },
    { ex: { q: "A, B and C are three corners of a rectangle. Find the coordinates of D.", svg: grid([[2, 1, "A"], [2, 5, "B"], [7, 5, "C"]], "Grid with A(2, 1), B(2, 5) and C(7, 5).", { x0: 0, x1: 8, y0: 0, y1: 6 }), w: ["D is below C and level with A", "x from C, y from A: **(7, 1)**"] } },
    { ex: { q: "A, B and C are three corners of a kite. The kite is symmetrical about the line through B and C. Find D.", svg: grid([[3, 2, "A"], [1, 4, "B"], [1, -3, "C"]], "Grid with A(3, 2), B(1, 4) and C(1, −3).", { x0: -3, x1: 5, y0: -4, y1: 5 }), w: ["A is 2 to the right of the line x = 1", "D is the same distance to the left: **(−1, 2)**"] } },
    { h: "Using properties" },
    { ex: { q: "ABCD is a square. A is (−2, 1) and B is (3, 1). C and D are above AB. Find C and D.", w: ["Side length: 3 − (−2) = 5", "Go up 5 from B and from A", "**C(3, 6)** and **D(−2, 6)**"] } },
    { ex: { q: "A rectangle has opposite corners at (−4, 3) and (5, −2). Find the other two corners and the perimeter.", svg: sk([[-4, 3], [5, 3], [5, -2], [-4, -2]], "Rectangle with corners (−4, 3), (5, 3), (5, −2), (−4, −2).", [true, false, true, false]), w: ["Other corners: **(5, 3)** and **(−4, −2)**", "Width: 5 − (−4) = 9      Height: 3 − (−2) = 5", "Perimeter: 9 + 5 + 9 + 5 = **28 units**"] } },
    { ex: { q: "One side of a square goes from (1, 2) to (4, 2). Find the two possible sets of the other corners.", w: ["Side length: 4 − 1 = 3", "Above: **(1, 5) and (4, 5)**", "Below: **(1, −1) and (4, −1)**"] } },
    { tip: "Draw a quick sketch, even when you are not given one. It shows you which coordinates to subtract." }
  ],
  sheet: {
    title: "Shape Problems with Coordinates",
    intro: "Subtract coordinates to find lengths. Sketch the shape first.",
    toolkit: ["Horizontal length: subtract the x-coordinates", "Vertical length: subtract the y-coordinates"],
    sections: [
      { name: "Section A – Fluency", note: "Work out the perimeter and area of each rectangle.", qs: [
        { q: "", svg: sk([[1, 5], [6, 5], [6, 2], [1, 2]], "Rectangle with corners (1, 5), (6, 5), (6, 2), (1, 2)."), a: "Perimeter 16 units, area 15 square units", w: ["Width 5, height 3"] },
        { q: "", svg: sk([[-3, 6], [4, 6], [4, 1], [-3, 1]], "Rectangle with corners (−3, 6), (4, 6), (4, 1), (−3, 1)."), a: "Perimeter 24 units, area 35 square units", w: ["Width 4 − (−3) = 7, height 6 − 1 = 5"] },
        { q: "", svg: sk([[-2, -1], [5, -1], [5, -4], [-2, -4]], "Rectangle with corners (−2, −1), (5, −1), (5, −4), (−2, −4)."), a: "Perimeter 20 units, area 21 square units", w: ["Width 7, height −1 − (−4) = 3"] }
      ] },
      { name: "Section B – Complete the table", note: "Find the fourth corner of each shape.", table: { head: ["Shape", "Three corners", "Fourth corner"], rows: [
        { cells: ["Rectangle", "(1, 1), (1, 4), (6, 4)", null], ans: [null, null, "(6, 1)"] },
        { cells: ["Rectangle", "(−2, 3), (5, 3), (5, −1)", null], ans: [null, null, "(−2, −1)"] },
        { cells: ["Square", "(0, 0), (3, 0), (3, 3)", null], ans: [null, null, "(0, 3)"] },
        { cells: ["Rectangle", "(−5, −2), (−5, 2), (1, 2)", null], ans: [null, null, "(1, −2)"] },
        { cells: ["Kite, symmetrical about x = 2", "(2, 6), (4, 4), (2, −1)", null], ans: [null, null, "(0, 4)"] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "ABCD is a square. A is (−3, 2) and B is (2, 2). C and D are above AB. Find the coordinates of C and D.", a: "C(2, 7), D(−3, 7)", w: ["Side length: 2 − (−3) = 5"] },
        { q: "A rectangle has opposite corners at (−4, 3) and (5, −2). Find its area.", a: "45 square units", w: ["Width 9, height 5"] },
        { q: "A rectangle has opposite corners at (−1, −3) and (6, 2). Work out its perimeter.", svg: sk([[-1, 2], [6, 2], [6, -3], [-1, -3]], "Rectangle with opposite corners (6, 2) and (−1, −3).", [false, true, false, true]), a: "24 units", w: ["Width: 6 − (−1) = 7", "Height: 2 − (−3) = 5", "7 + 5 + 7 + 5"] }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "One side of a square goes from (1, 2) to (4, 2). Find the two possible sets of the other two corners.", a: "(1, 5) and (4, 5), or (1, −1) and (4, −1)" },
        { q: "A rectangle is 6 units wide and 3 units tall. Two of its corners are (2, 1) and (8, 1). Find all the possible positions of the other two corners.", a: "(2, 4) and (8, 4), or (2, −2) and (8, −2)" },
        { q: "One side of a rectangle goes from (−1, −1) to (−1, 3). The other sides are 5 units long. Find all the possible positions of the other two corners.", a: "(4, −1) and (4, 3), or (−6, −1) and (−6, 3)" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Three corners of a rectangle are (2, 1), (2, 6) and (7, 6). Find the fourth corner.", lines: ["The fourth corner is (6, 7)"], a: "(7, 1)", w: ["The x-coordinate matches (7, 6) and the y-coordinate matches (2, 1)"] },
        { q: "A rectangle has opposite corners at (−2, 1) and (3, 4). Find its perimeter.", lines: ["Width = 3 − 2 = 1, height = 4 − 1 = 3, perimeter = 8"], a: "16 units", w: ["Width = 3 − (−2) = 5", "5 + 3 + 5 + 3"] }
      ] }
    ],
    ext: { qs: [
      { q: "ABCD is a parallelogram. A is (0, 0), B is (5, 0) and C is (7, 3). Find D.", a: "(2, 3)", w: ["From B to C is 2 right and 3 up", "Do the same from A"] },
      { q: "A square has opposite corners at (1, 1) and (5, 5). Find the other two corners and the area.", a: "(1, 5) and (5, 1); area 16 square units" },
      { q: "A rectangle has an area of 24 square units. Two of its corners are (0, 0) and (6, 0). Find the possible positions of the other two corners.", a: "(0, 4) and (6, 4), or (0, −4) and (6, −4)", w: ["Height: 24 ÷ 6 = 4"] },
      { q: "A square has its centre at (0, 0). One corner is at (3, 3). Find the other three corners and the area of the square.", a: "(3, −3), (−3, −3), (−3, 3); area 36 square units", w: ["Side length: 3 − (−3) = 6"] }
    ] }
  }
};

// ---------- Your turn and Fill in the gaps ----------
const P1 = (x, y) => ({ kind: "pts", ans: [[x, y]] });
NOTES.M618.t = [
  ["Write down the coordinates of each point.", [["A", P1(4, 1)], ["B", P1(-3, 2)], ["C", P1(-1, -4)], ["D", P1(3, -2)]], "Go across first (x), then up or down (y).", ["A: 4 right, 1 up: **(4, 1)**", "B: 3 left, 2 up: **(−3, 2)**", "C: 1 left, 4 down: **(−1, −4)**", "D: 3 right, 2 down: **(3, −2)**"], { svg: grid([[4, 1, "A"], [-3, 2, "B"], [-1, -4, "C"], [3, -2, "D"]], "Grid from −5 to 5 with points A, B, C and D.") }],
  ["Write down the coordinates of G and H.", [["G", P1(0, -2)], ["H", P1(3, 0)]], "A point on the y-axis has x = 0. A point on the x-axis has y = 0.", ["G is on the y-axis: **(0, −2)**", "H is on the x-axis: **(3, 0)**"], { svg: grid([[0, -2, "G"], [3, 0, "H"]], "Grid with point G on the y-axis and point H on the x-axis.") }],
  ["Which point has an x-coordinate of −3? A(3, −3), B(−3, 1), C(1, −3)", { pick: ["A", "B", "C"], i: 1 }, "The x-coordinate is the first number.", ["B(−3, 1)"]],
  ["Each grid line on the x-axis is worth 2 and on the y-axis is worth 5. Write down the coordinates of R and S.", [["R", P1(-8, -5)], ["S", P1(6, -20)]], "Read the scale on each axis first.", ["R: **(−8, −5)**", "S: **(6, −20)**"], { svg: grid(SCALE.slice(2), "Grid from −10 to 10 on the x-axis and −20 to 20 on the y-axis, with points R and S.", { x0: -10, x1: 10, y0: -20, y1: 20, u: 15, xs: 2, ys: 5, gx: 2, gy: 5 }) }]
];
NOTES.M618.g = [["Coordinates are written ([?x], y).", "The x-coordinate tells you how far [?across].", "Every point on the y-axis has x = [?0]."], ["x", "y", "across", "up", "0"]];
NOTES.M230.t = [
  ["Work out the perimeter and area of the rectangle.", [["Perimeter", 22, { unit: "units" }], ["Area", 30, { unit: "square units" }]], "Width: 8 − 3. Height: 6 − 0.", ["Width: 8 − 3 = 5      Height: 6 − 0 = 6", "Perimeter: 5 + 6 + 5 + 6 = **22 units**", "Area: 5 × 6 = **30 square units**"], { svg: sk([[3, 6], [8, 6], [8, 0], [3, 0]], "Rectangle with corners (3, 6), (8, 6), (8, 0) and (3, 0).") }],
  ["A, B and C are three corners of a rectangle. Find the coordinates of D.", P1(6, 1), "D is below C and level with A.", ["x from C, y from A", "(6, 1)"], { svg: grid([[1, 1, "A"], [1, 4, "B"], [6, 4, "C"]], "Grid with A(1, 1), B(1, 4) and C(6, 4).", { x0: 0, x1: 8, y0: 0, y1: 6 }) }],
  ["A, B and C are three corners of a kite. The kite is symmetrical about the line through B and C. Find D.", P1(-2, 1), "A is 3 to the right of the line x = 1, so D is 3 to the left.", ["A is 3 right of x = 1", "D is 3 left of x = 1: (−2, 1)"], { svg: grid([[4, 1, "A"], [1, 3, "B"], [1, -4, "C"]], "Grid with A(4, 1), B(1, 3) and C(1, −4).", { x0: -3, x1: 5, y0: -5, y1: 4 }) }],
  ["ABCD is a square. A is (−1, 2) and B is (3, 2). C and D are above AB. Find C and D.", [["C", P1(3, 6)], ["D", P1(-1, 6)]], "Side length: 3 − (−1) = 4. Go up 4.", ["Side length: 4", "**C(3, 6)** and **D(−1, 6)**"]],
  ["A rectangle has opposite corners at (−3, 4) and (6, −1). Find its perimeter.", 28, "Width: 6 − (−3). Height: 4 − (−1).", ["Width: 9      Height: 5", "9 + 5 + 9 + 5 = 28 units"], { u: "units" }],
  ["One side of a square goes from (2, 1) to (6, 1). The square is above this side. Find the other two corners.", { kind: "pts", ans: [[2, 5], [6, 5]] }, "Side length: 6 − 2 = 4. Go up 4 from each end.", ["Side length: 4", "(2, 5) and (6, 5)"]]
];
NOTES.M230.g = [["The rectangle from (1, 2) to (6, 2) to (6, 5) to (1, 5) is [?5] units wide and [?3] units tall.", "Its area is [?15] square units."], null, "Subtract the x-coordinates for the width and the y-coordinates for the height."];
})();
