// Year 7 Spring: Perimeter. Style guide: docs/worksheet-style.md
// Built to match the Sparx learning points for each code, in order.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { shp, reg, side } = window.Y7D;
const g = (pts, label, u = 24) => shp({ pts, grid: true, u }, label + " Drawn on a centimetre square grid.");
const f = (pts, labs, label, o = {}) => shp({ pts, labs, ra: true, ...o }, label);
const R = (w, h) => [[0, 0], [w, 0], [w, h], [0, h]];

// ---------- M920 Finding perimeters using grids ----------
NOTES.M920 = {
  notes: [
    { h: "What is perimeter?" },
    { p: "The **perimeter** is the total distance around the outside of a shape. On a centimetre grid, count the edges around the outside. Each edge is 1 cm." },
    { ex: { q: "Work out the perimeter of the rectangle.", svg: g(R(5, 2), "Rectangle 5 squares by 2 squares."), w: ["5 + 2 + 5 + 2", "**14 cm**"] } },
    { h: "Compound shapes" },
    { ex: { q: "Work out the perimeter of the shape.", svg: g([[0, 0], [2, 0], [2, 2], [4, 2], [4, 3], [0, 3]], "L shape made from two rectangles."), w: ["Start at a corner and go round: 2 + 2 + 2 + 1 + 4 + 3", "**14 cm**"] } },
    { ex: { q: "Work out the perimeter of the shape.", svg: g([[0, 0], [1, 0], [1, 2], [3, 2], [3, 0], [4, 0], [4, 3], [0, 3]], "U shape made from three rectangles."), w: ["1 + 2 + 2 + 2 + 1 + 3 + 4 + 3", "**18 cm**", "Do not forget the edges inside the gap"] } },
    { tip: "Put a dot on your starting corner so you know when you are back where you began." }
  ],
  sheet: {
    title: "Perimeters on a Grid",
    intro: "Each square on the grid is 1 cm by 1 cm.",
    toolkit: ["Perimeter = total distance around the outside", "Count every edge on the outside, including edges going in and out"],
    sections: [
      { name: "Section A – Fluency", note: "Work out the perimeter of each shape.", cols: true, qs: [
        { q: "", svg: g(R(4, 3), "Rectangle 4 by 3."), a: "14 cm" },
        { q: "", svg: g(R(6, 1), "Rectangle 6 by 1."), a: "14 cm" },
        { q: "", svg: g(R(3, 3), "Square 3 by 3."), a: "12 cm" },
        { q: "", svg: g([[0, 0], [3, 0], [3, 1], [1, 1], [1, 4], [0, 4]], "L shape."), a: "14 cm" },
        { q: "", svg: g([[0, 0], [2, 0], [2, 3], [5, 3], [5, 5], [0, 5]], "L shape."), a: "20 cm" },
        { q: "", svg: g([[0, 0], [5, 0], [5, 1], [3, 1], [3, 4], [2, 4], [2, 1], [0, 1]], "T shape."), a: "18 cm" }
      ] },
      { name: "Section B – Complete the table", note: "Each row is a rectangle drawn on a centimetre grid.", table: { head: ["Length", "Width", "Perimeter"], rows: [
        { cells: ["6 cm", "2 cm", null], ans: [null, null, "16 cm"] },
        { cells: ["7 cm", "3 cm", null], ans: [null, null, "20 cm"] },
        { cells: ["4 cm", "4 cm", null], ans: [null, null, "16 cm"] },
        { cells: [null, "3 cm", "18 cm"], ans: ["6 cm", null, null] },
        { cells: ["5 cm", null, "14 cm"], ans: [null, "2 cm", null] }
      ] } },
      { name: "Section C – Applied", note: "Work out the perimeter of each shape.", cols: 2, qs: [
        { q: "", svg: g([[0, 0], [1, 0], [1, 2], [3, 2], [3, 0], [4, 0], [4, 3], [0, 3]], "U shape."), a: "18 cm" },
        { q: "", svg: g([[1, 0], [2, 0], [2, 1], [3, 1], [3, 2], [2, 2], [2, 3], [1, 3], [1, 2], [0, 2], [0, 1], [1, 1]], "Plus shape."), a: "12 cm" },
        { q: "", svg: g([[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2], [3, 3], [0, 3]], "Staircase shape."), a: "12 cm" },
        { q: "", svg: g([[0, 0], [1, 0], [1, 1], [2, 1], [2, 0], [3, 0], [3, 3], [2, 3], [2, 2], [1, 2], [1, 3], [0, 3]], "H shape."), a: "16 cm" }
      ] },
      { name: "Section D – Working backwards", qs: [
        { q: "A rectangle on a centimetre grid has a perimeter of 16 cm. Its length is 5 cm. What is its width?", a: "3 cm", w: ["5 + 5 = 10", "16 − 10 = 6", "6 ÷ 2"] },
        { q: "Draw two different rectangles that each have a perimeter of 12 cm.", svg: shp({ pts: [], grid: true, gm: 0, u: 22, segs: [{ a: [0, 0], b: [12, 0], w: 0.1 }, { a: [0, 6], b: [0, 6], w: 0.1 }] }, "Empty centimetre grid."), a: "Any two of: 5 cm by 1 cm, 4 cm by 2 cm, 3 cm by 3 cm" },
        { q: "Which shape has the bigger perimeter, and by how much?", svg: side([g(R(2, 2), "a"), g(R(4, 1), "b")], ["A", "B"], "Shape A is a 2 by 2 square. Shape B is a 4 by 1 rectangle."), a: "B, by 2 cm", w: ["A: 8 cm", "B: 10 cm"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out the perimeter of the rectangle.", svg: g(R(4, 2), "Rectangle 4 by 2."), lines: ["Perimeter = 4 + 2 = 6 cm"], a: "12 cm", w: ["There are four sides: 4 + 2 + 4 + 2"] },
        { q: "Work out the perimeter of the shape.", svg: g([[0, 0], [2, 0], [2, 2], [4, 2], [4, 4], [0, 4]], "L shape."), lines: ["I counted 12 squares, so the perimeter is 12 cm"], a: "16 cm", w: ["Counting squares gives the area. Count the edges around the outside: 2 + 2 + 2 + 2 + 4 + 4"] }
      ] }
    ],
    ext: { qs: [
      { q: "Five 1 cm squares are joined edge to edge to make a shape. What is the largest possible perimeter? What is the smallest?", a: "Largest 12 cm, smallest 10 cm", w: ["5 squares in a row: 5 + 1 + 5 + 1 = 12", "A 2 by 2 square with one extra square: 10"] },
      { q: "A rectangle has a perimeter of 20 cm. Its sides are whole numbers. List all the possible lengths and widths.", a: "9 by 1, 8 by 2, 7 by 3, 6 by 4, 5 by 5", w: ["Length + width = 10"] },
      { q: "A square has the same perimeter as a 7 cm by 3 cm rectangle. How long is each side of the square?", a: "5 cm", w: ["Rectangle: 7 + 3 + 7 + 3 = 20", "20 ÷ 4"] },
      { q: "A 2 cm by 2 cm square is cut from one corner of a 6 cm by 4 cm rectangle. What is the perimeter of the new shape?", svg: g([[0, 0], [4, 0], [4, 2], [6, 2], [6, 4], [0, 4]], "6 by 4 rectangle with a 2 by 2 square removed from the top right corner."), a: "20 cm (the same as the rectangle)", w: ["4 + 2 + 2 + 2 + 6 + 4"] }
    ] }
  }
};

// ---------- M635 Perimeter of rectangles and simple shapes ----------
const TRAP = [[0, 4], [8.6, 4], [6.5, 0], [0.6, 0]];
NOTES.M635 = {
  notes: [
    { h: "Adding the sides" },
    { p: "Add up the lengths of all the sides. Remember the units." },
    { ex: { q: "Work out the perimeter of the rectangle.", svg: f(R(6, 4), ["6 cm", "4 cm", "6 cm", "4 cm"], "Rectangle 6 cm by 4 cm."), w: ["6 + 4 + 6 + 4", "**20 cm**"] } },
    { ex: { q: "Work out the perimeter of the triangle.", svg: f([[0, 5], [8, 5], [5, 0]], ["8 cm", "6 cm", "7 cm"], "Triangle with sides 8 cm, 6 cm and 7 cm.", { ra: [] }), w: ["8 + 6 + 7 = 21", "**21 cm**"] } },
    { h: "Rectangles with two sides given" },
    { p: "Opposite sides of a rectangle are equal, so each length appears twice." },
    { ex: { q: "Work out the perimeter of the rectangle.", svg: f(R(12, 5), ["12 cm", "5 cm", null, null], "Rectangle 12 cm by 5 cm with two sides labelled."), w: ["12 + 5 + 12 + 5", "**34 cm**"] } },
    { ex: { q: "Work out the perimeter of the shape.", svg: f(TRAP, ["8.6 cm", "4.5 cm", "5.9 cm", "4.1 cm"], "Trapezium with sides 8.6, 4.5, 5.9 and 4.1 cm.", { ra: [] }), w: ["8.6 + 4.5 + 5.9 + 4.1", "**23.1 cm**"] } },
    { h: "Regular polygons" },
    { ex: { q: "Work out the perimeter of a regular pentagon with a side length of 7 cm.", w: ["A pentagon has 5 equal sides", "5 × 7 = **35 cm**"] } },
    { h: "Working backwards" },
    { ex: { q: "The perimeter of the rectangle is 26 cm. What is the value of f?", svg: f(R(7, 6), ["f", "6 cm", null, null], "Rectangle with length f and width 6 cm."), w: ["The two widths: 6 + 6 = 12", "26 − 12 = 14 for the two lengths", "f = 14 ÷ 2 = **7 cm**"] } },
    { tip: "If only two sides of a rectangle are labelled, you still need to add four sides." }
  ],
  sheet: {
    title: "Perimeter of Rectangles and Simple Shapes",
    intro: "Add up the lengths of all the sides.",
    toolkit: ["Perimeter = sum of all the sides", "Rectangle: length + width + length + width"],
    sections: [
      { name: "Section A – Fluency", note: "Work out the perimeter of each shape.", cols: 2, qs: [
        { q: "", svg: f(R(8, 3), ["8 cm", "3 cm", "8 cm", "3 cm"], "Rectangle 8 cm by 3 cm."), a: "22 cm" },
        { q: "", svg: f([[0, 5], [7, 5], [2.5, 1.2]], ["7 cm", "6 cm", "5 cm"], "Triangle with sides 7, 6 and 5 cm.", { ra: [] }), a: "18 cm" },
        { q: "", svg: f(R(9, 4), ["9 m", "4 m", null, null], "Rectangle 9 m by 4 m."), a: "26 m" },
        { q: "", svg: f(R(4, 4), ["6 cm", null, null, null], "Square with side 6 cm.", { ticks: [[0, 1], [1, 1], [2, 1], [3, 1]] }), a: "24 cm" },
        { q: "", svg: f([[0, 3], [7.8, 3], [5.6, 0], [2.2, 0]], ["7.8 cm", "4.2 cm", "3.5 cm", "4.2 cm"], "Trapezium with sides 7.8, 4.2, 3.5 and 4.2 cm.", { ra: [] }), a: "19.7 cm" },
        { q: "", svg: f([[0, 2], [4.5, 2], [1.4, 0]], ["4.5 cm", "3.1 cm", "2.4 cm"], "Triangle with sides 4.5, 3.1 and 2.4 cm.", { ra: [] }), a: "10 cm" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Regular shape", "Side length", "Perimeter"], rows: [
        { cells: ["Pentagon", "7 cm", null], ans: [null, null, "35 cm"] },
        { cells: ["Hexagon", "4.5 cm", null], ans: [null, null, "27 cm"] },
        { cells: ["Equilateral triangle", null, "18 cm"], ans: [null, "6 cm", null] },
        { cells: ["Octagon", "2.5 cm", null], ans: [null, null, "20 cm"] },
        { cells: ["Square", null, "30 cm"], ans: [null, "7.5 cm", null] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "A field is a rectangle 45 m long and 30 m wide. How much fencing is needed to go all the way round it?", a: "150 m", w: ["45 + 30 + 45 + 30"] },
        { q: "A photo frame is a rectangle 18 cm by 12.5 cm. What is its perimeter?", a: "61 cm", w: ["18 + 12.5 + 18 + 12.5"] },
        { q: "A regular hexagon has sides of 9 cm. What is its perimeter?", a: "54 cm", w: ["6 × 9"] },
        { q: "A triangle has sides of 6.5 cm, 6.5 cm and 4 cm. What is its perimeter?", a: "17 cm" }
      ] },
      { name: "Section D – Working backwards", qs: [
        { q: "The perimeter of the rectangle is 34 cm. What is the value of t?", svg: f(R(12, 5), ["t", "5 cm", null, null], "Rectangle with length t and width 5 cm."), a: "t = 12 cm", w: ["34 − 5 − 5 = 24", "24 ÷ 2"] },
        { q: "A rectangle has a perimeter of 40 cm. Its length is 13 cm. What is its width?", a: "7 cm", w: ["40 − 26 = 14", "14 ÷ 2"] },
        { q: "A square has a perimeter of 34 cm. How long is each side?", a: "8.5 cm", w: ["34 ÷ 4"] },
        { q: "An isosceles triangle has a perimeter of 25 cm. Its base is 7 cm. How long is each of the other two sides?", a: "9 cm", w: ["25 − 7 = 18", "18 ÷ 2"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out the perimeter of the rectangle.", svg: f(R(9, 4), ["9 cm", "4 cm", null, null], "Rectangle 9 cm by 4 cm."), lines: ["9 + 4 = 13 cm"], a: "26 cm", w: ["A rectangle has four sides: 9 + 4 + 9 + 4"] },
        { q: "Work out the perimeter of a regular pentagon with sides of 6 cm.", lines: ["6 × 4 = 24 cm"], a: "30 cm", w: ["A pentagon has 5 sides: 6 × 5"] }
      ] }
    ],
    ext: { qs: [
      { q: "The length of a rectangle is twice its width. Its perimeter is 36 cm. Find the length and the width.", a: "Length 12 cm, width 6 cm", w: ["Perimeter = 6 widths", "36 ÷ 6 = 6"] },
      { q: "An equilateral triangle has the same perimeter as a square with sides of 6 cm. How long is each side of the triangle?", a: "8 cm", w: ["Square: 4 × 6 = 24", "24 ÷ 3"] },
      { q: "A regular octagon has a perimeter of 3.2 m. How long is each side in centimetres?", a: "40 cm", w: ["3.2 m = 320 cm", "320 ÷ 8"] },
      { q: "A rectangular garden is 12 m by 8 m. A fence goes all the way round, except for a gate 1.5 m wide. How long is the fence?", a: "38.5 m", w: ["12 + 8 + 12 + 8 = 40", "40 − 1.5"] }
    ] }
  }
};

// ---------- M690 Perimeter of compound shapes ----------
NOTES.M690 = {
  notes: [
    { h: "All sides given" },
    { ex: { q: "Work out the perimeter of the shape.", svg: f([[0, 0], [10, 0], [10, 4], [4, 4], [4, 9], [0, 9]], ["10 cm", "4 cm", "6 cm", "5 cm", "4 cm", "9 cm"], "L shape with all six sides labelled."), w: ["10 + 4 + 6 + 5 + 4 + 9", "**38 cm**"] } },
    { h: "Finding missing sides" },
    { p: "Opposite sides of the whole shape must match. Add or subtract to find a missing length." },
    { ex: { q: "Find the values of a and b.", svg: f([[0, 0], [12, 0], [12, 3], [5, 3], [5, 9], [0, 9]], ["12 cm", "3 cm", "a", "b", "5 cm", "9 cm"], "L shape with two missing sides a and b."), w: ["Across: a + 5 = 12, so **a = 7 cm**", "Down: 3 + b = 9, so **b = 6 cm**"] } },
    { ex: { q: "Work out the value of x, then the perimeter of the shape.", svg: f([[0, 0], [14, 0], [14, 5], [6, 5], [6, 15], [0, 15]], ["14 cm", "5 cm", "x", "10 cm", "6 cm", "15 cm"], "L shape with one missing side x."), w: ["x = 14 − 6 = **8 cm**", "14 + 5 + 8 + 10 + 6 + 15 = **58 cm**"] } },
    { h: "Real-life problems" },
    { ex: { q: "Marco is putting a new fence around his garden. He has 28 m of fencing. Is that enough?", svg: f([[0, 0], [8, 0], [8, 3], [5, 3], [5, 7], [0, 7]], ["8 m", "3 m", null, null, "5 m", "7 m"], "L-shaped garden with four sides labelled."), w: ["Missing sides: 8 − 5 = 3 m and 7 − 3 = 4 m", "8 + 3 + 3 + 4 + 5 + 7 = 30 m", "**No**, he needs 30 m, which is 2 m more"] } },
    { tip: "Before adding, check you have a length for every side. Count the sides of the shape first." }
  ],
  sheet: {
    title: "Perimeter of Compound Shapes",
    intro: "Find any missing sides first, then add all the sides.",
    toolkit: ["Opposite sides of the whole shape add up to the same total", "Count the sides so you do not miss any"],
    sections: [
      { name: "Section A – Fluency", note: "Work out the perimeter of each shape.", cols: 2, qs: [
        { q: "", svg: f([[0, 0], [6, 0], [6, 2], [2, 2], [2, 5], [0, 5]], ["6 cm", "2 cm", "4 cm", "3 cm", "2 cm", "5 cm"], "L shape."), a: "22 cm" },
        { q: "", svg: f([[0, 0], [9, 0], [9, 3], [6, 3], [6, 8], [3, 8], [3, 3], [0, 3]], ["9 cm", "3 cm", "3 cm", "5 cm", "3 cm", "5 cm", "3 cm", "3 cm"], "T shape."), a: "34 cm" },
        { q: "", svg: f([[0, 0], [5, 0], [5, 6], [3, 6], [3, 2], [0, 2]], ["5 m", "6 m", "2 m", "4 m", "3 m", "2 m"], "L shape."), a: "22 m" },
        { q: "", svg: f([[0, 0], [2, 0], [2, 4], [5, 4], [5, 0], [7, 0], [7, 6], [0, 6]], ["2 cm", "4 cm", "3 cm", "4 cm", "2 cm", "6 cm", "7 cm", "6 cm"], "U shape."), a: "34 cm" }
      ] },
      { name: "Section B – Complete the table", note: "Use the shape.", svg: f([[0, 0], [11, 0], [11, 4], [6, 4], [6, 9], [0, 9]], ["11 cm", "4 cm", "a", "b", "6 cm", "9 cm"], "L shape with missing sides a and b."), table: { head: ["Length", "Value"], rows: [
        { cells: ["a", null], ans: [null, "5 cm"] },
        { cells: ["b", null], ans: [null, "5 cm"] },
        { cells: ["Perimeter", null], ans: [null, "40 cm"] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "Work out the value of x, then the perimeter of the shape.", svg: f([[0, 0], [12, 0], [12, 5], [7, 5], [7, 8], [0, 8]], ["12 cm", "5 cm", "x", "3 cm", "7 cm", "8 cm"], "L shape with missing side x."), a: "x = 5 cm, perimeter 40 cm", w: ["x = 12 − 7", "12 + 5 + 5 + 3 + 7 + 8"] },
        { q: "Luisa has 35 m of fencing to go around her garden. Is that enough?", svg: f([[0, 0], [10, 0], [10, 4], [6, 4], [6, 9], [0, 9]], ["10 m", "4 m", null, null, "6 m", "9 m"], "L-shaped garden with four sides labelled."), a: "No. She needs 38 m, which is 3 m more", w: ["Missing sides: 10 − 6 = 4 m and 9 − 4 = 5 m", "10 + 4 + 4 + 5 + 6 + 9 = 38"] },
        { q: "Work out the perimeter of the shape.", svg: f([[0, 0], [10, 0], [10, 2], [6, 2], [6, 7], [4, 7], [4, 2], [0, 2]], ["10 cm", "2 cm", null, "5 cm", "2 cm", null, null, "2 cm"], "T shape with some sides labelled."), a: "34 cm", w: ["The two short top edges: (10 − 2) ÷ 2 = 4 cm each", "The hidden side of the stem is also 5 cm", "10 + 2 + 4 + 5 + 2 + 5 + 4 + 2"] }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Work out the perimeter of the shape.", svg: f([[0, 0], [3, 0], [3, 2], [6, 2], [6, 5], [0, 5]], ["3 cm", null, null, "3 cm", "6 cm", "5 cm"], "Step shape with two sides missing."), a: "22 cm", w: ["Missing sides: 5 − 3 = 2 cm and 6 − 3 = 3 cm", "3 + 2 + 3 + 3 + 6 + 5"] },
        { q: "The perimeter of this shape is 30 cm. Find the value of y.", svg: f([[0, 0], [8, 0], [8, 3], [3, 3], [3, 7], [0, 7]], ["8 cm", "3 cm", null, null, "3 cm", "y"], "L shape with side y."), a: "y = 7 cm", w: ["The perimeter is the same as an 8 by y rectangle", "8 + 8 = 16", "30 − 16 = 14", "14 ÷ 2"] },
        { q: "Work out the perimeter of the shape.", svg: f([[0, 0], [3, 0], [3, 2], [7, 2], [7, 0], [10, 0], [10, 5], [0, 5]], ["3 cm", "2 cm", "4 cm", "2 cm", "3 cm", "5 cm", "10 cm", "5 cm"], "Rectangle with a notch cut into the top."), a: "34 cm", w: ["3 + 2 + 4 + 2 + 3 + 5 + 10 + 5"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out the perimeter of the shape.", svg: f([[0, 0], [7, 0], [7, 3], [4, 3], [4, 6], [0, 6]], ["7 cm", "3 cm", null, null, "4 cm", "6 cm"], "L shape with two sides not labelled."), lines: ["7 + 3 + 4 + 6 = 20 cm"], a: "26 cm", w: ["Two sides were missed: 7 − 4 = 3 cm and 6 − 3 = 3 cm", "7 + 3 + 3 + 3 + 4 + 6"] },
        { q: "Find the value of x.", svg: f([[0, 0], [9, 0], [9, 4], [5, 4], [5, 7], [0, 7]], ["9 cm", "4 cm", "x", null, "5 cm", "7 cm"], "L shape with missing side x."), lines: ["x = 9 + 5 = 14 cm"], a: "x = 4 cm", w: ["x and 5 cm together make 9 cm, so subtract: 9 − 5"] }
      ] }
    ],
    ext: { qs: [
      { q: "Fencing costs £12 per metre. How much does it cost to fence all the way round this field?", svg: f([[0, 0], [15, 0], [15, 6], [9, 6], [9, 10], [0, 10]], ["15 m", "6 m", null, null, "9 m", "10 m"], "L-shaped field."), a: "£600", w: ["Missing sides: 6 m and 4 m", "Perimeter: 15 + 6 + 6 + 4 + 9 + 10 = 50 m", "50 × 12"] },
      { q: "Two rectangles, each 6 cm by 2 cm, are joined to make this L shape. Work out its perimeter.", svg: f([[0, 0], [2, 0], [2, 4], [8, 4], [8, 6], [0, 6]], ["2 cm", null, "6 cm", "2 cm", null, "6 cm"], "L shape made from two 6 cm by 2 cm rectangles."), a: "28 cm", w: ["The shape is 8 cm wide and 6 cm tall", "Its perimeter is the same as an 8 by 6 rectangle: 8 + 6 + 8 + 6"] },
      { q: "A 2 cm square is cut from each corner of a 10 cm by 6 cm rectangle. What is the perimeter of the new shape?", a: "32 cm", w: ["Each cut takes away 2 + 2 and adds 2 + 2, so the perimeter does not change", "10 + 6 + 10 + 6"] },
      { q: "Three squares with sides of 4 cm are put in a row. What is the perimeter of the shape they make?", a: "32 cm", w: ["The shape is a 12 cm by 4 cm rectangle", "12 + 4 + 12 + 4"] }
    ] }
  }
};

// ---------- Your turn and Fill in the gaps ----------
NOTES.M920.t = [
  ["Work out the perimeter of the rectangle.", 14, "Count the edges all the way round.", ["4 + 3 + 4 + 3", "14 cm"], { svg: g(R(4, 3), "Rectangle 4 squares by 3 squares."), u: "cm" }],
  ["Work out the perimeter of the shape.", 20, "Start at a corner and go round.", ["2 + 3 + 3 + 2 + 5 + 5", "20 cm"], { svg: g([[0, 0], [2, 0], [2, 3], [5, 3], [5, 5], [0, 5]], "L shape made from two rectangles."), u: "cm" }],
  ["Work out the perimeter of the shape.", 22, "Don't forget the edges inside the gap.", ["1 + 3 + 2 + 3 + 1 + 4 + 4 + 4", "22 cm"], { svg: g([[0, 0], [1, 0], [1, 3], [3, 3], [3, 0], [4, 0], [4, 4], [0, 4]], "U shape made from three rectangles."), u: "cm" }]
];
NOTES.M920.g = [["Perimeter is the total [?distance|length] around the outside of a shape.", "On a centimetre grid, each edge is [?1] cm."], ["distance", "1", "area"]];
NOTES.M635.t = [
  ["Work out the perimeter of the rectangle.", 26, "Add all four sides.", ["8 + 5 + 8 + 5", "26 cm"], { svg: f(R(8, 5), ["8 cm", "5 cm", "8 cm", "5 cm"], "Rectangle 8 cm by 5 cm."), u: "cm" }],
  ["Work out the perimeter of the triangle.", 22.4, "Add the three sides.", ["9 + 7 + 6.4", "22.4 cm"], { svg: f([[0, 5], [9, 5], [4, 0]], ["9 cm", "7 cm", "6.4 cm"], "Triangle with sides 9 cm, 7 cm and 6.4 cm.", { ra: [] }), u: "cm" }],
  ["Work out the perimeter of the rectangle.", 40, "Only two sides are labelled, but there are four sides.", ["14 + 6 + 14 + 6", "40 cm"], { svg: f(R(14, 6), ["14 cm", "6 cm", null, null], "Rectangle 14 cm by 6 cm with two sides labelled."), u: "cm" }],
  ["Work out the perimeter of the shape.", 20.8, "Add all four sides.", ["7.4 + 4.4 + 5 + 4", "20.8 cm"], { svg: f([[0, 4], [7.4, 4], [5.6, 0], [0.6, 0]], ["7.4 cm", "4.4 cm", "5 cm", "4 cm"], "Trapezium with sides 7.4, 4.4, 5 and 4 cm.", { ra: [] }), u: "cm" }],
  ["Work out the perimeter of a regular hexagon with a side length of 9 cm.", 54, "A hexagon has 6 equal sides.", ["6 × 9", "54 cm"], { u: "cm" }],
  ["The perimeter of the rectangle is 30 cm. What is the value of k?", 11, "Take away the two widths, then halve.", ["4 + 4 = 8", "30 − 8 = 22", "k = 22 ÷ 2 = 11 cm"], { svg: f(R(11, 4), ["k", "4 cm", null, null], "Rectangle with length k and width 4 cm."), pre: "k =", u: "cm" }]
];
NOTES.M635.g = [["To find the perimeter, [?add] the lengths of all the sides.", "A square with sides of 5 cm has perimeter [?20] cm."], ["add", "multiply", "20", "25"]];
NOTES.M690.t = [
  ["Work out the perimeter of the shape.", 42, "Add all six sides.", ["12 + 5 + 7 + 4 + 5 + 9", "42 cm"], { svg: f([[0, 0], [12, 0], [12, 5], [5, 5], [5, 9], [0, 9]], ["12 cm", "5 cm", "7 cm", "4 cm", "5 cm", "9 cm"], "L shape with all six sides labelled."), u: "cm" }],
  ["Find the values of a and b.", [["a", 6, { unit: "cm" }], ["b", 4, { unit: "cm" }]], "Across: a + 4 = 10. Down: 3 + b = 7.", ["a + 4 = 10, so **a = 6 cm**", "3 + b = 7, so **b = 4 cm**"], { svg: f([[0, 0], [10, 0], [10, 3], [4, 3], [4, 7], [0, 7]], ["10 cm", "3 cm", "a", "b", "4 cm", "7 cm"], "L shape with two missing sides a and b.") }],
  ["Work out the value of x, then the perimeter of the shape.", [["x", 9, { unit: "cm" }], ["Perimeter", 50, { unit: "cm" }]], "x = 13 − 4.", ["x = 13 − 4 = **9 cm**", "13 + 5 + 9 + 7 + 4 + 12 = **50**"], { svg: f([[0, 0], [13, 0], [13, 5], [4, 5], [4, 12], [0, 12]], ["13 cm", "5 cm", "x", "7 cm", "4 cm", "12 cm"], "L shape with one missing side x.") }],
  ["Ava has 34 m of fencing for her garden. Is that enough?", [["Perimeter", 36, { unit: "m" }], ["Enough?", { pick: ["Yes", "No"], i: 1 }]], "Find the two missing sides first: 9 − 6 and 9 − 4.", ["Missing sides: 9 − 6 = 3 m and 9 − 4 = 5 m", "9 + 4 + 3 + 5 + 6 + 9 = **36 m**", "**No**, she needs 2 m more"], { svg: f([[0, 0], [9, 0], [9, 4], [6, 4], [6, 9], [0, 9]], ["9 m", "4 m", null, null, "6 m", "9 m"], "L-shaped garden with four sides labelled.") }]
];
NOTES.M690.g = [["Before adding, find a length for [?every] side.", "In an L shape, the two short sides across add up to the long side [?across]."], ["every", "across", "down"]];
})();
