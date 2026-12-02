// Year 7 Spring: end of topic tests. Each test covers every Sparx learning point for every code in the lesson,
// with our own numbers, then a Stretch and challenge box built from the Sparx "deepen" ideas.
// Shapes are drawn to match their labels. Style guide: docs/worksheet-style.md
window.TESTS = window.TESTS || {};
(() => {
const TESTS = window.TESTS;
const { shp, reg, side, ftree, big } = window.Y7D;
const { plot, bar, pie, grid: fgrid, svg, INK } = window.D;
const { digits } = window.TD;
const intro = "Answer every question. Show your working. The marks for each question are in brackets.";
const ansNote = "Marks are in brackets. Check each question you got wrong against the worksheet for that topic.";
const S = (title, sections, ext) => ({ title: title + " – End of Topic Test", intro, ansNote, sections, ext: { name: "Stretch and challenge", prefix: "S", qs: ext } });
const R = (w, h, x = 0, y = 0) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
const g = (pts, label, o = {}) => shp({ pts, grid: true, u: 24, ...o }, label + " Drawn on a centimetre square grid.");
const f = (pts, labs, label, o = {}) => shp({ pts, labs, ra: true, ...o }, label);
const ht = (x, top, base, lab, dir = [1, 0], left) => ({ a: [x, top], b: [x, base], dash: true, lab, dx: left ? -8 : 8, a2: left ? "end" : "start", ra: dir });

// ---------- Line and shape properties: M814, M276, M523 ----------
const pr = (a, b, c, d) => shp({ pts: [], grid: true, u: 24, segs: [{ a, b, w: 3 }, { a: c, b: d, w: 3 }] }, "Two line segments on a square grid.");
const mk = (a, b, c, d, s1, s2) => shp({ pts: [], u: 40, pad: 20, segs: [{ a, b, w: 2.5, ...s1 }, { a: c, b: d, w: 2.5, ...s2 }] }, "Two marked line segments.");
const RE = [[0, 0], [5, 0], [5, 3], [0, 3]], TR = [[0, 3], [6, 3], [4.5, 0], [1.5, 0]], KI = [[2, 0], [4, 1.5], [2, 5], [0, 1.5]], PA = [[0, 3], [4, 3], [5.5, 0], [1.5, 0]];
const HOUSE = [[0, 5], [4, 5], [4, 2], [2, 0], [0, 2]];
TESTS["y7-line-shape-properties"] = S("Line and Shape Properties", [
  { name: "Section A – Lines", qs: [
    { q: "Are the lines in each pair parallel, perpendicular or neither?", svg: side([pr([0, 0], [4, 0], [0, 2], [4, 2]), pr([0, 3], [3, 0], [0, 0], [3, 3]), pr([0, 0], [4, 1], [0, 2], [4, 4])], ["a", "b", "c"], "Three pairs of lines on a grid. a: two horizontal lines. b: two diagonal lines crossing at right angles. c: two lines with different slopes that do not meet."), m: 3, a: "(a) parallel (b) perpendicular (c) neither", w: ["(b) The lines cross at a right angle", "(c) They are not the same direction and do not meet at a right angle"] },
    { q: "What do the marks tell you about each pair of line segments?", svg: side([mk([0, 0], [4, 0], [0, 2], [4, 2], { par: 1 }, { par: 1 }), mk([0, 3], [4, 3], [1, 0], [1, 3], {}, { ra: [1, 0] }), mk([0, 0], [3, 2], [1, 3], [4, 3], { tick: 2 }, { tick: 2 })], ["a", "b", "c"], "a: two segments with matching arrows. b: two segments meeting with a right-angle mark. c: two segments with matching double dashes."), m: 3, a: "(a) parallel (b) perpendicular (c) equal in length", w: ["Arrows: parallel. Square corner: perpendicular. Dashes: equal length"] },
    { q: "Here is rectangle ABCD.", svg: shp({ pts: RE, u: 34, vl: ["D", "C", "B", "A"], par: [[0, 1], [2, 1], [1, 2], [3, 2]], ra: true }, "Rectangle ABCD with A bottom left, B bottom right, C top right, D top left. Opposite sides have matching arrows and every corner is a right angle."), parts: ["Which side is parallel to AB?", "Which two sides are perpendicular to AB?"], m: 2, a: "(a) DC (b) AD and BC" },
    { q: "Look at the marks on pentagon ABCDE.", svg: shp({ pts: HOUSE, u: 34, vl: ["A", "B", "C", "D", "E"], par: [[1, 1], [4, 1]], ticks: [[2, 2], [3, 2]], ra: [0, 1] }, "Pentagon ABCDE shaped like a house. BC and EA have arrows. CD and DE have double dashes. Right angles at A and B."), parts: ["Which side is parallel to BC?", "Which side is the same length as CD?"], m: 2, a: "(a) EA (b) DE" },
    { q: "ABCD is a trapezium. AB is parallel to DC. AD is the same length as BC. Add marks to the diagram to show this.", svg: shp({ pts: TR, u: 34, vl: ["A", "B", "C", "D"] }, "Trapezium ABCD with AB at the bottom and DC at the top, with no marks."), m: 2, a: "Arrows on AB and DC, dashes on AD and BC", asvg: shp({ pts: TR, u: 34, vl: ["A", "B", "C", "D"], par: [[0, 1], [2, 1]], ticks: [[1, 1], [3, 1]] }, "Trapezium with arrows on AB and DC and dashes on AD and BC.") }
  ] },
  { name: "Section B – Shapes", qs: [
    { q: "Is each triangle equilateral, isosceles or scalene?", parts: ["sides 5 cm, 5 cm and 5 cm", "sides 4 cm, 7 cm and 4 cm", "sides 3 cm, 5 cm and 6 cm"], cols: 3, m: 3, a: "(a) equilateral (b) isosceles (c) scalene" },
    { q: "Name the type of triangle with these angles.", parts: ["50°, 80° and 50°", "35°, 90° and 55°"], cols: 2, m: 2, a: "(a) isosceles (b) right-angled (and scalene)", w: ["(a) Two equal angles", "(b) One angle is 90°, and no angles are equal"] },
    { q: "Name this triangle as fully as you can.", svg: shp({ pts: [[0, 3], [3, 3], [0, 0]], u: 40, ticks: [[0, 1], [2, 1]], ra: [0] }, "Triangle with a right angle and two equal sides marked with dashes."), m: 2, a: "Right-angled isosceles triangle" },
    { q: "Name each quadrilateral.", svg: side([shp({ pts: PA, u: 30, par: [[0, 1], [2, 1], [1, 2], [3, 2]] }, "Parallelogram"), shp({ pts: KI, u: 30, ticks: [[0, 1], [3, 1], [1, 2], [2, 2]] }, "Kite")], ["a", "b"], "a: quadrilateral with two pairs of parallel sides and no right angles. b: quadrilateral with two pairs of equal adjacent sides."), m: 2, a: "(a) parallelogram (b) kite" },
    { q: "Name a quadrilateral that has", parts: ["four equal sides and no right angles", "two pairs of parallel sides and four right angles"], m: 2, a: "(a) rhombus (b) rectangle (or square)" },
    { q: "Write down the name of a polygon with", cols: 3, parts: ["5 sides", "6 sides", "8 sides"], m: 3, a: "(a) pentagon (b) hexagon (c) octagon" },
    { q: "Is each shape a regular or an irregular polygon?", svg: side([shp({ pts: reg(6, 2), u: 26 }, "Regular hexagon"), shp({ pts: HOUSE, u: 26 }, "House-shaped pentagon")], ["a", "b"], "a: a hexagon with equal sides and equal angles. b: a pentagon shaped like a house."), m: 2, a: "(a) regular (b) irregular", w: ["(b) Its sides are not all the same length"] }
  ] },
  { name: "Section C – Symmetry", qs: [
    { q: "Draw the line of symmetry on this shape.", svg: g(HOUSE, "House-shaped pentagon 4 squares wide."), m: 1, a: "A vertical line through the top point", asvg: g(HOUSE, "House shape with its line of symmetry.", { segs: [{ a: [2, -0.6], b: [2, 5.6], dash: true, w: 2.2 }] }) },
    { q: "How many lines of symmetry does each shape have?", cols: 4, parts: ["square", "rectangle", "kite", "parallelogram"], m: 2, a: "(a) 4 (b) 2 (c) 1 (d) 0" },
    { q: "A regular pentagon has how many", cols: 2, parts: ["lines of symmetry?", "as its order of rotational symmetry?"], m: 2, a: "(a) 5 (b) 5" },
    { q: "Write down the order of rotational symmetry of", cols: 3, parts: ["an equilateral triangle", "a rectangle", "a kite"], m: 2, a: "(a) 3 (b) 2 (c) 1", w: ["(c) A kite only looks the same after a full turn"] },
    { q: "Spot the mistake. Josh writes:", lines: ["A rectangle has 4 lines of symmetry:", "2 through the middles of the sides and 2 along the diagonals."], after: "Explain Josh's mistake, then write the correct answer.", m: 2, a: "2 lines of symmetry", w: ["Folding a rectangle along a diagonal does not make the halves match (unless it is a square)"] }
  ] }
], [
  { q: "Choose all the words that describe this triangle: right-angled, isosceles, equilateral, scalene.", svg: shp({ pts: [[0, 3], [4, 3], [0, 0]], u: 40, labs: ["4 cm", "5 cm", "3 cm"], ra: [0] }, "Right-angled triangle with sides 3 cm, 4 cm and 5 cm."), m: 2, a: "right-angled and scalene", w: ["One right angle, and all three sides are different"] },
  { q: "Can two line segments be", cols: 3, parts: ["equal in length and parallel?", "equal in length and perpendicular?", "parallel and perpendicular?"], m: 3, a: "(a) yes (b) yes (c) no", w: ["(a) For example, opposite sides of a square", "(b) For example, next-door sides of a square", "(c) Parallel lines never meet, so they cannot meet at a right angle"] },
  { q: "(a) Line A is parallel to line B. Line B is parallel to line C. Is line C parallel or perpendicular to line A? (b) Line D is perpendicular to line E. Line E is perpendicular to line F. Is line D parallel or perpendicular to line F?", m: 2, a: "(a) parallel (b) parallel" },
  { q: "How many lines of symmetry does a regular 40-sided polygon have? What is its order of rotational symmetry?", m: 2, a: "40 lines of symmetry, order 40" },
  { q: "How many pairs of parallel sides does a regular hexagon have? How many does a regular pentagon have?", m: 2, a: "Hexagon: 3 pairs. Pentagon: 0", w: ["A regular polygon with an even number of sides has opposite sides parallel"] },
  { q: "Does a circle have rotational symmetry? Explain your answer.", m: 1, a: "Yes", w: ["It looks the same after any turn about its centre, so its order is infinite"] }
]);

// ---------- Perimeter: M920, M635, M690 ----------
TESTS["y7-perimeter"] = S("Perimeter", [
  { name: "Section A – Perimeter on a grid", note: "Each square is 1 cm by 1 cm.", cols: 2, qs: [
    { q: "Work out the perimeter of the rectangle.", svg: g(R(5, 3), "Rectangle 5 squares by 3 squares."), m: 1, a: "16 cm", w: ["~5 + 3 + 5 + 3~"] },
    { q: "Work out the perimeter of the shape.", svg: g([[0, 0], [4, 0], [4, 2], [2, 2], [2, 5], [0, 5]], "L-shape: 4 squares across the top, 5 squares down the left side, 2 squares wide at the bottom."), m: 1, a: "18 cm", w: ["~4 + 2 + 2 + 3 + 2 + 5~"] },
    { q: "Work out the perimeter of the shape.", svg: g([[0, 0], [2, 0], [2, 1], [6, 1], [6, 3], [3, 3], [3, 4], [0, 4]], "Shape made from three rectangles on a grid."), m: 1, a: "20 cm", w: ["~2 + 1 + 4 + 2 + 3 + 1 + 3 + 4~"] }
  ] },
  { name: "Section B – Rectangles and simple shapes", cols: 2, qs: [
    { q: "Work out the perimeter of the rectangle.", svg: f(R(4.5, 2), ["9 cm", "4 cm", "9 cm", "4 cm"], "Rectangle 9 cm by 4 cm with all sides labelled."), m: 1, a: "26 cm" },
    { q: "Work out the perimeter of the triangle.", svg: shp({ pts: [[0, 2.78], [5, 2.78], [2.125, 0]], u: 46, labs: ["10 cm", "8 cm", "7 cm"] }, "Triangle with sides 10 cm, 8 cm and 7 cm."), m: 1, a: "25 cm" },
    { q: "Work out the perimeter of the rectangle.", svg: f(R(6, 2.5), ["12 m", "5 m", null, null], "Rectangle with length 12 m and width 5 m labelled."), m: 1, a: "34 m", w: ["~12 + 5 + 12 + 5~"] },
    { q: "Work out the perimeter of the trapezium.", svg: shp({ pts: [[0, 1.47], [4.2, 1.47], [3.25, 0], [0.95, 0]], u: 50, labs: ["8.4 cm", "3.5 cm", "4.6 cm", "3.5 cm"] }, "Trapezium with bottom 8.4 cm, top 4.6 cm and sloping sides 3.5 cm."), m: 2, a: "20 cm", w: ["~8.4 + 4.6 + 3.5 + 3.5 = 20.0~"] },
    { q: "A regular hexagon has sides of 7.5 cm. Work out its perimeter.", m: 1, a: "45 cm", w: ["~6 × 7.5~"] },
    { q: "A rectangle has a perimeter of 30 cm. Its width is 6 cm. How long is it?", m: 2, a: "9 cm", w: ["~30 − 6 − 6 = 18~", "~18 ÷ 2 = 9~"] }
  ] },
  { name: "Section C – Compound shapes", cols: 2, qs: [
    { q: "Work out the perimeter of the shape.", svg: f([[0, 0], [8, 0], [8, 3], [3, 3], [3, 7], [0, 7]], ["8 cm", "3 cm", "5 cm", "4 cm", "3 cm", "7 cm"], "L-shape with sides 8, 3, 5, 4, 3 and 7 cm."), m: 1, a: "30 cm" },
    { q: "Look at this shape.", svg: f([[0, 0], [10, 0], [10, 4], [6, 4], [6, 9], [0, 9]], ["10 cm", "4 cm", "a", "b", "6 cm", "9 cm"], "L-shape. Top 10 cm, right side 4 cm, bottom 6 cm, left side 9 cm. Two inside sides are a and b."), parts: ["Work out the lengths a and b.", "Work out the perimeter of the shape."], m: 3, a: "(a) a = 4 cm, b = 5 cm (b) 38 cm", w: ["(a) ~a = 10 − 6 = 4~, ~b = 9 − 4 = 5~", "(b) ~10 + 4 + 4 + 5 + 6 + 9~"] },
    { q: "Work out the perimeter of the shape.", svg: f([[0, 0], [12, 0], [12, 6], [8, 6], [8, 3], [4, 3], [4, 6], [0, 6]], ["12 cm", "6 cm", "4 cm", "3 cm", null, "3 cm", "4 cm", "6 cm"], "Rectangle 12 cm by 6 cm with a notch 3 cm deep cut from the middle of the bottom edge. The notch's top edge is not labelled."), m: 2, a: "42 cm", w: ["Missing side: ~12 − 4 − 4 = 4~", "~12 + 6 + 4 + 3 + 4 + 3 + 4 + 6~"] },
    { q: "A farmer wants to put a fence all the way around this field. How much fence does she need?", svg: f([[0, 0], [15, 0], [15, 11], [6, 11], [6, 5], [0, 5]], [null, "11 m", "9 m", null, "6 m", "5 m"], "L-shaped field. Right side 11 m, bottom of the tall part 9 m, the short part sticks out 6 m and is 5 m tall. The top and one inside side are not labelled."), m: 2, a: "52 m", w: ["Top: ~9 + 6 = 15~", "Inside side: ~11 − 5 = 6~", "~15 + 11 + 9 + 6 + 6 + 5 = 52~"] },
    { q: "Spot the mistake. Sara works out the perimeter of a 6 cm by 4 cm rectangle:", lines: ["6 + 4 = 10 cm"], after: "Explain Sara's mistake, then write the correct answer.", m: 2, a: "20 cm", w: ["She only added two sides. A rectangle has four sides: ~6 + 4 + 6 + 4~"] }
  ] }
], [
  { q: "Write a simplified expression for the perimeter of this triangle.", svg: shp({ pts: [[0, 2.6], [4.5, 2.6], [2.25, 0]], u: 44, labs: ["9b", "4a", "4a"] }, "Isosceles triangle with base 9b and two equal sides 4a."), m: 2, a: "8a + 9b" },
  { q: "An equilateral triangle with sides of 10.4 cm has the same perimeter as a square. Work out the side length of the square.", m: 2, a: "7.8 cm", w: ["~3 × 10.4 = 31.2~", "~31.2 ÷ 4 = 7.8~"] },
  { q: "A photo 28 cm long and 15 cm wide is stuck on a piece of card. There is a border 3 cm wide all around it. Work out the perimeter of the card.", m: 2, a: "110 cm", w: ["Card: ~28 + 6 = 34~ cm by ~15 + 6 = 21~ cm", "~2 × (34 + 21) = 110~"] },
  { q: "Three copies of a 5 cm by 3 cm rectangle are joined edge to edge to make a new rectangle. What is the smallest perimeter it can have?", m: 2, a: "28 cm", w: ["Stack them along their long sides: 5 cm by 9 cm", "~2 × (5 + 9) = 28~ (the other way, 15 cm by 3 cm, gives 36 cm)"] },
  { q: "Tom says, \"A shape made from more squares always has a bigger perimeter.\" Give an example to show that Tom is wrong.", m: 2, a: "For example, a 3 by 3 square (9 squares) has perimeter 12, but a 1 by 6 strip (6 squares) has perimeter 14" },
  { q: "A rectangle has a perimeter of 24 cm. Its sides are whole numbers of centimetres. What is the largest area it can have?", m: 2, a: "36 cm²", w: ["Length + width = 12", "6 × 6 = 36 is the largest (5 × 7 = 35, 4 × 8 = 32, ...)"] }
]);

// ---------- Area: M900, M390, M269, M610, M996 ----------
TESTS["y7-area-y7"] = S("Area", [
  { name: "Section A – Area on a grid", note: "Each square is 1 cm by 1 cm.", cols: 2, qs: [
    { q: "Work out the area of the rectangle.", svg: g(R(6, 3), "Rectangle 6 squares by 3 squares."), m: 1, a: "18 cm²" },
    { q: "Work out the area of the shape.", svg: g([[0, 0], [4, 0], [4, 2], [2, 2], [2, 5], [0, 5]], "L-shape on a grid."), m: 1, a: "14 cm²", w: ["Count the squares: ~8 + 6~"] },
    { q: "Work out the area of the triangle.", svg: g([[0, 4], [4, 4], [0, 0]], "Right-angled triangle 4 squares wide and 4 squares tall."), m: 1, a: "8 cm²", w: ["6 whole squares and 4 half squares", "~6 + 2 = 8~"] },
    { q: "Work out the shaded area.", svg: shp({ pts: R(6, 4), grid: true, u: 24, holes: [{ pts: R(2, 1, 2, 1) }] }, "Rectangle 6 by 4 squares with a 2 by 1 hole in it. Drawn on a centimetre square grid."), m: 1, a: "22 cm²", w: ["~24 − 2~"] }
  ] },
  { name: "Section B – Rectangles", cols: 2, qs: [
    { q: "Work out the area of the rectangle.", svg: shp({ pts: R(7, 4), grid: true, gm: 0, u: 30, pad: 46, labs: ["7 cm", "4 cm", null, null] }, "Rectangle 7 cm by 4 cm with a grid inside."), m: 1, a: "28 cm²" },
    { q: "Work out the area of the rectangle.", svg: f(R(6, 4.5), ["12 m", "9 m", "12 m", "9 m"], "Rectangle 12 m by 9 m."), m: 1, a: "108 m²" },
    { q: "Work out the area of a square with sides of 8 cm.", m: 1, a: "64 cm²" },
    { q: "A rectangle has an area of 72 cm². Its width is 6 cm. Work out its length.", m: 2, a: "12 cm", w: ["~72 ÷ 6~"] }
  ] },
  { name: "Section C – Compound shapes", cols: 2, qs: [
    { q: "Work out the area of the shape. It has been split into two rectangles.", svg: f([[0, 0], [9, 0], [9, 4], [4, 4], [4, 10], [0, 10]], ["9 cm", "4 cm", "5 cm", "6 cm", "4 cm", "10 cm"], "L-shape split by a dashed line into a 9 by 4 rectangle and a 4 by 6 rectangle.", { segs: [{ a: [0, 4], b: [4, 4], dash: true, w: 1.6 }] }), m: 2, a: "60 cm²", w: ["~9 × 4 = 36~", "~4 × 6 = 24~", "~36 + 24 = 60~"] },
    { q: "Work out the shaded area.", svg: shp({ pts: R(10, 7), labs: ["10 cm", "7 cm", null, null], holes: [{ pts: R(4, 3, 3, 2), labs: ["4 cm", "3 cm", null, null] }] }, "Rectangle 10 cm by 7 cm with a 4 cm by 3 cm rectangular hole."), m: 2, a: "58 cm²", w: ["~10 × 7 = 70~", "~4 × 3 = 12~", "~70 − 12 = 58~"] },
    { q: "Work out the area of the shape.", svg: f([[0, 0], [12, 0], [12, 5], [7, 5], [7, 9], [0, 9]], ["12 m", "5 m", null, null, "7 m", "9 m"], "L-shape: top 12 m, right side 5 m, bottom 7 m, left side 9 m."), m: 2, a: "88 m²", w: ["Top rectangle: ~12 × 5 = 60~", "Bottom rectangle: ~7 × (9 − 5) = 7 × 4 = 28~", "~60 + 28 = 88~"] },
    { q: "Work out the area of the T-shape.", svg: f([[0, 0], [10, 0], [10, 3], [6, 3], [6, 8], [4, 8], [4, 3], [0, 3]], ["10 cm", "3 cm", null, "5 cm", "2 cm", null, null, null], "T-shape: top bar 10 cm by 3 cm, stem 2 cm wide and 5 cm tall."), m: 2, a: "40 cm²", w: ["Top: ~10 × 3 = 30~", "Stem: ~2 × 5 = 10~"] }
  ] },
  { name: "Section D – Triangles", cols: 2, qs: [
    { q: "Work out the area of the triangle.", svg: shp({ pts: [[0, 6], [8, 6], [0, 0]], labs: ["8 cm", "10 cm", "6 cm"], ra: [0] }, "Right-angled triangle with base 8 cm, height 6 cm and sloping side 10 cm."), m: 1, a: "24 cm²", w: ["~8 × 6 ÷ 2~"] },
    { q: "Work out the area of the triangle.", svg: shp({ pts: [[0, 5], [12, 5], [4, 0]], labs: ["12 cm", "9.4 cm", "6.4 cm"], segs: [ht(4, 0, 5, "5 cm", [1, 0])] }, "Triangle with base 12 cm, sloping sides 6.4 cm and 9.4 cm, and perpendicular height 5 cm."), m: 2, a: "30 cm²", w: ["Use the perpendicular height, not the sloping sides", "~12 × 5 ÷ 2~"] },
    { q: "Work out the area of the triangle.", svg: shp({ pts: [[0, 4], [6, 4], [9, 0]], labs: ["6 cm", null, null], segs: [{ a: [6, 4], b: [9, 4], dash: true, w: 1.4 }, ht(9, 0, 4, "4 cm", [-1, 0])] }, "Obtuse triangle with base 6 cm. The top point is beyond the end of the base. The perpendicular height, 4 cm, is drawn outside the triangle."), m: 2, a: "12 cm²", w: ["~6 × 4 ÷ 2~"] },
    { q: "A triangle has an area of 36 cm² and a base of 9 cm. Work out its perpendicular height.", m: 2, a: "8 cm", w: ["~9 × h ÷ 2 = 36~", "~9 × h = 72~"] },
    { q: "Work out the area of the shape.", svg: shp({ pts: [[0, 3], [4, 0], [8, 3], [8, 8], [0, 8]], labs: [null, null, "5 cm", "8 cm", null], segs: [{ a: [0, 3], b: [8, 3], dash: true, w: 1.4 }, ht(4, 0, 3, "3 cm", [1, 0])], ra: [3, 4] }, "House shape: an 8 cm by 5 cm rectangle with a triangle of height 3 cm on top."), m: 2, a: "52 cm²", w: ["Rectangle: ~8 × 5 = 40~", "Triangle: ~8 × 3 ÷ 2 = 12~"] },
    { q: "Work out the shaded area.", svg: shp({ pts: R(10, 6), labs: ["10 cm", "6 cm", null, null], holes: [{ pts: [[3, 4.5], [7, 4.5], [5, 1.5]] }], segs: [ht(5, 1.5, 4.5, "3 cm", [1, 0])], extra: (Sx) => { const [a, b] = Sx([3, 4.5]), [c] = Sx([7, 4.5]); return `<text x="${(a + c) / 2}" y="${b + 14}" font-size="15" text-anchor="middle" fill="${INK}" dominant-baseline="middle">4 cm</text>`; } }, "Rectangle 10 cm by 6 cm with a triangular hole of base 4 cm and height 3 cm."), m: 2, a: "54 cm²", w: ["~10 × 6 = 60~", "~4 × 3 ÷ 2 = 6~", "~60 − 6 = 54~"] },
    { q: "Spot the mistake. Ali works out the area of a triangle with base 10 cm and height 6 cm:", lines: ["10 × 6 = 60 cm²"], after: "Explain Ali's mistake, then write the correct answer.", m: 2, a: "30 cm²", w: ["He forgot to halve: a triangle is half of a rectangle"] }
  ] }
], [
  { q: "A patio is 3 m by 4 m. It is covered with square tiles 0.5 m by 0.5 m. How many tiles are needed?", m: 2, a: "48 tiles", w: ["6 tiles fit along 3 m and 8 along 4 m", "~6 × 8 = 48~"] },
  { q: "A rectangle has an area of 36 cm². Give three different pairs of whole-number side lengths it could have.", m: 2, a: "For example 1 and 36, 2 and 18, 3 and 12, 4 and 9, 6 and 6" },
  { q: "A square with sides of 6 cm has the same area as a rectangle 4 cm wide. How long is the rectangle?", m: 2, a: "9 cm", w: ["~6 × 6 = 36~", "~36 ÷ 4 = 9~"] },
  { q: "A rectangle 12 cm by 4 cm has the same area as a triangle with a base of 8 cm. Work out the height of the triangle.", m: 2, a: "12 cm", w: ["Rectangle: 48 cm²", "~8 × h ÷ 2 = 48~, so ~4h = 48~"] },
  { q: "A triangle with base 10 cm and height 6 cm has twice the area of a rectangle 3 cm wide. How long is the rectangle?", m: 2, a: "5 cm", w: ["Triangle: ~10 × 6 ÷ 2 = 30~", "Rectangle: ~30 ÷ 2 = 15~", "~15 ÷ 3 = 5~"] }
]);

// ---------- Coordinates and shapes: M618, M230 ----------
const fmtC = (x, y) => `(${String(x).replace("-", "−")}, ${String(y).replace("-", "−")})`;
const grid = (pts, label, o = {}) => big(plot({ xmin: o.x0 ?? -5, xmax: o.x1 ?? 5, ymin: o.y0 ?? -5, ymax: o.y1 ?? 5, u: o.u || 26, xstep: o.xs, ystep: o.ys, gx: o.gx, gy: o.gy }, P => pts.map(p => P.pt(p[0], p[1], p[2], { b: true })).join("") + (o.poly ? P.poly(o.poly) : ""), label));
const sk = (pts, label, show) => shp({ pts: pts.map(p => [p[0], -p[1]]), u: 26, pad: 60, vl: pts.map((p, i) => show && !show[i] ? "?" : fmtC(p[0], p[1])) }, label + " Sketch, not drawn to scale.");
TESTS["y7-coordinates-y7"] = S("Coordinates and Shapes", [
  { name: "Section A – Reading and plotting", qs: [
    { q: "Write down the coordinates of each point.", svg: grid([[4, 1, "A"], [-3, 3, "B"], [-2, -4, "C"], [1, -2, "D"], [0, -3, "E"], [2, 0, "F"]], "Grid from −5 to 5 with points A to F."), m: 3, a: "A(4, 1) B(−3, 3) C(−2, −4) D(1, −2) E(0, −3) F(2, 0)", w: ["Across (x) first, then up or down (y)"] },
    { q: "Which of these points have a y-coordinate of 3?", line: "P(1, 3)   Q(−4, 3)   R(3, −2)   S(−2, 3)   T(3, 1)", m: 1, a: "P, Q and S" },
    { q: "Plot these points on the grid: A(2, −3), B(−4, 1), C(−1, −2), D(0, 4), E(−3, 0)", svg: grid([], "Blank grid from −5 to 5."), m: 2, a: "See the grid", asvg: grid([[2, -3, "A"], [-4, 1, "B"], [-1, -2, "C"], [0, 4, "D"], [-3, 0, "E"]], "Grid with points A to E plotted.") },
    { q: "Each grid line is worth 2 across and 5 up. Write down the coordinates of P and Q.", svg: grid([[6, 15, "P"], [-4, -10, "Q"]], "Grid from −10 to 10 across and −20 to 20 up, with points P and Q.", { x0: -10, x1: 10, y0: -20, y1: 20, u: 14, xs: 2, ys: 5, gx: 2, gy: 5 }), m: 2, a: "P(6, 15) Q(−4, −10)", w: ["Read the scale on each axis carefully"] }
  ] },
  { name: "Section B – Shape problems", qs: [
    { q: "Here is a sketch of a rectangle. Work out its perimeter and its area.", svg: sk([[-2, 4], [5, 4], [5, 1], [-2, 1]], "Rectangle with corners (−2, 4), (5, 4), (5, 1) and (−2, 1)."), m: 2, a: "Perimeter 20 units, area 21 square units", w: ["Width: ~5 − (−2) = 7~", "Height: ~4 − 1 = 3~", "~7 + 3 + 7 + 3 = 20~ and ~7 × 3 = 21~"] },
    { q: "A(−3, 2), B(3, 2) and C(3, −1) are three corners of a rectangle ABCD. Write down the coordinates of D.", m: 1, a: "(−3, −1)", w: ["D is below A and level with C"] },
    { q: "A(0, 4), B(2, 1) and C(0, −3) are three corners of a kite ABCD. The y-axis is its line of symmetry. Write down the coordinates of D.", m: 1, a: "(−2, 1)", w: ["D is the reflection of B in the y-axis"] },
    { q: "Here is a sketch of a square. Work out the coordinates of the missing corner.", svg: sk([[-1, 2], [3, 2], [3, -2], [-1, -2]], "Square with three corners labelled (−1, 2), (3, 2), (3, −2) and the fourth unknown.", [true, true, true, false]), m: 1, a: "(−1, −2)" },
    { q: "Here is a sketch of a rectangle. Two opposite corners are shown.", svg: sk([[-4, 3], [5, 3], [5, -2], [-4, -2]], "Rectangle with corners (−4, 3) and (5, −2) shown and the other two unknown.", [true, false, true, false]), parts: ["Write down the coordinates of the other two corners.", "Work out the perimeter of the rectangle."], m: 3, a: "(a) (5, 3) and (−4, −2) (b) 28 units", w: ["(b) Width: ~5 − (−4) = 9~, height: ~3 − (−2) = 5~", "~9 + 5 + 9 + 5 = 28~"] },
    { q: "One side of a square goes from (0, 0) to (3, 0). There are two places the square could be. Write down the other two corners for each.", m: 2, a: "(0, 3) and (3, 3), or (0, −3) and (3, −3)" },
    { q: "A rectangle is 4 units long and 2 units wide. Two of its corners are (1, 1) and (5, 1). Find all the possible positions of the other two corners.", m: 2, a: "(1, 3) and (5, 3), or (1, −1) and (5, −1)", w: ["(1, 1) to (5, 1) is 4 units, so the other corners are 2 units above or below"] },
    { q: "Spot the mistake. Zak is asked to plot the point (3, −2). He writes:", lines: ["Go 2 down, then 3 across."], after: "He plots a point at (−2, 3). Explain his mistake.", m: 2, a: "The x-coordinate comes first: go 3 right, then 2 down", w: ["He plotted (−2, 3), which is 2 left and 3 up"] }
  ] }
], [
  { q: "Line A goes through (−3, −4) and (5, 4). Line B is the horizontal line through (0, 1). Where do the two lines meet?", m: 2, a: "(2, 1)", w: ["Every point on line A has y one less than x", "On line B, y = 1, so x = 2"] },
  { q: "A is (2, −3) and B is (5, 8). Point C has the same x-coordinate as A. Its y-coordinate is greater than the x-coordinate of A and less than the y-coordinate of B. Its coordinates have one even and one odd number. Write down all the possible points C.", m: 2, a: "(2, 3), (2, 5) or (2, 7)", w: ["x = 2, which is even, so y must be odd", "y is between 2 and 8"] },
  { q: "A(1, 1) and C(5, 5) are opposite corners of a square ABCD. Its sides are parallel to the axes. Work out the other two corners.", m: 2, a: "(1, 5) and (5, 1)" },
  { q: "The diagonals of a square go from (0, 3) to (0, −3) and from (a, 0) to (b, 0). Work out a and b.", m: 2, a: "a = 3, b = −3 (either way round)", w: ["The diagonals of a square are equal and cross at their midpoints", "So the other diagonal is 6 long, centred on (0, 0)"] },
  { q: "A rectangle has corners (−3, 2), (k, 2), (k, −4) and (−3, −4). Its perimeter is 30 units and k is positive. Work out k.", m: 2, a: "k = 6", w: ["Height: ~2 − (−4) = 6~", "~2 × (width + 6) = 30~, so width is 9", "~−3 + 9 = 6~"] }
]);

// ---------- Factors and multiples: M752, M227, M823, M698 ----------
TESTS["y7-factors-multiples"] = S("Factors and Multiples", [
  { name: "Section A – Multiples", qs: [
    { q: "Write down the next two numbers in this list of multiples: 7, 14, 21, ...", m: 1, a: "28, 35" },
    { q: "List the first four multiples of 9.", m: 1, a: "9, 18, 27, 36" },
    { q: "What is the 12th multiple of 8?", m: 1, a: "96", w: ["~12 × 8~"] },
    { q: "Write down all the multiples of 7 in this list.", line: "24   35   42   56   63   70   81", m: 2, a: "35, 42, 56, 63, 70" },
    { q: "List all the multiples of 6 between 40 and 70.", m: 2, a: "42, 48, 54, 60, 66" }
  ] },
  { name: "Section B – Lowest common multiple", qs: [
    { q: "(a) List the first six multiples of 4 and of 6. (b) Write down the lowest common multiple (LCM) of 4 and 6.", m: 2, a: "(a) 4, 8, 12, 16, 20, 24 and 6, 12, 18, 24, 30, 36 (b) 12" },
    { q: "Find the LCM of 8 and 10.", m: 1, a: "40", w: ["Multiples of 10: 10, 20, 30, 40. 40 is the first that is also a multiple of 8"] },
    { q: "Find the LCM of 3, 4 and 10.", m: 2, a: "60", w: ["Multiples of 10: 10, 20, 30, 40, 50, 60", "60 is the first that divides by 3 and by 4"] },
    { q: "A red bus leaves the station every 12 minutes. A blue bus leaves every 18 minutes. They both leave at 9:00. When do they next leave together?", m: 2, a: "9:36", w: ["LCM of 12 and 18 is 36", "36 minutes after 9:00"] }
  ] },
  { name: "Section C – Factors", qs: [
    { q: "Use the divisibility test for 3 to decide whether 3 is a factor of", cols: 2, parts: ["2571", "4162"], m: 2, a: "(a) yes (b) no", w: ["(a) ~2 + 5 + 7 + 1 = 15~, which divides by 3", "(b) ~4 + 1 + 6 + 2 = 13~, which does not"] },
    { q: "15 has four factors. Write down its factor pairs.", m: 1, a: "1 × 15 and 3 × 5" },
    { q: "Write down all eight factors of 30.", m: 2, a: "1, 2, 3, 5, 6, 10, 15, 30", w: ["Pairs: 1 × 30, 2 × 15, 3 × 10, 5 × 6"] },
    { q: "Write down all the factors of 36.", m: 2, a: "1, 2, 3, 4, 6, 9, 12, 18, 36", w: ["Pairs: 1 × 36, 2 × 18, 3 × 12, 4 × 9, 6 × 6", "6 is only written once, so a square number has an odd number of factors"] }
  ] },
  { name: "Section D – Highest common factor", qs: [
    { q: "The factors of 18 are 1, 2, 3, 6, 9, 18. The factors of 24 are 1, 2, 3, 4, 6, 8, 12, 24. Write down the highest common factor (HCF) of 18 and 24.", m: 1, a: "6" },
    { q: "Find the HCF of 10 and 25.", m: 1, a: "5" },
    { q: "Find the HCF of 36 and 48.", m: 1, a: "12", w: ["Factors of 36: 1, 2, 3, 4, 6, 9, 12, 18, 36", "12 is the biggest that also divides 48"] },
    { q: "Find the HCF of 24, 40 and 56.", m: 2, a: "8" },
    { q: "Mo has 48 red sweets and 60 blue sweets. He puts them into identical bags with none left over. What is the greatest number of bags he can make?", m: 2, a: "12 bags", w: ["HCF of 48 and 60 is 12", "Each bag has 4 red and 5 blue"] },
    { q: "Spot the mistake. Isla writes:", lines: ["The LCM of 6 and 9 is 6 × 9 = 54"], after: "Explain Isla's mistake, then write the correct answer.", m: 2, a: "18", w: ["54 is a common multiple, but not the lowest", "Multiples of 9: 9, 18. 18 is also a multiple of 6"] }
  ] }
], [
  { q: "What is the smallest number that divides by both 6 and 8?", m: 1, a: "24" },
  { q: "My number is a multiple of 6. It is between 40 and 60. Its digits add up to 9. What is my number?", m: 2, a: "54", w: ["Multiples of 6: 42, 48, 54, 60", "~5 + 4 = 9~"] },
  { q: "Three factors of my number are 6, 9 and 10. What is the smallest my number could be?", m: 2, a: "90", w: ["It must be a common multiple of 6, 9 and 10", "LCM = 90"] },
  { q: "A class has the smallest number of students that can be split into equal groups of 8 or of 12. How many students would be left over if they were split into groups of 7?", m: 2, a: "3", w: ["LCM of 8 and 12 is 24", "~24 = 3 × 7 + 3~"] },
  { q: "18 and 30 are both multiples of Alex's number. What is the largest number Alex could be thinking of?", m: 2, a: "6", w: ["HCF of 18 and 30"] },
  { q: "Sasha says, \"An odd number cannot have an even factor.\" Is she right? Explain your answer.", m: 2, a: "Yes", w: ["If an even number divided into it, the number would be even times something, which is even"] },
  { q: "A rectangular lawn has an area of 36 m². Its sides are whole numbers of metres. What is the smallest possible perimeter of the lawn?", m: 2, a: "24 m", w: ["Factor pairs of 36: 1 × 36, 2 × 18, 3 × 12, 4 × 9, 6 × 6", "6 by 6 gives ~6 + 6 + 6 + 6 = 24~"] }
]);

// ---------- Primes: M322, M108 ----------
TESTS["y7-primes"] = S("Primes", [
  { name: "Section A – Prime numbers", qs: [
    { q: "Is each number prime?", cols: 4, parts: ["21", "23", "1", "2"], m: 2, a: "(a) no (b) yes (c) no (d) yes", w: ["(a) ~21 = 3 × 7~", "(c) 1 has only one factor", "(d) 2 has exactly two factors, 1 and 2"] },
    { q: "Write down all the prime numbers in this list.", line: "15   17   27   29   33   37   39   41   51", m: 2, a: "17, 29, 37, 41", w: ["27, 33, 39 and 51 all divide by 3"] },
    { q: "List the prime numbers between 50 and 70.", m: 2, a: "53, 59, 61, 67" }
  ] },
  { name: "Section B – Prime factor decomposition", qs: [
    { q: "Write 35 as a product of two prime numbers.", m: 1, a: "5 × 7" },
    { q: "Write 66 as a product of three prime numbers.", m: 1, a: "2 × 3 × 11" },
    { q: "Write 210 as a product of its prime factors.", m: 2, a: "2 × 3 × 5 × 7", asvg: ftree(210, "Factor tree for 210.") },
    { q: "Write 72 as a product of its prime factors. Give your answer in index form.", m: 2, a: "2³ × 3²", w: ["~72 = 2 × 2 × 2 × 3 × 3~"], asvg: ftree(72, "Factor tree for 72.") },
    { q: "Write 150 as a product of its prime factors in index form.", m: 2, a: "2 × 3 × 5²", w: ["~150 = 2 × 3 × 5 × 5~"] },
    { q: "Work out the number with each prime factor decomposition.", cols: 2, parts: ["~2² × 3 × 7~", "~2 × 3² × 5~"], m: 2, a: "(a) 84 (b) 90" },
    { q: "Spot the mistake. Kofi writes:", lines: ["60 = 2 × 30", "so the prime factors of 60 are 2 and 30"], after: "Explain Kofi's mistake, then write 60 as a product of its prime factors.", m: 2, a: "60 = 2² × 3 × 5", w: ["30 is not prime, so keep splitting: ~30 = 2 × 3 × 5~"] },
    { q: "Spot the mistake. Ruby says:", lines: ["1 is a prime number because it only divides by itself."], after: "Explain Ruby's mistake.", m: 2, a: "1 is not prime", w: ["A prime number has exactly two factors. 1 has only one factor"] }
  ] }
], [
  { q: "In a factor tree, 210 splits into 7 and 30. Then 30 splits into □ and 10, and 10 splits into 2 and 5. What number goes in the box?", m: 2, a: "3", w: ["~30 ÷ 10 = 3~", "So ~210 = 2 × 3 × 5 × 7~"] },
  { q: "(a) Write 900 as a product of its prime factors in index form. (b) Use your answer to explain how you know 900 is a square number.", m: 2, a: "(a) 2² × 3² × 5² (b) Every power is even", w: ["(b) ~900 = (2 × 3 × 5)² = 30²~"] },
  { q: "Finley's number is prime. It is a factor of 78. It is odd and bigger than 5. What is Finley's number?", m: 2, a: "13", w: ["~78 = 2 × 3 × 13~"] },
  { q: "Explain why 2 is the only even prime number.", m: 2, a: "Every other even number divides by 2, so it has more than two factors" },
  { q: "What is the largest two-digit prime number?", m: 1, a: "97" },
  { q: "The smallest number with exactly three different prime factors is 30. What is the smallest number with exactly four different prime factors?", m: 2, a: "210", w: ["~2 × 3 × 5 × 7~"] },
  { q: "Find two prime numbers that add to make 40.", m: 1, a: "For example 3 and 37, 11 and 29, or 17 and 23" }
]);

// ---------- Writing and comparing fractions: M158, M939, M410, M671, M335, M601 ----------
// Fraction shading prints as a clear mid grey (the usual worksheet shading is too pale to count).
const dark = s => s.replace(/rgba\(29,78,216,0\.28\)/g, "#bdbdbd");
const B = (n, k) => dark(big(bar(n, k, { w: 260, h: 40 })));
const cs = (rows, label) => { const u = 30; let s = ""; rows.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") s += `<rect x="${6 + x * u}" y="${6 + y * u}" width="${u}" height="${u}" fill="${ch === "#" ? "rgba(29,78,216,0.28)" : "#fff"}" stroke="${INK}" stroke-width="1.6"/>`; })); const W = Math.max(...rows.map(r => r.length)) * u + 12; return svg(W, rows.length * u + 12, s, label, W); };
TESTS["y7-writing-fractions"] = S("Writing and Comparing Fractions", [
  { name: "Section A – Fractions of shapes", qs: [
    { q: "What fraction of each shape is shaded?", svg: side([B(5, 1), B(8, 3), dark(pie(6, 4, { r: 46 }))], ["a", "b", "c"], "a: bar in 5 equal parts with 1 shaded. b: bar in 8 equal parts with 3 shaded. c: circle in 6 equal parts with 4 shaded."), m: 3, a: "(a) {1/5} (b) {3/8} (c) {4/6} = {2/3}" },
    { q: "Shade {3/4} of this rectangle.", svg: fgrid(2, 4, 0, { u: 30 }), m: 1, a: "Any 6 squares shaded", w: ["~8 ÷ 4 = 2~, so {1/4} is 2 squares and {3/4} is 6"] },
    { q: "Shade {2/5} of this rectangle.", svg: B(10, 0), m: 1, a: "Any 4 parts shaded", w: ["{2/5} = {4/10}"] },
    { q: "What fraction of this shape is shaded?", svg: dark(cs(["#o..", "o#..", "oooo", "..o#"], "Shape made of 10 squares with 3 shaded.")), m: 1, a: "{3/10}", w: ["Count all the squares: 10. Shaded: 3"] }
  ] },
  { name: "Section B – Writing fractions", qs: [
    { q: "7 out of 12 students walk to school. What fraction of the students walk?", m: 1, a: "{7/12}" },
    { q: "A bag has 5 red counters and 9 blue counters. What fraction of the counters are red?", m: 1, a: "{5/14}", w: ["Total: ~5 + 9 = 14~"] },
    { q: "What fraction of an hour is 20 minutes? Give your answer in its simplest form.", m: 2, a: "{1/3}", w: ["1 hour = 60 minutes", "{20/60} = {1/3}"] },
    { q: "3 pizzas are shared equally between 4 people. What fraction of a pizza does each person get?", m: 1, a: "{3/4}", w: ["~3 ÷ 4 = {3/4}~"] },
    { q: "Ella eats {3/10} of a cake. What fraction of the cake is left?", m: 1, a: "{7/10}" },
    { q: "A class has 13 boys and 15 girls. What fraction of the class are girls?", m: 1, a: "{15/28}" },
    { q: "A garden is 8 m by 5 m. A patio in it is 3 m by 4 m. What fraction of the garden is the patio? Give your answer in its simplest form.", m: 2, a: "{3/10}", w: ["Garden: 40 m². Patio: 12 m²", "{12/40} = {3/10}"] }
  ] },
  { name: "Section C – Equivalent and simplified fractions", qs: [
    { q: "Find the missing numbers.", cols: 4, parts: ["~{3/5} = {12/□}~", "~{1/4} = {□/28}~", "~{6/7} = {□/42}~", "~{5/8} = {15/□}~"], m: 4, a: "(a) 20 (b) 7 (c) 36 (d) 24" },
    { q: "Find the missing numbers: ~{2/3} = {□/15} = {16/□}~", m: 2, a: "10 and 24", w: ["× 5 and × 8"] },
    { q: "Write each fraction in its simplest form.", cols: 4, parts: ["{6/18}", "{10/15}", "{24/36}", "{35/100}"], m: 4, a: "(a) {1/3} (b) {2/3} (c) {2/3} (d) {7/20}", w: ["(c) Divide by 12, the HCF", "(d) Divide by 5"] },
    { q: "Which of these fractions cannot be simplified?", line: "{9/14}   {9/15}   {8/20}", m: 1, a: "{9/14}", w: ["9 and 14 have no common factor except 1"] },
    { q: "45 of the 60 students in Year 7 have a pet. What fraction have a pet? Give your answer in its simplest form.", m: 2, a: "{3/4}", w: ["{45/60}, divide by 15"] }
  ] },
  { name: "Section D – Comparing and ordering", qs: [
    { q: "Put in order, smallest first:", line: "{5/9}   {2/9}   {8/9}   {4/9}", m: 1, a: "{2/9}, {4/9}, {5/9}, {8/9}" },
    { q: "Which is bigger, {3/4} or {5/8}?", m: 1, a: "{3/4}", w: ["{3/4} = {6/8}"] },
    { q: "Put in order, smallest first:", line: "{3/4}   {5/8}   {1/2}", m: 1, a: "{1/2}, {5/8}, {3/4}", w: ["In eighths: {6/8}, {5/8}, {4/8}"] },
    { q: "Put in order, smallest first:", line: "{7/10}   {3/5}   {13/20}   {1/2}", m: 2, a: "{1/2}, {3/5}, {13/20}, {7/10}", w: ["In twentieths: {14/20}, {12/20}, {13/20}, {10/20}"] },
    { q: "Put in order, smallest first:", line: "{2/3}   {3/4}   {5/8}", m: 2, a: "{5/8}, {2/3}, {3/4}", w: ["In twenty-fourths: {16/24}, {18/24}, {15/24}"] },
    { q: "Which is bigger, {4/7} or {3/5}? Show how you know.", m: 2, a: "{3/5}", w: ["{4/7} = {20/35} and {3/5} = {21/35}"] },
    { q: "Write down a fraction between {1/3} and {1/2}.", m: 1, a: "For example {5/12}", w: ["{1/3} = {4/12} and {1/2} = {6/12}"] }
  ] },
  { name: "Section E – Mixed numbers", qs: [
    { q: "Which of these are improper fractions? Which are mixed numbers?", line: "{7/4}   2{1/3}   {3/8}   {9/5}", m: 1, a: "Improper: {7/4} and {9/5}. Mixed: 2{1/3}" },
    { q: "Write as an improper fraction.", cols: 2, parts: ["1{1/6}", "3{2/5}"], m: 2, a: "(a) {7/6} (b) {17/5}", w: ["(b) ~3 × 5 + 2 = 17~"] },
    { q: "Write as a mixed number.", cols: 2, parts: ["{9/8}", "{23/4}"], m: 2, a: "(a) 1{1/8} (b) 5{3/4}", w: ["(b) ~23 ÷ 4 = 5 r 3~"] },
    { q: "Put in order, smallest first:", line: "{11/4}   2{1/2}   {7/3}   2{5/6}", m: 2, a: "{7/3}, 2{1/2}, {11/4}, 2{5/6}", w: ["As mixed numbers: 2{3/4}, 2{1/2}, 2{1/3}, 2{5/6}", "In twelfths: 2{9/12}, 2{6/12}, 2{4/12}, 2{10/12}"] },
    { q: "Spot the mistake. Leo writes:", lines: ["2/5 is bigger than 2/3 because 5 is bigger than 3."], after: "Explain Leo's mistake.", m: 2, a: "{2/3} is bigger", w: ["A bigger denominator means smaller parts: fifths are smaller than thirds", "{2/5} = {6/15} and {2/3} = {10/15}"] }
  ] }
], [
  { q: "What fraction is exactly halfway between {4/5} and {14/15}?", m: 2, a: "{13/15}", w: ["{4/5} = {12/15}"] },
  { q: "I am thinking of a fraction. In its simplest form it is {3/4}. Its numerator is odd. Its denominator is between 35 and 42. What is my fraction?", m: 2, a: "{27/36}", w: ["Equivalent fractions: {27/36}, {30/40}", "27 is odd"] },
  { q: "What fraction of 1 m is 70 cm? Give your answer in its simplest form.", m: 1, a: "{7/10}", w: ["{70/100}"] },
  { q: "Find the missing numbers: ~{9/4} = {□/20} = {□/100}~", m: 2, a: "45 and 225" },
  { q: "Write down a number that is bigger than {12/5} and smaller than 2{1/2}.", m: 1, a: "For example 2.45 (or {49/20})", w: ["{12/5} = 2.4 and 2{1/2} = 2.5"] },
  { q: "Find A, B and C: ~{3/4} = {A/20} = {12/B} = {C/100}~", m: 2, a: "A = 15, B = 16, C = 75" }
]);

// ---------- Adding and subtracting fractions: M835, M931 ----------
TESTS["y7-adding-fractions"] = S("Adding and Subtracting Fractions", [
  { name: "Section A – Fractions", note: "Give each answer in its simplest form.", qs: [
    { q: "Work out", cols: 2, parts: ["~{2/9} + {5/9}~", "~{7/11} − {3/11}~"], m: 2, a: "(a) {7/9} (b) {4/11}" },
    { q: "Work out", cols: 2, parts: ["~{3/10} + {1/10}~", "~{5/8} − {1/8}~"], m: 2, a: "(a) {2/5} (b) {1/2}", w: ["(a) {4/10} = {2/5}", "(b) {4/8} = {1/2}"] },
    { q: "Work out", cols: 2, parts: ["~{1/3} + {1/6}~", "~{7/10} − {2/5}~"], m: 2, a: "(a) {1/2} (b) {3/10}", w: ["(a) ~{2/6} + {1/6} = {3/6}~", "(b) ~{7/10} − {4/10}~"] },
    { q: "Work out", cols: 2, parts: ["~{1/4} + {2/5}~", "~{5/6} − {3/4}~"], m: 2, a: "(a) {13/20} (b) {1/12}", w: ["(a) ~{5/20} + {8/20}~", "(b) ~{10/12} − {9/12}~"] },
    { q: "Work out ~{1/2} + {1/3} + {1/4}~. Give your answer as a mixed number.", m: 2, a: "1{1/12}", w: ["~{6/12} + {4/12} + {3/12} = {13/12}~"] },
    { q: "Solve ~x + {2/5} = {9/10}~", m: 2, a: "x = {1/2}", w: ["~x = {9/10} − {4/10} = {5/10}~"] },
    { q: "Sam spends {1/3} of his money on food and {1/4} on clothes. What fraction of his money is left?", m: 2, a: "{5/12}", w: ["~{4/12} + {3/12} = {7/12}~", "~1 − {7/12} = {5/12}~"] }
  ] },
  { name: "Section B – Mixed numbers", note: "Give each answer as a mixed number in its simplest form.", qs: [
    { q: "Work out ~2{3/7} + 4~", m: 1, a: "6{3/7}" },
    { q: "Work out ~3 − {2/5}~", m: 1, a: "2{3/5}" },
    { q: "Work out", cols: 2, parts: ["~1{2/7} + 2{3/7}~", "~4{5/9} − 1{2/9}~"], m: 2, a: "(a) 3{5/7} (b) 3{1/3}", w: ["(b) 3{3/9} = 3{1/3}"] },
    { q: "Work out ~2{3/5} + 1{4/5}~", m: 1, a: "4{2/5}", w: ["~3 + {7/5} = 3 + 1{2/5}~"] },
    { q: "Work out ~1{1/4} + 2{1/3}~", m: 2, a: "3{7/12}", w: ["~3 + {3/12} + {4/12}~"] },
    { q: "Work out ~3{1/2} + 1{3/4}~", m: 2, a: "5{1/4}", w: ["~4 + {2/4} + {3/4} = 4 + {5/4}~"] },
    { q: "Work out ~4{5/6} − 2{1/3}~", m: 2, a: "2{1/2}", w: ["~2 + {5/6} − {2/6} = 2{3/6}~"] },
    { q: "Work out ~5{1/5} − 2{3/5}~", m: 2, a: "2{3/5}", w: ["~{26/5} − {13/5} = {13/5}~"] },
    { q: "Work out ~3{1/4} − 1{2/3}~", m: 2, a: "1{7/12}", w: ["~{13/4} − {5/3} = {39/12} − {20/12} = {19/12}~"] },
    { q: "Spot the mistake. Tia writes:", lines: ["{1/3} + {1/4} = {2/7}"], after: "Explain Tia's mistake, then write the correct answer.", m: 2, a: "{7/12}", w: ["She added the denominators. Use a common denominator first", "~{4/12} + {3/12}~"] }
  ] }
], [
  { q: "Find d. Give your answer as a mixed number: ~d + 1{3/8} = 3{1/4}~", m: 2, a: "d = 1{7/8}", w: ["~{26/8} − {11/8} = {15/8}~"] },
  { q: "What improper fraction goes in the box? ~2{1/3} + {5/6} + □ = {11/2}~", m: 2, a: "{7/3}", w: ["~{14/6} + {5/6} = {19/6}~", "~{33/6} − {19/6} = {14/6} = {7/3}~"] },
  { q: "Write down three different pairs of fractions that add to make 1. Use a different denominator for each pair.", m: 2, a: "For example {1/4} and {3/4}, {2/5} and {3/5}, {1/3} and {4/6}" },
  { q: "A shop sells 4{5/8} kg of cheese on Monday and 7{3/4} kg on Tuesday. How much more does it sell on Tuesday?", m: 2, a: "3{1/8} kg", w: ["~3 + {6/8} − {5/8}~"] },
  { q: "A rectangle is 2{1/4} m long and 1{5/6} m wide. Work out its perimeter.", m: 2, a: "8{1/6} m", w: ["~2{1/4} + 1{5/6} = 3 + {3/12} + {10/12} = 4{1/12}~", "~2 × 4{1/12} = 8{2/12}~"] }
]);

// ---------- Single brackets: M637, M237, M792, M100 ----------
TESTS["y7-single-brackets"] = S("Single Brackets", [
  { name: "Section A – The distributive law", qs: [
    { q: "Work out ~7 × 23~ by writing it as ~7 × 20 + 7 × 3~", m: 2, a: "161", w: ["~140 + 21~"] },
    { q: "Work out ~6 × 47 + 6 × 53~ without a calculator.", m: 2, a: "600", w: ["~6 × (47 + 53) = 6 × 100~"] },
    { q: "Work out ~9 × 68 − 9 × 58~", m: 1, a: "90", w: ["~9 × (68 − 58) = 9 × 10~"] },
    { q: "Work out ~8 × 39~ by writing it as ~8 × 40 − 8 × 1~", m: 2, a: "312", w: ["~320 − 8~"] }
  ] },
  { name: "Section B – Expanding brackets", qs: [
    { q: "Expand", cols: 3, parts: ["~4(x + 3)~", "~5(y − 2)~", "~3(2a + 5)~", "~2(4b − 7)~", "~6(3 − 2c)~"], m: 5, a: "(a) 4x + 12 (b) 5y − 10 (c) 6a + 15 (d) 8b − 14 (e) 18 − 12c" },
    { q: "Expand", cols: 2, parts: ["~x(x + 5)~", "~2y(y + 4)~"], m: 2, a: "(a) x² + 5x (b) 2y² + 8y" },
    { q: "Expand ~3(2p + 5q)~", m: 1, a: "6p + 15q" }
  ] },
  { name: "Section C – Expanding and simplifying", qs: [
    { q: "Expand and simplify", cols: 2, parts: ["~3(x + 4) + 5~", "~2(3y + 1) + 4y~"], m: 2, a: "(a) 3x + 17 (b) 10y + 2" },
    { q: "Expand and simplify ~4(a + 2) + 3(a + 5)~", m: 2, a: "7a + 23", w: ["~4a + 8 + 3a + 15~"] },
    { q: "Expand and simplify ~5(b + 3) + 2(b − 4)~", m: 2, a: "7b + 7", w: ["~5b + 15 + 2b − 8~"] },
    { q: "Expand and simplify ~6(c + 2) − 2(c + 3)~", m: 2, a: "4c + 6", w: ["~6c + 12 − 2c − 6~ (the − multiplies both terms)"] },
    { q: "Expand and simplify ~x(x + 3) + 2(x² + 1)~", m: 2, a: "3x² + 3x + 2", w: ["~x² + 3x + 2x² + 2~"] }
  ] },
  { name: "Section D – Factorising", qs: [
    { q: "Factorise", cols: 3, parts: ["~5x + 20~", "~14x + 7~", "~6x + 9~"], m: 3, a: "(a) 5(x + 4) (b) 7(2x + 1) (c) 3(2x + 3)" },
    { q: "Factorise fully ~12x + 18~", m: 2, a: "6(2x + 3)", w: ["The HCF of 12 and 18 is 6"] },
    { q: "Factorise", cols: 2, parts: ["~x² + 7x~", "~4x² + 10x~"], m: 3, a: "(a) x(x + 7) (b) 2x(2x + 5)" },
    { q: "Spot the mistake. Ewan factorises 4x + 8 fully:", lines: ["4x + 8 = 2(2x + 4)"], after: "Explain Ewan's mistake, then write the correct answer.", m: 2, a: "4(x + 2)", w: ["2x + 4 still has a common factor of 2", "Take out the HCF, 4"] },
    { q: "Spot the mistake. Mia writes:", lines: ["3(x − 4) = 3x − 4"], after: "Explain Mia's mistake, then write the correct answer.", m: 2, a: "3x − 12", w: ["The 3 multiplies both terms in the bracket"] }
  ] }
], [
  { q: "Expand and simplify ~2w(4w − 3x) + x(2w − 5x)~", m: 2, a: "8w² − 4wx − 5x²", w: ["~8w² − 6wx + 2wx − 5x²~"] },
  { q: "Expand ~−3y(2y − 7)~", m: 2, a: "−6y² + 21y", w: ["~−3y × −7 = +21y~"] },
  { q: "Write down four different expressions that expand to give ~12x + 36~", m: 2, a: "For example 12(x + 3), 6(2x + 6), 4(3x + 9), 3(4x + 12)" },
  { q: "Factorise fully ~12x²y + 24xy + 9xy²~", m: 2, a: "3xy(4x + 8 + 3y)" },
  { q: "Fill in the boxes: ~2(□x + 3) + 4(x − □) = 10x − 2~", m: 2, a: "3 and 2", w: ["x terms: ~2 × □ + 4 = 10~, so □ = 3", "Numbers: ~6 − 4 × □ = −2~, so □ = 2"] },
  { q: "(a) Expand and simplify ~n(n − 3) + 3(n + 5)~ (b) Explain why the answer is positive for every value of n.", m: 2, a: "(a) n² + 15 (b) n² is never negative, so n² + 15 is at least 15" },
  { q: "A triangle has sides ~4c + 2~, ~5c~ and ~3c + 6~. Write an expression for its perimeter. Factorise your answer fully.", m: 2, a: "4(3c + 2)", w: ["~4c + 2 + 5c + 3c + 6 = 12c + 8~"] }
]);
})();
