// Year 7 Spring: Area. Style guide: docs/worksheet-style.md
// Built to match the Sparx learning points for each code, in order.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { shp, side } = window.Y7D;
const g = (pts, label, o = {}) => shp({ pts, grid: true, u: 24, ...o }, label + " Drawn on a centimetre square grid.");
const f = (pts, labs, label, o = {}) => shp({ pts, labs, ra: true, ...o }, label);
const R = (w, h, x = 0, y = 0) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
const cut = (a, b) => ({ a, b, dash: true, w: 1.6 });
// Height line from apex (x, top) down to the base at y = base, labelled.
const ht = (x, top, base, lab, dir = [1, 0], left) => ({ a: [x, top], b: [x, base], dash: true, lab, dx: left ? -8 : 8, a2: left ? "end" : "start", ra: dir });

// ---------- M900 Finding areas using grids ----------
NOTES.M900 = {
  notes: [
    { h: "What is area?" },
    { p: "**Area** is the amount of space inside a shape. On a centimetre grid, each square is **1 cm²** (one square centimetre). Count the squares." },
    { ex: { q: "Work out the area of the rectangle.", svg: g(R(4, 2), "Rectangle 4 by 2."), w: ["2 rows of 4 squares", "**8 cm²**"] } },
    { ex: { q: "Work out the area of the shape.", svg: g([[0, 0], [1, 0], [1, 2], [3, 2], [3, 3], [0, 3]], "L shape."), w: ["Count the squares: 2 + 3", "**5 cm²**"] } },
    { h: "Half squares" },
    { p: "Two half squares make one whole square." },
    { ex: { q: "Work out the area of the shape.", svg: g([[0, 0], [2, 0], [3, 1], [3, 2], [0, 2]], "Shape with one half square."), w: ["Whole squares: 5", "Half squares: 1, which is {1/2} a square", "**5{1/2} cm²**"] } },
    { h: "Shapes with a hole" },
    { ex: { q: "Work out the area of the shaded shape.", svg: shp({ pts: R(4, 3), grid: true, u: 24, holes: [{ pts: R(2, 1, 1, 1) }] }, "4 by 3 rectangle with a 2 by 1 hole."), w: ["Whole rectangle: 12 squares", "Hole: 2 squares", "12 − 2 = **10 cm²**"] } },
    { tip: "Area is measured in square units (cm², m²). Perimeter is a length (cm, m)." }
  ],
  sheet: {
    title: "Areas on a Grid",
    intro: "Each square on the grid is 1 cm².",
    toolkit: ["Area = number of squares inside the shape", "Two half squares = 1 whole square"],
    sections: [
      { name: "Section A – Fluency", note: "Work out the area of each shape.", cols: true, qs: [
        { q: "", svg: g(R(5, 2), "Rectangle 5 by 2."), a: "10 cm²" },
        { q: "", svg: g(R(3, 3), "Square 3 by 3."), a: "9 cm²" },
        { q: "", svg: g([[0, 0], [1, 0], [1, 3], [3, 3], [3, 4], [0, 4]], "L shape."), a: "6 cm²" },
        { q: "", svg: g([[0, 0], [5, 0], [5, 1], [3, 1], [3, 4], [2, 4], [2, 1], [0, 1]], "T shape."), a: "8 cm²" },
        { q: "", svg: g([[1, 0], [2, 0], [2, 1], [3, 1], [3, 2], [2, 2], [2, 3], [1, 3], [1, 2], [0, 2], [0, 1], [1, 1]], "Plus shape."), a: "5 cm²" },
        { q: "", svg: g([[0, 0], [1, 0], [1, 2], [3, 2], [3, 0], [4, 0], [4, 3], [0, 3]], "U shape."), a: "8 cm²" }
      ] },
      { name: "Section B – Complete the table", note: "Count the whole squares and the half squares.", svg: side([g([[0, 0], [0, 4], [4, 4]], "A"), g([[0, 0], [3, 0], [4, 1], [4, 3], [0, 3]], "B"), g([[0, 2], [2, 0], [4, 2], [4, 4], [0, 4]], "C")], ["A", "B", "C"], "Shape A is a right-angled triangle. Shape B is a rectangle with one corner cut off. Shape C is a house shape."), table: { head: ["Shape", "Whole squares", "Half squares", "Area"], rows: [
        { cells: ["A", null, null, null], ans: [null, "6", "4", "8 cm²"] },
        { cells: ["B", null, null, null], ans: [null, "11", "1", "11{1/2} cm²"] },
        { cells: ["C", null, null, null], ans: [null, "10", "4", "12 cm²"] }
      ] } },
      { name: "Section C – Shapes with holes", note: "Work out the area of each shaded shape.", cols: true, qs: [
        { q: "", svg: shp({ pts: R(5, 4), grid: true, u: 22, holes: [{ pts: R(2, 1, 1, 1) }] }, "5 by 4 rectangle with a 2 by 1 hole."), a: "18 cm²", w: ["20 − 2"] },
        { q: "", svg: shp({ pts: R(6, 3), grid: true, u: 22, holes: [{ pts: R(1, 1, 3, 1) }] }, "6 by 3 rectangle with a 1 by 1 hole."), a: "17 cm²", w: ["18 − 1"] },
        { q: "", svg: shp({ pts: R(4, 4), grid: true, u: 22, holes: [{ pts: R(2, 2, 1, 1) }] }, "4 by 4 square with a 2 by 2 hole."), a: "12 cm²", w: ["16 − 4"] }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Draw two different rectangles that each have an area of 12 cm².", svg: shp({ pts: [], grid: true, gm: 0, u: 22, segs: [{ a: [0, 0], b: [14, 0], w: 0.1 }, { a: [0, 7], b: [0, 7], w: 0.1 }] }, "Empty centimetre grid."), a: "Any two of: 12 by 1, 6 by 2, 4 by 3" },
        { q: "A square drawn on a centimetre grid has an area of 9 cm². How long is each side?", a: "3 cm", w: ["3 × 3 = 9"] },
        { q: "Work out the area of the shape.", svg: g([[2, 0], [4, 2], [2, 4], [0, 2]], "A square standing on its corner, with sides crossing the grid squares diagonally."), a: "8 cm²", w: ["4 whole squares and 8 half squares", "4 + 4"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out the area of the triangle.", svg: g([[0, 0], [0, 3], [3, 3]], "Right-angled triangle covering 3 whole squares and 3 half squares."), lines: ["I counted 6 squares, so the area is 6 cm²"], a: "4{1/2} cm²", w: ["3 of the squares are only half squares", "3 whole + 3 halves = 3 + 1{1/2}"] },
        { q: "Work out the area of the shaded shape.", svg: shp({ pts: R(4, 3), grid: true, u: 24, holes: [{ pts: R(1, 1, 2, 1) }] }, "4 by 3 rectangle with a 1 by 1 hole."), lines: ["4 × 3 = 12 cm²"], a: "11 cm²", w: ["The hole is not shaded, so take it away: 12 − 1"] }
      ] }
    ],
    ext: { qs: [
      { q: "Draw a rectangle with an area of 7 cm² and a perimeter of 16 cm.", a: "A 7 cm by 1 cm rectangle", w: ["7 + 1 + 7 + 1 = 16"] },
      { q: "A shape is made from 10 whole squares and 6 half squares. What is its area?", a: "13 cm²", w: ["6 halves = 3 whole squares", "10 + 3"] },
      { q: "A 5 cm by 4 cm rectangle has a 2 cm by 2 cm hole and a 1 cm by 1 cm hole cut out of it. What area is left?", a: "15 cm²", w: ["20 − 4 − 1"] },
      { q: "Work out the area of the shape.", svg: g([[0, 3], [2, 1], [4, 1], [4, 3]], "Shape with a sloping side crossing two grid squares."), a: "6 cm²", w: ["Whole squares: 5", "Half squares: 2", "5 + 1"] }
    ] }
  }
};

// ---------- M390 Finding the area of rectangles ----------
NOTES.M390 = {
  notes: [
    { h: "Area of a rectangle" },
    { key: ["Area of a rectangle = length × width", "Area is measured in square units: mm², cm², m², km²"] },
    { ex: { q: "Work out the area of the rectangle.", svg: shp({ pts: R(4, 3), grid: true, gm: 0, u: 30, pad: 46, labs: ["4 cm", "3 cm", null, null] }, "4 cm by 3 cm rectangle with a grid inside."), w: ["3 rows of 4 squares: 4 × 3", "**12 cm²**"] } },
    { ex: { q: "Find the area of the rectangle.", svg: f(R(6, 4), ["6 mm", "4 mm", null, null], "Rectangle 6 mm by 4 mm."), w: ["6 × 4", "**24 mm²**"] } },
    { ex: { q: "Work out the area of the rectangle.", svg: f(R(4, 2), ["4 cm", "2 cm", "4 cm", "2 cm"], "Rectangle with all four sides labelled: 4, 2, 4, 2 cm."), w: ["Only use one length and one width: 4 × 2", "**8 cm²**"] } },
    { h: "Squares" },
    { ex: { q: "Calculate the area of a square with sides of 8 m.", w: ["8 × 8", "**64 m²**"] } },
    { h: "Working backwards" },
    { ex: { q: "The area of the rectangle is 15 cm². What is the length x?", svg: f(R(5, 3), ["5 cm", "x", null, null], "Rectangle with sides 5 cm and x, area 15 cm²."), w: ["5 × x = 15", "x = 15 ÷ 5 = **3 cm**"] } },
    { tip: "Do not add the sides. Adding gives the perimeter; multiplying gives the area." }
  ],
  sheet: {
    title: "Area of Rectangles",
    intro: "Multiply the length by the width.",
    toolkit: ["Area of a rectangle = length × width", "Square: side × side      Units: cm², m², mm²"],
    sections: [
      { name: "Section A – Fluency", note: "Work out the area of each rectangle.", cols: 2, qs: [
        { q: "", svg: f(R(7, 3), ["7 cm", "3 cm", null, null], "Rectangle 7 cm by 3 cm."), a: "21 cm²" },
        { q: "", svg: f(R(9, 5), ["9 m", "5 m", null, null], "Rectangle 9 m by 5 m."), a: "45 m²" },
        { q: "", svg: f(R(12, 4), ["12 mm", "4 mm", "12 mm", "4 mm"], "Rectangle 12 mm by 4 mm."), a: "48 mm²" },
        { q: "", svg: f(R(6, 6), ["6 cm", null, null, null], "Square with side 6 cm.", { ticks: [[0, 1], [1, 1], [2, 1], [3, 1]] }), a: "36 cm²" },
        { q: "", svg: f(R(8, 2.5), ["8 cm", "2.5 cm", null, null], "Rectangle 8 cm by 2.5 cm."), a: "20 cm²" },
        { q: "", svg: f(R(10, 7), ["10 cm", "7 cm", null, null], "Rectangle 10 cm by 7 cm."), a: "70 cm²" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Length", "Width", "Area"], rows: [
        { cells: ["8 cm", "6 cm", null], ans: [null, null, "48 cm²"] },
        { cells: ["11 m", "3 m", null], ans: [null, null, "33 m²"] },
        { cells: [null, "4 cm", "36 cm²"], ans: ["9 cm", null, null] },
        { cells: ["7 mm", null, "56 mm²"], ans: [null, "8 mm", null] },
        { cells: ["2.5 m", "4 m", null], ans: [null, null, "10 m²"] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "A bedroom floor is 5 m by 4 m. What area of carpet is needed to cover it?", a: "20 m²" },
        { q: "A phone screen is 14 cm by 7 cm. What is its area?", a: "98 cm²" },
        { q: "A square tile has sides of 30 cm. What is its area?", a: "900 cm²" },
        { q: "A lawn is 12 m by 9 m. One box of grass seed covers 25 m². How many boxes are needed?", a: "5 boxes", w: ["12 × 9 = 108 m²", "4 boxes cover 100 m², which is not enough"] }
      ] },
      { name: "Section D – Working backwards", qs: [
        { q: "The area of the rectangle is 42 cm². Find the length x.", svg: f(R(7, 6), ["x", "6 cm", null, null], "Rectangle with sides x and 6 cm, area 42 cm²."), a: "x = 7 cm", w: ["42 ÷ 6"] },
        { q: "A square has an area of 81 cm². How long is each side?", a: "9 cm", w: ["9 × 9 = 81"] },
        { q: "A rectangle has an area of 60 m². Its length is 12 m. What is its width?", a: "5 m", w: ["60 ÷ 12"] },
        { q: "A rectangle has an area of 18 cm². Its width is 1.5 cm. What is its length?", a: "12 cm", w: ["18 ÷ 1.5"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out the area of a rectangle 7 cm by 4 cm.", lines: ["7 + 4 + 7 + 4 = 22 cm²"], a: "28 cm²", w: ["Adding the sides gives the perimeter. Area = 7 × 4"] },
        { q: "Work out the area of a square with sides of 5 cm.", lines: ["5 × 4 = 20 cm²"], a: "25 cm²", w: ["Area of a square = side × side = 5 × 5"] }
      ] }
    ],
    ext: { qs: [
      { q: "A rectangle has an area of 24 cm² and whole-number sides. List all the possible lengths and widths.", a: "24 by 1, 12 by 2, 8 by 3, 6 by 4" },
      { q: "A square has the same area as a 16 cm by 4 cm rectangle. How long is each side of the square?", a: "8 cm", w: ["16 × 4 = 64", "8 × 8 = 64"] },
      { q: "A rectangle is 2 m long and 50 cm wide. Work out its area in cm².", a: "10 000 cm²", w: ["2 m = 200 cm", "200 × 50"] },
      { q: "A rectangle is 3 cm by 5 cm. The length and the width are both doubled. What happens to the area?", a: "It is 4 times bigger: 15 cm² becomes 60 cm²", w: ["6 × 10 = 60", "60 ÷ 15 = 4"] }
    ] }
  }
};

// ---------- M269 Finding the area of compound shapes ----------
const L1 = [[0, 0], [3, 0], [3, 4], [7, 4], [7, 6], [0, 6]];
NOTES.M269 = {
  notes: [
    { h: "Split into rectangles" },
    { p: "Split the shape into rectangles. Find the area of each one, then add." },
    { ex: { q: "Work out the area of this compound shape.", svg: f(L1, ["3 cm", "4 cm", "4 cm", "2 cm", "7 cm", "6 cm"], "L shape split into two rectangles by a dashed line.", { segs: [cut([0, 4], [3, 4])] }), w: ["Top rectangle: 3 × 4 = 12", "Bottom rectangle: 7 × 2 = 14", "12 + 14 = **26 cm²**"] } },
    { h: "Shapes with a hole" },
    { ex: { q: "Calculate the area of the shaded section.", svg: shp({ pts: R(8, 5), labs: ["8 cm", "5 cm", null, null], holes: [{ pts: R(2, 3, 4, 1), labs: ["2 cm", "3 cm", null, null] }] }, "8 by 5 rectangle with a 2 by 3 rectangular hole."), w: ["Big rectangle: 8 × 5 = 40", "Hole: 2 × 3 = 6", "40 − 6 = **34 cm²**"] } },
    { ex: { q: "Work out the area of this T shape.", svg: f([[0, 0], [9, 0], [9, 3], [6, 3], [6, 10], [3, 10], [3, 3], [0, 3]], ["9 cm", "3 cm", null, "7 cm", "3 cm", null, null, null], "T shape."), w: ["Split it into the top bar and the stem", "Top: 9 × 3 = 27      Stem: 3 × 7 = 21", "27 + 21 = **48 cm²**"] } },
    { h: "Choosing the right lengths" },
    { ex: { q: "Work out the area of this compound shape.", svg: f([[0, 0], [10, 0], [10, 3], [4, 3], [4, 8], [0, 8]], ["10 cm", "3 cm", "6 cm", "5 cm", "4 cm", "8 cm"], "L shape with all sides labelled, split by a dashed line.", { segs: [cut([0, 3], [4, 3])] }), w: ["Split across at the dashed line: top 10 × 3 = 30", "Bottom part: 4 × 5 = 20", "30 + 20 = **50 cm²**"] } },
    { ex: { q: "Work out the area of this compound shape.", svg: f([[0, 0], [5, 0], [5, 6], [9, 6], [9, 9], [0, 9]], ["5 cm", "6 cm", "4 cm", "3 cm", null, "9 cm"], "L shape with the bottom side missing."), w: ["Missing bottom side: 5 + 4 = 9 cm", "Top part: 5 × 6 = 30      Bottom part: 9 × 3 = 27", "30 + 27 = **57 cm²**"] } },
    { ex: { q: "Work out the area of this compound shape.", svg: f([[0, 0], [8, 0], [8, 4], [3, 4], [3, 7], [0, 7]], ["8 cm", "4 cm", null, null, "3 cm", "7 cm"], "L shape with two inner sides missing."), w: ["Missing height: 7 − 4 = 3 cm", "Top part: 8 × 4 = 32      Bottom part: 3 × 3 = 9", "32 + 9 = **41 cm²**"] } },
    { tip: "When you split a shape, check that the two rectangles do not overlap." }
  ],
  sheet: {
    title: "Area of Compound Shapes",
    intro: "Split the shape into rectangles, then add the areas.",
    toolkit: ["Area of a rectangle = length × width", "Compound shape: split, find each area, add. Hole: subtract"],
    sections: [
      { name: "Section A – Fluency", note: "Work out the area of each shape.", cols: 2, qs: [
        { q: "", svg: f([[0, 0], [4, 0], [4, 3], [7, 3], [7, 5], [0, 5]], ["4 cm", "3 cm", "3 cm", "2 cm", "7 cm", "5 cm"], "L shape split by a dashed line.", { segs: [cut([0, 3], [4, 3])] }), a: "26 cm²", w: ["4 × 3 + 7 × 2"] },
        { q: "", svg: f([[0, 0], [2, 0], [2, 4], [6, 4], [6, 6], [0, 6]], ["2 cm", "4 cm", "4 cm", "2 cm", "6 cm", "6 cm"], "L shape split by a dashed line.", { segs: [cut([0, 4], [2, 4])] }), a: "20 cm²", w: ["2 × 4 + 6 × 2"] },
        { q: "", svg: f([[0, 0], [8, 0], [8, 2], [5, 2], [5, 7], [3, 7], [3, 2], [0, 2]], ["8 cm", "2 cm", "3 cm", "5 cm", "2 cm", "5 cm", "3 cm", "2 cm"], "T shape."), a: "26 cm²", w: ["8 × 2 + 2 × 5"] },
        { q: "", svg: shp({ pts: R(9, 6), labs: ["9 cm", "6 cm", null, null], holes: [{ pts: R(3, 2, 3, 2), labs: ["3 cm", "2 cm", null, null] }] }, "9 by 6 rectangle with a 3 by 2 hole."), a: "48 cm²", w: ["54 − 6"] }
      ] },
      { name: "Section B – Complete the table", note: "Split the shape two different ways. You should get the same total.", svg: f([[0, 0], [6, 0], [6, 3], [2, 3], [2, 7], [0, 7]], ["6 cm", "3 cm", "4 cm", "4 cm", "2 cm", "7 cm"], "L shape."), table: { head: ["Method", "Rectangle 1", "Rectangle 2", "Total area"], rows: [
        { cells: ["Split with a horizontal line", null, null, null], ans: [null, "6 × 3 = 18", "2 × 4 = 8", "26 cm²"] },
        { cells: ["Split with a vertical line", null, null, null], ans: [null, "2 × 7 = 14", "4 × 3 = 12", "26 cm²"] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "Work out the area of the shape.", svg: f([[0, 0], [10, 0], [10, 4], [6, 4], [6, 9], [0, 9]], ["10 cm", "4 cm", "4 cm", "5 cm", "6 cm", "9 cm"], "L shape."), a: "70 cm²", w: ["10 × 4 = 40", "6 × 5 = 30"] },
        { q: "Work out the area of the shape.", svg: f([[0, 0], [4, 0], [4, 5], [10, 5], [10, 8], [0, 8]], ["4 cm", "5 cm", "6 cm", "3 cm", null, "8 cm"], "L shape with the bottom side missing."), a: "50 cm²", w: ["Bottom side: 4 + 6 = 10", "4 × 5 + 10 × 3 = 20 + 30"] },
        { q: "A lawn is 12 m by 8 m. A pond 3 m by 2 m is dug in the middle. What area of grass is left?", a: "90 m²", w: ["12 × 8 = 96", "3 × 2 = 6", "96 − 6"] }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Work out the area of the shape.", svg: f([[0, 0], [9, 0], [9, 5], [4, 5], [4, 8], [0, 8]], ["9 cm", "5 cm", null, null, "4 cm", "8 cm"], "L shape with two inner sides missing."), a: "57 cm²", w: ["Missing height: 8 − 5 = 3", "9 × 5 + 4 × 3 = 45 + 12"] },
        { q: "Work out the area of the shape.", svg: f([[0, 0], [3, 0], [3, 6], [11, 6], [11, 10], [0, 10]], ["3 m", null, "8 m", "4 m", null, "10 m"], "L shape with two sides missing."), a: "62 m²", w: ["Missing sides: 10 − 4 = 6 and 3 + 8 = 11", "3 × 6 + 11 × 4 = 18 + 44"] },
        { q: "A photo frame is a 10 cm by 8 cm rectangle with a 6 cm by 4 cm rectangle cut out of the middle. What is the area of the frame?", a: "56 cm²", w: ["80 − 24"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out the area of the shape.", svg: f([[0, 0], [6, 0], [6, 2], [2, 2], [2, 5], [0, 5]], ["6 cm", "2 cm", "4 cm", "3 cm", "2 cm", "5 cm"], "L shape."), lines: ["6 × 5 = 30 cm²"], a: "18 cm²", w: ["6 × 5 is the area of the whole rectangle around the shape", "6 × 2 + 2 × 3 = 12 + 6"] },
        { q: "Work out the area of the shape.", svg: f([[0, 0], [5, 0], [5, 3], [2, 3], [2, 7], [0, 7]], ["5 cm", "3 cm", "3 cm", "4 cm", "2 cm", "7 cm"], "L shape."), lines: ["5 × 3 = 15 and 2 × 7 = 14, so 15 + 14 = 29 cm²"], a: "23 cm²", w: ["The two rectangles overlap, so a 2 by 3 part was counted twice", "5 × 3 + 2 × 4 = 15 + 8"] }
      ] }
    ],
    ext: { qs: [
      { q: "A path 1 m wide goes all the way around a 6 m by 4 m lawn. What is the area of the path?", a: "24 m²", w: ["Lawn and path: 8 × 6 = 48", "48 − 24"] },
      { q: "Work out the area of the shape.", svg: f([[0, 0], [2, 0], [2, 5], [6, 5], [6, 0], [8, 0], [8, 8], [0, 8]], ["2 cm", "5 cm", "4 cm", "5 cm", "2 cm", "8 cm", "8 cm", "8 cm"], "U shape."), a: "44 cm²", w: ["8 × 8 = 64", "Gap: 4 × 5 = 20", "64 − 20"] },
      { q: "The area of the shape is 39 cm². Find the value of x.", svg: f([[0, 0], [8, 0], [8, 3], [3, 3], [3, 8], [0, 8]], ["8 cm", "3 cm", null, null, "x", "8 cm"], "L shape with bottom side x."), a: "x = 3 cm", w: ["Top part: 8 × 3 = 24", "39 − 24 = 15 for the bottom part, which is 5 cm tall", "15 ÷ 5"] },
      { q: "A square with sides of 10 cm has a square with sides of 4 cm cut from each of its four corners. What area is left?", a: "36 cm²", w: ["100 − 4 × 16"] }
    ] }
  }
};

// ---------- M610 Finding the area of triangles ----------
NOTES.M610 = {
  notes: [
    { h: "Area of a triangle" },
    { key: ["Area of a triangle = base × perpendicular height ÷ 2"] },
    { p: "The **perpendicular height** meets the base at a right angle. A triangle is half of a rectangle." },
    { ex: { q: "Work out the area of the triangle.", svg: f([[0, 4], [8, 4], [0, 0]], ["8 cm", null, "4 cm"], "Right-angled triangle with base 8 cm and height 4 cm."), w: ["8 × 4 = 32", "32 ÷ 2 = **16 cm²**"] } },
    { ex: { q: "Work out the area of the triangle.", svg: shp({ pts: [[0, 4], [9, 4], [6, 0]], labs: ["9 cm", null, null], segs: [ht(6, 0, 4, "4 cm", [-1, 0], true)] }, "Triangle with base 9 cm and perpendicular height 4 cm."), w: ["9 × 4 = 36", "36 ÷ 2 = **18 cm²**"] } },
    { ex: { q: "Work out the area of the triangle.", svg: shp({ pts: [[0, 8], [11, 8], [4, 0]], labs: ["11 cm", "10.6 cm", "8.9 cm"], segs: [ht(4, 0, 8, "8 cm")] }, "Triangle with base 11 cm, sloping sides 10.6 cm and 8.9 cm, and height 8 cm."), w: ["Use the base and the perpendicular height, not the sloping sides", "11 × 8 = 88", "88 ÷ 2 = **44 cm²**"] } },
    { ex: { q: "Calculate the area of the triangle.", svg: shp({ pts: [[0, 20], [16, 20], [26, 0]], labs: ["16 mm", null, null], segs: [{ a: [16, 20], b: [26, 20], dash: true, w: 1.4 }, { a: [26, 0], b: [26, 20], dash: true, lab: "20 mm", dx: 8, a2: "start", ra: [-1, 0] }] }, "Obtuse triangle with base 16 mm and height 20 mm measured outside the triangle."), w: ["The height can be outside the triangle", "16 × 20 = 320", "320 ÷ 2 = **160 mm²**"] } },
    { h: "Working backwards" },
    { ex: { q: "The area of a triangle is 36 cm². Its base is 8 cm. What is its perpendicular height?", w: ["8 × height ÷ 2 = 36", "8 × height = 72", "height = 72 ÷ 8 = **9 cm**"] } },
    { tip: "Never forget to divide by 2. Base × height on its own gives the area of the rectangle around the triangle." }
  ],
  sheet: {
    title: "Area of Triangles",
    intro: "Use the base and the perpendicular height.",
    toolkit: ["Area of a triangle = base × perpendicular height ÷ 2", "The height meets the base at a right angle"],
    sections: [
      { name: "Section A – Fluency", note: "Work out the area of each triangle.", cols: 2, qs: [
        { q: "", svg: f([[0, 5], [6, 5], [0, 0]], ["6 cm", null, "5 cm"], "Right-angled triangle, base 6 cm, height 5 cm."), a: "15 cm²" },
        { q: "", svg: f([[0, 7], [10, 7], [10, 0]], ["10 cm", "7 cm", null], "Right-angled triangle, base 10 cm, height 7 cm."), a: "35 cm²" },
        { q: "", svg: shp({ pts: [[0, 4], [9, 4], [3, 0]], labs: ["9 m", null, null], segs: [ht(3, 0, 4, "4 m")] }, "Triangle with base 9 m and height 4 m."), a: "18 m²" },
        { q: "", svg: shp({ pts: [[0, 3], [12, 3], [7, 0]], labs: ["12 cm", null, null], segs: [ht(7, 0, 3, "3 cm")] }, "Triangle with base 12 cm and height 3 cm."), a: "18 cm²" },
        { q: "", svg: shp({ pts: [[0, 6], [7, 6], [4, 0]], labs: ["7 mm", null, null], segs: [ht(4, 0, 6, "6 mm")] }, "Triangle with base 7 mm and height 6 mm."), a: "21 mm²" },
        { q: "", svg: f([[0, 5], [5, 5], [0, 0]], ["5 cm", null, "5 cm"], "Right-angled triangle, base 5 cm, height 5 cm."), a: "12.5 cm²" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Base", "Perpendicular height", "Area"], rows: [
        { cells: ["8 cm", "6 cm", null], ans: [null, null, "24 cm²"] },
        { cells: ["14 cm", "5 cm", null], ans: [null, null, "35 cm²"] },
        { cells: ["9 m", "3 m", null], ans: [null, null, "13.5 m²"] },
        { cells: [null, "4 cm", "20 cm²"], ans: ["10 cm", null, null] },
        { cells: ["12 cm", null, "30 cm²"], ans: [null, "5 cm", null] }
      ] } },
      { name: "Section C – Choose the right lengths", note: "Work out the area of each triangle.", qs: [
        { q: "", svg: shp({ pts: [[0, 6], [10, 6], [3, 0]], labs: ["10 cm", "9.2 cm", "6.7 cm"], segs: [ht(3, 0, 6, "6 cm")] }, "Triangle with base 10 cm, sides 9.2 cm and 6.7 cm, height 6 cm."), a: "30 cm²", w: ["10 × 6 ÷ 2"] },
        { q: "", svg: f([[0, 8], [12, 8], [12, 0]], ["12 cm", "8 cm", "14.4 cm"], "Right-angled triangle with sides 12 cm, 8 cm and 14.4 cm."), a: "48 cm²", w: ["The two sides at the right angle: 12 × 8 ÷ 2"] },
        { q: "", svg: shp({ pts: [[0, 6], [7, 6], [11, 0]], labs: ["7 cm", null, "12.5 cm"], segs: [{ a: [7, 6], b: [11, 6], dash: true, w: 1.4 }, { a: [11, 0], b: [11, 6], dash: true, lab: "6 cm", dx: 8, a2: "start", ra: [-1, 0] }] }, "Obtuse triangle with base 7 cm, a long side of 12.5 cm and height 6 cm outside the triangle."), a: "21 cm²", w: ["7 × 6 ÷ 2"] }
      ] },
      { name: "Section D – Working backwards", qs: [
        { q: "A triangle has an area of 36 cm² and a base of 8 cm. What is its perpendicular height?", a: "9 cm", w: ["36 × 2 = 72", "72 ÷ 8"] },
        { q: "A triangle has an area of 24 cm² and a perpendicular height of 6 cm. How long is its base?", a: "8 cm", w: ["24 × 2 = 48", "48 ÷ 6"] },
        { q: "A triangle has an area of 45 m² and a base of 10 m. What is its perpendicular height?", a: "9 m", w: ["45 × 2 = 90", "90 ÷ 10"] },
        { q: "A right-angled triangle has an area of 30 cm². One of the sides next to the right angle is 12 cm. How long is the other one?", a: "5 cm", w: ["30 × 2 = 60", "60 ÷ 12"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out the area of a triangle with base 10 cm and perpendicular height 6 cm.", lines: ["10 × 6 = 60 cm²"], a: "30 cm²", w: ["They forgot to divide by 2: 60 ÷ 2"] },
        { q: "Work out the area of the triangle.", svg: shp({ pts: [[0, 6], [8, 6], [2, 0]], labs: ["8 cm", null, "7.2 cm"], segs: [ht(2, 0, 6, "6 cm")] }, "Triangle with base 8 cm, a sloping side 7.2 cm and height 6 cm."), lines: ["8 × 7.2 ÷ 2 = 28.8 cm²"], a: "24 cm²", w: ["7.2 cm is a sloping side, not the perpendicular height", "8 × 6 ÷ 2"] }
      ] }
    ],
    ext: { qs: [
      { q: "Two triangles have the same area. One has a base of 6 cm and a height of 8 cm. The other has a base of 12 cm. What is its height?", a: "4 cm", w: ["6 × 8 ÷ 2 = 24", "12 × h ÷ 2 = 24, so 12 × h = 48"] },
      { q: "A triangle is drawn inside an 8 cm by 6 cm rectangle. Its base is the bottom of the rectangle and its top corner touches the top edge. What is its area?", a: "24 cm²", w: ["Base 8, height 6", "8 × 6 ÷ 2, which is half the rectangle"] },
      { q: "A triangle has corners at (1, 1), (7, 1) and (4, 6). Work out its area.", a: "15 square units", w: ["Base: 7 − 1 = 6", "Height: 6 − 1 = 5", "6 × 5 ÷ 2"] },
      { q: "A right-angled triangle has sides of 6 cm, 8 cm and 10 cm. Work out its area.", a: "24 cm²", w: ["The longest side is opposite the right angle", "Use the other two: 6 × 8 ÷ 2"] }
    ] }
  }
};

// ---------- M996 Compound shapes containing triangles ----------
NOTES.M996 = {
  notes: [
    { h: "Rectangle and triangle" },
    { p: "Split the shape into a rectangle and a triangle. Find each area, then add." },
    { ex: { q: "Work out the area of this compound shape.", svg: shp({ pts: [[0, 4], [5, 0], [10, 4], [10, 9], [0, 9]], labs: [null, null, "5 cm", "10 cm", null], ra: [3, 4], segs: [cut([0, 4], [10, 4]), ht(5, 0, 4, "4 cm")] }, "House shape: a 10 by 5 rectangle with a triangle of height 4 on top."), w: ["Rectangle: 10 × 5 = 50", "Triangle: 10 × 4 ÷ 2 = 20", "50 + 20 = **70 cm²**"] } },
    { h: "Triangular hole" },
    { ex: { q: "Work out the area of the shaded section.", svg: shp({ pts: R(12, 8), labs: ["12 cm", "8 cm", null, null], holes: [{ pts: [[3, 7], [9, 7], [6, 2]], labs: ["6 cm", null, null], out: true }], segs: [ht(6, 2, 7, "4 cm")] }, "12 by 8 rectangle with a triangular hole, base 6 cm and height 4 cm."), w: ["Rectangle: 12 × 8 = 96", "Triangle: 6 × 4 ÷ 2 = 12", "96 − 12 = **84 cm²**"] } },
    { h: "Finding a length first" },
    { ex: { q: "The bottom of this shape is a square. Work out the area of the shape.", svg: shp({ pts: [[0, 4], [3, 0], [6, 4], [6, 10], [0, 10]], labs: [null, null, "6 cm", null, null], ticks: [[2, 1], [3, 1], [4, 1]], ra: [3, 4], segs: [cut([0, 4], [6, 4]), ht(3, 0, 4, "4 cm")] }, "Square of side 6 cm with a triangle of height 4 cm on top."), w: ["The square has sides of 6 cm, so the triangle's base is 6 cm", "Square: 6 × 6 = 36      Triangle: 6 × 4 ÷ 2 = 12", "36 + 12 = **48 cm²**"] } },
    { ex: { q: "Work out the area of the shape.", svg: f([[0, 0], [10, 0], [14, 5], [0, 5]], ["10 cm", null, "14 cm", "5 cm"], "Shape with a top of 10 cm, a bottom of 14 cm and height 5 cm.", { segs: [cut([10, 0], [10, 5])] }), w: ["Rectangle: 10 × 5 = 50", "Triangle base: 14 − 10 = 4, so 4 × 5 ÷ 2 = 10", "50 + 10 = **60 cm²**"] } },
    { tip: "Draw the dashed line that splits the shape before you start calculating." }
  ],
  sheet: {
    title: "Compound Shapes with Triangles",
    intro: "Split into rectangles and triangles. Add the parts, or subtract a hole.",
    toolkit: ["Rectangle = length × width", "Triangle = base × perpendicular height ÷ 2"],
    sections: [
      { name: "Section A – Fluency", note: "Work out the area of each shape.", cols: 2, qs: [
        { q: "", svg: shp({ pts: [[0, 3], [3, 0], [6, 3], [6, 7], [0, 7]], labs: [null, null, "4 cm", "6 cm", null], ra: [3, 4], segs: [cut([0, 3], [6, 3]), ht(3, 0, 3, "3 cm")] }, "House shape: 6 by 4 rectangle with a triangle of height 3 on top."), a: "33 cm²", w: ["6 × 4 + 6 × 3 ÷ 2 = 24 + 9"] },
        { q: "", svg: shp({ pts: [[0, 0], [8, 0], [11, 2.5], [8, 5], [0, 5]], labs: ["8 cm", null, null, null, "5 cm"], ra: [0, 4], segs: [cut([8, 0], [8, 5]), { a: [8, 2.5], b: [11, 2.5], dash: true, lab: "3 cm", dy: -12 }] }, "8 by 5 rectangle with a triangle of height 3 on the right."), a: "47.5 cm²", w: ["8 × 5 + 5 × 3 ÷ 2 = 40 + 7.5"] },
        { q: "", svg: shp({ pts: R(10, 6), labs: ["10 cm", "6 cm", null, null], holes: [{ pts: [[2.5, 5], [7.5, 5], [5, 1]], labs: ["4 cm", null, null], out: true }], segs: [ht(5, 1, 5, "3 cm")] }, "10 by 6 rectangle with a triangular hole of base 4 and height 3."), a: "54 cm²", w: ["60 − 4 × 3 ÷ 2 = 60 − 6"] },
        { q: "", svg: shp({ pts: [[0, 6], [4, 0], [10, 6], [10, 9], [0, 9]], labs: [null, null, "3 cm", "10 cm", null], ra: [3, 4], segs: [cut([0, 6], [10, 6]), ht(4, 0, 6, "6 cm")] }, "10 by 3 rectangle with a triangle of height 6 on top."), a: "60 cm²", w: ["10 × 3 + 10 × 6 ÷ 2 = 30 + 30"] }
      ] },
      { name: "Section B – Complete the table", note: "Use the shape.", svg: shp({ pts: [[0, 5], [4, 0], [8, 5], [8, 11], [0, 11]], labs: [null, null, "6 cm", "8 cm", null], ra: [3, 4], segs: [cut([0, 5], [8, 5]), ht(4, 0, 5, "5 cm")] }, "House shape: 8 by 6 rectangle with a triangle of height 5 on top."), table: { head: ["Part", "Working", "Area"], rows: [
        { cells: ["Rectangle", null, null], ans: [null, "8 × 6", "48 cm²"] },
        { cells: ["Triangle", null, null], ans: [null, "8 × 5 ÷ 2", "20 cm²"] },
        { cells: ["Whole shape", null, null], ans: [null, "48 + 20", "68 cm²"] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "The bottom of this shape is a square. Work out the area of the shape.", svg: shp({ pts: [[0, 5], [3, 0], [6, 5], [6, 11], [0, 11]], labs: [null, null, null, "6 cm", null], ticks: [[2, 1], [3, 1], [4, 1]], ra: [3, 4], segs: [cut([0, 5], [6, 5]), ht(3, 0, 5, "5 cm")] }, "Square of side 6 cm with a triangle of height 5 cm on top."), a: "51 cm²", w: ["Square: 6 × 6 = 36", "Triangle: 6 × 5 ÷ 2 = 15"] },
        { q: "Work out the area of the shaded section.", svg: shp({ pts: R(9, 7), labs: ["9 cm", "7 cm", null, null], holes: [{ pts: [[1.5, 6], [7.5, 6], [4.5, 1]], labs: ["5 cm", null, null], out: true }], segs: [ht(4.5, 1, 6, "4 cm")] }, "9 by 7 rectangle with a triangular hole of base 5 and height 4."), a: "53 cm²", w: ["63 − 5 × 4 ÷ 2 = 63 − 10"] },
        { q: "A flower bed is a 12 m by 5 m rectangle with a triangle on one end. The triangle has a base of 5 m and a perpendicular height of 4 m. What is the area of the flower bed?", a: "70 m²", w: ["12 × 5 = 60", "5 × 4 ÷ 2 = 10"] }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Work out the area of the shape.", svg: f([[0, 0], [10, 0], [14, 6], [0, 6]], ["10 cm", null, "14 cm", "6 cm"], "Shape with a top of 10 cm, a bottom of 14 cm and height 6 cm."), a: "72 cm²", w: ["Rectangle: 10 × 6 = 60", "Triangle base: 14 − 10 = 4, so 4 × 6 ÷ 2 = 12"] },
        { q: "A corner has been cut off this rectangle. Work out the area of the shape.", svg: f([[0, 0], [12, 0], [12, 8], [5, 8], [0, 3]], ["12 cm", "8 cm", "7 cm", null, "3 cm"], "12 by 8 rectangle with a triangle cut from the bottom left corner."), a: "83.5 cm²", w: ["Rectangle: 12 × 8 = 96", "Cut-off triangle: 12 − 7 = 5 and 8 − 3 = 5, so 5 × 5 ÷ 2 = 12.5", "96 − 12.5"] },
        { q: "Work out the area of the shape.", svg: shp({ pts: [[0, 6], [3, 0], [9, 0], [12, 6]], labs: ["12 cm", null, "6 cm", null], segs: [ht(3, 0, 6, "6 cm"), cut([9, 0], [9, 6])] }, "Symmetrical shape with a top of 6 cm, a bottom of 12 cm and height 6 cm."), a: "54 cm²", w: ["Rectangle in the middle: 6 × 6 = 36", "Each triangle: base (12 − 6) ÷ 2 = 3, so 3 × 6 ÷ 2 = 9", "36 + 9 + 9"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out the area of the shape.", svg: shp({ pts: [[0, 3], [4, 0], [8, 3], [8, 8], [0, 8]], labs: [null, null, "5 cm", "8 cm", null], ra: [3, 4], segs: [cut([0, 3], [8, 3]), ht(4, 0, 3, "3 cm")] }, "8 by 5 rectangle with a triangle of height 3 on top."), lines: ["Rectangle 8 × 5 = 40, triangle 8 × 3 = 24, total 64 cm²"], a: "52 cm²", w: ["The triangle is 8 × 3 ÷ 2 = 12", "40 + 12"] },
        { q: "Work out the area of the shaded section.", svg: shp({ pts: R(10, 6), labs: ["10 cm", "6 cm", null, null], holes: [{ pts: [[2.5, 5], [7.5, 5], [5, 1]], labs: ["4 cm", null, null], out: true }], segs: [ht(5, 1, 5, "3 cm")] }, "10 by 6 rectangle with a triangular hole of base 4 and height 3."), lines: ["60 + 6 = 66 cm²"], a: "54 cm²", w: ["The triangle is a hole, so subtract it: 60 − 6"] }
      ] }
    ],
    ext: { qs: [
      { q: "A shape is a 10 cm by 7 cm rectangle with a triangle on top. The triangle's base is 10 cm. The whole shape has an area of 100 cm². What is the height of the triangle?", a: "6 cm", w: ["Rectangle: 70", "Triangle: 100 − 70 = 30", "10 × h ÷ 2 = 30, so h = 6"] },
      { q: "A star shape is made from a square with sides of 6 cm and four triangles, one on each side. Each triangle has a perpendicular height of 4 cm. Work out the area of the star.", a: "84 cm²", w: ["Square: 36", "Each triangle: 6 × 4 ÷ 2 = 12", "36 + 4 × 12"] },
      { q: "A triangle with a base of 8 cm is cut from a 12 cm by 8 cm rectangle. The triangle's base is one short side, and its top corner touches the opposite side. What area is left?", a: "48 cm²", w: ["Rectangle: 96", "Triangle: 8 × 12 ÷ 2 = 48", "96 − 48"] },
      { q: "A kite is drawn inside a 6 cm by 10 cm rectangle so that its four corners touch the middle of each side. Work out the area of the kite.", a: "30 cm²", w: ["The lines joining the middles of opposite sides split the rectangle into 4 quarters", "In each quarter, the kite covers exactly half", "60 ÷ 2"] }
    ] }
  }
};

// ---------- Your turn and Fill in the gaps ----------
const P1 = (x, y) => ({ kind: "pts", ans: [[x, y]] });
NOTES.M900.t = [
  ["Work out the area of the rectangle.", 15, "Count the squares: rows × squares in each row.", ["3 rows of 5 squares", "15 cm²"], { svg: g(R(5, 3), "Rectangle 5 by 3."), u: "cm²" }],
  ["Work out the area of the shape.", 7, "Count the squares.", ["4 + 3", "7 cm²"], { svg: g([[0, 0], [4, 0], [4, 1], [3, 1], [3, 2], [0, 2]], "Shape made from a row of 4 squares above a row of 3 squares."), u: "cm²" }],
  ["Work out the area of the shape.", "7 1/2", "Count the whole squares, then two halves make one whole.", ["Whole squares: 7", "Half squares: 1", "7{1/2} cm²"], { svg: g([[0, 0], [3, 0], [4, 1], [4, 2], [0, 2]], "Shape with one half square."), u: "cm²", dec: true }],
  ["Work out the area of the shaded shape.", 16, "Count the whole rectangle, then take away the hole.", ["Whole rectangle: 5 × 4 = 20 squares", "Hole: 4 squares", "20 − 4 = 16 cm²"], { svg: shp({ pts: R(5, 4), grid: true, u: 24, holes: [{ pts: R(2, 2, 2, 1) }] }, "5 by 4 rectangle with a 2 by 2 hole."), u: "cm²" }]
];
NOTES.M900.g = [["Area is the amount of [?space|surface] inside a shape.", "Area is measured in [?square] units, like cm².", "Two half squares make [?one|1] whole square."], ["space", "square", "one", "perimeter"]];
NOTES.M390.t = [
  ["Work out the area of the rectangle.", 10, "Rows × squares in each row, or length × width.", ["5 × 2", "10 cm²"], { svg: shp({ pts: R(5, 2), grid: true, gm: 0, u: 30, pad: 46, labs: ["5 cm", "2 cm", null, null] }, "5 cm by 2 cm rectangle with a grid inside."), u: "cm²" }],
  ["Find the area of the rectangle.", 63, "Area = length × width.", ["9 × 7", "63 mm²"], { svg: f(R(9, 7), ["9 mm", "7 mm", null, null], "Rectangle 9 mm by 7 mm."), u: "mm²" }],
  ["Work out the area of the rectangle.", 18, "Only use one length and one width.", ["6 × 3", "18 cm²"], { svg: f(R(6, 3), ["6 cm", "3 cm", "6 cm", "3 cm"], "Rectangle with all four sides labelled: 6, 3, 6, 3 cm."), u: "cm²" }],
  ["Calculate the area of a square with sides of 11 m.", 121, "All sides of a square are equal: 11 × 11.", ["11 × 11", "121 m²"], { u: "m²" }],
  ["The area of the rectangle is 28 cm². What is the length y?", 4, "7 × y = 28.", ["7 × y = 28", "y = 28 ÷ 7 = 4 cm"], { svg: f(R(7, 4), ["7 cm", "y", null, null], "Rectangle with sides 7 cm and y, area 28 cm²."), u: "cm" }]
];
NOTES.M390.g = [["Area of a rectangle = length [?×|times|multiplied by] width.", "A rectangle 5 cm by 3 cm has area [?15] cm².", "Adding the four sides gives the [?perimeter]."], ["×", "+", "perimeter", "area"]];
NOTES.M269.t = [
  ["Work out the area of this compound shape.", 30, "Split along the dashed line into two rectangles.", ["Top: 4 × 3 = 12", "Bottom: 9 × 2 = 18", "12 + 18 = 30 cm²"], { svg: f([[0, 0], [4, 0], [4, 3], [9, 3], [9, 5], [0, 5]], ["4 cm", "3 cm", "5 cm", "2 cm", "9 cm", "5 cm"], "L shape split into two rectangles by a dashed line.", { segs: [cut([0, 3], [4, 3])] }), u: "cm²" }],
  ["The hole is 4 cm by 2 cm. Calculate the area of the shaded section.", 62, "Big rectangle minus the hole.", ["Big rectangle: 10 × 7 = 70", "Hole: 4 × 2 = 8", "70 − 8 = 62 cm²"], { svg: shp({ pts: R(10, 7), labs: ["10 cm", "7 cm", null, null], holes: [{ pts: R(4, 2, 3, 2) }] }, "10 by 7 rectangle with a 4 by 2 rectangular hole."), u: "cm²" }],
  ["Work out the area of this T shape.", 52, "Split it into the top bar and the stem.", ["Top: 10 × 2 = 20", "Stem: 4 × 8 = 32", "20 + 32 = 52 cm²"], { svg: f([[0, 0], [10, 0], [10, 2], [7, 2], [7, 10], [3, 10], [3, 2], [0, 2]], ["10 cm", "2 cm", null, "8 cm", "4 cm", null, null, null], "T shape."), u: "cm²" }],
  ["Work out the area of this compound shape.", 46, "Split across at the dashed line.", ["Top: 8 × 4 = 32", "Bottom: 2 × 7 = 14", "32 + 14 = 46 cm²"], { svg: f([[0, 0], [8, 0], [8, 4], [2, 4], [2, 11], [0, 11]], ["8 cm", "4 cm", "6 cm", "7 cm", "2 cm", "11 cm"], "L shape with all sides labelled, split by a dashed line.", { segs: [cut([0, 4], [2, 4])] }), u: "cm²" }],
  ["Work out the area of this compound shape.", 34, "Find the missing bottom side first: 4 + 3.", ["Missing bottom side: 4 + 3 = 7 cm", "Top part: 4 × 5 = 20      Bottom part: 7 × 2 = 14", "20 + 14 = 34 cm²"], { svg: f([[0, 0], [4, 0], [4, 5], [7, 5], [7, 7], [0, 7]], ["4 cm", "5 cm", "3 cm", "2 cm", null, "7 cm"], "L shape with the bottom side missing."), u: "cm²" }],
  ["Work out the area of this compound shape.", 44, "Find the missing height first: 8 − 5.", ["Missing height: 8 − 5 = 3 cm", "Top part: 7 × 5 = 35      Bottom part: 3 × 3 = 9", "35 + 9 = 44 cm²"], { svg: f([[0, 0], [7, 0], [7, 5], [3, 5], [3, 8], [0, 8]], ["7 cm", "5 cm", null, null, "3 cm", "8 cm"], "L shape with two inner sides missing."), u: "cm²" }]
];
NOTES.M269.g = [["To find the area of an L shape, [?split] it into two rectangles.", "Then [?add] the two areas together.", "For a shape with a hole, [?subtract] the area of the hole."], ["split", "add", "subtract", "multiply"]];
NOTES.M610.t = [
  ["Work out the area of the triangle.", 15, "Base × height, then divide by 2.", ["6 × 5 = 30", "30 ÷ 2 = 15 cm²"], { svg: f([[0, 5], [6, 5], [0, 0]], ["6 cm", null, "5 cm"], "Right-angled triangle with base 6 cm and height 5 cm."), u: "cm²" }],
  ["Work out the area of the triangle.", 35, "Use the base and the perpendicular height.", ["10 × 7 = 70", "70 ÷ 2 = 35 cm²"], { svg: shp({ pts: [[0, 7], [10, 7], [7, 0]], labs: ["10 cm", null, null], segs: [ht(7, 0, 7, "7 cm", [-1, 0], true)] }, "Triangle with base 10 cm and perpendicular height 7 cm."), u: "cm²" }],
  ["Work out the area of the triangle.", 36, "Ignore the sloping sides. Use base 12 cm and height 6 cm.", ["12 × 6 = 72", "72 ÷ 2 = 36 cm²"], { svg: shp({ pts: [[0, 6], [12, 6], [4, 0]], labs: ["12 cm", "10 cm", "7.2 cm"], segs: [ht(4, 0, 6, "6 cm")] }, "Triangle with base 12 cm, sloping sides 10 cm and 7.2 cm, and height 6 cm."), u: "cm²" }],
  ["Calculate the area of the triangle.", 60, "The height can be outside the triangle.", ["10 × 12 = 120", "120 ÷ 2 = 60 mm²"], { svg: shp({ pts: [[0, 12], [10, 12], [16, 0]], labs: ["10 mm", null, null], segs: [{ a: [10, 12], b: [16, 12], dash: true, w: 1.4 }, { a: [16, 0], b: [16, 12], dash: true, lab: "12 mm", dx: 8, a2: "start", ra: [-1, 0] }] }, "Obtuse triangle with base 10 mm and height 12 mm measured outside the triangle."), u: "mm²" }],
  ["The area of a triangle is 30 cm². Its base is 10 cm. What is its perpendicular height?", 6, "10 × height ÷ 2 = 30, so 10 × height = 60.", ["10 × height = 60", "height = 60 ÷ 10 = 6 cm"], { u: "cm" }]
];
NOTES.M610.g = [["Area of a triangle = base × [?perpendicular height|height] ÷ 2.", "The height must be at a [?right] angle to the base.", "A triangle with base 6 cm and height 4 cm has area [?12] cm²."], ["perpendicular height", "right", "sloping side", "12", "24"]];
NOTES.M996.t = [
  ["Work out the area of this compound shape.", 54, "Rectangle + triangle on top.", ["Rectangle: 8 × 5 = 40", "Triangle: 8 × 3.5 ÷ 2 = 14", "40 + 14 = 54 cm²"], { svg: shp({ pts: [[0, 3.5], [4, 0], [8, 3.5], [8, 8.5], [0, 8.5]], labs: [null, null, "5 cm", "8 cm", null], ra: [3, 4], segs: [cut([0, 3.5], [8, 3.5]), ht(4, 0, 3.5, "3.5 cm")] }, "House shape: an 8 by 5 rectangle with a triangle of height 3.5 on top."), u: "cm²" }],
  ["Work out the area of the shaded section.", 65, "Rectangle minus the triangular hole.", ["Rectangle: 10 × 8 = 80", "Triangle: 6 × 5 ÷ 2 = 15", "80 − 15 = 65 cm²"], { svg: shp({ pts: R(10, 8), labs: ["10 cm", "8 cm", null, null], holes: [{ pts: [[2, 7], [8, 7], [5, 2]], labs: ["6 cm", null, null], out: true }], segs: [ht(5, 2, 7, "5 cm")] }, "10 by 8 rectangle with a triangular hole, base 6 cm and height 5 cm."), u: "cm²" }],
  ["The bottom of this shape is a square. Work out the area of the shape.", 84, "The triangle's base is the side of the square: 8 cm.", ["Square: 8 × 8 = 64", "Triangle: 8 × 5 ÷ 2 = 20", "64 + 20 = 84 cm²"], { svg: shp({ pts: [[0, 5], [4, 0], [8, 5], [8, 13], [0, 13]], labs: [null, null, "8 cm", null, null], ticks: [[2, 1], [3, 1], [4, 1]], ra: [3, 4], segs: [cut([0, 5], [8, 5]), ht(4, 0, 5, "5 cm")] }, "Square of side 8 cm with a triangle of height 5 cm on top."), u: "cm²" }],
  ["Work out the area of the shape.", 42, "Split into a rectangle and a triangle. The triangle's base is 12 − 9.", ["Rectangle: 9 × 4 = 36", "Triangle base: 12 − 9 = 3, so 3 × 4 ÷ 2 = 6", "36 + 6 = 42 cm²"], { svg: f([[0, 0], [9, 0], [12, 4], [0, 4]], ["9 cm", null, "12 cm", "4 cm"], "Shape with a top of 9 cm, a bottom of 12 cm and height 4 cm.", { segs: [cut([9, 0], [9, 4])] }), u: "cm²" }]
];
NOTES.M996.g = [["Split the shape into a [?rectangle] and a triangle.", "Area of the triangle = base × height ÷ [?2].", "If the triangle is a hole, [?subtract] its area."], ["rectangle", "2", "add", "subtract"]];
})();
