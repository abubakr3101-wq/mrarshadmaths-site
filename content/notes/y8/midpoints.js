// Year 8 Spring: Coordinates and midpoints. Notes and worksheets by Sparx code, following the Sparx learning points in order.
// Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { plot } = window.D;
const big = s => s.replace('class="dg"', 'class="dg big"');

// Coordinate grid with labelled points, optional segments and shapes. pts: [[x, y, label, dx?, dy?]]
function grid(o, pts = [], segs = [], shapes = [], label, extra) {
  return big(plot({ xmin: o.x0, xmax: o.x1, ymin: o.y0, ymax: o.y1, u: o.u || 28 }, P =>
    shapes.map(sh => P.poly(sh, { fill: "rgba(29,78,216,0.10)" })).join("") +
    segs.map(sg => P.seg(sg[0], sg[1], sg[2], sg[3])).join("") +
    pts.map(p => P.pt(p[0], p[1], p[2], { b: true, dx: p[3] ?? 8, dy: p[4] ?? -12 })).join("") +
    (extra ? extra(P) : ""), label));
}

NOTES.M622 = {
  notes: [
    { h: "The midpoint" },
    { p: "The **midpoint** of a line segment is the point exactly halfway between its two ends." },
    { key: ["Midpoint = (add the x-coordinates and halve, add the y-coordinates and halve)"] },
    { h: "Horizontal and vertical lines" },
    { p: "On a horizontal line only x changes, so the midpoint has the same y-coordinate. On a vertical line only y changes." },
    { svg: grid({ x0: 0, x1: 9, y0: 0, y1: 7 }, [[0, 3, "A (0, 3)", 8, -14], [8, 3, "B (8, 3)", -8, -14], [4, 3, "M", 0, 16], [5, 0, "C (5, 0)", 8, -12], [5, 6, "D (5, 6)", 8, -6], [5, 3, "", 0, 0]], [[0, 3, 8, 3], [5, 0, 5, 6]], [], "A horizontal line from A (0, 3) to B (8, 3) with midpoint M (4, 3). A vertical line from C (5, 0) to D (5, 6)."), cap: "Midpoint of AB: (4, 3). Midpoint of CD: (5, 3)." },
    { ex: { q: "Find the midpoint of (0, 3) and (8, 3).", w: ["x: (0 + 8) ÷ 2 = 4", "**(4, 3)**"] } },
    { ex: { q: "Find the midpoint of (5, 0) and (5, 6).", w: ["y: (0 + 6) ÷ 2 = 3", "**(5, 3)**"] } },
    { ex: { q: "Find the midpoint of (2, 4) and (10, 4).", w: ["x: (2 + 10) ÷ 2 = 6", "**(6, 4)**"] } },
    { h: "Sloping lines" },
    { svg: grid({ x0: 0, x1: 9, y0: 0, y1: 8 }, [[1, 2, "P (1, 2)", 8, 12], [7, 6, "Q (7, 6)", -10, -14], [4, 4, "M (4, 4)", 10, 10], [2, 7, "R (2, 7)"], [8, 1, "S (8, 1)", -10, -14], [5, 4, "N (5, 4)", 10, -12]], [[1, 2, 7, 6], [2, 7, 8, 1]], [], "Line PQ from (1, 2) to (7, 6) with midpoint (4, 4). Line RS from (2, 7) to (8, 1) with midpoint (5, 4)."), cap: "It works the same way whether the line slopes up or down." },
    { ex: { q: "Find the midpoint of (1, 2) and (7, 6).", w: ["x: (1 + 7) ÷ 2 = 4", "y: (2 + 6) ÷ 2 = 4", "**(4, 4)**"] } },
    { ex: { q: "Find the midpoint of (2, 7) and (8, 1).", w: ["x: (2 + 8) ÷ 2 = 5", "y: (7 + 1) ÷ 2 = 4", "**(5, 4)**"] } },
    { h: "Negative coordinates" },
    { ex: { q: "Find the midpoint of (−4, 3) and (2, −5).", w: ["x: (−4 + 2) ÷ 2 = −2 ÷ 2 = −1", "y: (3 + −5) ÷ 2 = −2 ÷ 2 = −1", "**(−1, −1)**"] } },
    { h: "Without a sketch" },
    { p: "The midpoint does not have to be on whole numbers." },
    { ex: { q: "Find the midpoint of (3, 8) and (6, 1).", w: ["x: (3 + 6) ÷ 2 = 4.5", "y: (8 + 1) ÷ 2 = 4.5", "**(4.5, 4.5)**"] } },
    { tip: "Add the coordinates, don't subtract them. Then check your midpoint sits between the two ends." }
  ],
  sheet: {
    title: "Calculating Midpoints",
    intro: "Add the x-coordinates and halve. Add the y-coordinates and halve.",
    toolkit: ["Midpoint x = (first x + second x) ÷ 2", "Midpoint y = (first y + second y) ÷ 2"],
    sections: [
      { name: "Section A – Fluency", note: "Find the midpoint of each pair of points.", cols: true, qs: [
        { q: "(0, 4) and (6, 4)", a: "(3, 4)" },
        { q: "(2, 0) and (2, 8)", a: "(2, 4)" },
        { q: "(3, 5) and (9, 5)", a: "(6, 5)" },
        { q: "(7, 2) and (7, 10)", a: "(7, 6)" },
        { q: "(1, 1) and (5, 7)", a: "(3, 4)" },
        { q: "(2, 9) and (6, 3)", a: "(4, 6)" },
        { q: "(−3, 4) and (5, −2)", a: "(1, 1)" },
        { q: "(−6, −1) and (−2, −7)", a: "(−4, −4)" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Point A", "Point B", "Midpoint of AB"], rows: [
        { cells: ["(4, 7)", "(10, 1)", null], ans: [null, null, "(7, 4)"] },
        { cells: ["(−2, 3)", "(6, 3)", null], ans: [null, null, "(2, 3)"] },
        { cells: ["(3, 8)", "(6, 1)", null], ans: [null, null, "(4.5, 4.5)"] },
        { cells: ["(−5, −2)", "(0, 6)", null], ans: [null, null, "(−2.5, 2)"] },
        { cells: ["(1.5, 4)", "(5.5, −2)", null], ans: [null, null, "(3.5, 1)"] }
      ] } },
      { name: "Section C – Using a grid", note: "Use the points on the grid.", svg: grid({ x0: -5, x1: 5, y0: -6, y1: 6, u: 30 }, [[-4, 5, "A"], [2, 1, "B"], [4, -3, "C"], [-2, -5, "D", -10, 4]], [], [], "A grid with points A (−4, 5), B (2, 1), C (4, −3) and D (−2, −5)."), qs: [
        { q: "Write down the coordinates of A, B, C and D.", a: "A (−4, 5), B (2, 1), C (4, −3), D (−2, −5)" },
        { q: "Find the midpoint of AB.", a: "(−1, 3)", w: ["(−4 + 2) ÷ 2 = −1", "(5 + 1) ÷ 2 = 3"] },
        { q: "Find the midpoint of BC.", a: "(3, −1)", w: ["(2 + 4) ÷ 2 = 3", "(1 + −3) ÷ 2 = −1"] },
        { q: "Find the midpoint of AC.", a: "(0, 1)", w: ["(−4 + 4) ÷ 2 = 0", "(5 + −3) ÷ 2 = 1"] },
        { q: "Find the midpoint of CD.", a: "(1, −4)", w: ["(4 + −2) ÷ 2 = 1", "(−3 + −5) ÷ 2 = −4"] }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Find the midpoint of P (−3, 2) and Q (7, −6).", a: "(2, −2)", w: ["(−3 + 7) ÷ 2 = 2", "(2 + −6) ÷ 2 = −2"] },
        { q: "The midpoint of (a, 3) and (8, 9) is (5, 6). Find a.", a: "a = 2", w: ["(a + 8) ÷ 2 = 5", "a + 8 = 10"] },
        { q: "The midpoint of (2, 5) and (2, y) is (2, −1). Find y.", a: "y = −7", w: ["(5 + y) ÷ 2 = −1", "5 + y = −2"] },
        { q: "Is (4, 2) the midpoint of (1, −1) and (6, 5)? Show how you know.", a: "No, the midpoint is (3.5, 2)", w: ["(1 + 6) ÷ 2 = 3.5", "(−1 + 5) ÷ 2 = 2"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find the midpoint of (2, 6) and (8, 4).", lines: ["(8 − 2) ÷ 2 = 3", "(6 − 4) ÷ 2 = 1", "Midpoint (3, 1)"], a: "(5, 5)", w: ["The coordinates were subtracted instead of added", "(2 + 8) ÷ 2 = 5 and (6 + 4) ÷ 2 = 5"] },
        { q: "Find the midpoint of (−4, 1) and (6, 7).", lines: ["−4 + 6 = 10 and 1 + 7 = 8", "Midpoint (5, 4)"], a: "(1, 4)", w: ["−4 + 6 = 2, not 10", "2 ÷ 2 = 1"] }
      ] }
    ],
    ext: { qs: [
      { q: "Find the midpoint of each side of triangle ABC.", svg: grid({ x0: 0, x1: 10, y0: 0, y1: 8, u: 26 }, [[1, 1, "A (1, 1)", -10, 16], [9, 1, "B (9, 1)", -10, 16], [5, 7, "C (5, 7)", 10, -6]], [], [[[1, 1], [9, 1], [5, 7]]], "Triangle with vertices A (1, 1), B (9, 1) and C (5, 7)."), a: "AB: (5, 1), BC: (7, 4), AC: (3, 4)", w: ["AB: (1 + 9) ÷ 2 = 5, (1 + 1) ÷ 2 = 1", "BC: (9 + 5) ÷ 2 = 7, (1 + 7) ÷ 2 = 4", "AC: (1 + 5) ÷ 2 = 3, (1 + 7) ÷ 2 = 4"] },
      { q: "The ends of a diameter of this circle are (1, 7) and (9, 1). Find the coordinates of the centre of the circle.", svg: grid({ x0: 0, x1: 11, y0: 0, y1: 9, u: 24 }, [[1, 7, "(1, 7)", -10, -14], [9, 1, "(9, 1)", 10, 2]], [[1, 7, 9, 1]], [], "A circle with a diameter from (1, 7) to (9, 1).", P => `<circle cx="${P.x(5)}" cy="${P.y(4)}" r="${P.x(5) - P.x(0)}" fill="none" stroke="#17223b" stroke-width="2"/>`), a: "(5, 4)", w: ["The centre is the midpoint of the diameter", "(1 + 9) ÷ 2 = 5, (7 + 1) ÷ 2 = 4"] },
      { q: "M is the midpoint of AB. A is (2, −3) and M is (5, 1). Find the coordinates of B.", a: "B (8, 5)", w: ["From A to M: +3 across, +4 up", "From M to B is the same step: 5 + 3 = 8, 1 + 4 = 5"] },
      { q: "A line segment goes from (−3, 4) to (9, −2). Find the point that is a quarter of the way along, starting from (−3, 4).", a: "(0, 2.5)", w: ["Midpoint of the segment: (3, 1)", "A quarter of the way is the midpoint of (−3, 4) and (3, 1)", "(−3 + 3) ÷ 2 = 0, (4 + 1) ÷ 2 = 2.5"] }
    ] }
  }
};

NOTES.M311 = {
  notes: [
    { h: "Area of a rectangle on a grid" },
    { p: "Find the lengths of the sides from the coordinates. For a horizontal side, subtract the x-coordinates. For a vertical side, subtract the y-coordinates." },
    { svg: grid({ x0: 0, x1: 8, y0: 0, y1: 5 }, [[1, 1, "(1, 1)", 2, 14], [7, 1, "(7, 1)", -6, 14], [7, 4, "(7, 4)", -6, -12], [1, 4, "(1, 4)", 2, -12]], [], [[[1, 1], [7, 1], [7, 4], [1, 4]]], "A rectangle with vertices (1, 1), (7, 1), (7, 4) and (1, 4)."), cap: "Width 7 − 1 = 6, height 4 − 1 = 3." },
    { ex: { q: "Find the area of the rectangle with vertices (1, 1), (7, 1), (7, 4) and (1, 4).", w: ["Width: 7 − 1 = 6", "Height: 4 − 1 = 3", "Area: 6 × 3 = **18 square units**"] } },
    { h: "Area of a triangle on a grid" },
    { ex: { q: "Find the area of the triangle with vertices (−2, −1), (4, −1) and (1, 5).", w: ["Base: 4 − (−2) = 6", "Height: 5 − (−1) = 6", "Area: {1/2} × 6 × 6 = **18 square units**"] } },
    { h: "Missing vertices" },
    { p: "Opposite sides of a rectangle are equal and parallel. Use the step from one vertex to the next." },
    { ex: { q: "ABCD is a rectangle. A is (1, 2), B is (6, 2) and C is (6, 5). Find D.", w: ["D is level with C and directly above A", "**D (1, 5)**"] } },
    { p: "In a parallelogram, the step from A to B is the same as the step from D to C." },
    { svg: grid({ x0: 0, x1: 9, y0: 0, y1: 5 }, [[1, 1, "A (1, 1)", -8, 14], [6, 1, "B (6, 1)", -4, 14], [8, 4, "C (8, 4)", 4, -12], [3, 4, "D", -4, -12]], [], [[[1, 1], [6, 1], [8, 4], [3, 4]]], "Parallelogram ABCD with A (1, 1), B (6, 1), C (8, 4)."), cap: "From B to C is +2 across, +3 up. So from A to D is the same." },
    { ex: { q: "ABCD is a parallelogram. A is (1, 1), B is (6, 1) and C is (8, 4). Find D.", w: ["B to C: +2 across, +3 up", "A to D: 1 + 2 = 3, 1 + 3 = 4", "**D (3, 4)**"] } },
    { h: "The centre of a rectangle" },
    { p: "The centre is where the diagonals cross. It is the **midpoint of a diagonal**." },
    { ex: { q: "A rectangle has opposite corners (2, 1) and (8, 5). Find its centre.", w: ["(2 + 8) ÷ 2 = 5, (1 + 5) ÷ 2 = 3", "**(5, 3)**"] } },
    { h: "A vertex from the centre" },
    { ex: { q: "A rectangle has centre (4, 3). One vertex is (1, 1). Find the opposite vertex.", w: ["From (1, 1) to the centre: +3 across, +2 up", "Do the same step again: 4 + 3 = 7, 3 + 2 = 5", "**(7, 5)**"] } },
    { tip: "Draw a quick sketch. It shows you which way to step and helps you spot silly answers." }
  ],
  sheet: {
    title: "Coordinate Problems",
    intro: "Use lengths, steps and midpoints to solve problems on a grid.",
    toolkit: ["Horizontal length: subtract the x-coordinates.   Vertical length: subtract the y-coordinates", "Area of rectangle = length × width     Area of triangle = {1/2} × base × height", "Centre of a rectangle = midpoint of a diagonal"],
    sections: [
      { name: "Section A – Fluency", qs: [
        { q: "Find the area of the rectangle with vertices (1, 2), (6, 2), (6, 6) and (1, 6).", a: "20 square units", w: ["5 × 4"] },
        { q: "Find the area of the rectangle with vertices (−3, 1), (4, 1), (4, −2) and (−3, −2).", a: "21 square units", w: ["4 − (−3) = 7", "1 − (−2) = 3", "7 × 3"] },
        { q: "Find the area of the triangle with vertices (0, 0), (6, 0) and (0, 5).", a: "15 square units", w: ["{1/2} × 6 × 5"] },
        { q: "Find the area of the triangle with vertices (−2, 1), (6, 1) and (3, 7).", a: "24 square units", w: ["Base: 6 − (−2) = 8", "Height: 7 − 1 = 6", "{1/2} × 8 × 6"] },
        { q: "A rectangle has opposite corners (2, 2) and (10, 6). Find its centre.", a: "(6, 4)" },
        { q: "A rectangle has opposite corners (−4, −1) and (2, 5). Find its centre.", a: "(−1, 2)" }
      ] },
      { name: "Section B – Complete the table", note: "Each row gives three vertices of a rectangle ABCD. Find D.", table: { head: ["A", "B", "C", "D"], rows: [
        { cells: ["(1, 1)", "(5, 1)", "(5, 4)", null], ans: [null, null, null, "(1, 4)"] },
        { cells: ["(−2, 3)", "(4, 3)", "(4, −1)", null], ans: [null, null, null, "(−2, −1)"] },
        { cells: ["(0, −5)", "(0, 2)", "(3, 2)", null], ans: [null, null, null, "(3, −5)"] },
        { cells: ["(−6, −2)", "(−1, −2)", "(−1, 4)", null], ans: [null, null, null, "(−6, 4)"] }
      ] } },
      { name: "Section C – Parallelogram", note: "The grid shows three vertices of parallelogram ABCD.", svg: grid({ x0: 0, x1: 9, y0: 0, y1: 5 }, [[1, 1, "A", -6, 14], [5, 1, "B", 4, 14], [8, 4, "C", 4, -12]], [[1, 1, 5, 1], [5, 1, 8, 4]], [], "Three vertices of a parallelogram: A (1, 1), B (5, 1) and C (8, 4)."), qs: [
        { q: "Find the coordinates of D.", a: "D (4, 4)", w: ["B to C: +3 across, +3 up", "A to D: 1 + 3 = 4, 1 + 3 = 4"] },
        { q: "Find the area of ABCD.", a: "12 square units", w: ["Base: 5 − 1 = 4", "Height: 4 − 1 = 3", "4 × 3"] },
        { q: "Find the centre of ABCD (where the diagonals cross).", a: "(4.5, 2.5)", w: ["Midpoint of AC: (1 + 8) ÷ 2 = 4.5, (1 + 4) ÷ 2 = 2.5"] }
      ] },
      { name: "Section D – Working backwards", qs: [
        { q: "A rectangle has centre (4, 3). One vertex is (1, 1). Find the opposite vertex.", a: "(7, 5)", w: ["Step to the centre: +3, +2", "4 + 3 = 7, 3 + 2 = 5"] },
        { q: "A rectangle has centre (0, −2). One vertex is (−5, 1). Find the opposite vertex.", a: "(5, −5)", w: ["Step to the centre: +5, −3", "0 + 5 = 5, −2 − 3 = −5"] },
        { q: "A rectangle has vertices (2, 1), (9, 1), (9, y) and (2, y). Its area is 35 square units and y is bigger than 1. Find y.", a: "y = 6", w: ["Width: 9 − 2 = 7", "Height: 35 ÷ 7 = 5", "1 + 5 = 6"] },
        { q: "ABCD is a square. A is (1, 2) and B is (5, 2). C and D are above AB. Find C and D.", a: "C (5, 6) and D (1, 6)", w: ["Side length: 5 − 1 = 4", "Go up 4 from B and from A"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find the area of the triangle with vertices (1, 1), (7, 1) and (4, 5).", lines: ["Base 6, height 4", "Area = 6 × 4 = 24"], a: "12 square units", w: ["The student forgot to halve", "{1/2} × 6 × 4 = 12"] },
        { q: "A rectangle has centre (3, 2). One vertex is (1, −1). Find the opposite vertex.", lines: ["(1 + 3) ÷ 2 = 2", "(−1 + 2) ÷ 2 = 0.5", "Opposite vertex (2, 0.5)"], a: "(5, 5)", w: ["The student found a midpoint, but the centre is already the midpoint", "Step to the centre: +2, +3. Do it again: 3 + 2 = 5, 2 + 3 = 5"] }
      ] }
    ],
    ext: { qs: [
      { q: "ABCD is a parallelogram. Find the coordinates of C and the area of ABCD.", svg: grid({ x0: -4, x1: 6, y0: -2, y1: 4, u: 26 }, [[-3, -1, "A", -6, 14], [2, -1, "B", 4, 14], [0, 3, "D", -8, -12]], [[-3, -1, 2, -1], [-3, -1, 0, 3]], [], "Three vertices of a parallelogram: A (−3, −1), B (2, −1) and D (0, 3)."), a: "C (5, 3), area 20 square units", w: ["A to D: +3 across, +4 up", "B to C: 2 + 3 = 5, −1 + 4 = 3", "Area: base 5 × height 4 = 20"] },
      { q: "Three vertices of a parallelogram are (1, 1), (5, 1) and (3, 4). There are three possible places for the fourth vertex. Find all three.", a: "(7, 4), (−1, 4) and (3, −2)", w: ["Using the step (1, 1) to (5, 1), which is +4, 0: (3 + 4, 4) = (7, 4) or (3 − 4, 4) = (−1, 4)", "Or with (1, 1) and (5, 1) as opposite vertices: (1 + 5 − 3, 1 + 1 − 4) = (3, −2)"] },
      { q: "Triangle ABC has A (0, 0) and B (6, 0). Find the area when C is (2, 4) and when C is (5, 4). Explain what you notice.", a: "Both areas are 12 square units", w: ["Base 6, height 4 each time", "{1/2} × 6 × 4 = 12", "Moving C along the line y = 4 does not change the height"] },
      { q: "A square has centre (3, 3) and one vertex at (1, 1). Find the other three vertices.", a: "(5, 5), (1, 5) and (5, 1)", w: ["The opposite vertex: step +2, +2 again gives (5, 5)", "The other diagonal is the same length and at right angles to it, so the other two vertices are (1, 5) and (5, 1)"] }
    ] }
  }
};
// Shared with the end of topic tests.
window.Y8G = { grid };
const PT = (x, y) => ({ kind: "pts", ans: [[x, y]], label: "Midpoint (like (2, 5))" });
NOTES.M622.t = [
  ["Find the midpoint of (0, 5) and (6, 5).", PT(3, 5), "The y-coordinates are the same. Halve the x-distance.", ["x: (0 + 6) ÷ 2 = 3", "(3, 5)"]],
  ["Find the midpoint of (4, 1) and (4, 9).", PT(4, 5), "The x-coordinates are the same.", ["y: (1 + 9) ÷ 2 = 5", "(4, 5)"]],
  ["Find the midpoint of (3, 2) and (11, 2).", PT(7, 2), "Add the x-coordinates and halve.", ["x: (3 + 11) ÷ 2 = 7", "(7, 2)"]],
  ["Find the midpoint of (2, 1) and (6, 9).", PT(4, 5), "Do the x-coordinates and the y-coordinates separately.", ["x: (2 + 6) ÷ 2 = 4", "y: (1 + 9) ÷ 2 = 5", "(4, 5)"]],
  ["Find the midpoint of (1, 8) and (9, 2).", PT(5, 5), "Add, then halve, for x and for y.", ["x: (1 + 9) ÷ 2 = 5", "y: (8 + 2) ÷ 2 = 5", "(5, 5)"]],
  ["Find the midpoint of (−6, 4) and (2, −2).", PT(-2, 1), "−6 + 2 = −4.", ["x: (−6 + 2) ÷ 2 = −2", "y: (4 + −2) ÷ 2 = 1", "(−2, 1)"]],
  ["Find the midpoint of (2, 7) and (5, 2).", PT(3.5, 4.5), "The answer can be a decimal.", ["x: (2 + 5) ÷ 2 = 3.5", "y: (7 + 2) ÷ 2 = 4.5", "(3.5, 4.5)"]]
];
NOTES.M622.g = [["To find a midpoint, [?add] the x-coordinates and [?halve|divide by 2], then do the same for the y-coordinates."], ["add", "subtract", "halve", "double"]];
NOTES.M311.t = [
  ["Find the area of the rectangle with vertices (2, 1), (9, 1), (9, 5) and (2, 5).", 28, "Width 9 − 2, height 5 − 1.", ["Width: 9 − 2 = 7", "Height: 5 − 1 = 4", "Area: 7 × 4 = 28 square units"], { u: "square units" }],
  ["Find the area of the triangle with vertices (−3, −2), (5, −2) and (2, 4).", 24, "Base: 5 − (−3). Height: 4 − (−2).", ["Base: 5 − (−3) = 8", "Height: 4 − (−2) = 6", "Area: {1/2} × 8 × 6 = 24 square units"], { u: "square units" }],
  ["ABCD is a rectangle. A is (2, 1), B is (8, 1) and C is (8, 6). Find D.", { kind: "pts", ans: [[2, 6]], label: "D (like (2, 5))" }, "D is level with C and directly above A.", ["D (2, 6)"]],
  ["ABCD is a parallelogram. A is (0, 2), B is (5, 2) and C is (7, 6). Find D.", { kind: "pts", ans: [[2, 6]], label: "D (like (2, 5))" }, "Step from A the same way as from B to C.", ["B to C: +2 across, +4 up", "A to D: 0 + 2 = 2, 2 + 4 = 6", "D (2, 6)"]],
  ["A rectangle has opposite corners (1, 2) and (9, 8). Find its centre.", { kind: "pts", ans: [[5, 5]], label: "Centre (like (2, 5))" }, "The centre is the midpoint of the opposite corners.", ["(1 + 9) ÷ 2 = 5, (2 + 8) ÷ 2 = 5", "(5, 5)"]],
  ["A rectangle has centre (5, 4). One vertex is (2, 3). Find the opposite vertex.", { kind: "pts", ans: [[8, 5]], label: "Vertex (like (2, 5))" }, "Step from the vertex to the centre, then the same step again.", ["From (2, 3) to the centre: +3 across, +1 up", "5 + 3 = 8, 4 + 1 = 5", "(8, 5)"]]
];
NOTES.M311.g = [["The centre of a rectangle is the [?midpoint] of two opposite corners.", "In a parallelogram, opposite sides are [?parallel] and equal."], ["midpoint", "parallel", "perpendicular"]];
})();
