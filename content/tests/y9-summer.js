// Year 9 Summer: end of topic tests. Each test covers every Sparx learning point for every code in the lesson,
// with our own numbers, then a Stretch and challenge box built from the Sparx "deepen" ideas.
// Shapes are drawn to match their labels. Style guide: docs/worksheet-style.md
window.TESTS = window.TESTS || {};
(() => {
const TESTS = window.TESTS;
const { svg, t, ln, poly, dot, rightAngle, tbl } = window.D;
const big = s => s.replace('class="dg"', 'class="dg big"');
const QG = window.Y9QG, A9 = window.Y9A, B9 = window.Y9B, T9 = window.Y9T, S9 = window.Y9S, SG = window.Y9SG, CD = window.Y9CD, GD = window.Y9GD, V9 = window.Y9V;
const intro = "Answer every question. Show your working. The marks for each question are in brackets.";
const ansNote = "Marks are in brackets. Check each question you got wrong against the worksheet for that topic.";
const S = (title, sections, ext) => ({ title: title + " – End of Topic Test", intro, ansNote, sections, ext: { name: "Stretch and challenge", prefix: "S", qs: ext } });
const neg = v => v < 0 ? "−" + (-v) : String(v);
const row2 = (xs, ys, label) => tbl([["x", ...xs.map(neg)], ["y", ...ys.map(v => v === "" ? "" : neg(v))]], label, 46);

// ---------- Plotting and interpreting quadratic graphs: U989, U667, U310, U601 ----------
const q1 = x => x * x - 3, q2 = x => x * x - 2 * x - 3, q9 = x => x * x - 4 * x + 1, qs1 = x => -2 * x * x + 4 * x + 7;
const X1 = [-3, -2, -1, 0, 1, 2, 3], X2 = [-2, -1, 0, 1, 2, 3, 4], X9 = [-1, 0, 1, 2, 3, 4, 5], XS = [-2, -1, 0, 1, 2, 3];
const O1 = { x0: -3, x1: 3, y0: -4, y1: 7, ux: 40, uy: 22 }, O2 = { x0: -2, x1: 4, y0: -5, y1: 6, ux: 40, uy: 22 }, O9 = { x0: -1, x1: 5, y0: -4, y1: 7, ux: 40, uy: 22 };
const OS = { x0: -2, x1: 3, y0: -10, y1: 10, ux: 46, uy: 12, ys: 2 };
const OB = { x0: 0, x1: 4, y0: 0, y1: 5, ux: 70, uy: 40, gx: 0.5, gy: 0.5, xl: "Time (s)", yl: "Height (m)", zero: true };
const ball = QG.G(OB, [[x => 4 * x - x * x, 0, 4]], null, "The curve h = 4t − t² from (0, 0) up to (2, 4) and back down to (4, 0).");
const QAX = QG.blank;
TESTS["y9-quadratic-graphs"] = S("Quadratic Graphs", [
  { name: "Section A – Plotting quadratic graphs", qs: [
    { q: "Complete the table of values for ~y = x² − 3~, then draw the graph.", svg: row2(X1, X1.map(() => ""), "Table of values for y = x² − 3 with x from −3 to 3 and the y row empty.") + QG.G(O1, [], null, "Blank grid: x from −3 to 3, y from −4 to 7."), m: 4, a: "y: 6, 1, −2, −3, −2, 1, 6", asvg: row2(X1, X1.map(q1), "Table: y = 6, 1, −2, −3, −2, 1, 6.") + QG.G(O1, [[q1, -3, 3]], QG.dots(q1, X1), "The U-shaped curve y = x² − 3 with its lowest point at (0, −3).") },
    { q: "Complete the table of values for ~y = x² − 2x − 3~, then draw the graph.", svg: row2(X2, X2.map(() => ""), "Table of values for y = x² − 2x − 3 with x from −2 to 4 and the y row empty.") + QG.G(O2, [], null, "Blank grid: x from −2 to 4, y from −5 to 6."), m: 4, a: "y: 5, 0, −3, −4, −3, 0, 5", w: ["When ~x = −2~: ~4 + 4 − 3 = 5~"], asvg: row2(X2, X2.map(q2), "Table: y = 5, 0, −3, −4, −3, 0, 5.") + QG.G(O2, [[q2, -2, 4]], QG.dots(q2, X2), "The U-shaped curve y = x² − 2x − 3 with its lowest point at (1, −4).") },
    { q: "Which of these are equations of quadratic graphs?", line: "y = x² + 1     y = 3x + 2     y = 5 − x²     y = x³     y = 2x² − x", m: 2, a: "y = x² + 1, y = 5 − x², y = 2x² − x", w: ["The highest power of x must be 2"] }
  ] },
  { name: "Section B – Features of quadratic graphs", qs: [
    { q: "Use your graph of ~y = x² − 2x − 3~ from question 2. Write down", parts: ["the coordinates of the y-intercept", "the roots", "the coordinates of the turning point", "the equation of the line of symmetry"], m: 4, a: "(a) (0, −3) (b) x = −1 and x = 3 (c) (1, −4) (d) x = 1" },
    { q: "This sketch shows ~y = x² − 6x + 5~. The minimum value of y is −4. Write down the coordinates of the turning point.", svg: big(QG.sk(x => x * x - 6 * x + 5, { xa: -0.5, xb: 6.5, ox: 40, sx: 32, W: 300, H: 240 }, [[0, 5, "(0, 5)", 8, 0], [6, 5, "(6, 5)", -8, 0]], "A U-shaped sketch through (0, 5) and (6, 5).")), m: 2, a: "(3, −4)", w: ["The turning point is halfway between x = 0 and x = 6"] },
    { q: "A ball is thrown up in the air. Its height, h metres, after t seconds is ~h = 4t − t²~.", svg: ball, parts: ["When does the ball land?", "What is the greatest height, and when does the ball reach it?", "For how long is the ball higher than 3 m?"], m: 4, a: "(a) after 4 seconds (b) 4 m after 2 seconds (c) 2 seconds", w: ["(c) It is at 3 m when t = 1 and t = 3"] }
  ] },
  { name: "Section C – Sketching and solving", qs: [
    { q: "Sketch the graph of ~y = x² − 9~. Label the points where it crosses the axes.", svg: QAX, m: 3, a: "Crosses at (−3, 0), (3, 0) and (0, −9)", asvg: big(QG.sk(x => x * x - 9, { xa: -4, xb: 4, sx: 30, W: 280, H: 220 }, [[-3, 0, "(−3, 0)", -6, -10], [3, 0, "(3, 0)"], [0, -9, "(0, −9)", 8, 12]], "Sketch of y = x² − 9.")) },
    { q: "Sketch the graph of ~y = x² + 4x~. Label the points where it crosses the axes and the turning point.", svg: QAX, m: 3, a: "Crosses at (−4, 0) and (0, 0), turning point (−2, −4)", w: ["~x(x + 4) = 0~ gives x = 0 or x = −4"], asvg: big(QG.sk(x => x * x + 4 * x, { xa: -5, xb: 1.2, ox: 200, sx: 30, W: 280, H: 220 }, [[-4, 0, "(−4, 0)", -6, -10], [0, 0, "(0, 0)", 8, -10], [-2, -4, "(−2, −4)", 8, 12]], "Sketch of y = x² + 4x.")) },
    { q: "The graph of ~y = x² − 4x + 1~ is drawn.", svg: QG.G(O9, [[q9, -1, 5]], null, "The curve y = x² − 4x + 1 from x = −1 to 5, with its lowest point at (2, −3)."), parts: ["Solve ~x² − 4x + 1 = 1~", "Estimate the solutions of ~x² − 4x + 1 = 0~", "Solve ~x² − 4x + 1 = 6~"], m: 5, a: "(a) x = 0 or x = 4 (b) x ≈ 0.3 or x ≈ 3.7 (c) x = −1 or x = 5", w: ["Draw the line y = 1, y = 0 and y = 6 and read where each meets the curve"] },
    { q: "Spot the mistake. Ali writes:", lines: ["The graph of y = x² − 4 only crosses the x-axis at x = 2"], after: "Explain Ali's mistake.", m: 2, a: "It also crosses at x = −2", w: ["~(−2)² − 4 = 0~"] }
  ] }
], [
  { q: "Complete the table for ~y = −2x² + 4x + 7~, then draw the graph.", svg: row2(XS, ["", "", 7, "", "", ""], "Table of values for y = −2x² + 4x + 7. Only x = 0, y = 7 is filled in.") + QG.G(OS, [], null, "Blank grid: x from −2 to 3, y from −10 to 10."), m: 4, a: "y: −9, 1, 7, 9, 7, 1", asvg: row2(XS, XS.map(qs1), "Table: y = −9, 1, 7, 9, 7, 1.") + QG.G(OS, [[qs1, -2, 3]], QG.dots(qs1, XS), "An upside-down U curve with its highest point at (1, 9).") },
  { q: "A quadratic graph has a root at x = 2 and a turning point at (3.5, −2.25). Work out the other root.", m: 2, a: "x = 5", w: ["2 is 1.5 to the left of 3.5", "So the other root is 1.5 to the right"] },
  { q: "A shop's profit, £P, from selling a toy at £x is ~P = −x² + 10x − 16~.", parts: ["At which prices does the shop make no profit?", "What price gives the greatest profit, and what is that profit?"], m: 3, a: "(a) £2 and £8 (b) £5, profit £9", w: ["(a) ~−(x − 2)(x − 8) = 0~", "(b) Halfway between 2 and 8 is 5: ~−25 + 50 − 16 = 9~"] },
  { q: "Use the graph in question 9. By drawing a suitable straight line, solve ~x² − 4x + 1 = x − 3~.", m: 3, a: "x = 1 or x = 4", w: ["Draw y = x − 3", "It meets the curve at (1, −2) and (4, 1)"] }
]);

// ---------- Angles: U655, U826, U329, U427 ----------
const parQ = big(A9.polyA([65, 115, 65, 115], [180, 110], ["65°", "", "", "p"], { par: [[0, 1], [2, 1, true], [1, 2], [3, 2, true]], label: "A parallelogram. One angle is 65°. The angle p is next to it along a side." }));
const trapQ = big(A9.polyA([70, 55, 125, 110], [220, 100], ["70°", "55°", "q", "r"], { par: [[0, 1], [2, 1, true]], label: "A trapezium with parallel top and bottom. The bottom angles are 70° and 55°. The top angles are q and r." }));
const pentQ = big(A9.polyA([100, 120, 95, 110, 115], [120, 100, 110], ["100°", "120°", "95°", "110°", "x"], { label: "A pentagon with angles 100°, 120°, 95°, 110° and x." }));
TESTS["y9-angles"] = S("Angles", [
  { name: "Section A – Angle facts", qs: [
    { q: "Work out the size of angle x.", svg: big(A9.tri(58, 48, ["58°", "", "74°"], { ext: "x", label: "A triangle with angles 58° and 74°. The base is extended on the right, making the exterior angle x." })), m: 2, a: "132°", w: ["Third angle: ~180 − 58 − 74 = 48°~", "~180 − 48~"] },
    { q: "Work out the size of angle y.", svg: big(A9.polyA([100, 115, 60, 85], [170, 120], ["100°", "115°", "", "85°"], { exts: [[2, "y"]], label: "A quadrilateral with angles 100°, 115° and 85°. One side is extended, making the exterior angle y at the fourth corner." })), m: 2, a: "120°", w: ["Fourth angle: ~360 − 100 − 115 − 85 = 60°~", "~180 − 60~"] },
    { q: "Work out the size of angle z.", svg: big(A9.triVO(48, 67, { vo: "48°", Y: "67°", Z: "z" }, "Two straight lines cross. The angle vertically opposite the top angle of a triangle is 48°. Another angle of the triangle is 67°. The third is z.")), m: 2, a: "65°", w: ["Vertically opposite angles are equal: 48°", "~180 − 48 − 67~"] }
  ] },
  { name: "Section B – Angles on parallel lines", qs: [
    { q: "Look at the diagram.", svg: big(A9.parallel(65, [["T", "ur", "a"], ["T", "ul", "b"], ["T", "dl", "c"], ["T", "dr", "d"], ["B", "ur", "e"], ["B", "ul", "f"], ["B", "dl", "g"], ["B", "dr", "h"]], "Two parallel lines crossed by a third line, with eight angles a to h.")), parts: ["Which angle is corresponding to a?", "Which angle is alternate to d?", "Which angle is vertically opposite b?", "Which angle is co-interior with d?"], m: 4, a: "(a) e (b) f (c) d (d) e" },
    { q: "Work out the size of angle x. Give a reason for each step.", svg: big(A9.parallel(70, [["T", "ur", "70°"], ["B", "ul", "x"]], "Two parallel lines crossed by a third line. The top angle is 70°. Angle x is at the bottom crossing.")), m: 3, a: "110°", w: ["Corresponding angles are equal: 70°", "Angles on a straight line add to 180°", "~180 − 70~"] },
    { q: "Work out the size of angle x. Give reasons.", svg: big(A9.parTri(55, 65, { alt: "55°", altR: "65°", x: "x" }, "Triangle ABC between two parallel lines. At A the angles with the top line are 55° and 65°. Angle x is angle BAC.")), m: 3, a: "60°", w: ["Angles on a straight line add to 180°", "~180 − 55 − 65~"] }
  ] },
  { name: "Section C – Quadrilaterals", qs: [
    { q: "This is a parallelogram. Work out the size of angle p.", svg: parQ, m: 2, a: "115°", w: ["Co-interior angles add to 180°"] },
    { q: "This is a trapezium. Work out the sizes of angles q and r.", svg: trapQ, m: 2, a: "q = 125°, r = 110°", w: ["Co-interior angles add to 180°", "~180 − 55~ and ~180 − 70~"] },
    { q: "ABCD is a kite with AB = AD. Angle BAD = 50° and angle BCD = 110°. Work out the size of angle ABC.", m: 2, a: "100°", w: ["Angles ABC and ADC are equal", "~(360 − 50 − 110) ÷ 2~"] }
  ] },
  { name: "Section D – Polygons", qs: [
    { q: "Work out the sum of the interior angles of an octagon.", m: 1, a: "1080°", w: ["~(8 − 2) × 180~"] },
    { q: "Work out the size of angle x.", svg: pentQ, m: 2, a: "115°", w: ["Sum: ~3 × 180 = 540°~", "~540 − 425~"] },
    { q: "Work out", parts: ["the size of each interior angle of a regular decagon", "the size of each exterior angle of a regular 12-sided polygon"], m: 2, a: "(a) 144° (b) 30°", w: ["(a) ~1440 ÷ 10~", "(b) ~360 ÷ 12~"] },
    { q: "The exterior angles of a pentagon are 70°, 85°, 60°, 75° and x. Work out x.", m: 2, a: "70°", w: ["Exterior angles add to 360°"] },
    { q: "Each exterior angle of a regular polygon is 24°. How many sides does it have?", m: 1, a: "15", w: ["~360 ÷ 24~"] },
    { q: "Each interior angle of a regular polygon is 160°. How many sides does it have?", m: 2, a: "18", w: ["Exterior angle: 20°", "~360 ÷ 20~"] },
    { q: "Spot the mistake. Zoe writes:", lines: ["Exterior angle of a regular hexagon = 360 ÷ 6 = 60°, so the interior angle is 60°"], after: "Explain Zoe's mistake, then write the correct answer.", m: 2, a: "120°", w: ["Interior and exterior angles add to 180°"] }
  ] }
], [
  { q: "Work out the value of y.", svg: big(A9.straight([81, 54, 45], ["3y", "2y", "45°"], "Angles on a straight line: 3y, 2y and 45°.")), m: 2, a: "27", w: ["~5y = 135~"] },
  { q: "Use angles on parallel lines to prove that the angles in a triangle add up to 180°.", m: 3, a: "Draw a line through one corner parallel to the opposite side. The two alternate angles equal the other two angles of the triangle, and the three angles at the corner lie on a straight line, so they add to 180°." },
  { q: "Two parallel lines are crossed by a third line. Lily labels a pair of co-interior angles 135° and 50°. Explain why both labels cannot be correct.", m: 1, a: "Co-interior angles add to 180°, but 135° + 50° = 185°" },
  { q: "The angles in a triangle are x, ~2x + 10~ and y. Write a simplified expression for y in terms of x.", m: 2, a: "y = 170 − 3x", w: ["~x + 2x + 10 + y = 180~"] },
  { q: "A regular hexagon and a square are placed side by side so that they share a corner and a side. Work out the angle that is left at that corner.", m: 2, a: "150°", w: ["~360 − 120 − 90~"] },
  { q: "The interior angle of a regular polygon is 4 times its exterior angle. How many sides does it have?", m: 2, a: "10", w: ["~e + 4e = 180~, so ~e = 36°~", "~360 ÷ 36~"] }
]);

// ---------- Bearings: U525, U107 ----------
const sAC = (() => { const A = [0, 0], B = [0, 140], C = B9.go(A, 150, 133.7);
  let s = B9.north(A) + B9.north(B) + ln(...A, ...B) + ln(...A, ...C) + ln(...B, ...C) + dot(...A) + dot(...B) + dot(...C);
  s += B9.arcB(A, 0, 150, "150°", { r: 24 }) + B9.arcB(B, 0, 70, "070°", { r: 26 });
  s += t(-14, -4, "A", { size: 15, b: true }) + t(-14, 148, "B", { size: 15, b: true }) + t(C[0] + 14, C[1] + 4, "C", { size: 15, b: true });
  return big(B9.fit(s, [A, B, C, [0, -75], [-30, 0]], "A, with B 10 cm due south. C is on a bearing of 150° from A and 070° from B.", 260)); })();
TESTS["y9-bearings"] = S("Bearings", [
  { name: "Section A – Measuring and drawing bearings", qs: [
    { q: "Measure the bearing of B from A.", svg: B9.meas(62), m: 1, a: "062° (accept 060° to 064°)" },
    { q: "Measure the bearing of B from A.", svg: B9.meas(238), m: 1, a: "238° (accept 236° to 240°)", w: ["Measure the reflex angle, or 180° + the angle past south"] },
    { q: "Draw a line from P on a bearing of 125°.", svg: big(B9.drawSpace("P")), m: 2, a: "See the drawing", asvg: big(B9.drawAns(125, "P")) },
    { q: "Draw a line from Q on a bearing of 310°.", svg: big(B9.drawSpace("Q")), m: 2, a: "See the drawing", asvg: big(B9.drawAns(310, "Q")) },
    { q: "The map shows four places around a school.", svg: big(B9.placeMap("School", [[50, 90, "Farm"], [140, 100, "Lake"], [230, 85, "Mill"], [320, 95, "Church"]])), parts: ["Which place is on a bearing of 140° from the school?", "Measure the bearing of the Church from the school."], m: 2, a: "(a) Lake (b) 320°" }
  ] },
  { name: "Section B – Calculating bearings", qs: [
    { q: "Work out the bearing of B from A.", svg: big(B9.bfig(250, [[250, 360, "110°"]], { label: "B from A. The angle from the line AB clockwise round to north is 110°." })), m: 2, a: "250°", w: ["~360 − 110~"] },
    { q: "Work out the bearing of B from A.", svg: big(B9.bfig(125, [[90, 125, "35°"]], { refs: [90], label: "B from A. The angle between east and AB is 35°." })), m: 1, a: "125°", w: ["~90 + 35~"] },
    { q: "Work out the bearing of B from A.", svg: big(B9.bfig(152, [[152, 180, "28°"]], { refs: [180], label: "B from A. The angle between AB and south is 28°." })), m: 1, a: "152°", w: ["~180 − 28~"] },
    { q: "The bearing of B from A is 064°. Work out the bearing of A from B.", svg: big(B9.back(64, "064°", "?")), m: 2, a: "244°", w: ["~64 + 180~"] },
    { q: "The bearing of D from C is 215°. Work out the bearing of C from D.", m: 1, a: "035°", w: ["~215 − 180~"] },
    { q: "A boat sails from P to Q on a bearing of 070°, then from Q to R on a bearing of 160°.", svg: big(B9.journey(70, 110, 160, 90, { label: "P to Q on 070°, then Q to R on 160°, with north lines at P and Q." })), parts: ["Work out the bearing of P from Q.", "Work out angle PQR."], m: 4, a: "(a) 250° (b) 90°", w: ["(a) ~70 + 180~", "(b) ~250 − 160~"] },
    { q: "Spot the mistake. The bearing of B from A is 030°. Sam writes:", lines: ["The bearing of A from B is 150°"], after: "Explain Sam's mistake, then write the correct answer.", m: 2, a: "210°", w: ["A back bearing is 180° more (or less), not ~180 − 30~", "~30 + 180~"] }
  ] }
], [
  { q: "B is 10 cm due south of A. The bearing of C from A is 150°. The bearing of C from B is 070°.", parts: ["Draw the positions of A, B and C accurately.", "Work out the size of angle ACB."], m: 4, a: "(b) 80°", w: ["Angle BAC = 180° − 150° = 30°", "Angle ABC = 70°", "~180 − 30 − 70~"], asvg: sAC },
  { q: "On a map, 1 cm represents 4 km. Two cities are 6.5 cm apart on the map. A plane flies from city A to city B on a bearing of 075°.", parts: ["How far apart are the cities in real life?", "On what bearing must the plane fly to return from B to A?"], m: 2, a: "(a) 26 km (b) 255°" },
  { q: "A ship sails from P on a bearing of 040° to Q, then on a bearing of 130° to R.", parts: ["Work out the bearing of P from Q.", "Show that angle PQR = 90°."], m: 3, a: "(a) 220° (b) 220° − 130° = 90°" },
  { q: "B is on a bearing of 050° from A. C is on a bearing of 110° from A. AB = AC. Work out the bearing of C from B.", m: 3, a: "170°", w: ["Angle BAC = 60° and AB = AC, so triangle ABC is equilateral", "The bearing of A from B is 230°", "Turn 60° towards C: ~230 − 60~"] }
]);

// ---------- Transforming shapes: U196, U799, U696, U519, M881 ----------
const g6 = (shapes, extra, label, o = {}) => big(T9.grid({ x0: -6, x1: 6, y0: -6, y1: 6, u: 20, ...o, label }, shapes, extra));
const tA = [[1, 1], [3, 1], [1, 4]], tB = T9.tr(tA, -5, -5), tC = T9.tr(tA, 2, -6);
const lP = [[3, 1], [5, 1], [5, 2], [4, 2], [4, 4], [3, 4]];
const dD = [[1, 3], [1, 5], [3, 5]];
const rA = [[1, 1], [4, 1], [1, 3]];
const rF = [[2, -2], [5, -2], [5, -4]];
const eT = [[2, 1], [4, 1], [2, 3]], eK = [[4, 2], [8, 2], [8, 6]];
TESTS["y9-transformations"] = S("Transforming Shapes", [
  { name: "Section A – Translation", qs: [
    { q: "Shapes A and B are shown.", svg: g6([{ p: tA, l: "A" }, { p: tB, l: "B" }], {}, "Triangle A with corners (1, 1), (3, 1), (1, 4). Triangle B with corners (−4, −4), (−2, −4), (−4, −1)."), parts: ["Describe fully the single transformation that maps A onto B.", "Translate A by ~{{2,−6}}~. Label the image C."], m: 4, a: "(a) Translation by {{−5,−5}} (b) See the grid", asvg: g6([{ p: tA, l: "A" }, { p: tB, l: "B" }, { p: tC, l: "C" }], {}, "Triangles A, B and C. C has corners (3, −5), (5, −5), (3, −2).") }
  ] },
  { name: "Section B – Reflection", qs: [
    { q: "Shape P is shown.", svg: g6([{ p: lP, l: "P", at: [3.5, 1.5] }], { lines: [["y", -1]] }, "An L-shape P with the line y = −1 drawn."), parts: ["Reflect P in the y-axis. Label the image Q.", "Reflect P in the line y = −1. Label the image R."], m: 4, a: "See the grid", asvg: g6([{ p: lP, l: "P", at: [3.5, 1.5] }, { p: T9.refX(lP, 0), l: "Q", at: [-3.5, 1.5] }, { p: T9.refY(lP, -1), l: "R", at: [3.5, -3.5] }], { lines: [["y", -1]] }, "P, its reflection Q in the y-axis and its reflection R in the line y = −1.") },
    { q: "Describe fully the single transformation that maps shape D onto shape E.", svg: g6([{ p: dD, l: "D", at: [1.6, 4.4] }, { p: T9.refYX(dD), l: "E", at: [4.4, 1.6] }], {}, "Triangle D with corners (1, 3), (1, 5), (3, 5). Triangle E with corners (3, 1), (5, 1), (5, 3)."), m: 2, a: "Reflection in the line y = x", asvg: g6([{ p: dD, l: "D", at: [1.6, 4.4] }, { p: T9.refYX(dD), l: "E", at: [4.4, 1.6] }], { lines: [["yx"]] }, "D and E with the mirror line y = x.") }
  ] },
  { name: "Section C – Rotation", qs: [
    { q: "Shape A is shown.", svg: g6([{ p: rA, l: "A" }], { dots: [[-1, 2]] }, "Triangle A with corners (1, 1), (4, 1), (1, 3). The point (−1, 2) is marked."), parts: ["Rotate A 90° clockwise about the origin. Label the image B.", "Rotate A 180° about the point (−1, 2). Label the image C."], m: 4, a: "B: (1, −1), (1, −4), (3, −1). C: (−3, 3), (−6, 3), (−3, 1)", asvg: g6([{ p: rA, l: "A" }, { p: T9.rotCW(rA), l: "B" }, { p: T9.rot180(rA, [-1, 2]), l: "C" }], { dots: [[-1, 2]] }, "A, B (rotated 90° clockwise about the origin) and C (rotated 180° about (−1, 2)).") },
    { q: "Describe fully the single transformation that maps F onto G.", svg: g6([{ p: rF, l: "F" }, { p: T9.rotACW(rF, [1, -1]), l: "G" }], {}, "Triangle F with corners (2, −2), (5, −2), (5, −4). Triangle G with corners (2, 0), (2, 3), (4, 3)."), m: 3, a: "Rotation 90° anticlockwise about (1, −1)" }
  ] },
  { name: "Section D – Enlargement", qs: [
    { q: "Enlarge shape T by scale factor 3, centre (1, 1).", svg: big(T9.grid({ x0: 0, x1: 12, y0: 0, y1: 8, u: 20, label: "Triangle T with corners (2, 1), (4, 1), (2, 3). The point (1, 1) is marked." }, [{ p: eT, l: "T", at: [2.6, 1.6] }], { dots: [[1, 1]] })), m: 3, a: "Corners (4, 1), (10, 1), (4, 7)", asvg: big(T9.grid({ x0: 0, x1: 12, y0: 0, y1: 8, u: 20, label: "T and its enlargement with corners (4, 1), (10, 1), (4, 7)." }, [{ p: eT, l: "T", at: [2.6, 1.6] }, { p: T9.enl(eT, 3, [1, 1]) }], { dots: [[1, 1]] })) },
    { q: "Shape K and its image K′ are shown.", svg: big(T9.grid({ x0: 0, x1: 10, y0: 0, y1: 7, u: 22, label: "Triangle K with corners (4, 2), (8, 2), (8, 6). Triangle K′ with corners (2, 1), (4, 1), (4, 3)." }, [{ p: eK, l: "K", at: [6.7, 3.3] }, { p: T9.enl(eK, 0.5), l: "K′", at: [3.4, 1.6] }])), parts: ["Describe fully the single transformation that maps K onto K′.", "What is the scale factor of the enlargement that maps K′ onto K?"], m: 4, a: "(a) Enlargement, scale factor {1/2}, centre (0, 0) (b) 2", w: ["Draw lines through matching corners: they meet at (0, 0)"] },
    { q: "Spot the mistake. A triangle with angles 30°, 60° and 90° is enlarged by scale factor 2. Ben writes:", lines: ["The new triangle has angles 60°, 120° and 180°"], after: "Explain Ben's mistake.", m: 2, a: "Enlargement does not change angles: they are still 30°, 60° and 90°" }
  ] }
], [
  { q: "Shape P is translated by ~{{3,−2}}~ to give shape Q. Shape Q is translated by ~{{−5,4}}~ to give shape R. Write down the column vector of the translation that maps P onto R.", m: 2, a: "{{−2,2}}", w: ["~3 + (−5) = −2~ and ~−2 + 4 = 2~"] },
  { q: "Rectangle ABCD has corners A(1, 2), B(5, 2), C(5, 5) and D(1, 5). Which corners do not move when ABCD is reflected in", parts: ["the line x = 5", "the line y = 5"], m: 2, a: "(a) B and C (b) C and D" },
  { q: "A triangle is reflected in the line x = 1. The image is then reflected in the line x = 4. Describe fully the single transformation that maps the first triangle onto the final one.", m: 2, a: "Translation by {{6,0}}", w: ["Try a point: (0, 0) goes to (2, 0), then to (6, 0)"] },
  { q: "A rotation of 90° clockwise about the origin maps P onto Q. Describe a different rotation that also maps P onto Q.", m: 1, a: "270° anticlockwise about the origin" },
  { q: "A shape with an area of 6 cm² is enlarged by scale factor 3. Work out the area of the image.", m: 2, a: "54 cm²", w: ["Every length is 3 times longer, so the area is ~3 × 3 = 9~ times bigger"] }
]);

// ---------- Similarity: U551, U578 ----------
const sqTri = (() => { const C = [30, 152], B = [294, 152], A = [30, 20];
  let s = poly([[30, 152], [118, 152], [118, 64], [30, 64]], { fill: "rgba(29,78,216,0.16)" }) + poly([A, B, C]) + rightAngle(...C, [1, 0], [0, -1], 10);
  s += t(20, 86, "6 cm", { size: 15, a: "end" }) + t(162, 172, "12 cm", { size: 15 });
  return big(svg(320, 186, s, "A right-angled triangle with legs 6 cm and 12 cm. A shaded square sits in the right-angled corner, with its far corner touching the sloping side.", 320)); })();
TESTS["y9-similarity"] = S("Similarity", [
  { name: "Section A – Similar shapes", qs: [
    { q: "Which of the rectangles B, C, D and E are similar to A?", svg: big(S9.row([[S9.rect(2, 3, 18), { sides: ["2 cm", "3 cm"], title: "A" }], [S9.rect(4, 6, 18), { sides: ["4 cm", "6 cm"], title: "B" }], [S9.rect(3, 4, 18), { sides: ["3 cm", "4 cm"], title: "C" }], [S9.rect(9, 6, 18), { sides: ["9 cm", "6 cm"], title: "D" }], [S9.rect(2, 3, 18), { sides: ["2 cm", "3 cm"], title: "E" }]], "Rectangles: A 2 by 3, B 4 by 6, C 3 by 4, D 9 wide by 6 high, E 2 by 3.", 560, 40)), m: 3, a: "B, D and E", w: ["B: every side × 2", "D: every side × 3, turned on its side", "E: the same size, so also congruent", "C: ~2 × 1.5 = 3~ but ~3 × 1.5 ≠ 4~"] },
    { q: "These triangles are similar.", svg: big(S9.row([[S9.sss(4, 6, 5, 14), { sides: ["4 cm", "6 cm", "5 cm"] }], [S9.sss(10, 15, 12.5, 14), { sides: ["10 cm", "15 cm", "x"] }]], "A triangle with sides 4 cm, 6 cm and 5 cm, and a larger similar triangle with sides 10 cm, 15 cm and x.", 460)), parts: ["Work out the scale factor.", "Work out x."], m: 3, a: "(a) 2.5 (b) 12.5 cm", w: ["(a) ~10 ÷ 4~", "(b) ~5 × 2.5~"] },
    { q: "Two rectangles are similar. The larger one is 12 cm by 8 cm. The smaller one is 9 cm long. Work out its width.", m: 2, a: "6 cm", w: ["Scale factor: ~9 ÷ 12 = 0.75~", "~8 × 0.75~"] },
    { q: "These triangles are similar. The marked angles are equal. Work out x.", svg: big(S9.row([[S9.sss(6, 8, 7, 16), { sides: ["6 cm", "8 cm", "7 cm"], angs: ["•", "", ""] }], [S9.turn(S9.sss(9, 12, 10.5, 16), 150, true), { sides: ["9 cm", "x", "10.5 cm"], angs: ["•", "", ""] }]], "Two similar triangles. The first has sides 6 cm, 8 cm and 7 cm. The second is turned over and has sides 9 cm, x and 10.5 cm. The marked angles are equal.", 520)), m: 2, a: "12 cm", w: ["The sides next to the marked angle: 6 → 9 and 7 → 10.5, so the scale factor is 1.5", "x matches the 8 cm side: ~8 × 1.5~"] }
  ] },
  { name: "Section B – One triangle inside another", qs: [
    { q: "DE is parallel to BC. Work out x.", svg: big(S9.nested(6, 15, { AD: "6 cm", DB: "9 cm", DE: "4 cm", BC: "x" }, "Triangle ABC with D on AB and E on AC. DE is parallel to BC. AD = 6 cm, DB = 9 cm, DE = 4 cm, BC = x.")), m: 3, a: "10 cm", w: ["AB = 6 + 9 = 15 cm, so the scale factor is ~15 ÷ 6 = 2.5~", "~4 × 2.5~"] },
    { q: "AB is parallel to DE. Work out y.", svg: big(S9.hourglass({ AB: "4 cm", AC: "3 cm", CE: "7.5 cm", DE: "y" }, "Two triangles meeting at C. AB is parallel to DE. AB = 4 cm, AC = 3 cm, CE = 7.5 cm, DE = y.")), m: 2, a: "10 cm", w: ["Scale factor: ~7.5 ÷ 3 = 2.5~", "~4 × 2.5~"] },
    { q: "Spot the mistake. A rectangle is 3 cm by 5 cm. Kim adds 4 cm to each side to get a rectangle 7 cm by 9 cm. Kim writes:", lines: ["The two rectangles are similar"], after: "Explain Kim's mistake.", m: 2, a: "Similar shapes are multiplied by the same scale factor, not added to", w: ["~7 ÷ 3 = 2.33…~ but ~9 ÷ 5 = 1.8~"] }
  ] }
], [
  { q: "Two triangles are similar. The first has angles 40° and 75°. Angle z in the second triangle matches the third angle of the first triangle. Work out z.", m: 2, a: "65°", w: ["Similar shapes have equal angles", "~180 − 40 − 75~"] },
  { q: "A rectangle is 4.5 cm by 6 cm. A similar rectangle has a longer side of 2.5 cm. Work out its shorter side.", m: 2, a: "1.875 cm", w: ["Scale factor: ~2.5 ÷ 6 = {5/12}~", "~4.5 × {5/12}~"] },
  { q: "Rectangle A is 2 cm by x cm. Rectangle B is x cm by 8 cm. The rectangles are similar and x is between 2 and 8. Work out x.", m: 2, a: "4", w: ["~{x/2} = {8/x}~", "~x² = 16~"] },
  { q: "A square fits exactly into the corner of a right-angled triangle as shown. The square has sides of 4 cm. What percentage of the triangle is shaded? Give your answer to 1 decimal place.", svg: sqTri, m: 3, a: "44.4%", w: ["Square: 16 cm². Triangle: ~{1/2} × 12 × 6 = 36~ cm²", "~{16/36} × 100~"] }
]);

// ---------- Congruence: U790, U866, U187 ----------
const cP = [[0, 0], [4, 0], [3, -2], [0, -3]].map(([x, y]) => [x * 20, y * 20]);
const cE = [[0, 0], [4, 0], [3, -3], [0, -3]].map(([x, y]) => [x * 20, y * 20]);
const tABC = S9.sss(5, 7, 6, 20);
const BOXC = big(S9.box(360, 200));
TESTS["y9-congruence"] = S("Congruence", [
  { name: "Section A – Congruent shapes", qs: [
    { q: "Which of the shapes B, C, D and E are congruent to A?", svg: big(S9.row([[cP, { title: "A" }], [S9.turn(cP, 90), { title: "B" }], [S9.turn(cP, 0, true), { title: "C" }], [cP.map(([x, y]) => [x * 1.4, y * 1.4]), { title: "D" }], [cE, { title: "E" }]], "Five quadrilaterals. B is A rotated. C is A reflected. D is A made bigger. E is a slightly different shape.", 560, 40)), m: 2, a: "B and C", w: ["Rotated and reflected shapes are still congruent", "D is bigger and E is a different shape"] },
    { q: "Triangles ABC and PQR are congruent.", svg: big(S9.row([[tABC, { sides: ["5 cm", "7 cm", "6 cm"], names: ["A", "B", "C"] }], [S9.turn(tABC, 200), { names: ["P", "Q", "R"] }]], "Triangle ABC with AB = 5 cm, BC = 7 cm, CA = 6 cm, and a congruent triangle PQR turned round.", 460)), parts: ["Which side of PQR is equal to AB?", "Which angle is equal to angle ACB?", "How long is QR?"], m: 3, a: "(a) PQ (b) angle PRQ (c) 7 cm" },
    { q: "Are these pairs of triangles congruent? If they are, give the condition (SSS, SAS, ASA or RHS).", parts: ["Sides 5 cm, 7 cm, 9 cm and sides 9 cm, 5 cm, 7 cm", "6 cm and 8 cm with a 40° angle between them, and 8 cm and 6 cm with a 40° angle between them", "Angles 50° and 60° with a 7 cm side between them, and angles 60° and 70° with a 7 cm side between them", "Right angle, hypotenuse 10 cm and side 6 cm, and right angle, hypotenuse 10 cm and side 6 cm"], m: 4, a: "(a) Yes, SSS (b) Yes, SAS (c) No (d) Yes, RHS", w: ["(c) Both have angles 50°, 60°, 70°, but the 7 cm side is between different angles"] },
    { q: "Triangle 1 has angles 45° and 65° with an 8 cm side between them. Triangle 2 has angles 70° and 65°, and its 8 cm side is opposite the 70° angle. Are the triangles congruent? Explain.", m: 2, a: "Yes, ASA", w: ["Both have angles 45°, 65°, 70°", "In both, the 8 cm side is between the 45° and 65° angles"] }
  ] },
  { name: "Section B – Constructing triangles", note: "Use a ruler, a protractor and a pair of compasses. Leave your arcs showing.", qs: [
    { q: "Construct triangle ABC with AB = 7 cm, BC = 6 cm and CA = 5 cm.", svg: BOXC, m: 3, a: "See the construction", asvg: S9.sssFig(7, 6, 5) },
    { q: "Construct triangle ABC with AB = 6 cm, angle BAC = 50° and AC = 5 cm.", svg: BOXC, m: 3, a: "See the construction", asvg: S9.sasFig(6, 5, 50) },
    { q: "Construct triangle ABC with AB = 7 cm, angle BAC = 40° and angle ABC = 65°.", svg: BOXC, m: 3, a: "See the construction", asvg: S9.asaFig(7, 40, 65) },
    { q: "Construct an equilateral triangle with sides of 5 cm.", svg: BOXC, m: 2, a: "See the construction", asvg: S9.sssFig(5, 5, 5) },
    { q: "Construct triangle ABC with a right angle at A, AB = 4 cm and BC = 6 cm. Measure AC.", svg: BOXC, m: 3, a: "AC = 4.5 cm (accept 4.4 to 4.6)", w: ["Draw AB, then a right angle at A", "Set the compasses to 6 cm and draw an arc from B to meet the perpendicular line at C"], asvg: big(S9.one(S9.sas(4, 4.47, 90), { sides: ["4 cm", "6 cm", ""], right: [0], names: ["A", "B", "C"] }, "A right-angled triangle with the right angle at A, AB = 4 cm and BC = 6 cm.")) },
    { q: "Spot the mistake. Two triangles both have angles 30°, 60° and 90°. Ola writes:", lines: ["The triangles must be congruent"], after: "Explain Ola's mistake.", m: 2, a: "Equal angles only show the triangles are similar: one could be bigger than the other" }
  ] }
], [
  { q: "Shape B is made by applying one transformation to shape A. For which of these would A and B be congruent?", line: ["a rotation     a reflection     a translation", "an enlargement, scale factor {1/2}     an enlargement, scale factor 2"], m: 2, a: "Rotation, reflection and translation" },
  { q: "Explain whether a unique triangle can be constructed from", parts: ["sides of 3 cm, 4 cm and 8 cm", "angles of 40°, 60° and 80°"], m: 2, a: "(a) No triangle at all, because 3 + 4 is less than 8 (b) No: there are lots of triangles of different sizes" },
  { q: "Construct a rhombus with sides of 5 cm and one angle of 60°.", svg: BOXC, m: 3, a: "Draw a 5 cm side, a 60° angle and another 5 cm side, then arcs of 5 cm from both ends to find the fourth corner" },
  { q: "Triangle J has a right angle and shorter sides of 6 cm and 8 cm. Triangle K has a right angle, a hypotenuse of 10 cm and a side of 8 cm. Are they congruent? Explain.", m: 2, a: "Yes, RHS", w: ["The hypotenuse of J is ~√(6² + 8²) = 10~ cm"] }
]);

// ---------- Scatter graphs: U199, U277, U128 ----------
const REV = [[1, 35], [2, 42], [2.5, 50], [3, 48], [4, 60], [5, 66], [5.5, 72], [6, 75]];
const OR = { x: [0, 7, 1], y: [30, 80, 10], ux: 50, uy: 4, xt: "Hours of revision", yt: "Test score" };
const CARS = [[1, 14], [2, 12.5], [2, 11.5], [3, 10.5], [4, 9], [4, 10], [5, 7.5], [6, 6.5], [6, 13], [7, 5], [8, 4]];
const OC = { x: [0, 8, 1], y: [0, 16, 2], ux: 40, uy: 14, xt: "Age of car (years)", yt: "Value (£1000s)" };
const ICE = [[8, 55], [12, 75], [14, 85], [17, 100], [20, 115], [22, 135], [25, 140], [28, 165]];
const OI = { x: [0, 30, 5], y: [0, 180, 20], ux: 10, uy: 1.2, xt: "Temperature (°C)", yt: "Ice creams sold" };
TESTS["y9-scatter-graphs"] = S("Scatter Graphs", [
  { name: "Section A – Drawing scatter graphs", qs: [
    { q: "The table shows how long some students revised and their test scores.", svg: SG.dt([["Hours of revision", ...REV.map(p => String(p[0]))], ["Test score", ...REV.map(p => String(p[1]))]], "Table: hours 1, 2, 2.5, 3, 4, 5, 5.5, 6. Scores 35, 42, 50, 48, 60, 66, 72, 75.", 44, 160) + SG.sg(OR, [], {}, "Blank scatter graph axes: hours of revision 0 to 7, test score 30 to 80."), parts: ["Plot the points on the scatter graph.", "Describe the correlation.", "Draw a line of best fit.", "Estimate the score of a student who revised for 3.5 hours."], m: 6, a: "(b) Positive (d) About 56 (accept 52 to 60)", asvg: SG.sg(OR, REV, { line: [1, 36, 6, 76] }, "The eight points plotted, with a line of best fit from (1, 36) to (6, 76).") }
  ] },
  { name: "Section B – Interpreting scatter graphs", qs: [
    { q: "The scatter graph shows the ages and values of some cars.", svg: SG.sg(OC, CARS, {}, "Scatter graph of age against value. Most points go down from (1, 14) to (8, 4), with one point at (6, 13)."), parts: ["What type of correlation does the graph show?", "One car does not fit the pattern. Write down its age and value.", "How many cars are worth more than £10 000?", "Draw a line of best fit. Use it to estimate the value of a 5-year-old car.", "Explain why the graph should not be used to estimate the value of a 15-year-old car."], m: 7, a: "(a) Negative (b) 6 years, £13 000 (c) 5 (d) About £8000 (accept £7000 to £9000) (e) 15 years is far outside the data, so the pattern may not carry on", asvg: SG.sg(OC, CARS, { line: [0, 15.5, 8, 3.5], ring: [[6, 13]] }, "The car scatter graph with the outlier at (6, 13) circled and a line of best fit from (0, 15.5) to (8, 3.5).") },
    { q: "The scatter graph shows temperature and ice cream sales, with a line of best fit. Work out the equation of the line of best fit.", svg: SG.sg(OI, ICE, { line: [0, 20, 30, 170] }, "Scatter graph of temperature against ice creams sold, with a line of best fit from (0, 20) to (30, 170)."), m: 2, a: "y = 5x + 20", w: ["It crosses the y-axis at 20", "Gradient: ~150 ÷ 30 = 5~"] },
    { q: "Spot the mistake. Ben writes:", lines: ["A line of best fit must always go through the origin"], after: "Explain Ben's mistake.", m: 1, a: "It should follow the trend of the points with about the same number on each side. It does not have to go through (0, 0)" }
  ] }
], [
  { q: "A scatter graph shows strong positive correlation between ice cream sales and sunburn cases. Sam says that eating ice cream causes sunburn. Explain why Sam is wrong.", m: 2, a: "Correlation does not prove one thing causes the other: hot, sunny weather causes both" },
  { q: "Would each set of data suit a scatter graph? Give a reason each time.", parts: ["The prices of houses and the number of rooms they have", "The heights of the students in a class", "People's favourite animals and their ages"], m: 3, a: "(a) Yes: two sets of numbers that may be related (b) No: only one variable (c) No: favourite animal is not a number" },
  { q: "A line of best fit has the equation ~y = 2x + 10~. The data goes from x = 0 to x = 20.", parts: ["Use the equation to estimate y when x = 30.", "Explain why this estimate may not be reliable."], m: 2, a: "(a) 70 (b) x = 30 is outside the data" },
  { q: "Explain why a straight line of best fit is not suitable for this scatter graph.", svg: SG.sg({ x: [0, 10, 2], y: [0, 26, 5], ux: 26, uy: 7, xt: "x", yt: "y" }, [[0, 25], [1, 16], [2, 9.5], [3, 4.5], [4, 1.5], [5, 0.5], [6, 1.5], [7, 4], [8, 9], [9, 16], [10, 24]], {}, "Points that go down and then back up in a U shape."), m: 1, a: "The points follow a curve, not a straight line" }
]);

// ---------- Collecting and presenting data: U322, U571, U520, U717 ----------
TESTS["y9-collecting-data"] = S("Collecting and Presenting Data", [
  { name: "Section A – Types of data", qs: [
    { q: "Write qualitative, discrete or continuous for each type of data.", parts: ["The number of pets a person has", "Favourite colour", "Height", "Shoe size", "The time taken to run 100 m"], m: 5, a: "(a) Discrete (b) Qualitative (c) Continuous (d) Discrete (e) Continuous" },
    { q: "Ella says that age is discrete data because we give it in whole years. Explain why age is really continuous.", m: 1, a: "Age goes on increasing all the time; we only round it down to whole years" },
    { q: "Write primary or secondary for each.", parts: ["Zara uses a website to find rainfall figures.", "Tom counts the cars that pass the school."], m: 2, a: "(a) Secondary (b) Primary" }
  ] },
  { name: "Section B – Choosing a diagram", qs: [
    { q: "Choose the most suitable diagram for each set of data: bar chart, line graph, scatter graph or stem-and-leaf diagram.", parts: ["The favourite fruits of 30 students", "The temperature every hour for one day", "The heights and arm spans of 20 people", "The test marks of 25 students, keeping every mark"], m: 4, a: "(a) Bar chart (b) Line graph (c) Scatter graph (d) Stem-and-leaf diagram" }
  ] },
  { name: "Section C – Drawing conclusions", qs: [
    { q: "The pie chart shows how 180 students travel to school.", svg: CD.pie(["Walk", "Bus", "Car", "Cycle"], [120, 90, 100, 50], { ang: true, label: "Pie chart: walk 120°, bus 90°, car 100°, cycle 50°." }), parts: ["What fraction of the students walk?", "How many students come by bus?", "Which way of travelling is the mode?"], m: 3, a: "(a) {1/3} (b) 45 (c) Walk", w: ["(a) ~{120/360}~", "(b) ~{90/360} × 180~"] },
    { q: "The line graph shows the sales of two shops over six months.", svg: CD.lines({ xs: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"], series: [{ name: "Shop A", vals: [12, 15, 14, 18, 20, 22] }, { name: "Shop B", vals: [16, 10, 19, 12, 21, 14], dash: "6 4", lab: [8, 8] }], ymin: 0, ymax: 25, ystep: 5, yt: "Sales (£1000s)", xt: "Month", label: "Line graph. Shop A: 12, 15, 14, 18, 20, 22. Shop B (dashed): 16, 10, 19, 12, 21, 14." }), parts: ["Work out the range of the sales for each shop.", "Which shop had more consistent sales? Explain."], m: 3, a: "(a) A: £10 000, B: £11 000 (b) Shop A, its range is smaller", w: ["(a) A: ~22 − 12~, B: ~21 − 10~"] },
    { q: "The dual bar chart shows the number of pets owned by students in two classes. Compare the modes.", svg: CD.bars({ cats: ["0", "1", "2", "3", "4"], series: [[3, 8, 6, 2, 1], [5, 4, 7, 3, 1]], names: ["Class A", "Class B"], ymax: 8, ystep: 2, xt: "Number of pets", label: "Dual bar chart. Class A: 3, 8, 6, 2, 1. Class B: 5, 4, 7, 3, 1 for 0 to 4 pets." }), m: 2, a: "The mode for class A is 1 pet and for class B is 2 pets, so the mode is higher for class B" },
    { q: "The back-to-back stem-and-leaf diagram shows the scores of two teams. Compare the medians.", svg: CD.stemLeaf({ stems: [1, 2, 3, 4, 5], left: [[2, 5], [1, 3, 4, 8], [0, 3, 5], [1, 6], []], right: [[8], [5, 7], [2, 4, 6, 8], [0, 2, 5], [1]], names: ["Team A", "Team B"], key: "Key: 4 | 2 | 1 means 24 for Team A and 21 for Team B", label: "Back-to-back stem-and-leaf diagram. Team A: 12, 15, 21, 23, 24, 28, 30, 33, 35, 41, 46. Team B: 18, 25, 27, 32, 34, 36, 38, 40, 42, 45, 51." }), m: 3, a: "Team A median 28, Team B median 36, so Team B's scores were higher on average", w: ["Each team has 11 scores, so the median is the 6th"] }
  ] },
  { name: "Section D – Averages", qs: [
    { q: "Can you work out the mean of people's favourite colours? Which average should you use?", m: 1, a: "No: colours are not numbers. Use the mode" },
    { q: "The mean of five numbers is 12. Four of the numbers are 10, 15, 9 and 14. Work out the fifth number.", m: 2, a: "12", w: ["Total: ~5 × 12 = 60~", "~60 − 48~"] },
    { q: "Class A has 20 students with a mean score of 64. Class B has 30 students with a mean score of 74. Work out the mean score of all 50 students.", m: 2, a: "70", w: ["~20 × 64 = 1280~ and ~30 × 74 = 2220~", "~3500 ÷ 50~"] },
    { q: "Here are some data.", line: "4     5     5     6     7     45", parts: ["Work out the mean and the median.", "Which average represents the data better? Explain."], m: 3, a: "(a) Mean 12, median 5.5 (b) The median, because the outlier 45 makes the mean too big" },
    { q: "Spot the mistake. Lily is finding the mean of 2, 4, 6 and 0. She writes:", lines: ["2 + 4 + 6 = 12, and 12 ÷ 3 = 4"], after: "Explain Lily's mistake, then write the correct answer.", m: 2, a: "3", w: ["The 0 is still a value, so there are 4 numbers", "~12 ÷ 4~"] }
  ] }
], [
  { q: "Consider this statement: \"Students at our school travel further to get to school than the national average.\" Describe the data you would collect to test it. Say whether each set of data is primary or secondary, and qualitative, discrete or continuous.", m: 3, a: "e.g. Ask a sample of students how far they travel (primary, continuous). Find the national average distance from a government website (secondary, continuous)." },
  { q: "Eric asks people at the beach: \"What method of transport did you use to get here today?\"", parts: ["Is his data qualitative, discrete or continuous?", "Is his data primary or secondary?", "Should he show his results on a bar chart or a line graph? Explain."], m: 3, a: "(a) Qualitative (b) Primary (c) A bar chart: a line graph is for data that changes over time" },
  { q: "The mean of 8 numbers is 15. One number is removed and the mean of the rest is 14. Which number was removed?", m: 2, a: "22", w: ["~8 × 15 = 120~", "~7 × 14 = 98~", "~120 − 98~"] }
]);

// ---------- Grouped data: U312, U877, U840 ----------
const APPLES = [["80 < m ≤ 100", 6], ["100 < m ≤ 120", 15], ["120 < m ≤ 140", 10], ["140 < m ≤ 160", 7], ["160 < m ≤ 180", 2]];
const OH = { x: [140, 180, 10], y: [0, 14, 2], ux: 8, uy: 14, xt: "Height, h (cm)", yt: "Frequency" };
const OT = { x: [0, 50, 10], y: [0, 16, 2], ux: 7, uy: 12, xt: "Time, t (minutes)", yt: "Frequency" };
const TP = [[5, 3], [15, 8], [25, 14], [35, 10], [45, 5]];
TESTS["y9-grouped-data"] = S("Grouped Data", [
  { name: "Section A – Grouped frequency tables", qs: [
    { q: "The table shows the masses of 40 apples.", svg: GD.vt(["Mass, m (g)", "Frequency"], APPLES, "Masses of 40 apples: 80 to 100 g: 6, 100 to 120 g: 15, 120 to 140 g: 10, 140 to 160 g: 7, 160 to 180 g: 2."), parts: ["How many apples have a mass between 120 g and 140 g?", "How many apples have a mass of more than 140 g?", "What fraction of the apples are in the class ~100 < m ≤ 120~?", "What percentage of the apples have a mass between 100 g and 140 g?", "Write down the modal class.", "Which class contains the median?", "Work out an estimate of the mean mass."], m: 9, a: "(a) 10 (b) 9 (c) {3/8} (d) 62.5% (e) 100 < m ≤ 120 (f) 100 < m ≤ 120 (g) 122 g", w: ["(d) ~{25/40} × 100~", "(f) The median is the 20.5th apple; ~6 + 15 = 21~", "(g) Midpoints 90, 110, 130, 150, 170", "~540 + 1650 + 1300 + 1050 + 340 = 4880~", "~4880 ÷ 40~"] },
    { q: "The table shows how long 20 people waited for a bus. Work out an estimate of the mean waiting time.", svg: GD.ht(["Time, t (minutes)", "Frequency"], [["0 < t ≤ 10", 4], ["10 < t ≤ 20", 0], ["20 < t ≤ 30", 9], ["30 < t ≤ 40", 7]], "Waiting times: 0 to 10 minutes: 4, 10 to 20: 0, 20 to 30: 9, 30 to 40: 7."), m: 3, a: "24.5 minutes", w: ["Midpoints 5, 15, 25, 35", "~20 + 0 + 225 + 245 = 490~", "~490 ÷ 20~"] }
  ] },
  { name: "Section B – Frequency polygons", qs: [
    { q: "The table shows the heights of 30 students. Draw a frequency polygon.", svg: GD.vt(["Height, h (cm)", "Frequency"], [["140 < h ≤ 150", 5], ["150 < h ≤ 160", 9], ["160 < h ≤ 170", 12], ["170 < h ≤ 180", 4]], "Heights: 140 to 150 cm: 5, 150 to 160: 9, 160 to 170: 12, 170 to 180: 4.") + GD.fp(OH, [], "Blank axes: height 140 to 180 cm, frequency 0 to 14."), m: 3, a: "Points at (145, 5), (155, 9), (165, 12), (175, 4) joined with straight lines", asvg: GD.one(OH, [[145, 5], [155, 9], [165, 12], [175, 4]], "Frequency polygon through (145, 5), (155, 9), (165, 12) and (175, 4).") },
    { q: "The frequency polygon shows how long some students spent on homework.", svg: GD.one(OT, TP, "Frequency polygon through (5, 3), (15, 8), (25, 14), (35, 10) and (45, 5)."), parts: ["Write down the modal class.", "How many students are there altogether?", "How many students spent more than 30 minutes?", "Work out an estimate of the mean time."], m: 6, a: "(a) 20 < t ≤ 30 (b) 40 (c) 15 (d) 26.5 minutes", w: ["Each point is at the midpoint of a class", "(d) ~15 + 120 + 350 + 350 + 225 = 1060~", "~1060 ÷ 40~"] },
    { q: "Spot the mistake. Sam is estimating the mean from a grouped frequency table with five classes. Sam writes:", lines: ["Mean = total of the frequencies ÷ 5"], after: "Explain Sam's mistake.", m: 2, a: "Multiply each midpoint by its frequency, add these, then divide by the total frequency" }
  ] }
], [
  { q: "The table shows the masses of some dogs.", svg: GD.vt(["Mass, m (kg)", "Frequency"], [["0 < m ≤ 10", 4], ["10 < m ≤ 20", 9], ["20 < m ≤ 30", 12], ["30 < m ≤ 40", 5]], "Dog masses: 0 to 10 kg: 4, 10 to 20: 9, 20 to 30: 12, 30 to 40: 5."), parts: ["What is the smallest number of dogs that could have a mass of more than 27 kg?", "What is the greatest number?"], m: 2, a: "(a) 5 (b) 17", w: ["The 12 dogs in 20 to 30 kg could all be under 27 kg, or all over"] },
  { q: "A crate holds pears: 5 between 80 g and 100 g, 9 between 100 g and 120 g, 8 between 120 g and 140 g, and 3 between 140 g and 160 g. A pear is picked at random. Find the probability that its mass is more than 120 g.", m: 2, a: "{11/25}", w: ["~8 + 3 = 11~ out of 25"] },
  { q: "The table shows some data. The estimated mean is 17. Work out x.", svg: GD.ht(["Value", "Frequency"], [["0 < v ≤ 10", 3], ["10 < v ≤ 20", "x"], ["20 < v ≤ 30", 5]], "Values: 0 to 10: 3, 10 to 20: x, 20 to 30: 5."), m: 3, a: "x = 2", w: ["~{15 + 15x + 125/8 + x} = 17~", "~140 + 15x = 136 + 17x~"] },
  { q: "Explain why the mean worked out from a grouped frequency table is only an estimate.", m: 1, a: "We do not know the exact values, so we use the midpoint of each class" }
]);

// ---------- Column vectors: U632, U903, U564, U660 ----------
TESTS["y9-column-vectors"] = S("Column Vectors", [
  { name: "Section A – Writing and drawing vectors", qs: [
    { q: "Write each vector as a column vector.", svg: V9.vg(14, 6, [[1, 1, 3, 4, "a"], [6, 5, 4, -3, "b"], [13, 1, -3, 2, "c", { side: -1 }]], "Vector a goes 3 right and 4 up. Vector b goes 4 right and 3 down. Vector c goes 3 left and 2 up."), m: 3, a: "a = {{3,4}}, b = {{4,−3}}, c = {{−3,2}}" },
    { q: "On the grid, draw the vectors ~{{2,−3}}~ from P and ~{{−4,1}}~ from Q.", svg: V9.vg(14, 6, [], "An empty grid with points P and Q.", { dots: [[2, 5, "P"], [11, 2, "Q"]] }), m: 2, a: "See the grid", asvg: V9.vg(14, 6, [[2, 5, 2, -3], [11, 2, -4, 1]], "The vector 2 right 3 down from P, and 4 left 1 up from Q.", { dots: [[2, 5, "P"], [11, 2, "Q"]] }) },
    { q: "Write as column vectors.", parts: ["5 squares to the right", "3 squares down"], m: 2, a: "(a) {{5,0}} (b) {{0,−3}}" },
    { q: "Write down the column vectors ~[[AB]]~ and ~[[BA]]~.", svg: V9.vg(7, 5, [], "Point A at (1, 1) and point B at (5, 4).", { dots: [[1, 1, "A"], [5, 4, "B", 0, -14]] }), m: 2, a: "[[AB]] = {{4,3}}, [[BA]] = {{−4,−3}}" }
  ] },
  { name: "Section B – Calculating with vectors", qs: [
    { q: "~a = {{3,−1}}~, ~b = {{−2,5}}~ and ~c = {{4,2}}~. Work out", parts: ["~a + b~", "~b − c~", "~3a~", "~−2b~", "~{1/2}c~", "~2a + c~", "~3b − 2c~"], cols: 4, m: 7, a: "(a) {{1,4}} (b) {{−6,3}} (c) {{9,−3}} (d) {{4,−10}} (e) {{2,1}} (f) {{10,0}} (g) {{−14,11}}", w: ["(g) ~{{−6,15}} − {{8,4}}~"] },
    { q: "Spot the mistake. Raj writes:", lines: ["{{4,3}} − {{6,−2}} = {{−2,1}}"], after: "Explain Raj's mistake, then write the correct answer.", m: 2, a: "{{−2,5}}", w: ["~3 − (−2) = 3 + 2 = 5~"] }
  ] },
  { name: "Section C – Parallel vectors", qs: [
    { q: "Which of these vectors are parallel to ~{{2,−3}}~?", line: "{{4,−6}}     {{−2,3}}     {{6,9}}     {{−8,12}}     {{3,−2}}", m: 2, a: "{{4,−6}}, {{−2,3}} and {{−8,12}}", w: ["Each is a multiple of {{2,−3}}: 2, −1 and −4"] },
    { q: "~p = {{1,2}}~.", parts: ["~[[AB]] = 3p~. Write ~[[AB]]~ as a column vector.", "~[[CD]]~ is parallel to p, twice as long and in the opposite direction. Write ~[[CD]]~ in terms of p and as a column vector."], m: 3, a: "(a) {{3,6}} (b) −2p = {{−2,−4}}" },
    { q: "Which of these are parallel to ~a + 2b~?", line: "2a + 4b     3a + 6b     2a + b     −a − 2b", m: 2, a: "2a + 4b, 3a + 6b and −a − 2b" }
  ] }
], [
  { q: "C is the point (5, 4) and D is the point (3, −6). Write ~[[CD]]~ and ~[[DC]]~ as column vectors.", m: 2, a: "[[CD]] = {{−2,−10}}, [[DC]] = {{2,10}}" },
  { q: "~{{x,6}}~ is parallel to ~{{2,3}}~. Work out x.", m: 1, a: "4", w: ["~6 = 2 × 3~, so ~x = 2 × 2~"] },
  { q: "One side of a square is the vector ~{{3,1}}~. Going round the square anticlockwise, write the other three sides as column vectors. Then work out the area of the square.", m: 3, a: "{{−1,3}}, {{−3,−1}}, {{1,−3}}; area 10 square units", w: ["Each side turns 90° anticlockwise", "Side length ~√(3² + 1²) = √10~"] },
  { q: "~a = {{4,−3}}~ and ~2a − 3b = {{11,−12}}~. Work out b.", m: 3, a: "{{−1,2}}", w: ["~2a = {{8,−6}}~", "~−3b = {{3,−6}}~"] }
]);
})();
