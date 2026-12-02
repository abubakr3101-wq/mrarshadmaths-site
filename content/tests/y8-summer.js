// Year 8 Summer: end of topic tests. Each test covers every Sparx learning point for every code in the lesson,
// with our own numbers, then a Stretch and challenge box built from the Sparx "deepen" ideas.
// Shapes are drawn to match their labels. Style guide: docs/worksheet-style.md
window.TESTS = window.TESTS || {};
(() => {
const TESTS = window.TESTS;
const { G, blank } = window.Y8LG;
const { TG, plain, FLAG, flagAt, rot90, mirX } = window.Y8T;
const { angPoly, quad, quadR, triLine, triPoint, triVert, quadLine, par, para, trap, kite, regPts } = window.Y8AN;
const { pie: pie0, equalPie, lineG, stemLeaf, blankCircle, bars } = window.Y8ST;
const pie = (...a) => pie0(...a).replace('class="dg"', 'class="dg big"');
const { nl, blank: nlBlank } = window.Y8IN;
const { dots } = window.Y8RD;
const { rectDim } = window.D;
const intro = "Answer every question. Show your working. The marks for each question are in brackets.";
const ansNote = "Marks are in brackets. Check each question you got wrong against the worksheet for that topic.";
const S = (title, sections, ext) => ({ title: title + " – End of Topic Test", intro, ansNote, sections, ext: { name: "Stretch and challenge", prefix: "S", qs: ext } });
const dk = s => s.replace(/rgba\(29,78,216,0\.(28|10)\)/g, m => m.endsWith("0.10)") ? "#eeeeee" : "#bdbdbd");
const tab = (rows, label, cw) => dk(window.Y7C.tab(rows, label, cw));

// ---------- Plotting graphs and finding equations: M797, M932, M544 ----------
const TV = [60, 52, 52, 52, 52, 52];
TESTS["y8-linear-graphs-y8"] = S("Plotting Graphs and Finding Equations", [
  { name: "Section A – Horizontal and vertical lines", qs: [
    { q: "Write down the equation of each line A, B, C and D.", svg: G([[null, 3, "A"], [0, -2, "B", -4.6], [null, -4, "C"], [0, 4, "D", 0.6]], { label: "Grid with four lines. A is vertical through x = 3. B is horizontal through y = −2. C is vertical through x = −4. D is horizontal through y = 4." }), m: 4, a: "A: x = 3   B: y = −2   C: x = −4   D: y = 4", w: ["Every point on A has x-coordinate 3", "Every point on B has y-coordinate −2"] },
    { q: "Write down the coordinates of the point where the lines ~x = 5~ and ~y = −3~ cross.", m: 1, a: "(5, −3)" },
    { q: "On the grid, draw and label the lines ~x = −3~ and ~y = 1~.", svg: blank(), m: 2, a: "See the diagram", asvg: G([[null, -3, "x = −3"], [0, 1, "y = 1", 1.6]], { label: "Grid showing the vertical line x = −3 and the horizontal line y = 1." }) }
  ] },
  { name: "Section B – Plotting straight lines", qs: [
    { q: "Write down the equation of each line P and Q.", svg: G([[1, 0, "P", 3.6], [-1, 0, "Q", 3.6]], { label: "Grid with two lines through the origin. P goes up from left to right through (1, 1). Q goes down from left to right through (1, −1)." }), m: 2, a: "P: y = x   Q: y = −x" },
    { q: "Complete the table of values for ~y = 3x − 2~.", svg: tab([["x", "−1", "0", "1", "2", "3"], ["y", "", "", "", "", ""]], "Table of values for y = 3x − 2 with x from −1 to 3 and the y row empty.", TV), m: 2, a: "−5, −2, 1, 4, 7", w: ["~x = −1: 3 × (−1) − 2 = −5~", "~x = 3: 3 × 3 − 2 = 7~"] },
    { q: "On the grid, draw the graph of ~y = 3x − 2~ for x from −1 to 3.", svg: blank({ x0: -2, x1: 4, y0: -6, y1: 8 }), m: 2, a: "A straight line through (−1, −5), (0, −2), (1, 1), (2, 4) and (3, 7)", asvg: G([[3, -2, "y = 3x − 2", 2.4]], { x0: -2, x1: 4, y0: -6, y1: 8, pts: [[-1, -5], [0, -2], [1, 1], [2, 4], [3, 7]], label: "The line y = 3x − 2 through (−1, −5), (0, −2), (1, 1), (2, 4) and (3, 7)." }) },
    { q: "On the grid, draw the graphs of ~y = 2x~ and ~x + y = 5~.", svg: blank({ x0: -1, x1: 6, y0: -1, y1: 7 }), m: 4, a: "y = 2x through (0, 0), (1, 2), (2, 4), (3, 6). x + y = 5 through (0, 5), (1, 4), (5, 0)", asvg: G([[2, 0, "y = 2x", 3.2], [-1, 5, "x + y = 5", 4.6]], { x0: -1, x1: 6, y0: -1, y1: 7, label: "The lines y = 2x and x + y = 5." }), w: ["~x + y = 5~: when ~x = 0, y = 5~; when ~y = 0, x = 5~"] },
    { q: "Which of these points lie on the line ~y = 2x + 1~?", line: "(3, 7)   (−1, −1)   (2, 4)   (0, 1)", m: 2, a: "(3, 7), (−1, −1) and (0, 1)", w: ["~2 × 3 + 1 = 7~ ✓", "~2 × (−1) + 1 = −1~ ✓", "~2 × 2 + 1 = 5~, not 4 ✗", "~2 × 0 + 1 = 1~ ✓"] }
  ] },
  { name: "Section C – Finding equations", qs: [
    { q: "Work out the equation of each line A and B.", svg: G([[1, 2, "A", -4], [3, 0, "B", 1]], { u: 30, label: "Grid with two lines. A crosses the y-axis at 2 and goes up 1 for every 1 across. B goes through the origin and goes up 3 for every 1 across." }), m: 4, a: "A: y = x + 2   B: y = 3x", w: ["A: crosses the y-axis at 2, up 1 for every 1 across", "B: through (0, 0), up 3 for every 1 across"] },
    { q: "Work out the equation of each line C and D.", svg: G([[-2, 4, "C", 3], [2, -3, "D", 3.4]], { u: 30, label: "Grid with two lines. C crosses the y-axis at 4 and goes down 2 for every 1 across. D crosses the y-axis at −3 and goes up 2 for every 1 across." }), m: 4, a: "C: y = −2x + 4   D: y = 2x − 3", w: ["C: crosses the y-axis at 4, down 2 for every 1 across, so m = −2", "D: crosses the y-axis at −3, up 2 for every 1 across, so m = 2"] },
    { q: "Spot the mistake. A line crosses the y-axis at −3 and goes up 2 for every 1 across. Sam writes:", lines: ["y = −3x + 2"], after: "Explain Sam's mistake, then write the correct answer.", m: 2, a: "y = 2x − 3", w: ["He swapped the gradient and the y-intercept", "The gradient (2) multiplies x; the y-intercept (−3) is added on"] }
  ] }
], [
  { q: "Which of these lines cross the line ~y = 3~?", line: "y = x   y = −x   y = 2   y = −3   x = 2   x = −5", m: 2, a: "y = x, y = −x, x = 2 and x = −5", w: ["y = 2 and y = −3 are horizontal, so they are parallel to y = 3 and never meet it"] },
  { q: "Three sides of a square lie on the lines ~y = 3~, ~y = 7~ and ~x = 8~. What two lines could the fourth side lie on?", m: 2, a: "x = 4 or x = 12", w: ["The square's sides are ~7 − 3 = 4~ long", "~8 − 4 = 4~ or ~8 + 4 = 12~"] },
  { q: "Work out the area of the triangle enclosed by the lines ~x = 6~, ~y = 1~ and ~y = x~.", m: 3, a: "12.5 square units", w: ["Corners: (1, 1), (6, 1) and (6, 6)", "Base 5, height 5", "~{1/2} × 5 × 5 = 12.5~"] },
  { q: "Complete the table of values for ~2x − y = 6~.", svg: tab([["x", "−1", "0", "1", "2", "3"], ["y", "", "", "", "", ""]], "Table of values for 2x − y = 6 with x from −1 to 3 and the y row empty.", TV), m: 2, a: "−8, −6, −4, −2, 0", w: ["Rearrange: ~y = 2x − 6~"] },
  { q: "Line F has equation ~y = −4x + 1~. Line G is parallel to F and crosses the y-axis at (0, 5). Write down the equation of line G.", m: 1, a: "y = −4x + 5", w: ["Parallel lines have the same gradient"] },
  { q: "Which of these points lie on the line ~y = 1 − 2x~?", line: "(−3, 7)   (2, −3)   (4, 9)   (−1, −1)", m: 2, a: "(−3, 7) and (2, −3)", w: ["~1 − 2 × (−3) = 7~ ✓", "~1 − 2 × 2 = −3~ ✓", "~1 − 2 × 4 = −7~ ✗", "~1 − 2 × (−1) = 3~ ✗"] }
]);

// ---------- Transforming shapes: M139, M290 ----------
const mirY = (pts, y) => pts.map(p => [p[0], 2 * y - p[1]]);
const RQ = [[3, 1], [6, 1], [6, 2], [4, 2], [4, 4], [3, 4]];
TESTS["y8-transformations-y8"] = S("Transforming Shapes", [
  { name: "Section A – Translation", qs: [
    { q: "Which of A, B and C is a translation of shape S?", svg: plain(16, 6, [{ p: flagAt(1, 1.5), l: "S" }, { p: rot90(FLAG, 5, 4.5), l: "A", f2: true }, { p: mirX(flagAt(9, 1.5), 10), l: "B", f2: true }, { p: flagAt(13, 2), l: "C", f2: true }], [], "Shape S and three images. A has been rotated, B has been reflected and C faces the same way as S."), m: 1, a: "C", w: ["A has been rotated", "B has been reflected"] },
    { q: "Describe the translation that maps triangle P onto triangle Q.", svg: TG({ x0: -1, x1: 9, y0: -1, y1: 7 }, [{ p: [[1, 4], [3, 4], [1, 6]], l: "P", at: [1.6, 4.6] }, { p: [[5, 2], [7, 2], [5, 4]], l: "Q", f2: true, at: [5.6, 2.6] }], [], "Triangle P with corners (1, 4), (3, 4) and (1, 6). Triangle Q with corners (5, 2), (7, 2) and (5, 4)."), m: 2, a: "4 squares right and 2 squares down", w: ["Follow one corner: (1, 4) to (5, 2)"] },
    { q: "Translate triangle T 3 squares left and 4 squares up. Label the image U.", svg: TG({ x0: -5, x1: 5, y0: -4, y1: 5 }, [{ p: [[1, -3], [3, -3], [1, 0]], l: "T", at: [1.6, -2.2] }], [], "Triangle T with corners (1, −3), (3, −3) and (1, 0)."), m: 2, a: "U has corners (−2, 1), (0, 1) and (−2, 4)", asvg: TG({ x0: -5, x1: 5, y0: -4, y1: 5 }, [{ p: [[1, -3], [3, -3], [1, 0]], l: "T", at: [1.6, -2.2] }, { p: [[-2, 1], [0, 1], [-2, 4]], l: "U", f2: true, at: [-1.4, 1.8] }], [], "Triangle T and its image U, 3 left and 4 up.") },
    { q: "Describe the translation that maps square P onto square Q.", svg: TG({ x0: -1, x1: 7, y0: -1, y1: 7 }, [{ p: [[1, 1], [4, 1], [4, 4], [1, 4]], l: "P", at: [1.6, 1.6] }, { p: [[2, 3], [5, 3], [5, 6], [2, 6]], l: "Q", f2: true, at: [4.4, 5.4] }], [], "Square P from (1, 1) to (4, 4) and square Q from (2, 3) to (5, 6). They overlap."), m: 2, a: "1 square right and 2 squares up", w: ["Follow one corner: (1, 1) to (2, 3)", "Overlapping does not matter"] },
    { q: "Shape B is the image of shape A after a translation 2 squares right and 3 squares down. Draw shape A.", svg: TG({ x0: -2, x1: 6, y0: -4, y1: 4 }, [{ p: [[2, -3], [5, -3], [4, -1], [2, -1]], l: "B", f2: true, at: [3, -2.2] }], [], "Shape B with corners (2, −3), (5, −3), (4, −1) and (2, −1)."), m: 2, a: "A has corners (0, 0), (3, 0), (2, 2) and (0, 2)", w: ["Work backwards: 2 squares left and 3 squares up"], asvg: TG({ x0: -2, x1: 6, y0: -4, y1: 4 }, [{ p: [[0, 0], [3, 0], [2, 2], [0, 2]], l: "A", at: [1, 0.8] }, { p: [[2, -3], [5, -3], [4, -1], [2, -1]], l: "B", f2: true, at: [3, -2.2] }], [], "Shape A and its image B.") },
    { q: "Spot the mistake. The point (2, 5) is translated 3 squares left and 4 squares down. Kai writes:", lines: ["The image is (5, 1)"], after: "Explain Kai's mistake, then write the correct answer.", m: 2, a: "(−1, 1)", w: ["Left makes the x-coordinate smaller: ~2 − 3 = −1~", "Kai added 3 instead of taking it away"] }
  ] },
  { name: "Section B – Reflection", qs: [
    { q: "Which of A, B and C is a reflection of shape S?", svg: plain(16, 6, [{ p: flagAt(1, 1.5), l: "S" }, { p: flagAt(5, 2), l: "A", f2: true }, { p: rot90(FLAG, 9, 4.5), l: "B", f2: true }, { p: mirX(flagAt(13, 1.5), 14), l: "C", f2: true }], [], "Shape S and three images. A faces the same way as S, B has been rotated and C has been reflected."), m: 1, a: "C", w: ["A is a translation", "B has been rotated"] },
    { q: "Reflect shape R in the mirror line.", svg: plain(12, 6, [{ p: flagAt(2, 1), l: "R" }], [[6, 0, 6, 6]], "Shape R on a squared grid, to the left of a vertical dashed mirror line. R is 2 squares from the line."), m: 2, a: "See the diagram", asvg: plain(12, 6, [{ p: flagAt(2, 1), l: "R" }, { p: mirX(flagAt(2, 1), 6), f2: true }], [[6, 0, 6, 6]], "Shape R and its reflection, the same distance on the other side of the mirror line.") },
    { q: "Shape B is a reflection of shape A. Draw the mirror line.", svg: plain(10, 10, [{ p: flagAt(3, 1), l: "A", at: [5.6, 2.5] }, { p: mirY(flagAt(3, 1), 5), l: "B", f2: true, at: [5.6, 7.5] }], [], "Shape A above shape B. B is A reflected upside down."), m: 1, a: "A horizontal line halfway between them", asvg: plain(10, 10, [{ p: flagAt(3, 1), l: "A", at: [5.6, 2.5] }, { p: mirY(flagAt(3, 1), 5), l: "B", f2: true, at: [5.6, 7.5] }], [[0, 5, 10, 5]], "Shapes A and B with the horizontal mirror line halfway between them.") },
    { q: "Reflect triangle T in the y-axis. Label the image A. Then reflect triangle T in the x-axis. Label the image B.", svg: TG({ x0: -5, x1: 5, y0: -5, y1: 5, u: 22 }, [{ p: [[1, 1], [4, 1], [1, 3]], l: "T", at: [1.8, 1.6] }], [], "Triangle T with corners (1, 1), (4, 1) and (1, 3)."), m: 4, a: "A: (−1, 1), (−4, 1), (−1, 3)   B: (1, −1), (4, −1), (1, −3)", asvg: TG({ x0: -5, x1: 5, y0: -5, y1: 5, u: 22 }, [{ p: [[1, 1], [4, 1], [1, 3]], l: "T", at: [1.8, 1.6] }, { p: [[-1, 1], [-4, 1], [-1, 3]], l: "A", f2: true, at: [-1.8, 1.6] }, { p: [[1, -1], [4, -1], [1, -3]], l: "B", f2: true, at: [1.8, -1.6] }], [], "Triangle T with its reflections A in the y-axis and B in the x-axis.") },
    { q: "Reflect shape S in the line ~x = 2~.", svg: TG({ x0: -3, x1: 7, y0: -1, y1: 5 }, [{ p: [[-2, 1], [0, 1], [0, 3], [-1, 3]], l: "S", at: [-0.8, 1.8] }], [], "Shape S with corners (−2, 1), (0, 1), (0, 3) and (−1, 3)."), m: 2, a: "Image corners (6, 1), (4, 1), (4, 3) and (5, 3)", w: ["Draw the line x = 2 first", "Each corner is the same distance on the other side"], asvg: TG({ x0: -3, x1: 7, y0: -1, y1: 5 }, [{ p: [[-2, 1], [0, 1], [0, 3], [-1, 3]], l: "S", at: [-0.8, 1.8] }, { p: [[6, 1], [4, 1], [4, 3], [5, 3]], f2: true }], [{ x: 2, lab: "x = 2" }], "Shape S and its reflection in the line x = 2.") },
    { q: "Describe fully the single transformation that maps", svg: TG({ x0: -5, x1: 5, y0: -4, y1: 6 }, [{ p: [[1, 3], [4, 3], [1, 5]], l: "A", at: [1.8, 3.6] }, { p: [[-1, 3], [-4, 3], [-1, 5]], l: "B", f2: true, at: [-1.8, 3.6] }, { p: [[1, -1], [4, -1], [1, -3]], l: "C", f2: true, at: [1.8, -1.6] }], [], "Triangle A with corners (1, 3), (4, 3) and (1, 5). Triangle B with corners (−1, 3), (−4, 3) and (−1, 5). Triangle C with corners (1, −1), (4, −1) and (1, −3)."), parts: ["triangle A onto triangle B", "triangle A onto triangle C"], m: 4, a: "(a) Reflection in the y-axis (b) Reflection in the line y = 1", w: ["(b) The mirror line is halfway between y = 3 and y = −1"] },
    { q: "Spot the mistake. Ella reflects the point (3, 2) in the x-axis. She writes:", lines: ["The image is (−3, 2)"], after: "Explain Ella's mistake, then write the correct answer.", m: 2, a: "(3, −2)", w: ["Ella reflected in the y-axis instead", "Reflecting in the x-axis keeps x and changes the sign of y"] }
  ] }
], [
  { q: "Triangle A is translated 3 squares right and 4 squares up to give triangle B. Triangle B is translated 5 squares right and 6 squares down to give triangle C. Describe the single translation from A to C.", m: 2, a: "8 squares right and 2 squares down", w: ["~3 + 5 = 8~ right", "~4 up − 6 down = 2~ down"] },
  { q: "Point P (6, 2) is translated to P′ (1, 7). Describe the translation.", m: 1, a: "5 squares left and 5 squares up" },
  { q: "Shape F is translated 3 left and 5 down to give shape G. Shape F is translated 6 right and 1 up to give shape H. Describe the translation from G to H.", m: 2, a: "9 right and 6 up", w: ["G back to F: 3 right, 5 up", "Then F to H: 6 right, 1 up"] },
  { q: "Shape A is translated 5 squares right and 3 squares down to give shape B. Describe the translation from B to A.", m: 1, a: "5 squares left and 3 squares up" },
  { q: "Reflect shape X in the dashed line.", svg: plain(10, 6, [{ p: RQ, l: "X", at: [3.5, 4.6] }], [[5, 0, 5, 6]], "Shape X crosses a vertical dashed mirror line."), m: 2, a: "See the diagram", asvg: plain(10, 6, [{ p: RQ, l: "X", at: [3.5, 4.6] }, { p: mirX(RQ, 5), f2: true }], [[5, 0, 5, 6]], "Shape X and its reflection. The part already across the line is reflected back the other way."), w: ["Reflect every corner, including those on the other side of the line"] },
  { q: "Square A has corners (1, 1), (2, 1), (2, 2) and (1, 2). Dylan reflects A in the line ~x = 4~, then reflects the new square in the line ~x = 7~. Freya reflects A in ~x = 7~ first, then in ~x = 4~. Do they end up with their squares in the same place? Explain.", m: 3, a: "No. Dylan's square ends up between x = 7 and x = 8. Freya's ends up between x = −5 and x = −4", w: ["A is between x = 1 and x = 2", "Dylan: in ~x = 4~ it moves to between 6 and 7; then in ~x = 7~ to between 7 and 8", "Freya: in ~x = 7~ it moves to between 12 and 13; then in ~x = 4~ to between −5 and −4"] }
]);

// ---------- Finding unknown angles: M679, M319, M606, M393, M653 ----------
const PEN5 = regPts(5, 170, 118, 98, 54);
const NDA = "The diagrams are not drawn accurately.";
TESTS["y8-unknown-angles-y8"] = S("Finding Unknown Angles", [
  { name: "Section A – Angles in quadrilaterals", note: NDA, qs: [
    { q: "Work out the size of angle x.", svg: quad(["85°", "110°", "x", "70°"], "A quadrilateral with angles 85°, 110°, x and 70°."), m: 2, a: "95°", w: ["Angles in a quadrilateral add up to 360°", "~360 − 85 − 110 − 70 = 95~"] },
    { q: "Work out the size of angle x.", svg: quadR(["R", "75°", "x", "R"], "A quadrilateral with two right angles on the left, 75° at the bottom right and x at the top right."), m: 2, a: "105°", w: ["~360 − 90 − 90 − 75 = 105~"] },
    { q: "Work out the size of the reflex angle x.", svg: angPoly([[40, 190], [180, 150], [320, 190], [180, 20]], ["35°", "x", "35°", "79°"], "An arrowhead shape with angles 35°, 35° and 79°, and a reflex angle x pointing inwards.", { reflex: [1], fixed: true, W: 350, H: 216 }), m: 2, a: "211°", w: ["~360 − 35 − 35 − 79 = 211~"] }
  ] },
  { name: "Section B – Combining angle facts", note: NDA, qs: [
    { q: "Work out the size of angle x.", svg: triLine("62°", "x", "48°", "A triangle on a straight line. Its angles are 62° and 48°. The angle x is outside the triangle, on the straight line."), m: 2, a: "110°", w: ["Third angle of the triangle: ~180 − 62 − 48 = 70~", "Angles on a straight line: ~180 − 70 = 110~"] },
    { q: "Work out the size of angle x.", svg: triVert("x", "67°", "55°", "A triangle with base angles 67° and 55°. Its two sides carry on past the top corner, making an angle x that is vertically opposite the top angle."), m: 2, a: "58°", w: ["Top angle: ~180 − 67 − 55 = 58~", "Vertically opposite angles are equal"] },
    { q: "Work out the size of angle x.", svg: triPoint("50°", "60°", "x", "130°", "A triangle with angles 50° and 60° at the base. At the top corner a line goes up, making angles x and 130° outside the triangle."), m: 3, a: "160°", w: ["Top angle of the triangle: ~180 − 50 − 60 = 70~", "Angles around a point: ~360 − 70 − 130 = 160~"] },
    { q: "Work out the size of angle x.", svg: quadLine("88°", "x", "95°", "102°", "A quadrilateral on a straight line with angles 88°, 95° and 102°. Angle x is outside it, on the straight line."), m: 3, a: "105°", w: ["Fourth angle: ~360 − 88 − 95 − 102 = 75~", "~180 − 75 = 105~"] }
  ] },
  { name: "Section C – Parallel lines", note: NDA, qs: [
    { q: "Write down the letter of the angle that is", svg: par(["a", "b", "c", "d", "e", "f", "g", "h"], "Two parallel lines crossed by a third line, making eight angles a to h. Top crossing: a top left, b top right, c bottom left, d bottom right. Bottom crossing: e top left, f top right, g bottom left, h bottom right.", { letters: true }), parts: ["corresponding to angle a", "alternate to angle c", "vertically opposite angle f"], m: 3, a: "(a) e (b) f (c) g" },
    { q: "Work out the sizes of angles x and y. Give a reason for each.", svg: par(["", "68°", "", "", "", "x", "", "y"], "Two parallel lines crossed by a third line. At the top crossing the angle top right is 68°. At the bottom crossing x is top right and y is bottom right."), m: 4, a: "x = 68° (corresponding angles are equal), y = 112° (angles on a straight line add up to 180°)" },
    { q: "Work out the size of angle x. Give a reason.", svg: par(["", "", "", "127°", "", "x", "", ""], "Two parallel lines crossed by a third line. The angle below the top line on the right is 127°. The angle above the bottom line on the right is x."), m: 2, a: "53° (co-interior angles add up to 180°)", w: ["~180 − 127 = 53~"] }
  ] },
  { name: "Section D – Special quadrilaterals", note: NDA, qs: [
    { q: "This is a parallelogram. Work out x and y.", svg: para(["58°", "x", "y", ""], "A parallelogram with one angle 58°, the next angle x and the opposite angle y."), m: 2, a: "x = 122°, y = 58°", w: ["x: angles next to each other add up to 180°", "y: opposite angles are equal"] },
    { q: "This is a trapezium. Work out x and y.", svg: trap(["70°", "112°", "x", "y"], "A trapezium with parallel top and bottom. Bottom angles 70° and 112°. Top angles x and y."), m: 2, a: "x = 68°, y = 110°", w: ["~x = 180 − 112~", "~y = 180 − 70~"] },
    { q: "ABCD is a kite with AB = AD and CB = CD. Work out angle ABC.", svg: kite(["96°", "x", "48°", ""], "Kite ABCD with angle BAD 96° and angle BCD 48°. Angle ABC is x."), m: 2, a: "108°", w: ["Angle ABC = angle ADC", "~(360 − 96 − 48) ÷ 2 = 108~"] }
  ] },
  { name: "Section E – Angles in polygons", qs: [
    { q: "Work out the sum of the interior angles of", parts: ["a hexagon", "a decagon (10 sides)"], cols: 2, m: 2, a: "(a) 720° (b) 1440°", w: ["(a) ~(6 − 2) × 180~", "(b) ~(10 − 2) × 180~"] },
    { q: "Work out the size of angle x. The diagram is not drawn accurately.", svg: angPoly(PEN5, ["100°", "115°", "x", "120°", "95°"], "A pentagon with angles 100°, 115°, x, 120° and 95°.", { W: 340, H: 230 }), m: 2, a: "110°", w: ["Sum: ~(5 − 2) × 180 = 540~", "~540 − 100 − 115 − 120 − 95 = 110~"] },
    { q: "Work out the size of each interior angle of a regular nonagon (9 sides).", m: 2, a: "140°", w: ["~(9 − 2) × 180 = 1260~", "~1260 ÷ 9 = 140~"] },
    { q: "An irregular polygon has an interior angle of 143°. Work out the exterior angle at that corner.", m: 1, a: "37°", w: ["~180 − 143~"] },
    { q: "Each exterior angle of a regular polygon is 24°. How many sides does it have?", m: 2, a: "15", w: ["~360 ÷ 24~"] },
    { q: "Spot the mistake. Zara works out each interior angle of a regular hexagon:", lines: ["360 ÷ 6 = 60°"], after: "Explain Zara's mistake, then write the correct answer.", m: 2, a: "120°", w: ["~360 ÷ 6 = 60°~ is the exterior angle", "Interior angle ~= 180 − 60~"] }
  ] }
], [
  { q: "Is it possible to draw a quadrilateral with one acute angle, one right angle, one obtuse angle and one reflex angle? Explain.", m: 2, a: "No", w: ["Reflex > 180°, right = 90° and obtuse > 90°", "These three already add up to more than 360°, with the acute angle still to add"] },
  { q: "In a trapezium, two angles on the same slanted side are x and 3x. Work out x.", m: 2, a: "45°", w: ["Co-interior angles: ~x + 3x = 180~", "~4x = 180~"] },
  { q: "The angles of a quadrilateral are x, 2x, ~3x + 10~ and ~4x − 10~. Work out x and the size of the largest angle.", m: 3, a: "x = 36°, largest angle 134°", w: ["~10x = 360~", "~4 × 36 − 10 = 134~"] },
  { q: "A regular pentagon and a regular hexagon share one side. Work out the angle between them at a shared corner, outside both shapes.", m: 3, a: "132°", w: ["Pentagon: ~540 ÷ 5 = 108~", "Hexagon: ~720 ÷ 6 = 120~", "~360 − 108 − 120 = 132~"] },
  { q: "Each exterior angle of a polygon with n sides is more than 13°. What is the largest that n could be? Explain.", m: 2, a: "27", w: ["The exterior angles add up to 360°, so ~13n < 360~", "~360 ÷ 13 = 27.7…~, so n is at most 27"] },
  { q: "Is it possible for all the interior angles of an irregular pentagon to be equal? Explain.", m: 2, a: "Yes", w: ["Every angle would be ~540 ÷ 5 = 108°~", "Move one side of a regular pentagon outwards, keeping it parallel: the angles stay 108° but the sides are no longer equal"] }
]);

// ---------- Drawing and interpreting statistical diagrams: M574, M165, M140, M183, M648, M210, U854 ----------
const HOURS = ["8am", "9am", "10am", "11am", "12pm", "1pm", "2pm", "3pm", "4pm"];
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
const CAFE = [[0, 5], [1, 12], [2, 20], [3, 16], [4, 30], [5, 35]];
const AGES = stemLeaf([["1", "258"], ["2", "03369"], ["3", "14447"], ["4", "026"]], "2 | 3 means 23 years", "Stem-and-leaf diagram of ages. 1: 2 5 8. 2: 0 3 3 6 9. 3: 1 4 4 4 7. 4: 0 2 6. Key 2 | 3 means 23 years.");
TESTS["y8-statistical-diagrams"] = S("Statistical Diagrams", [
  { name: "Section A – Pie charts", qs: [
    { q: "40 students chose their favourite pet. Work out the angle for each pet, then draw a pie chart.", line: "Dog 14   Cat 11   Fish 9   Rabbit 6", svg: blankCircle, m: 4, a: "Dog 126°, cat 99°, fish 81°, rabbit 54°", w: ["~360 ÷ 40 = 9°~ for each student", "~14 × 9 = 126~, ~11 × 9 = 99~, ~9 × 9 = 81~, ~6 × 9 = 54~"], asvg: pie([[126, "Dog\n126°"], [99, "Cat\n99°"], [81, "Fish\n81°"], [54, "Rabbit\n54°"]], "Pie chart: dog 126°, cat 99°, fish 81°, rabbit 54°.") },
    { q: "48 people chose a drink. Work out the angle for each drink.", line: "Tea 20   Coffee 16   Juice 12", m: 3, a: "Tea 150°, coffee 120°, juice 90°", w: ["~360 ÷ 48 = 7.5°~ for each person", "~20 × 7.5 = 150~, ~16 × 7.5 = 120~, ~12 × 7.5 = 90~"] },
    { q: "12 people chose a colour: red 5, blue 4, green 3. Complete the pie chart. Write R, B or G in each section.", svg: equalPie(Array(12).fill(""), "A blank pie chart split into 12 equal sections."), m: 2, a: "5 sections R, 4 sections B, 3 sections G", asvg: equalPie(["R", "R", "R", "R", "R", "B", "B", "B", "B", "G", "G", "G"], "Pie chart: 5 sections R, 4 sections B, 3 sections G.") },
    { q: "The pie chart shows the favourite sports of 50 students. It has 10 equal sections. F is football, T is tennis, B is basketball and S is swimming.", svg: equalPie(["F", "F", "F", "F", "T", "T", "T", "B", "B", "S"], "A pie chart in 10 equal sections: 4 F, 3 T, 2 B and 1 S."), parts: ["Which sport is the mode?", "What fraction of the students chose tennis?", "What percentage chose basketball?", "How many students chose football?"], cols: 2, m: 4, a: "(a) Football (b) {3/10} (c) 20% (d) 20", w: ["(c) ~{2/10} = 20%~", "(d) ~{4/10} × 50~"] },
    { q: "The pie chart shows the favourite foods of 72 people.", svg: pie([[140, "Chips\n140°"], [100, "Pasta\n100°"], [75, "Salad\n75°"], [45, "Curry"]], "Pie chart: chips 140°, pasta 100°, salad 75° and curry, with no angle given."), parts: ["Work out the angle for curry.", "How many people chose pasta?", "How many people chose curry?"], m: 4, a: "(a) 45° (b) 20 (c) 9", w: ["(a) ~360 − 140 − 100 − 75~", "~360 ÷ 72 = 5°~ for each person", "(b) ~100 ÷ 5~", "(c) ~45 ÷ 5~"] },
    { q: "In a pie chart, the sector for 'bus' has an angle of 80°. It stands for 24 students. How many students are in the pie chart altogether?", m: 2, a: "108", w: ["~360 ÷ 80 = 4.5~, so the whole pie is 4.5 times the bus sector", "~24 × 4.5 = 108~"] },
    { q: "Spot the mistake. Nia draws a pie chart for 30 people. She writes:", lines: ["Each person gets 10°"], after: "Explain Nia's mistake, then write the correct answer.", m: 2, a: "12°", w: ["The whole circle is 360°, so divide 360 by the total", "~360 ÷ 30 = 12~"] }
  ] },
  { name: "Section B – Line graphs", qs: [
    { q: "The line graph shows the temperature in a garden during one day.", svg: lineG({ x0: 0, x1: 8, y0: 0, y1: 25, ystep: 5, gy: 1, uy: 10, ux: 50, xf: x => HOURS[x], xl: "Time", yl: "Temperature (°C)", series: [[[0, 6], [1, 9], [2, 12], [3, 15], [4, 19], [5, 21], [6, 20], [7, 16], [8, 13]]] }, "Line graph of temperature from 8am to 4pm: 6, 9, 12, 15, 19, 21, 20, 16 and 13 degrees."), parts: ["What was the temperature at 11am?", "At what time was it hottest?", "Work out the range of the temperatures.", "By how much did the temperature fall from 1pm to 4pm?"], cols: 2, m: 4, a: "(a) 15°C (b) 1pm (c) 15°C (d) 8°C", w: ["(c) ~21 − 6~", "(d) ~21 − 13~"] },
    { q: "The table shows the number of people in a café. Draw a line graph on the axes.", line: "8am 5   9am 12   10am 20   11am 16   12pm 30   1pm 35", svg: lineG({ x0: 0, x1: 5, y0: 0, y1: 40, ystep: 5, gy: 5, uy: 6, ux: 60, xf: x => HOURS[x], xl: "Time", yl: "People", series: [] }, "Empty axes, time from 8am to 1pm and people from 0 to 40."), m: 3, a: "Points plotted and joined with straight lines", asvg: lineG({ x0: 0, x1: 5, y0: 0, y1: 40, ystep: 5, gy: 5, uy: 6, ux: 60, xf: x => HOURS[x], xl: "Time", yl: "People", series: [CAFE] }, "Line graph of people in the café: 5, 12, 20, 16, 30 and 35.") },
    { q: "The graph shows the monthly sales of two shops.", svg: lineG({ x0: 0, x1: 5, y0: 0, y1: 50, ystep: 10, gy: 5, uy: 5, ux: 60, xf: x => MON[x], xl: "Month", yl: "Sales", series: [[[0, 15], [1, 20], [2, 30], [3, 25], [4, 35], [5, 45]], [[0, 30], [1, 35], [2, 25], [3, 20], [4, 15], [5, 20]]], names: ["Shop A", "Shop B"] }, "Line graph of monthly sales. Shop A (solid line): 15, 20, 30, 25, 35, 45. Shop B (dashed line): 30, 35, 25, 20, 15, 20."), parts: ["In which month did Shop B sell the most?", "In which months did Shop B sell more than Shop A?", "Work out the difference in sales in May.", "Compare the trends of the two shops."], m: 5, a: "(a) February (b) January and February (c) 20 (d) Shop A's sales go up overall; Shop B's go down overall", w: ["(c) ~35 − 15~"] },
    { q: "The graph shows a puppy's mass.", svg: lineG({ x0: 0, x1: 5, y0: 2, y1: 5.5, ystep: 0.5, gy: 0.1, uy: 70, ux: 60, xf: x => "Wk " + x, xl: "Age", yl: "Mass (kg)", series: [[[0, 2.4], [1, 2.9], [2, 3.5], [3, 3.9], [4, 4.6], [5, 5]]], zig: true }, "Line graph of a puppy's mass from week 0 to week 5, with the mass axis starting at 2 kg. Masses: 2.4, 2.9, 3.5, 3.9, 4.6 and 5 kg."), parts: ["What does the zigzag on the mass axis show?", "What was the puppy's mass in week 3?", "How much mass did it gain from week 0 to week 5?"], m: 3, a: "(a) The axis does not start at 0 (a false origin) (b) 3.9 kg (c) 2.6 kg", w: ["(c) ~5 − 2.4~"] }
  ] },
  { name: "Section C – Stem-and-leaf diagrams and averages", qs: [
    { q: "Here are the marks of 15 students. Draw an ordered stem-and-leaf diagram. Include a key.", line: ["23   41   35   18   27   39   44   31", "25   19   36   28   42   33   27"], m: 3, a: "See the diagram", asvg: stemLeaf([["1", "89"], ["2", "35778"], ["3", "13569"], ["4", "124"]], "2 | 3 means 23", "Stem-and-leaf diagram. 1: 8 9. 2: 3 5 7 7 8. 3: 1 3 5 6 9. 4: 1 2 4. Key 2 | 3 means 23.") },
    { q: "The stem-and-leaf diagram shows the ages of the people at a party.", svg: AGES, parts: ["How many people are at the party?", "Write down the mode.", "Work out the range.", "Work out the median.", "How many people are older than 30?", "Work out the mean."], cols: 2, m: 8, a: "(a) 16 (b) 34 (c) 34 (d) 30 (e) 8 (f) 29", w: ["(c) ~46 − 12~", "(d) 8th and 9th values are 29 and 31, so ~(29 + 31) ÷ 2~", "(f) Total ~= 464~, ~464 ÷ 16~"] },
    { q: "Boys' and girls' reaction times (hundredths of a second) are shown. Draw a back-to-back stem-and-leaf diagram. Include a key.", line: ["Boys: 14   22   18   31   25   27   19   33", "Girls: 16   21   24   12   28   35   26   23"], m: 3, a: "See the diagram", asvg: stemLeaf([["984", "1", "26"], ["752", "2", "13468"], ["31", "3", "5"]], "4 | 1 | 2 means 14 for boys and 12 for girls", "Back-to-back stem-and-leaf diagram. Boys on the left: 14, 18, 19, 22, 25, 27, 31, 33. Girls on the right: 12, 16, 21, 23, 24, 26, 28, 35.", { heads: ["Boys", "Girls"], W: 420 }) },
    { q: "The bar chart shows the number of goals scored in 20 football matches.", svg: bars([[0, 2], [1, 5], [2, 6], [3, 4], [4, 2], [5, 1]], "Goals", "Bar chart of goals in 20 matches. 0 goals: 2, 1 goal: 5, 2 goals: 6, 3 goals: 4, 4 goals: 2, 5 goals: 1."), parts: ["Write down the mode.", "Work out the range.", "Work out the mean number of goals."], m: 4, a: "(a) 2 goals (b) 5 goals (c) 2.1 goals", w: ["(b) ~5 − 0~", "(c) Total goals ~= 0 + 5 + 12 + 12 + 8 + 5 = 42~", "~42 ÷ 20~"] }
  ] }
], [
  { q: "On a farm there are only sheep, chickens, ducks and horses. In a pie chart of the animals, sheep is 100°, chickens is 150° and ducks is 60°. There are 50 sheep. How many horses are there?", m: 3, a: "25", w: ["Horses: ~360 − 100 − 150 − 60 = 50°~", "~100° = 50~ sheep, so ~2° = 1~ animal", "~50 ÷ 2~"] },
  { q: "A vet treated 150 animals on Saturday and 250 on Sunday. 30% of Saturday's animals and 42% of Sunday's animals were dogs. What percentage of all the animals were dogs?", m: 3, a: "37.5%", w: ["Saturday: ~0.3 × 150 = 45~ dogs", "Sunday: ~0.42 × 250 = 105~ dogs", "~{150/400} = 37.5%~"] },
  { q: "Use the stem-and-leaf diagram of ages in Section C. One person is picked at random.", parts: ["What is the probability that they are older than 35?", "80 people are picked like this, one at a time. How many would you expect to be older than 35?"], m: 3, a: "(a) {4/16} = {1/4} (b) 20", w: ["(a) 37, 40, 42, 46: 4 out of 16", "(b) ~{1/4} × 80~"] },
  { q: "Draw an ordered stem-and-leaf diagram for these times in seconds. Include a key.", line: "4.2   5.8   3.9   4.7   5.1   4.4   3.6   5.5", m: 2, a: "See the diagram", asvg: stemLeaf([["3", "69"], ["4", "247"], ["5", "158"]], "4 | 2 means 4.2 seconds", "Stem-and-leaf diagram. 3: 6 9. 4: 2 4 7. 5: 1 5 8. Key 4 | 2 means 4.2 seconds.") },
  { q: "The salaries at a small company are £18 000, £19 000, £20 000, £21 000 and £95 000. Which average gives the best idea of a typical salary? Explain.", m: 2, a: "The median (£20 000)", w: ["The mean is £34 600, which is more than four of the five salaries", "The £95 000 pulls the mean up; the median is not affected"] }
]);

// ---------- Linear inequalities: M384, M118 ----------
TESTS["y8-inequalities-y8"] = S("Linear Inequalities", [
  { name: "Section A – Inequalities on number lines", qs: [
    { q: "Write < or > in each box.", parts: ["~−3 □ 2~", "~0.5 □ 0.45~", "~−7 □ −9~"], cols: 3, m: 3, a: "(a) < (b) > (c) >" },
    { q: "Write down the inequality shown on the number line. Use x.", svg: nl(-2, 6, 1, true, null, false, "Number line: open circle at 1, arrow to the right."), m: 1, a: "x > 1" },
    { q: "Write down the inequality shown on the number line. Use x.", svg: nl(-5, 3, null, false, -2, false, "Number line: filled circle at −2, arrow to the left."), m: 1, a: "x ≤ −2" },
    { q: "Write down the inequality shown on the number line. Use x.", svg: nl(-3, 5, -1, false, 3, true, "Number line: filled circle at −1, open circle at 3, joined by a line."), m: 2, a: "−1 ≤ x < 3" },
    { q: "Show ~x ≥ −1~ on the number line.", svg: nlBlank(-4, 4), m: 2, a: "Filled circle at −1, arrow to the right", asvg: nl(-4, 4, -1, false, null, false, "Number line: filled circle at −1, arrow to the right.") },
    { q: "List the integers shown by the inequality on the number line.", svg: nl(-3, 5, -2, true, 3, false, "Number line: open circle at −2, filled circle at 3, joined by a line."), m: 2, a: "−1, 0, 1, 2, 3", w: ["−2 is not included (open circle); 3 is included (filled circle)"] }
  ] },
  { name: "Section B – Solving inequalities", qs: [
    { q: "Solve", parts: ["~x + 7 > 12~", "~x − 4 ≤ 3~", "~5x < 35~", "~{x/3} ≥ 4~", "~x − 6 < −10~", "~{x/2} ≤ −3~"], cols: 3, m: 6, a: "(a) x > 5 (b) x ≤ 7 (c) x < 7 (d) x ≥ 12 (e) x < −4 (f) x ≤ −6" },
    { q: "Solve ~15 > x + 9~", m: 1, a: "x < 6 (or 6 > x)", w: ["Subtract 9 from both sides: ~6 > x~"] },
    { q: "Solve", parts: ["~3x − 5 ≥ 16~", "~{x/4} + 2 < 5~", "~2x + 7 > 1~", "~5x − 8 ≤ 12~"], cols: 2, m: 8, a: "(a) x ≥ 7 (b) x < 12 (c) x > −3 (d) x ≤ 4", w: ["(a) ~3x ≥ 21~", "(b) ~{x/4} < 3~", "(c) ~2x > −6~", "(d) ~5x ≤ 20~"] },
    { q: "Solve ~2.5x + 1.5 < 9~. Show your answer on the number line.", svg: nlBlank(-1, 6), m: 3, a: "x < 3", w: ["~2.5x < 7.5~", "~x < 3~"], asvg: nl(-1, 6, null, false, 3, true, "Number line: open circle at 3, arrow to the left.") },
    { q: "Spot the mistake. Ben solves ~4x + 3 ≤ 23~:", lines: ["4x ≤ 26", "x ≤ 6.5"], after: "Explain Ben's mistake, then write the correct answer.", m: 2, a: "x ≤ 5", w: ["Ben added 3 instead of subtracting it", "~4x ≤ 20~"] }
  ] }
], [
  { q: "Work out the largest integer that n could be if", parts: ["~n + 7 < 13~", "~{n/5} + 2 < 9~"], cols: 2, m: 2, a: "(a) 5 (b) 34", w: ["(a) ~n < 6~", "(b) ~{n/5} < 7~, so ~n < 35~"] },
  { q: "Solve ~{y − 3/5} ≤ 10~", m: 2, a: "y ≤ 53", w: ["~y − 3 ≤ 50~"] },
  { q: "Solve", parts: ["~−4x ≥ 20~", "~−3x + 18 ≥ 6~"], cols: 2, m: 4, a: "(a) x ≤ −5 (b) x ≤ 4", w: ["Dividing by a negative number turns the sign round", "(b) ~−3x ≥ −12~"] },
  { q: "Solve", parts: ["~2(w + 5) > 34~", "~10(2h − 5) ≤ 70~"], cols: 2, m: 4, a: "(a) w > 12 (b) h ≤ 6", w: ["(a) ~w + 5 > 17~", "(b) ~2h − 5 ≤ 7~, ~2h ≤ 12~"] },
  { q: "For which of these inequalities is 6 the smallest integer that x could be?", line: "x > 5   x ≥ 6   x > 6   2x > 11   x + 3 ≥ 9   3x ≥ 21", m: 2, a: "x > 5, x ≥ 6, 2x > 11 and x + 3 ≥ 9", w: ["x > 6 starts at 7", "~3x ≥ 21~ means ~x ≥ 7~"] },
  { q: "Max says the solution of ~3x − 4 > 11~ is ~x > 3~. Find a value of x that shows he is wrong.", m: 2, a: "For example x = 4", w: ["~3 × 4 − 4 = 8~, which is not more than 11", "The correct answer is ~x > 5~"] }
]);

// ---------- Expanding double brackets: M960 ----------
TESTS["y8-double-brackets"] = S("Expanding Double Brackets", [
  { name: "Section A – Expanding (x + a)(x + b)", qs: [
    { q: "Expand and simplify", parts: ["~(x + 3)(x + 5)~", "~(y + 6)(y − 2)~", "~(n − 4)(n − 7)~", "~(a + 9)(a − 9)~"], cols: 2, m: 8, a: "(a) x² + 8x + 15 (b) y² + 4y − 12 (c) n² − 11n + 28 (d) a² − 81", w: ["(a) ~x² + 5x + 3x + 15~", "(b) ~y² − 2y + 6y − 12~", "(c) ~n² − 7n − 4n + 28~", "(d) ~a² − 9a + 9a − 81~"] },
    { q: "Write an expression for the area of the rectangle. Expand and simplify your answer.", svg: rectDim({ w: 220, h: 110, top: "(x + 4) cm", side: "(x + 2) cm" }, "A rectangle with length x + 4 cm and width x + 2 cm."), m: 2, a: "x² + 6x + 8 cm²", w: ["~(x + 4)(x + 2) = x² + 2x + 4x + 8~"] },
    { q: "Expand and simplify", parts: ["~(x + 5)²~", "~(m − 3)²~"], cols: 2, m: 4, a: "(a) x² + 10x + 25 (b) m² − 6m + 9", w: ["(a) ~(x + 5)(x + 5)~", "(b) ~(m − 3)(m − 3)~"] },
    { q: "Expand and simplify ~(t + 4)(6 − t)~", m: 2, a: "−t² + 2t + 24", w: ["~6t − t² + 24 − 4t~"] }
  ] },
  { name: "Section B – Harder brackets", qs: [
    { q: "Expand and simplify", parts: ["~(3x + 2)(x + 5)~", "~(2x + 1)(4x + 3)~", "~(5y − 2)(3y − 4)~", "~(4p + 3)(2p − 5)~"], cols: 2, m: 8, a: "(a) 3x² + 17x + 10 (b) 8x² + 10x + 3 (c) 15y² − 26y + 8 (d) 8p² − 14p − 15", w: ["(a) ~3x² + 15x + 2x + 10~", "(b) ~8x² + 6x + 4x + 3~", "(c) ~15y² − 20y − 6y + 8~", "(d) ~8p² − 20p + 6p − 15~"] },
    { q: "A square has sides of length ~(2x + 3)~ cm. Write an expression for its area. Expand and simplify your answer.", m: 2, a: "4x² + 12x + 9 cm²", w: ["~(2x + 3)(2x + 3) = 4x² + 6x + 6x + 9~"] },
    { q: "Spot the mistake. Jay writes:", lines: ["(x + 6)² = x² + 36"], after: "Explain Jay's mistake, then write the correct answer.", m: 2, a: "x² + 12x + 36", w: ["~(x + 6)² = (x + 6)(x + 6)~", "Jay forgot the two 6x terms"] }
  ] }
], [
  { q: "Expand and simplify ~(6n − 5)²~", m: 2, a: "36n² − 60n + 25", w: ["~36n² − 30n − 30n + 25~"] },
  { q: "Expand and simplify ~2(3v + 5)(4v + 1)~", m: 2, a: "24v² + 46v + 10", w: ["~(3v + 5)(4v + 1) = 12v² + 23v + 5~", "Then multiply by 2"] },
  { q: "Expand and simplify ~(x + 2)(x² + 4x + 3)~", m: 2, a: "x³ + 6x² + 11x + 6", w: ["~x³ + 4x² + 3x + 2x² + 8x + 6~"] },
  { q: "Expand and simplify ~(3n + 4)(5n + 2) + 5(n + 7)~", m: 3, a: "15n² + 31n + 43", w: ["~15n² + 26n + 8 + 5n + 35~"] },
  { q: "Fill in the missing number: ~(4x + 6)(x + 2) = □(2x² + 7x + 6)~", m: 1, a: "2", w: ["~(4x + 6)(x + 2) = 4x² + 14x + 12~"] },
  { q: "This question is about ~(x + a)(x + b)~.", parts: ["Show that ~(x + a)(x + b) ≡ x² + (a + b)x + ab~", "If ~a + b = 11~ and ~ab = 24~, find a and b.", "Complete: ~x² + 11x + 24 = (x + □)(x + □)~"], m: 4, a: "(a) x² + bx + ax + ab = x² + (a + b)x + ab (b) 3 and 8 (c) (x + 3)(x + 8)" },
  { q: "Given that ~m = k + 2~, write ~3m² − 1~ in terms of k. Expand and simplify.", m: 3, a: "3k² + 12k + 11", w: ["~3(k + 2)² − 1 = 3(k² + 4k + 4) − 1~"] }
]);

// ---------- Fractions review: M645, M619 ----------
TESTS["y8-fractions-review"] = S("Fractions Review", [
  { name: "Section A – Adding and subtracting fractions", qs: [
    { q: "Work out", parts: ["~{2/5} + {1/3}~", "~{5/6} − {1/4}~", "~{3/8} + {1/4}~", "~{1/2} + {1/3} − {1/4}~"], cols: 2, m: 8, a: "(a) {11/15} (b) {7/12} (c) {5/8} (d) {7/12}", w: ["(a) ~{6/15} + {5/15}~", "(b) ~{10/12} − {3/12}~", "(c) ~{3/8} + {2/8}~", "(d) ~{6/12} + {4/12} − {3/12}~"] }
  ] },
  { name: "Section B – Multiplying and dividing fractions", qs: [
    { q: "Work out. Give each answer in its simplest form.", parts: ["~{3/4} × {2/5}~", "~{8/9} × {15/16}~", "~{2/3} ÷ {5/7}~", "~{4/9} ÷ {8/15}~"], cols: 2, m: 8, a: "(a) {3/10} (b) {5/6} (c) {14/15} (d) {5/6}", w: ["(a) ~{6/20}~", "(b) Cancel 8 with 16 and 15 with 9 first: ~{1/3} × {5/2}~", "(c) ~{2/3} × {7/5}~", "(d) ~{4/9} × {15/8} = {60/72}~"] }
  ] },
  { name: "Section C – Mixed numbers", qs: [
    { q: "Work out", parts: ["~2{1/3} + 1{1/4}~", "~1{3/4} + 2{2/3}~", "~4{5/6} − 1{1/3}~", "~3{1/4} − 1{2/3}~"], cols: 2, m: 8, a: "(a) 3{7/12} (b) 4{5/12} (c) 3{1/2} (d) 1{7/12}", w: ["(a) ~3 + {4/12} + {3/12}~", "(b) ~3 + {9/12} + {8/12} = 3 + {17/12}~", "(c) ~3 + {5/6} − {2/6}~", "(d) ~{13/4} − {5/3} = {39/12} − {20/12}~"] },
    { q: "Work out. Give each answer in its simplest form.", parts: ["~{3/5} × 2{1/2}~", "~1{1/2} × 2{2/3}~", "~2{1/4} ÷ {3/8}~", "~3{1/3} ÷ 1{1/9}~"], cols: 2, m: 8, a: "(a) 1{1/2} (b) 4 (c) 6 (d) 3", w: ["(a) ~{3/5} × {5/2} = {3/2}~", "(b) ~{3/2} × {8/3}~", "(c) ~{9/4} × {8/3}~", "(d) ~{10/3} × {9/10}~"] },
    { q: "A cake needs ~2{1/4}~ cups of flour. How much flour is needed for 3 cakes?", m: 2, a: "6{3/4} cups", w: ["~3 × {9/4} = {27/4}~"] },
    { q: "A rope is ~7{1/2}~ m long. It is cut into pieces that are ~{3/4}~ m long. How many pieces are there?", m: 2, a: "10", w: ["~{15/2} ÷ {3/4} = {15/2} × {4/3}~"] },
    { q: "Spot the mistake. Leah writes:", lines: ["{2/3} + {1/4} = {3/7}"], after: "Explain Leah's mistake, then write the correct answer.", m: 2, a: "{11/12}", w: ["Leah added the tops and the bottoms", "Use a common denominator: ~{8/12} + {3/12}~"] }
  ] }
], [
  { q: "Work out ~{4/5} − 4 × {1/15}~", m: 2, a: "{8/15}", w: ["Multiply first: ~4 × {1/15} = {4/15}~", "~{12/15} − {4/15}~"] },
  { q: "~{5/k} × {6/7} = {10/21}~. Work out k.", m: 2, a: "9", w: ["~{30/7k} = {10/21}~", "~{30/63} = {10/21}~"] },
  { q: "Work out the number that goes in the box: ~2{3/4} ÷ □ = 5{1/2}~", m: 2, a: "{1/2}", w: ["~□ = {11/4} ÷ {11/2}~"] },
  { q: "One lap of a race track is ~1{2/9}~ km. Work out the distance of ~2{5/8}~ laps.", m: 2, a: "3{5/24} km", w: ["~{11/9} × {21/8} = {231/72} = {77/24}~"] },
  { q: "A flower is picked at random from a bunch. The probability of a rose is ~{1/4}~, a lily is ~{1/6}~ and a tulip is ~{1/3}~. What is the probability of not picking a lily or a tulip?", m: 2, a: "{1/2}", w: ["~1 − {1/6} − {1/3}~"] },
  { q: "Look for a pattern.", parts: ["Work out ~3 × 3{1/3}~, ~4 × 4{1/4}~ and ~5 × 5{1/5}~. What do you notice?", "Use your answers to work out ~100 × 100{1/100}~."], m: 3, a: "(a) 10, 17, 26: each is the whole number squared, plus 1 (b) 10 001", w: ["(a) ~3 × {10/3} = 10~, ~4 × {17/4} = 17~, ~5 × {26/5} = 26~", "(b) ~100² + 1~"] },
  { q: "Work out the range of ~4{1/6}~, ~{10/3}~, ~3{5/6}~ and ~{13/3}~.", m: 2, a: "1", w: ["In sixths: 25, 20, 23 and 26", "~{26/6} − {20/6} = {6/6}~"] }
]);

// ---------- Algebraic fractions: M754, M336 ----------
TESTS["y8-algebraic-fractions"] = S("Algebraic Fractions", [
  { name: "Section A – Simplifying", qs: [
    { q: "Fully simplify", parts: ["~{5(x + 3)/15}~", "~{4a(b − 2)/12a}~", "~{6x + 12/18}~", "~{7y/14y + 21y²}~", "~{12m + 8mn/20m}~", "~{5p³ + 5p²/15p²}~", "~{6t + 18/4t + 12}~"], cols: 3, m: 12, a: "(a) {x + 3/3} (b) {b − 2/3} (c) {x + 2/3} (d) {1/2 + 3y} (e) {3 + 2n/5} (f) {p + 1/3} (g) {3/2}", w: ["(c) ~{6(x + 2)/18}~", "(d) ~{7y/7y(2 + 3y)}~", "(e) ~{4m(3 + 2n)/20m}~", "(f) ~{5p²(p + 1)/15p²}~", "(g) ~{6(t + 3)/4(t + 3)}~"] },
    { q: "Spot the mistake. Tom writes:", lines: ["{x + 8/8} = x"], after: "Explain Tom's mistake.", m: 2, a: "It cannot be simplified (it equals {x/8} + 1)", w: ["8 is not a factor of the whole top, so it cannot be cancelled"] }
  ] },
  { name: "Section B – Adding and subtracting", qs: [
    { q: "Write as a single fraction in its simplest form.", parts: ["~{3x/7} + {2x/7}~", "~{x/3} + {x/5}~", "~{5y/6} − {y/3}~", "~{2a/3} − {a/4}~"], cols: 2, m: 8, a: "(a) {5x/7} (b) {8x/15} (c) {y/2} (d) {5a/12}", w: ["(b) ~{5x/15} + {3x/15}~", "(c) ~{5y/6} − {2y/6} = {3y/6}~", "(d) ~{8a/12} − {3a/12}~"] },
    { q: "Write as a single fraction in its simplest form.", parts: ["~{x + 1/4} + {x + 3/6}~", "~{3/x} + {2/5x}~", "~{4/a} + {3/b}~", "~{5/2x} − {1/3y}~"], cols: 2, m: 8, a: "(a) {5x + 9/12} (b) {17/5x} (c) {4b + 3a/ab} (d) {15y − 2x/6xy}", w: ["(a) ~{3(x + 1) + 2(x + 3)/12}~", "(b) ~{15/5x} + {2/5x}~", "(c) ~{4b/ab} + {3a/ab}~", "(d) ~{15y/6xy} − {2x/6xy}~"] }
  ] }
], [
  { q: "Fully simplify ~{2art/3act}~", m: 1, a: "{2r/3c}" },
  { q: "Which of these are equal to ~{6x − 18/8x − 24}~?", line: "{3/4}   {6/8}   {x − 3/x − 4}   {3(x − 3)/4(x − 3)}   {6/8x}", m: 2, a: "{3/4}, {6/8} and {3(x − 3)/4(x − 3)}", w: ["~{6(x − 3)/8(x − 3)} = {3/4}~"] },
  { q: "Write ~{a/b} + {c/d}~ as a single fraction.", m: 2, a: "{ad + bc/bd}" },
  { q: "Lily writes:", lines: ["{3/4x} + {1/6} = {4/4x + 6}"], after: "Explain her mistake, then write the correct answer.", m: 3, a: "{9 + 2x/12x}", w: ["She added the tops and the bottoms", "Common denominator 12x: ~{9/12x} + {2x/12x}~"] },
  { q: "A rectangle is ~{2x/5}~ cm long and ~{x/3}~ cm wide. Work out its perimeter. Give your answer as a single fraction.", m: 3, a: "{22x/15} cm", w: ["~2 × ({6x/15} + {5x/15}) = 2 × {11x/15}~"] },
  { q: "Work out the missing expression: ~{x/4} + □ = {7x/12}~", m: 2, a: "{x/3}", w: ["~{7x/12} − {3x/12} = {4x/12}~"] }
]);

// ---------- Fractions and recurring decimals: M701, M922 ----------
// A digit followed by ' is a recurring digit: 0.4' is 0.4 with a dot over the 4.
TESTS["y8-recurring-decimals"] = dots(S("Fractions and Recurring Decimals", [
  { name: "Section A – Dot notation", qs: [
    { q: "Write each recurring decimal using dot notation.", parts: ["0.777 777…", "0.353 535…", "0.416 666…", "2.833 333…", "0.142 857 142 857…"], cols: 2, m: 5, a: "(a) 0.7' (b) 0.3'5' (c) 0.416' (d) 2.83' (e) 0.1'42857'" },
    { q: "Write the first seven digits after the decimal point.", parts: ["0.3'6'", "0.48'", "0.2'14'", "0.05'3'"], cols: 4, m: 4, a: "(a) 0.363 6363 (b) 0.488 8888 (c) 0.214 2142 (d) 0.053 5353", w: ["(c) The dots over 2 and 4 mean 214 repeats", "(d) Only 53 repeats; the 0 does not"] },
    { q: "Round", parts: ["0.4'7' to 3 decimal places", "0.8'3' to 4 decimal places"], cols: 2, m: 2, a: "(a) 0.475 (b) 0.8384", w: ["(a) 0.474 747… ", "(b) 0.838 383…"] }
  ] },
  { name: "Section B – Fractions to recurring decimals", qs: [
    { q: "Write each fraction as a recurring decimal.", parts: ["~{1/3}~", "~{5/9}~", "~{1/6}~", "~{4/11}~", "~{7/12}~", "~{2/15}~"], cols: 3, m: 6, a: "(a) 0.3' (b) 0.5' (c) 0.16' (d) 0.3'6' (e) 0.583' (f) 0.13'", w: ["Divide the top by the bottom with short division", "(d) ~4 ÷ 11 = 0.363 636…~", "(e) ~7 ÷ 12 = 0.583 333…~"] },
    { q: "Write ~{12/27}~ as a recurring decimal.", m: 2, a: "0.4'", w: ["Simplify first: ~{12/27} = {4/9}~"] },
    { q: "Write ~{17/6}~ as a recurring decimal.", m: 2, a: "2.83'", w: ["~{17/6} = 2{5/6}~", "~5 ÷ 6 = 0.833…~"] },
    { q: "Spot the mistake. Omar writes:", lines: ["0.272 727… = 0.27'"], after: "Explain Omar's mistake, then write the correct answer.", m: 2, a: "0.2'7'", w: ["Both the 2 and the 7 repeat, so a dot goes over each", "0.27' would be 0.277 777…"] }
  ] }
], [
  { q: "Write ~4{2/9}~ as a recurring decimal.", m: 1, a: "4.2'" },
  { q: "Round", parts: ["0.4'9' to 3 significant figures", "1.8' to 3 significant figures"], cols: 2, m: 2, a: "(a) 0.495 (b) 1.89", w: ["(a) 0.494 949…", "(b) 1.888…"] },
  { q: "Write these in order of size, smallest first.", line: "0.17   0.1'7'   0.17'   0.1'", m: 2, a: "0.1', 0.17, 0.1'7', 0.17'", w: ["0.111…, 0.17, 0.1717…, 0.1777…"] },
  { q: "Work out ~0.5'9' − 0.2'3'~", m: 2, a: "0.3'6'", w: ["~0.595 959… − 0.232 323… = 0.363 636…~"] },
  { q: "Work out ~0.6'2' × 100~", m: 1, a: "62.6'2'", w: ["0.626 262… × 100 = 62.626 262…"] },
  { q: "Which of these fractions are equal to terminating decimals?", line: "{1/8}   {1/25}   {1/12}   {1/50}   {1/30}   {1/11}", m: 2, a: "{1/8}, {1/25} and {1/50}", w: ["0.125, 0.04 and 0.02 stop", "{1/12}, {1/30} and {1/11} recur"] },
  { q: "Dan says that when 0.2'5' is multiplied by 2, the answer is 0.5. Is Dan right? Explain.", m: 2, a: "No. The answer is 0.5'0'", w: ["~0.252 525… × 2 = 0.505 050…~"] },
  { q: "Write 31.47'2'% as a recurring decimal using dot notation.", m: 2, a: "0.3147'2'", w: ["31.472 72…% ÷ 100 = 0.314 727 2…"] }
]));
})();
