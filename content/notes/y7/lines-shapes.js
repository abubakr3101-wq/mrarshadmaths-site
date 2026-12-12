// Year 7 Spring: Line and shape properties. Style guide: docs/worksheet-style.md
// Built to match the Sparx learning points for each code, in order.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { shp, reg, side } = window.Y7D;
const { path } = window.D;

// Two line segments on a square grid.
const pr = (a, b, c, d, label, o = {}) => shp({ pts: [], grid: true, u: o.u || 24, segs: [{ a, b, w: 3, ...(o.s1 || {}) }, { a: c, b: d, w: 3, ...(o.s2 || {}) }] }, label);
// Two line segments with no grid, carrying notation.
const mk = (a, b, c, d, s1, s2, label) => shp({ pts: [], u: 40, pad: 20, segs: [{ a, b, w: 2.5, ...s1 }, { a: c, b: d, w: 2.5, ...s2 }] }, label);

// Quadrilaterals (grid units, y downwards).
const SQ = [[0, 0], [3, 0], [3, 3], [0, 3]], RE = [[0, 0], [5, 0], [5, 3], [0, 3]];
const RH = [[0, 2.6], [3, 2.6], [4.5, 0], [1.5, 0]], PA = [[0, 3], [4, 3], [5.5, 0], [1.5, 0]];
const TR = [[0, 3], [6, 3], [4.5, 0], [1.5, 0]], KI = [[2, 0], [4, 1.5], [2, 5], [0, 1.5]];
const q = (pts, o, label) => shp({ pts, u: 34, ...o }, label);

// ---------- M814 Line properties ----------
NOTES.M814 = {
  notes: [
    { h: "Parallel and perpendicular" },
    { key: ["**Parallel** lines go in the same direction and never meet. They are marked with arrows.", "**Perpendicular** lines meet at a right angle. The right angle is marked with a small square.", "Lines of **equal length** are marked with the same number of dashes."] },
    { ex: { q: "Are the line segments parallel, perpendicular or neither?", svg: side([pr([0, 0], [3, 2], [0, 2], [3, 4], "a"), pr([0, 3], [2, 0], [1, 1], [4, 3], "b"), pr([0, 0], [4, 1], [0, 3], [4, 2], "c")], ["a", "b", "c"], "Three pairs of line segments on a grid."), w: ["a) Both go 3 right and 2 down: **parallel**", "b) One goes 2 right and 3 up, the other 3 right and 2 down: **perpendicular**", "c) They are getting closer together: **neither**"] } },
    { h: "Reading the notation" },
    { ex: { q: "Are the line segments marked as parallel, perpendicular or equal-length?", svg: side([mk([0, 0], [4, 0], [0, 2], [4, 2], { par: 1 }, { par: 1 }, "a"), mk([0, 3], [4, 3], [1, 0], [1, 3], {}, { ra: [1, 0] }, "b"), mk([0, 0], [3, 2], [1, 3], [4, 3], { tick: 2 }, { tick: 2 }, "c")], ["a", "b", "c"], "Three pairs of marked line segments."), w: ["a) Arrows: **parallel**", "b) Right-angle square: **perpendicular**", "c) Matching dashes: **equal-length**"] } },
    { h: "Lines in shapes" },
    { ex: { q: "Write down the two pairs of parallel sides. Which sides are perpendicular to AB?", svg: q(RE, { vl: ["D", "C", "B", "A"], par: [[0, 1], [2, 1], [1, 2], [3, 2]], ra: true }, "Rectangle ABCD with A bottom left, B bottom right, C top right, D top left."), w: ["Matching arrows: **AB and DC**, **AD and BC**", "Right angles at A and B: **AD and BC** are perpendicular to AB"] } },
    { ex: { q: "Which sides are parallel? Write down the pairs of equal-length sides.", svg: q([[0, 5], [4, 5], [4, 2], [2, 0], [0, 2]], { vl: ["A", "B", "C", "D", "E"], par: [[1, 1], [4, 1]], ticks: [[1, 1], [4, 1], [2, 2], [3, 2]], ra: [0, 1] }, "Pentagon ABCDE shaped like a house."), w: ["Arrows: **BC and EA** are parallel", "One dash: **BC and EA**. Two dashes: **CD and DE**"] } },
    { ex: { q: "Draw a rectangle PQRS. Mark it to show PQ is parallel to SR, PQ is the same length as SR, and PQ is perpendicular to QR.", svg: q(RE, { vl: ["S", "R", "Q", "P"], par: [[0, 1], [2, 1]], ticks: [[0, 1], [2, 1]], ra: [2] }, "Rectangle PQRS marked with arrows and dashes on PQ and SR and a right angle at Q."), w: ["Arrows on PQ and SR", "One dash on PQ and on SR", "A right-angle square at Q"] } },
    { tip: "Perpendicular lines do not have to be horizontal and vertical. Check the right angle on the grid." }
  ],
  sheet: {
    title: "Line Properties",
    intro: "Arrows show parallel lines. A square shows a right angle. Dashes show equal lengths.",
    toolkit: ["Parallel: same direction, never meet (arrows)", "Perpendicular: meet at a right angle (square)      Equal length: dashes"],
    sections: [
      { name: "Section A – Fluency", note: "Are the lines parallel, perpendicular or neither?", cols: true, qs: [
        { q: "", svg: pr([0, 0], [4, 0], [0, 2], [4, 2], "Two horizontal segments."), a: "Parallel" },
        { q: "", svg: pr([1, 0], [1, 4], [2, 2], [5, 2], "A vertical and a horizontal segment."), a: "Perpendicular" },
        { q: "", svg: pr([0, 4], [2, 0], [2, 4], [4, 0], "Two segments each going 2 right and 4 up."), a: "Parallel" },
        { q: "", svg: pr([0, 0], [4, 2], [0, 3], [4, 4], "One segment going 4 right 2 down, the other 4 right 1 down."), a: "Neither" },
        { q: "", svg: pr([0, 2], [2, 0], [2, 2], [4, 4], "One segment going 2 right 2 up, the other 2 right 2 down."), a: "Perpendicular" },
        { q: "", svg: pr([0, 3], [1, 0], [2, 0], [5, 1], "One segment going 1 right 3 up, the other 3 right 1 down."), a: "Perpendicular" }
      ] },
      { name: "Section B – Complete the table", note: "Use the shape.", svg: q([[0, 0], [6, 0], [6, 2], [3, 2], [3, 5], [0, 5]], { vl: ["A", "B", "C", "D", "E", "F"], vlo: { 3: [7, 14] } }, "L-shaped hexagon ABCDEF. AB is the top side."), table: { head: ["Side", "Parallel to", "Perpendicular to"], rows: [
        { cells: ["AB", null, null], ans: [null, "CD, EF", "BC, DE, FA"] },
        { cells: ["BC", null, null], ans: [null, "DE, FA", "AB, CD, EF"] },
        { cells: ["DE", null, null], ans: [null, "BC, FA", "AB, CD, EF"] },
        { cells: ["EF", null, null], ans: [null, "AB, CD", "BC, DE, FA"] }
      ] } },
      { name: "Section C – Applied", cols: 2, qs: [
        { q: "Which side is parallel to PQ? Which side is parallel to QR?", svg: q(PA, { vl: ["P", "Q", "R", "S"], par: [[0, 1], [2, 1], [1, 2], [3, 2]] }, "Parallelogram PQRS with arrows on its sides."), a: "SR is parallel to PQ. SP is parallel to QR" },
        { q: "Write down the two pairs of equal-length sides.", svg: q(KI, { vl: ["K", "L", "M", "N"], ticks: [[0, 1], [3, 1], [1, 2], [2, 2]] }, "Kite KLMN with dashes on its sides."), a: "KL and NK; LM and MN" },
        { q: "Which sides are perpendicular to AD?", svg: q([[0, 3], [5, 3], [3, 0], [0, 0]], { vl: ["A", "B", "C", "D"], ra: [0, 3] }, "Right trapezium ABCD with right angles at A and D."), a: "AB and DC", w: ["Right angles at A and D"] },
        { q: "Which pairs of sides are parallel in this shape?", svg: q([[0, 3], [6, 3], [4.5, 0], [1.5, 0]], { vl: ["W", "X", "Y", "Z"], par: [[0, 1], [2, 1]], ticks: [[1, 1], [3, 1]] }, "Trapezium WXYZ with arrows on WX and YZ and dashes on XY and ZW."), a: "WX and YZ" }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Sketch rectangle ABCD. Mark it to show: AB is parallel to DC, AD is the same length as BC, and AB is perpendicular to BC.", a: "Arrows on AB and DC, one dash on AD and BC, right-angle square at B", asvg: q(RE, { vl: ["D", "C", "B", "A"], par: [[0, 1], [2, 1]], ticks: [[1, 1], [3, 1]], ra: [2] }, "Rectangle ABCD with the marks.") },
        { q: "Sketch a kite EFGH. Mark it to show: EF is the same length as EH, and FG is the same length as GH.", a: "One dash on EF and EH, two dashes on FG and GH", asvg: q(KI, { vl: ["E", "F", "G", "H"], ticks: [[0, 1], [3, 1], [1, 2], [2, 2]] }, "Kite EFGH with the marks.") },
        { q: "PQRS is a square. Write down all the pairs of perpendicular sides.", a: "PQ and QR, QR and RS, RS and SP, SP and PQ" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Are the lines parallel, perpendicular or equal-length?", svg: mk([0, 0], [4, 0], [0, 2], [4, 2], { par: 1 }, { par: 1 }, "Two segments marked with arrows."), lines: ["They are perpendicular"], a: "Parallel", w: ["Arrows mean parallel. A right angle would be shown with a square"] },
        { q: "Are the lines parallel, perpendicular or neither?", svg: pr([0, 0], [3, 1], [0, 2], [3, 4], "One segment going 3 right 1 down, the other 3 right 2 down."), lines: ["They are parallel"], a: "Neither", w: ["One goes 3 across and 1 down, the other 3 across and 2 down. They are not the same direction"] }
      ] }
    ],
    ext: { qs: [
      { q: "How many pairs of parallel sides does a regular hexagon have?", svg: shp({ pts: reg(6, 2.2, 0, 0, 30), u: 34 }, "Regular hexagon."), a: "3 pairs", w: ["Each side is parallel to the side opposite it"] },
      { q: "On a square grid, a line goes 3 squares right and 1 square up. Describe a line that is perpendicular to it.", a: "1 square right and 3 squares down (or 1 left and 3 up)" },
      { q: "Can a triangle have a pair of parallel sides? Explain your answer.", a: "No. Any two sides of a triangle meet at a corner, so they cannot be parallel" },
      { q: "Sketch a shape with exactly one pair of parallel sides and two right angles. Mark it with the correct notation.", a: "A right-angled trapezium, with arrows on the two parallel sides and two right-angle squares", asvg: q([[0, 0], [5, 0], [5, 3], [2, 3]], { par: [[0, 1], [2, 1]], ra: [1, 2] }, "Right-angled trapezium.") }
    ] }
  }
};

// ---------- M276 Shape properties ----------
const tri = (pts, o, label) => shp({ pts, u: 34, ...o }, label);
NOTES.M276 = {
  notes: [
    { h: "Types of triangle" },
    { table: { head: ["Triangle", "Sides", "Angles"], rows: [["Equilateral", "3 equal sides", "3 equal angles (all 60°)"], ["Isosceles", "2 equal sides", "2 equal angles"], ["Scalene", "No equal sides", "No equal angles"], ["Right-angled", "", "One angle is 90°"]] } },
    { ex: { q: "Are these triangles equilateral, isosceles or scalene? Sides 5 cm, 5 cm, 5 cm. Sides 6 cm, 6 cm, 4 cm. Sides 3 cm, 5 cm, 7 cm.", w: ["All equal: **equilateral**", "Two equal: **isosceles**", "None equal: **scalene**"] } },
    { ex: { q: "A triangle has angles 70°, 70° and 40°. Another has angles 30°, 60° and 90°. What types are they?", w: ["Two equal angles: **isosceles**", "No equal angles and a 90° angle: **right-angled scalene**"] } },
    { ex: { q: "What type of triangle is this?", svg: tri([[0, 4], [4, 4], [2, 0]], { ticks: [[1, 1], [2, 1]] }, "Triangle with two sides marked with one dash each."), w: ["Two sides have matching dashes", "**Isosceles**"] } },
    { h: "Quadrilaterals" },
    { table: { head: ["Quadrilateral", "Properties"], rows: [["Square", "4 equal sides, 4 right angles, 2 pairs of parallel sides"], ["Rectangle", "4 right angles, opposite sides equal and parallel"], ["Rhombus", "4 equal sides, 2 pairs of parallel sides"], ["Parallelogram", "Opposite sides equal and parallel"], ["Trapezium", "Exactly 1 pair of parallel sides"], ["Kite", "2 pairs of equal sides next to each other, no parallel sides"]] } },
    { ex: { q: "A quadrilateral has two pairs of parallel sides and no right angles. Which types could it be?", w: ["Square and rectangle have right angles, so not those", "**Rhombus** or **parallelogram**"] } },
    { h: "Polygons" },
    { p: "A **polygon** is a closed 2D shape with straight sides. A **regular** polygon has all sides equal and all angles equal." },
    { table: { head: ["Sides", "Name", "Sides", "Name"], rows: [["3", "Triangle", "7", "Heptagon"], ["4", "Quadrilateral", "8", "Octagon"], ["5", "Pentagon", "9", "Nonagon"], ["6", "Hexagon", "10", "Decagon"]] } },
    { ex: { q: "Is each shape a regular polygon, an irregular polygon or not a polygon?", svg: side([shp({ pts: reg(5, 2), u: 30 }, "a"), shp({ pts: [[0, 3], [4, 3], [5, 1], [2, 0], [0, 1]], u: 30 }, "b"), shp({ pts: [], dots: [], segs: [{ a: [0, 3], b: [4, 3], w: 0.1 }, { a: [4, 1], b: [2, -0.3], w: 0.1 }], u: 30, extra: (S) => path(`M${S([0, 3]).join(",")} L${S([4, 3]).join(",")} L${S([4, 1]).join(",")} Q${S([2, -1.2]).join(",")} ${S([0, 3]).join(",")} Z`, { w: 2.4, fill: "rgba(29,78,216,0.10)" }) }, "c")], ["a", "b", "c"], "Three shapes: a regular pentagon, an irregular pentagon and a shape with a curved side."), w: ["a) Equal sides and angles: **regular polygon**", "b) Sides not all equal: **irregular polygon**", "c) It has a curved side: **not a polygon**"] } },
    { tip: "A square is a special rectangle and a special rhombus, so a shape can have more than one name." }
  ],
  sheet: {
    title: "Shape Properties",
    intro: "Use the sides, angles and markings to name each shape.",
    toolkit: ["Equilateral: 3 equal sides   Isosceles: 2 equal sides   Scalene: none equal", "Polygon: closed shape with straight sides   Regular: all sides and angles equal"],
    sections: [
      { name: "Section A – Fluency", note: "Is each triangle equilateral, isosceles or scalene?", cols: 2, qs: [
        { q: "Sides 4 cm, 4 cm, 4 cm", a: "Equilateral" },
        { q: "Sides 7 cm, 7 cm, 3 cm", a: "Isosceles" },
        { q: "Sides 5 cm, 6 cm, 8 cm", a: "Scalene" },
        { q: "Sides 9 cm, 4 cm, 9 cm", a: "Isosceles" },
        { q: "Angles 50°, 50°, 80°", a: "Isosceles" },
        { q: "Angles 35°, 65°, 80°", a: "Scalene" },
        { q: "Angles 60°, 60°, 60°", a: "Equilateral" },
        { q: "Angles 90°, 45°, 45°", a: "Right-angled and isosceles" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Shape", "Pairs of parallel sides", "All sides equal?", "All angles 90°?"], rows: [
        { cells: ["Square", null, null, null], ans: [null, "2", "Yes", "Yes"] },
        { cells: ["Rectangle", null, null, null], ans: [null, "2", "No", "Yes"] },
        { cells: ["Rhombus", null, null, null], ans: [null, "2", "Yes", "No"] },
        { cells: ["Parallelogram", null, null, null], ans: [null, "2", "No", "No"] },
        { cells: ["Trapezium", null, null, null], ans: [null, "1", "No", "No"] },
        { cells: ["Kite", null, null, null], ans: [null, "0", "No", "No"] }
      ] } },
      { name: "Section C – Applied", note: "Write the mathematical name of each shape.", cols: 2, qs: [
        { q: "", svg: q(RH, { ticks: [[0, 1], [1, 1], [2, 1], [3, 1]], par: [[0, 1], [2, 1], [1, 2], [3, 2]] }, "Quadrilateral with 4 equal sides, 2 pairs of parallel sides, no right angles."), a: "Rhombus" },
        { q: "", svg: q(RE, { ra: true, ticks: [[0, 1], [2, 1], [1, 2], [3, 2]] }, "Quadrilateral with 4 right angles and opposite sides equal."), a: "Rectangle" },
        { q: "", svg: q(KI, { ticks: [[0, 1], [3, 1], [1, 2], [2, 2]] }, "Quadrilateral with two pairs of equal sides next to each other."), a: "Kite" },
        { q: "", svg: q([[0, 3], [6, 3], [4.5, 0], [1.5, 0]], { par: [[0, 1], [2, 1]] }, "Quadrilateral with exactly one pair of parallel sides."), a: "Trapezium" },
        { q: "", svg: tri([[0, 4], [3, 4], [0, 0]], { ra: [0] }, "Triangle with a right angle and no equal sides."), a: "Right-angled (scalene) triangle" },
        { q: "", svg: tri(reg(3, 2.4), { ticks: [[0, 1], [1, 1], [2, 1]] }, "Triangle with three equal sides."), a: "Equilateral triangle" }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "A quadrilateral has exactly one pair of parallel sides. What is it?", a: "Trapezium" },
        { q: "A quadrilateral has two pairs of parallel sides and four right angles. Which types could it be?", a: "Square or rectangle" },
        { q: "Is each shape a regular polygon, an irregular polygon or not a polygon?", svg: side([shp({ pts: reg(6, 2), u: 26 }, "a"), shp({ pts: [[0, 2], [2, 0], [5, 0], [5, 3], [1, 4]], u: 26 }, "b"), shp({ pts: [], u: 26, segs: [{ a: [0, 3], b: [0, 0] }, { a: [0, 0], b: [4, 0] }, { a: [4, 0], b: [4, 3] }] }, "c"), shp({ pts: reg(8, 2, 0, 0, 22.5), u: 26 }, "d")], ["a", "b", "c", "d"], "Four shapes: a regular hexagon, an irregular pentagon, an open shape and a regular octagon."), a: "a) Regular polygon (hexagon)  b) Irregular polygon (pentagon)  c) Not a polygon (not closed)  d) Regular polygon (octagon)" },
        { q: "What is the name of a polygon with 7 sides? With 10 sides?", a: "Heptagon; decagon" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "A triangle has angles 40°, 70° and 70°. What type of triangle is it?", lines: ["Scalene, because the angles are not all the same"], a: "Isosceles", w: ["Two of the angles are equal, so it is isosceles"] },
        { q: "Name a polygon with 6 sides.", lines: ["Pentagon"], a: "Hexagon", w: ["A pentagon has 5 sides"] }
      ] }
    ],
    ext: { qs: [
      { q: "Can a triangle be right-angled and isosceles? Sketch an example.", a: "Yes, with angles 90°, 45° and 45°", asvg: tri([[0, 3], [3, 3], [0, 0]], { ra: [0], ticks: [[0, 1], [2, 1]] }, "Right-angled isosceles triangle.") },
      { q: "Explain why a triangle cannot be both right-angled and equilateral.", a: "Every angle in an equilateral triangle is 60°, so none of them can be 90°" },
      { q: "Is a square a rhombus? Explain your answer.", a: "Yes. It has 4 equal sides and 2 pairs of parallel sides, which is all a rhombus needs" },
      { q: "A regular polygon has a perimeter of 45 cm. Each side is 5 cm. What is the name of the polygon?", a: "A regular nonagon", w: ["45 ÷ 5 = 9 sides"] }
    ] }
  }
};

// ---------- M523 Symmetry ----------
const g = (pts, label, o = {}) => shp({ pts, grid: true, u: 22, ...o }, label);
const LSH = [[0, 0], [1, 0], [1, 3], [3, 3], [3, 4], [0, 4]], TSH = [[0, 0], [5, 0], [5, 1], [3, 1], [3, 4], [2, 4], [2, 1], [0, 1]];
const PLUS = [[1, 0], [2, 0], [2, 1], [3, 1], [3, 2], [2, 2], [2, 3], [1, 3], [1, 2], [0, 2], [0, 1], [1, 1]];
const HOUSE = [[0, 2], [2, 0], [4, 2], [3, 2], [3, 4], [1, 4], [1, 2]], ZSH = [[0, 0], [2, 0], [2, 1], [3, 1], [3, 2], [1, 2], [1, 1], [0, 1]];
const PIN = [0, 1, 2, 3].flatMap(k => { const r = (x, y) => { let p = [x, y]; for (let j = 0; j < k; j++) p = [-p[1], p[0]]; return [p[0] + 2, p[1] + 2]; }; return [r(0, -2.2), r(1.1, -1.4), r(0.35, -0.35)]; });
const dash = (a, b) => ({ a, b, dash: true, c: "#1d4ed8", w: 2.2 });
NOTES.M523 = {
  notes: [
    { h: "Lines of symmetry" },
    { p: "A **line of symmetry** is a mirror line. If you fold the shape along it, the two halves match exactly." },
    { ex: { q: "Draw the line of symmetry on this shape.", svg: g(HOUSE, "House shape with a dashed vertical line of symmetry down the middle.", { segs: [dash([2, -0.6], [2, 4.6])] }), w: ["The left half is a reflection of the right half", "The line goes **straight down the middle**"] } },
    { ex: { q: "How many lines of symmetry does each shape have?", svg: side([g([[0, 0], [4, 0], [4, 2], [0, 2]], "Rectangle with its 2 lines of symmetry.", { segs: [dash([2, -0.6], [2, 2.6]), dash([-0.6, 1], [4.6, 1])] }), g(PLUS, "Plus shape with 4 lines of symmetry.", { segs: [dash([1.5, -0.6], [1.5, 3.6]), dash([-0.6, 1.5], [3.6, 1.5]), dash([-0.4, -0.4], [3.4, 3.4]), dash([3.4, -0.4], [-0.4, 3.4])] }), g(LSH, "L shape with no lines of symmetry.")], ["a", "b", "c"], "A rectangle, a plus shape and an L shape."), w: ["a) Rectangle: **2** (the diagonals are not lines of symmetry)", "b) Plus shape: **4**", "c) L shape: **0**"] } },
    { table: { head: ["Shape", "Lines of symmetry", "Order of rotational symmetry"], rows: [["Square", "4", "4"], ["Rectangle", "2", "2"], ["Rhombus", "2", "2"], ["Parallelogram", "0", "2"], ["Kite", "1", "1"], ["Isosceles trapezium", "1", "1"], ["Equilateral triangle", "3", "3"], ["Isosceles triangle", "1", "1"], ["Scalene triangle", "0", "1"]] } },
    { key: ["A regular polygon with n sides has **n** lines of symmetry and rotational symmetry of order **n**."] },
    { h: "Rotational symmetry" },
    { p: "The **order of rotational symmetry** is the number of times a shape looks exactly the same during one full turn. If it only looks the same at the end of the turn, the order is 1 and it has **no** rotational symmetry." },
    { ex: { q: "Write down the order of rotational symmetry of each shape.", svg: side([g(ZSH, "Z shape."), shp({ pts: PA, u: 24 }, "Parallelogram."), shp({ pts: reg(5, 2), u: 24 }, "Regular pentagon.")], ["a", "b", "c"], "A Z shape, a parallelogram and a regular pentagon."), w: ["a) Looks the same after a half turn: **order 2**", "b) Parallelogram: **order 2**", "c) Regular pentagon: **order 5**"] } },
    { tip: "Use tracing paper: trace the shape, turn it, and count how many times it fits on top of itself." }
  ],
  sheet: {
    title: "Symmetry",
    intro: "Fold for lines of symmetry. Turn for rotational symmetry.",
    toolkit: ["Line of symmetry: fold so both halves match", "Order of rotational symmetry: how many times it looks the same in one full turn"],
    sections: [
      { name: "Section A – Fluency", note: "How many lines of symmetry does each shape have?", cols: true, qs: [
        { q: "", svg: g([[0, 0], [4, 0], [4, 2], [0, 2]], "Rectangle 4 by 2."), a: "2" },
        { q: "", svg: g([[0, 0], [3, 0], [3, 3], [0, 3]], "Square 3 by 3."), a: "4" },
        { q: "", svg: g(LSH, "L shape."), a: "0" },
        { q: "", svg: g(TSH, "T shape."), a: "1" },
        { q: "", svg: g(PLUS, "Plus shape."), a: "4" },
        { q: "", svg: g(HOUSE, "House shape."), a: "1" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Shape", "Lines of symmetry", "Order of rotational symmetry"], rows: [
        { cells: ["Square", null, null], ans: [null, "4", "4"] },
        { cells: ["Rectangle", null, null], ans: [null, "2", "2"] },
        { cells: ["Rhombus", null, null], ans: [null, "2", "2"] },
        { cells: ["Parallelogram", null, null], ans: [null, "0", "2"] },
        { cells: ["Kite", null, null], ans: [null, "1", "1"] },
        { cells: ["Equilateral triangle", null, null], ans: [null, "3", "3"] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "Draw the line of symmetry on this shape.", svg: g([[0, 1], [3, 1], [3, 0], [5, 2], [3, 4], [3, 3], [0, 3]], "Arrow shape pointing right."), a: "A horizontal line through the middle of the arrow", asvg: g([[0, 1], [3, 1], [3, 0], [5, 2], [3, 4], [3, 3], [0, 3]], "Arrow with its horizontal line of symmetry.", { segs: [dash([-0.6, 2], [5.6, 2])] }) },
        { q: "Write down the number of lines of symmetry and the order of rotational symmetry of each regular polygon.", svg: side([shp({ pts: reg(5, 2), u: 24 }, "a"), shp({ pts: reg(6, 2, 0, 0, 30), u: 24 }, "b"), shp({ pts: reg(8, 2, 0, 0, 22.5), u: 24 }, "c")], ["a", "b", "c"], "A regular pentagon, a regular hexagon and a regular octagon."), a: "a) 5 lines, order 5   b) 6 lines, order 6   c) 8 lines, order 8" },
        { q: "How many lines of symmetry does a kite have? Draw them on the kite.", svg: q(KI, {}, "A kite."), a: "1", asvg: q(KI, { segs: [dash([2, -0.6], [2, 5.6])] }, "Kite with its vertical line of symmetry.") }
      ] },
      { name: "Section D – Rotational symmetry", note: "Write down the order of rotational symmetry of each shape.", cols: 2, qs: [
        { q: "", svg: g(ZSH, "Z shape."), a: "2" },
        { q: "", svg: shp({ pts: PIN, u: 26 }, "A pinwheel shape with four blades."), a: "4" },
        { q: "", svg: g(TSH, "T shape."), a: "1 (no rotational symmetry)" },
        { q: "", svg: shp({ pts: reg(3, 2.2), u: 30 }, "Equilateral triangle."), a: "3" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "How many lines of symmetry does a rectangle have?", lines: ["4, because the diagonals are lines of symmetry too"], a: "2", w: ["Folding a rectangle along a diagonal does not make the two halves match"] },
        { q: "What is the order of rotational symmetry of a kite?", lines: ["Order 0"], a: "Order 1", w: ["Every shape looks the same after a full turn, so the lowest order is 1"] }
      ] }
    ],
    ext: { qs: [
      { q: "A regular polygon has 9 lines of symmetry. What is its name, and what is its order of rotational symmetry?", a: "A regular nonagon, order 9" },
      { q: "Which of these capital letters have rotational symmetry of order 2? H, N, S, T, E, Z", a: "H, N, S and Z" },
      { q: "Sketch a quadrilateral with exactly 1 line of symmetry and no rotational symmetry. Name it.", a: "A kite (or an isosceles trapezium)", asvg: q(KI, { segs: [dash([2, -0.6], [2, 5.6])] }, "Kite with its line of symmetry.") },
      { q: "A quadrilateral has rotational symmetry of order 2 but no lines of symmetry. What is it?", a: "A parallelogram" }
    ] }
  }
};

// ---------- Your turn and Fill in the gaps ----------
const PPN = ["parallel", "perpendicular", "neither"];
const ppn = i => ({ pick: PPN, i });
NOTES.M814.t = [
  ["Are the line segments parallel, perpendicular or neither?", [["a", ppn(1)], ["b", ppn(0)], ["c", ppn(2)]], "Count squares across and up for each segment.", ["a) One goes 3 right and 1 up, the other 1 right and 3 down: **perpendicular**", "b) Both go 2 right and 3 up: **parallel**", "c) They get further apart: **neither**"], { svg: side([pr([0, 1], [3, 0], [1, 1], [2, 4], "a"), pr([0, 3], [2, 0], [2, 4], [4, 1], "b"), pr([0, 0], [4, 1], [0, 2], [4, 4], "c")], ["a", "b", "c"], "Three pairs of line segments on a grid.") }],
  ["Which notation shows that two lines are perpendicular?", { pick: ["Matching arrows", "A small square at the corner", "Matching dashes"], i: 1 }, "Perpendicular lines meet at a right angle.", ["A small square shows a right angle"]],
  ["Use rectangle ABCD above. Which side is parallel to AD?", { pick: ["AB", "BC", "CD"], i: 1 }, "Look for the matching arrows.", ["AD and BC have matching arrows: BC"]],
  ["Use the pentagon ABCDE above. Which side is the same length as CD?", { pick: ["AB", "BC", "DE", "EA"], i: 2 }, "Look for the matching dashes.", ["CD and DE both have two dashes: DE"]],
  ["In rectangle PQRS, which side is perpendicular to PQ at Q?", { pick: ["SR", "QR", "PS"], i: 1 }, "It meets PQ at a right angle at Q.", ["QR meets PQ at Q at a right angle"]]
];
NOTES.M814.g = [["[?Parallel] lines go in the same direction and never meet.", "[?Perpendicular] lines meet at a right angle.", "Sides of equal length are marked with matching [?dashes]."], ["Parallel", "Perpendicular", "dashes", "arrows"]];
const TRI = ["equilateral", "isosceles", "scalene"];
NOTES.M276.t = [
  ["What type is each triangle?", [["a) sides 7 cm, 7 cm, 7 cm", { pick: TRI, i: 0 }], ["b) sides 4 cm, 6 cm, 8 cm", { pick: TRI, i: 2 }], ["c) sides 9 cm, 5 cm, 9 cm", { pick: TRI, i: 1 }]], "Count how many sides are equal.", ["a) All equal: **equilateral**", "b) None equal: **scalene**", "c) Two equal: **isosceles**"]],
  ["A triangle has angles 60°, 60° and 60°. Another has angles 50°, 50° and 80°. What types are they?", [["First", { pick: TRI, i: 0 }], ["Second", { pick: TRI, i: 1 }]], "Equal angles go with equal sides.", ["All angles equal: **equilateral**", "Two equal angles: **isosceles**"]],
  ["A triangle has all three sides marked with different numbers of dashes. What type is it?", { pick: TRI, i: 2 }, "Different dashes mean different lengths.", ["No sides equal: scalene"]],
  ["A quadrilateral has 4 equal sides and 4 right angles. What is it?", { pick: ["square", "rhombus", "rectangle", "kite"], i: 0 }, "Equal sides and right angles.", ["square"]],
  ["Is each shape a regular polygon, an irregular polygon or not a polygon?", [["a) an equilateral triangle", { pick: ["regular", "irregular", "not a polygon"], i: 0 }], ["b) a circle", { pick: ["regular", "irregular", "not a polygon"], i: 2 }], ["c) a rectangle 5 cm by 3 cm", { pick: ["regular", "irregular", "not a polygon"], i: 1 }]], "A polygon has only straight sides. Regular means all sides and angles are equal.", ["a) **regular**", "b) curved: **not a polygon**", "c) sides not all equal: **irregular**"]]
];
NOTES.M276.g = [["An [?isosceles] triangle has two equal sides.", "A [?scalene] triangle has no equal sides.", "A regular polygon has all sides and all [?angles] equal."], ["isosceles", "scalene", "equilateral", "angles"]];
NOTES.M523.t = [
  ["How many lines of symmetry does this T shape have?", 1, "Imagine folding it so the halves match exactly.", ["A vertical line down the middle of the stem", "1"], { svg: g(TSH, "T shape.") }],
  ["How many lines of symmetry does each shape have?", [["a) square", 4], ["b) Z shape above", 0], ["c) regular hexagon", 6]], "A regular polygon with n sides has n lines of symmetry.", ["a) **4**", "b) **0**", "c) **6**"]],
  ["Write down the order of rotational symmetry of each shape.", [["a) rectangle", 2], ["b) plus shape", 4], ["c) regular hexagon", 6]], "Count how many times the shape fits on top of itself in one full turn.", ["a) **order 2**", "b) **order 4**", "c) **order 6**"]]
];
NOTES.M523.g = [["A square has [?4] lines of symmetry.", "A regular pentagon has rotational symmetry of order [?5].", "A shape that only fits on itself once in a full turn has order [?1]."], ["1", "4", "5"]];
})();
