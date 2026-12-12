// Year 8 Spring: Area and units. Notes and worksheets by Sparx code, following the Sparx learning points in order.
// Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { svg, t, ln, poly, rightAngle } = window.D;

// Polygon with side labels (pushed outwards) and dashed perpendicular heights.
// hts: [{x1,y1,x2,y2, lab, lx, ly, a, ra:[u,v]}] where ra gives the right-angle marker directions at (x2, y2).
function fig(pts, labs, hts, label, o = {}) {
  const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length, cy = pts.reduce((a, p) => a + p[1], 0) / pts.length;
  let s = poly(pts, { fill: o.fill || "#fff" });
  (o.holes || []).forEach(h => { s += poly(h, { fill: "#fff" }); });
  pts.forEach((p, i) => {
    if (!labs[i]) return;
    const q = pts[(i + 1) % pts.length], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
    let nx = -(q[1] - p[1]), ny = q[0] - p[0]; const L = Math.hypot(nx, ny); nx /= L; ny /= L;
    if (nx * (mx - cx) + ny * (my - cy) < 0) { nx = -nx; ny = -ny; }
    s += t(mx + nx * 16, my + ny * 16, labs[i], { size: 16, a: Math.abs(nx) > 0.7 ? (nx > 0 ? "start" : "end") : "middle" });
  });
  hts.forEach(h => {
    s += ln(h.x1, h.y1, h.x2, h.y2, { dash: "6 5", w: 1.6 });
    if (h.ra) s += rightAngle(h.x2, h.y2, h.ra[0], h.ra[1], 10);
    if (h.lab) s += t(h.lx, h.ly, h.lab, { size: 16, a: h.a || "start" });
  });
  if (o.extra) s += o.extra;
  const W = o.W || Math.max(...pts.map(p => p[0])) + 70, H = o.H || Math.max(...pts.map(p => p[1])) + 30;
  return svg(W, H, s, label, W).replace('class="dg"', 'class="dg big"');
}

// Ready-made shapes.
// Parallelogram lying flat: base along the bottom, slant on the left, dashed height from the top-left corner.
const paraFlat = (base, ht, slant, label) => fig([[50, 140], [270, 140], [330, 30], [110, 30]], [base, null, null, slant], [{ x1: 110, y1: 30, x2: 110, y2: 140, lab: ht, lx: 118, ly: 85, ra: [[0, -1], [1, 0]] }], label, { W: 380, H: 172 });
// Parallelogram standing up: vertical sides, dashed horizontal height.
const paraUp = (side, ht, label) => fig([[70, 60], [70, 200], [230, 160], [230, 20]], [side, null, null, null], [{ x1: 230, y1: 100, x2: 70, y2: 100, lab: ht, lx: 150, ly: 88, a: "middle", ra: [[1, 0], [0, 1]] }], label, { W: 290, H: 222 });
// Trapezium with the longer side at the bottom.
const trap = (top, bottom, ht, label, slant) => fig([[40, 150], [300, 150], [230, 40], [100, 40]], [bottom, slant || null, top, null], [{ x1: 100, y1: 40, x2: 100, y2: 150, lab: ht, lx: 108, ly: 95, ra: [[0, -1], [1, 0]] }], label, { W: 360, H: 180 });
// Trapezium upside down: the shorter side at the bottom.
const trapDown = (bottom, top, ht, label) => fig([[110, 150], [230, 150], [300, 40], [40, 40]], [bottom, null, top, null], [{ x1: 110, y1: 40, x2: 110, y2: 150, lab: ht, lx: 118, ly: 95, ra: [[0, -1], [1, 0]] }], label, { W: 360, H: 180 });
// Right-angled trapezium with a slanted side as an extra measurement.
const trapRight = (top, bottom, ht, slant, label) => fig([[60, 150], [310, 150], [210, 40], [60, 40]], [bottom, slant, top, ht], [], label, { W: 380, H: 180, extra: rightAngle(60, 150, [0, -1], [1, 0], 12) + rightAngle(60, 40, [0, 1], [1, 0], 12) });
// Trapezium standing up: parallel sides vertical.
const trapUp = (left, right, ht, label) => fig([[70, 20], [70, 200], [240, 160], [240, 60]], [left, null, right, null], [{ x1: 240, y1: 110, x2: 70, y2: 110, lab: ht, lx: 155, ly: 98, a: "middle", ra: [[1, 0], [0, 1]] }], label, { W: 320, H: 222 });

// 1 cm square split into 100 mm squares.
const cmSquare = (() => {
  let s = "", x0 = 60, y0 = 30, S = 160;
  for (let i = 1; i < 10; i++) { s += ln(x0 + i * S / 10, y0, x0 + i * S / 10, y0 + S, { w: 0.8, c: "#9aa6bf" }) + ln(x0, y0 + i * S / 10, x0 + S, y0 + i * S / 10, { w: 0.8, c: "#9aa6bf" }); }
  s += `<rect x="${x0}" y="${y0}" width="${S}" height="${S}" fill="none" stroke="#17223b" stroke-width="2"/>`;
  s += t(x0 + S / 2, y0 - 14, "1 cm = 10 mm", { size: 15 }) + t(x0 - 8, y0 + S / 2, "1 cm", { size: 15, a: "end" });
  s += t(x0 + S + 14, y0 + S / 2 - 10, "1 cm² =", { size: 15, a: "start" }) + t(x0 + S + 14, y0 + S / 2 + 12, "100 mm²", { size: 15, a: "start", b: true });
  return svg(330, 210, s, "A 1 cm by 1 cm square split into 100 small squares, each 1 mm by 1 mm.", 330);
})();

NOTES.M291 = {
  notes: [
    { h: "Area of a parallelogram" },
    { p: "A parallelogram can be cut and moved to make a rectangle. So its area is the **base × the perpendicular height**." },
    { key: ["Area of a parallelogram = base × perpendicular height"] },
    { p: "The perpendicular height meets the base at a **right angle**. It is not the slanted side." },
    { svg: paraFlat("8 cm", "5 cm", null, "A parallelogram with base 8 cm and perpendicular height 5 cm."), cap: "Base 8 cm, perpendicular height 5 cm." },
    { ex: { q: "Find the area of a parallelogram with base 8 cm and perpendicular height 5 cm.", w: ["8 × 5 = **40 cm²**"] } },
    { h: "Ignore the slanted side" },
    { svg: paraFlat("9 cm", "4 cm", "5 cm", "A parallelogram with base 9 cm, perpendicular height 4 cm and slanted side 5 cm."), cap: "The slanted side, 5 cm, is not needed." },
    { ex: { q: "Find the area of this parallelogram.", w: ["Base 9 cm, perpendicular height 4 cm", "9 × 4 = **36 cm²**"] } },
    { h: "A different way round" },
    { p: "The base can be any side. The height is always at right angles to the side you use." },
    { svg: paraUp("6 cm", "7 cm", "A parallelogram standing up. A vertical side of 6 cm and a horizontal perpendicular height of 7 cm."), cap: "Here the base is the 6 cm side and the height goes across." },
    { ex: { q: "Find the area of this parallelogram.", w: ["6 × 7 = **42 cm²**"] } },
    { h: "Working backwards" },
    { ex: { q: "A parallelogram has an area of 54 cm² and a base of 9 cm. Find its perpendicular height.", w: ["9 × h = 54", "h = 54 ÷ 9 = **6 cm**"] } },
    { tip: "Area is measured in square units: cm², m² or mm²." }
  ],
  sheet: {
    title: "Area of Parallelograms",
    intro: "Multiply the base by the perpendicular height.",
    toolkit: ["Area of a parallelogram = base × perpendicular height", "The perpendicular height is at right angles to the base, not the slanted side"],
    sections: [
      { name: "Section A – Fluency", note: "Find the area of each parallelogram.", cols: true, qs: [
        { q: "Base 6 cm, height 4 cm", a: "24 cm²" },
        { q: "Base 9 cm, height 5 cm", a: "45 cm²" },
        { q: "Base 12 cm, height 7 cm", a: "84 cm²" },
        { q: "Base 8.5 cm, height 4 cm", a: "34 cm²" },
        { q: "Base 15 m, height 6 m", a: "90 m²" },
        { q: "Base 2.5 cm, height 3.2 cm", a: "8 cm²" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Base", "Perpendicular height", "Area"], rows: [
        { cells: ["8 cm", "6 cm", null], ans: [null, null, "48 cm²"] },
        { cells: ["11 m", null, "77 m²"], ans: [null, "7 m", null] },
        { cells: [null, "9 cm", "63 cm²"], ans: ["7 cm", null, null] },
        { cells: ["4.5 cm", "6 cm", null], ans: [null, null, "27 cm²"] },
        { cells: [null, "12 mm", "150 mm²"], ans: ["12.5 mm", null, null] }
      ] } },
      { name: "Section C – Diagrams", note: "Find the area of each parallelogram. Not all the measurements are needed.", qs: [
        { q: "Find the area of this parallelogram.", svg: paraFlat("10 cm", "6 cm", "7 cm", "A parallelogram with base 10 cm, perpendicular height 6 cm and slanted side 7 cm."), a: "60 cm²", w: ["10 × 6"] },
        { q: "Find the area of this parallelogram.", svg: paraUp("8 cm", "5 cm", "A parallelogram standing up with vertical side 8 cm and perpendicular height 5 cm."), a: "40 cm²", w: ["8 × 5"] },
        { q: "Find the area of this parallelogram.", svg: paraFlat("12 m", "4.5 m", "6 m", "A parallelogram with base 12 m, perpendicular height 4.5 m and slanted side 6 m."), a: "54 m²", w: ["12 × 4.5"] }
      ] },
      { name: "Section D – Working backwards", qs: [
        { q: "A parallelogram has an area of 72 cm² and a base of 9 cm. Find its perpendicular height.", a: "8 cm", w: ["72 ÷ 9"] },
        { q: "A parallelogram has an area of 45 m² and a perpendicular height of 6 m. Find its base.", a: "7.5 m", w: ["45 ÷ 6"] },
        { q: "A parallelogram with base 10 cm and height 6 cm has the same area as a rectangle 12 cm long. How wide is the rectangle?", a: "5 cm", w: ["Area: 10 × 6 = 60 cm²", "60 ÷ 12 = 5"] },
        { q: "A parallelogram has sides 9 cm and 5 cm. The perpendicular height onto the 9 cm side is 4 cm. Find the perpendicular height onto the 5 cm side.", a: "7.2 cm", w: ["Area: 9 × 4 = 36 cm²", "36 ÷ 5 = 7.2"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find the area of the parallelogram.", svg: paraFlat("8 cm", "4 cm", "5 cm", "A parallelogram with base 8 cm, perpendicular height 4 cm and slanted side 5 cm."), lines: ["Area = 8 × 5 = 40 cm²"], a: "32 cm²", w: ["The student used the slanted side instead of the perpendicular height", "8 × 4 = 32"] },
        { q: "A parallelogram has base 10 cm and perpendicular height 6 cm. Find its area.", lines: ["Area = {1/2} × 10 × 6 = 30 cm²"], a: "60 cm²", w: ["There is no half in the formula for a parallelogram", "10 × 6 = 60"] }
      ] }
    ],
    ext: { qs: [
      { q: "A rectangle 5 cm by 3 cm is cut out of this parallelogram. Find the shaded area.", svg: fig([[50, 160], [290, 160], [350, 30], [110, 30]], ["14 cm", null, null, null], [{ x1: 110, y1: 30, x2: 110, y2: 160, lab: "9 cm", lx: 100, ly: 95, a: "end", ra: [[0, -1], [1, 0]] }], "A parallelogram with base 14 cm and height 9 cm. A rectangle 5 cm by 3 cm is cut out of the middle.", { W: 400, H: 192, fill: "rgba(29,78,216,0.28)", holes: [[[170, 70], [255, 70], [255, 120], [170, 120]]], extra: t(212, 132, "5 cm", { size: 14 }) + t(262, 95, "3 cm", { size: 14, a: "start" }) }), a: "111 cm²", w: ["Parallelogram: 14 × 9 = 126 cm²", "Rectangle: 5 × 3 = 15 cm²", "126 − 15 = 111"] },
      { q: "A parallelogram has base (x + 3) cm and perpendicular height 5 cm. Its area is 45 cm². Find x.", a: "x = 6", w: ["5(x + 3) = 45", "x + 3 = 9"] },
      { q: "Two parallelograms have the same area. One has base 16 cm and height 4.5 cm. The other has height 6 cm. Find the base of the second parallelogram.", a: "12 cm", w: ["Area: 16 × 4.5 = 72 cm²", "72 ÷ 6 = 12"] },
      { q: "A wall panel is a parallelogram with base 3.6 m and perpendicular height 2.5 m. One tin of paint covers 4 m². How many tins are needed?", a: "3 tins", w: ["Area: 3.6 × 2.5 = 9 m²", "9 ÷ 4 = 2.25, so 2 tins are not enough"] }
    ] }
  }
};

NOTES.M705 = {
  notes: [
    { h: "Area of a trapezium" },
    { p: "A trapezium has one pair of **parallel sides**, called a and b. The perpendicular height h is the distance between them." },
    { key: ["Area of a trapezium = {1/2} × (a + b) × h"] },
    { p: "Two copies of the trapezium fit together to make a parallelogram with base a + b. The trapezium is half of it." },
    { svg: trap("5 cm", "9 cm", "6 cm", "A trapezium with parallel sides 5 cm and 9 cm and perpendicular height 6 cm."), cap: "a = 5 cm, b = 9 cm, h = 6 cm." },
    { ex: { q: "Find the area of this trapezium.", w: ["{1/2} × (5 + 9) × 6", "= {1/2} × 14 × 6", "= **42 cm²**"] } },
    { h: "The short side at the bottom" },
    { p: "It does not matter which parallel side is at the bottom. Add the two parallel sides." },
    { svg: trapDown("4 cm", "10 cm", "5 cm", "A trapezium with the shorter parallel side 4 cm at the bottom, the longer side 10 cm at the top, and height 5 cm."), cap: "a = 4 cm, b = 10 cm, h = 5 cm." },
    { ex: { q: "Find the area of this trapezium.", w: ["{1/2} × (4 + 10) × 5", "= {1/2} × 14 × 5", "= **35 cm²**"] } },
    { h: "A right-angled trapezium" },
    { svg: trapRight("6 cm", "11 cm", "8 cm", "9.4 cm", "A right-angled trapezium with parallel sides 6 cm and 11 cm, height 8 cm and slanted side 9.4 cm."), cap: "The slanted side, 9.4 cm, is not needed." },
    { ex: { q: "Find the area of this trapezium.", w: ["{1/2} × (6 + 11) × 8", "= {1/2} × 17 × 8", "= **68 cm²**"] } },
    { h: "A different way round" },
    { svg: trapUp("7 cm", "3 cm", "6 cm", "A trapezium with vertical parallel sides 7 cm and 3 cm, 6 cm apart."), cap: "The parallel sides are vertical, so the height goes across." },
    { ex: { q: "Find the area of this trapezium.", w: ["{1/2} × (7 + 3) × 6", "= {1/2} × 10 × 6", "= **30 cm²**"] } },
    { h: "Working backwards" },
    { ex: { q: "A trapezium has area 48 cm² and parallel sides 5 cm and 7 cm. Find its height.", w: ["{1/2} × (5 + 7) × h = 48", "6h = 48", "h = **8 cm**"] } },
    { tip: "Always add the parallel sides first (brackets). {1/2} × 4 + 10 × 6 is not the same as {1/2} × (4 + 10) × 6." }
  ],
  sheet: {
    title: "Area of Trapeziums",
    intro: "Add the parallel sides, multiply by the height, then halve.",
    toolkit: ["Area of a trapezium = {1/2} × (a + b) × h", "a and b are the parallel sides. h is the perpendicular height"],
    sections: [
      { name: "Section A – Fluency", note: "Find the area of each trapezium.", cols: true, qs: [
        { q: "a = 4 cm, b = 8 cm, h = 5 cm", a: "30 cm²" },
        { q: "a = 6 cm, b = 10 cm, h = 3 cm", a: "24 cm²" },
        { q: "a = 3 cm, b = 9 cm, h = 7 cm", a: "42 cm²" },
        { q: "a = 5 cm, b = 6 cm, h = 4 cm", a: "22 cm²" },
        { q: "a = 2.5 cm, b = 7.5 cm, h = 6 cm", a: "30 cm²" },
        { q: "a = 12 m, b = 20 m, h = 9 m", a: "144 m²" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["a", "b", "h", "Area"], rows: [
        { cells: ["7 cm", "11 cm", "4 cm", null], ans: [null, null, null, "36 cm²"] },
        { cells: ["6 cm", "14 cm", null, "50 cm²"], ans: [null, null, "5 cm", null] },
        { cells: ["3 cm", null, "8 cm", "48 cm²"], ans: [null, "9 cm", null, null] },
        { cells: ["8.5 m", "3.5 m", "10 m", null], ans: [null, null, null, "60 m²"] }
      ] } },
      { name: "Section C – Diagrams", note: "Find the area of each trapezium. Not all the measurements are needed.", qs: [
        { q: "Find the area of this trapezium.", svg: trap("5 cm", "11 cm", "4 cm", "A trapezium with parallel sides 5 cm and 11 cm and height 4 cm."), a: "32 cm²", w: ["{1/2} × 16 × 4"] },
        { q: "Find the area of this trapezium.", svg: trapDown("4 cm", "9 cm", "6 cm", "A trapezium with shorter parallel side 4 cm at the bottom, 9 cm at the top and height 6 cm."), a: "39 cm²", w: ["{1/2} × 13 × 6"] },
        { q: "Find the area of this trapezium.", svg: trapRight("7 cm", "12 cm", "6 cm", "7.8 cm", "A right-angled trapezium with parallel sides 7 cm and 12 cm, height 6 cm and slanted side 7.8 cm."), a: "57 cm²", w: ["{1/2} × 19 × 6"] },
        { q: "Find the area of this trapezium.", svg: trapUp("9 cm", "5 cm", "8 cm", "A trapezium with vertical parallel sides 9 cm and 5 cm, 8 cm apart."), a: "56 cm²", w: ["{1/2} × 14 × 8"] }
      ] },
      { name: "Section D – Working backwards", qs: [
        { q: "A trapezium has area 60 cm² and parallel sides 4 cm and 8 cm. Find its height.", a: "10 cm", w: ["{1/2} × 12 × h = 60", "6h = 60"] },
        { q: "A trapezium has area 45 cm², height 5 cm and one parallel side 6 cm. Find the other parallel side.", a: "12 cm", w: ["{1/2} × (6 + b) × 5 = 45", "6 + b = 18"] },
        { q: "A trapezium with parallel sides 5 cm and 9 cm and height 6 cm has the same area as a parallelogram with base 7 cm. Find the height of the parallelogram.", a: "6 cm", w: ["Trapezium: {1/2} × 14 × 6 = 42 cm²", "42 ÷ 7 = 6"] },
        { q: "A field is a trapezium with parallel sides 40 m and 65 m. They are 30 m apart. Find the area of the field.", a: "1575 m²", w: ["{1/2} × 105 × 30"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find the area of a trapezium with a = 4 cm, b = 10 cm and h = 6 cm.", lines: ["{1/2} × 4 + 10 × 6", "= 2 + 60 = 62 cm²"], a: "42 cm²", w: ["The parallel sides must be added first, in brackets", "{1/2} × (4 + 10) × 6 = 42"] },
        { q: "Find the area of the trapezium.", svg: trap("6 cm", "10 cm", "4 cm", "A trapezium with parallel sides 6 cm and 10 cm, height 4 cm and slanted side 5 cm.", "5 cm"), lines: ["{1/2} × (6 + 10) × 5 = 40 cm²"], a: "32 cm²", w: ["The student used the slanted side instead of the perpendicular height", "{1/2} × 16 × 4 = 32"] }
      ] }
    ],
    ext: { qs: [
      { q: "This shape is made from a rectangle and a trapezium. Find its total area.", svg: fig([[60, 200], [280, 200], [280, 120], [236, 50], [104, 50], [60, 120]], ["10 cm", "4 cm", null, "6 cm", null, null], [{ x1: 104, y1: 50, x2: 104, y2: 120, lab: "3 cm", lx: 112, ly: 85, ra: [[0, -1], [1, 0]] }], "A rectangle 10 cm by 4 cm with a trapezium on top. The trapezium has parallel sides 10 cm and 6 cm and height 3 cm.", { W: 340, H: 230, extra: ln(60, 120, 280, 120, { w: 1.6 }) }), a: "64 cm²", w: ["Rectangle: 10 × 4 = 40 cm²", "Trapezium: {1/2} × (10 + 6) × 3 = 24 cm²", "40 + 24"] },
      { q: "A trapezium has parallel sides x cm and (x + 4) cm and height 6 cm. Its area is 54 cm². Find x.", a: "x = 7", w: ["{1/2} × (2x + 4) × 6 = 54", "3(2x + 4) = 54", "2x + 4 = 18"] },
      { q: "Two identical trapeziums fit together to make a parallelogram. Use this to explain why the area of a trapezium is {1/2} × (a + b) × h.", svg: fig([[30, 130], [190, 130], [140, 40], [60, 40]], [null, null, null, null], [], "Two identical trapeziums, one upside down, fitting together to make a parallelogram.", { W: 330, H: 160, extra: poly([[140, 40], [190, 130], [270, 130], [300, 40]], { fill: "rgba(29,78,216,0.28)" }) + t(110, 145, "b", { size: 15 }) + t(100, 28, "a", { size: 15 }) + t(230, 145, "a", { size: 15 }) + t(220, 28, "b", { size: 15 }) }), a: "The parallelogram has base a + b and height h, so the trapezium is half of (a + b) × h", w: ["The second trapezium is turned upside down", "The base of the parallelogram is a + b", "Area of the parallelogram = (a + b) × h", "One trapezium is half of this"] },
      { q: "A lawn is a trapezium with parallel sides 12 m and 18 m, 10 m apart. One box of grass seed covers 25 m² and costs £4.99. How much does it cost to seed the lawn?", a: "£29.94", w: ["Area: {1/2} × 30 × 10 = 150 m²", "150 ÷ 25 = 6 boxes", "6 × 4.99"] }
    ] }
  }
};

NOTES.M728 = {
  notes: [
    { h: "Choosing a unit of area" },
    { p: "Pick a unit that suits the size of the thing you are measuring." },
    { table: { head: ["Unit", "Good for"], rows: [["mm²", "a fingernail, a pin head"], ["cm²", "a phone screen, a page"], ["m²", "a classroom floor, a football pitch"], ["km²", "a city, a country"]] } },
    { h: "Square millimetres and square centimetres" },
    { svg: cmSquare, cap: "1 cm = 10 mm, so 1 cm² = 10 × 10 = 100 mm²." },
    { key: ["cm² to mm²: × 100", "mm² to cm²: ÷ 100"] },
    { ex: { q: "Convert 6 cm² into mm².", w: ["6 × 100 = **600 mm²**"] } },
    { ex: { q: "Convert 450 mm² into cm².", w: ["450 ÷ 100 = **4.5 cm²**"] } },
    { ex: { q: "Convert 2.36 cm² into mm².", w: ["2.36 × 100 = **236 mm²**"] } },
    { h: "Square centimetres and square metres" },
    { p: "1 m = 100 cm, so 1 m² = 100 × 100 = **10 000 cm²**." },
    { key: ["m² to cm²: × 10 000", "cm² to m²: ÷ 10 000"] },
    { ex: { q: "Convert 3 m² into cm².", w: ["3 × 10 000 = **30 000 cm²**"] } },
    { ex: { q: "Convert 8500 cm² into m².", w: ["8500 ÷ 10 000 = **0.85 m²**"] } },
    { ex: { q: "A trapezium has parallel sides 60 cm and 140 cm and height 80 cm. Find its area in cm², then in m².", w: ["{1/2} × (60 + 140) × 80 = 8000 cm²", "8000 ÷ 10 000 = **0.8 m²**"] } },
    { h: "Mixed units" },
    { p: "Change everything into the same unit first." },
    { ex: { q: "Work out 0.5 m² + 2600 cm². Give your answer in m².", w: ["2600 cm² = 2600 ÷ 10 000 = 0.26 m²", "0.5 + 0.26 = **0.76 m²**"] } },
    { h: "Square metres and square kilometres" },
    { p: "1 km = 1000 m, so 1 km² = 1000 × 1000 = **1 000 000 m²**." },
    { ex: { q: "Convert 2.5 km² into m².", w: ["2.5 × 1 000 000 = **2 500 000 m²**"] } },
    { tip: "Do not just multiply by 100 to change m² to cm². Square the length conversion: 100 × 100 = 10 000." }
  ],
  sheet: {
    title: "Converting Units of Area",
    intro: "Square the length conversion to get the area conversion.",
    toolkit: ["1 cm² = 100 mm²     1 m² = 10 000 cm²     1 km² = 1 000 000 m²", "Big unit to small unit: multiply.   Small unit to big unit: divide"],
    sections: [
      { name: "Section A – Fluency", note: "Convert each area.", cols: true, qs: [
        { q: "5 cm² into mm²", a: "500 mm²" },
        { q: "7.2 cm² into mm²", a: "720 mm²" },
        { q: "900 mm² into cm²", a: "9 cm²" },
        { q: "65 mm² into cm²", a: "0.65 cm²" },
        { q: "4 m² into cm²", a: "40 000 cm²" },
        { q: "0.3 m² into cm²", a: "3000 cm²" },
        { q: "25 000 cm² into m²", a: "2.5 m²" },
        { q: "6 km² into m²", a: "6 000 000 m²" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Area", "Convert into", "Answer"], rows: [
        { cells: ["8.4 cm²", "mm²", null], ans: [null, null, "840 mm²"] },
        { cells: ["1280 mm²", "cm²", null], ans: [null, null, "12.8 cm²"] },
        { cells: ["1.75 m²", "cm²", null], ans: [null, null, "17 500 cm²"] },
        { cells: ["400 cm²", "m²", null], ans: [null, null, "0.04 m²"] },
        { cells: ["3 500 000 m²", "km²", null], ans: [null, null, "3.5 km²"] }
      ] } },
      { name: "Section C – In context", qs: [
        { q: "Choose the best unit (mm², cm², m² or km²) for the area of: (a) a postage stamp (b) a classroom floor (c) a lake (d) a pin head.", a: "(a) cm²  (b) m²  (c) km²  (d) mm²" },
        { q: "A poster is 40 cm by 25 cm. Find its area in cm², then in m².", a: "1000 cm² = 0.1 m²", w: ["40 × 25 = 1000 cm²", "1000 ÷ 10 000 = 0.1"] },
        { q: "A trapezium has parallel sides 80 cm and 1.2 m, and height 50 cm. Find its area in m².", a: "0.5 m²", w: ["1.2 m = 120 cm", "{1/2} × (80 + 120) × 50 = 5000 cm²", "5000 ÷ 10 000 = 0.5"] },
        { q: "Square tiles are 20 cm by 20 cm. How many tiles are needed to cover 2 m²?", a: "50 tiles", w: ["One tile: 400 cm²", "2 m² = 20 000 cm²", "20 000 ÷ 400 = 50"] }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Write these areas in order, smallest first: ~0.4 m²~, ~3500 cm²~, ~41 000 mm²~", a: "41 000 mm², 3500 cm², 0.4 m²", w: ["In cm²: 0.4 m² = 4000 cm²", "41 000 mm² = 410 cm²"] },
        { q: "Work out 1.2 m² + 4500 cm². Give your answer in m².", a: "1.65 m²", w: ["4500 cm² = 0.45 m²", "1.2 + 0.45"] },
        { q: "A square has sides of 3 mm. Find its area in cm².", a: "0.09 cm²", w: ["3 × 3 = 9 mm²", "9 ÷ 100 = 0.09"] },
        { q: "A park has an area of 0.6 km². Write this in m².", a: "600 000 m²", w: ["0.6 × 1 000 000"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Convert 4 m² into cm².", lines: ["1 m = 100 cm", "4 × 100 = 400 cm²"], a: "40 000 cm²", w: ["For area the conversion is 100 × 100 = 10 000", "4 × 10 000 = 40 000"] },
        { q: "Convert 350 mm² into cm².", lines: ["1 cm = 10 mm", "350 ÷ 10 = 35 cm²"], a: "3.5 cm²", w: ["For area the conversion is 10 × 10 = 100", "350 ÷ 100 = 3.5"] }
      ] }
    ],
    ext: { qs: [
      { q: "Show that 1 m² = 1 000 000 mm².", svg: svg(240, 190, `<rect x="50" y="30" width="140" height="140" fill="#fff" stroke="#17223b" stroke-width="2"/>` + t(120, 16, "1 m = 1000 mm", { size: 15 }) + t(42, 100, "1 m", { size: 15, a: "end" }), "A square 1 m by 1 m. Each side is 1000 mm.", 240), a: "1000 × 1000 = 1 000 000", w: ["1 m = 1000 mm", "1 m² = 1000 mm × 1000 mm = 1 000 000 mm²"] },
      { q: "A rug is 2.4 m long and 85 cm wide. Find its area in cm² and in m².", a: "20 400 cm² = 2.04 m²", w: ["2.4 m = 240 cm", "240 × 85 = 20 400 cm²", "20 400 ÷ 10 000 = 2.04"] },
      { q: "A garden is a trapezium with parallel sides 6 m and 10 m, 4 m apart. A packet of seed covers 5000 cm². How many packets are needed?", a: "64 packets", w: ["Area: {1/2} × 16 × 4 = 32 m²", "32 m² = 320 000 cm²", "320 000 ÷ 5000 = 64"] },
      { q: "An island has an area of 2500 km² and 1 250 000 people live there. On average, how many m² of land is there for each person?", a: "2000 m²", w: ["2500 km² = 2500 × 1 000 000 = 2 500 000 000 m²", "2 500 000 000 ÷ 1 250 000 = 2000"] }
    ] }
  }
};
// Shared with the end of topic tests.
window.Y8A = { fig, paraFlat, paraUp, trap, trapDown, trapRight, trapUp };
NOTES.M291.t = [
  ["Find the area of a parallelogram with base 11 cm and perpendicular height 6 cm.", 66, "Base × perpendicular height.", ["11 × 6 = 66 cm²"], { u: "cm²" }],
  ["Find the area of this parallelogram.", 32, "Do not use the slanted side.", ["Base 8 cm, perpendicular height 4 cm", "8 × 4 = 32 cm²"], { svg: paraFlat("8 cm", "4 cm", "4.5 cm", "A parallelogram with base 8 cm, perpendicular height 4 cm and slanted side 4.5 cm."), u: "cm²" }],
  ["Find the area of this parallelogram.", 56, "The base is the 7 cm side. The height goes across.", ["7 × 8 = 56 cm²"], { svg: paraUp("7 cm", "8 cm", "A parallelogram standing up. A vertical side of 7 cm and a horizontal perpendicular height of 8 cm."), u: "cm²" }],
  ["A parallelogram has an area of 72 cm² and a base of 8 cm. Find its perpendicular height.", 9, "8 × h = 72.", ["8 × h = 72", "h = 72 ÷ 8 = 9 cm"], { u: "cm" }]
];
NOTES.M291.g = [["Area of a parallelogram = base × [?perpendicular] height.", "A parallelogram with base 5 cm and height 3 cm has area [?15] cm²."], null, "The height is at right angles to the base."];
NOTES.M705.t = [
  ["Find the area of this trapezium.", 45, "Add the parallel sides first.", ["{1/2} × (6 + 12) × 5", "= {1/2} × 18 × 5", "= 45 cm²"], { svg: trap("6 cm", "12 cm", "5 cm", "A trapezium with parallel sides 6 cm and 12 cm and perpendicular height 5 cm."), u: "cm²" }],
  ["Find the area of this trapezium.", 45, "a = 6, b = 12 and h = 5.", ["{1/2} × (6 + 12) × 5", "= {1/2} × 18 × 5", "= 45 cm²"], { svg: trapDown("6 cm", "12 cm", "5 cm", "A trapezium with the shorter parallel side 6 cm at the bottom, the longer side 12 cm at the top, and height 5 cm."), u: "cm²" }],
  ["Find the area of this trapezium.", 36, "The slanted side is not needed.", ["{1/2} × (6 + 10) × 4.5", "= {1/2} × 16 × 4.5", "= 36 cm²"], { svg: trapRight("6 cm", "10 cm", "4.5 cm", "6 cm", "A right-angled trapezium with parallel sides 6 cm and 10 cm, height 4.5 cm and slanted side 6 cm."), u: "cm²" }],
  ["Find the area of this trapezium.", 56, "The parallel sides are vertical, so the height goes across.", ["{1/2} × (9 + 5) × 8", "= {1/2} × 14 × 8", "= 56 cm²"], { svg: trapUp("9 cm", "5 cm", "8 cm", "A trapezium with vertical parallel sides 9 cm and 5 cm, 8 cm apart."), u: "cm²" }],
  ["A trapezium has area 60 cm² and parallel sides 7 cm and 8 cm. Find its height.", 8, "{1/2} × (7 + 8) × h = 60.", ["{1/2} × 15 × h = 60", "7.5h = 60", "h = 8 cm"], { u: "cm" }]
];
NOTES.M705.g = [["For a trapezium, first [?add] the two parallel sides.", "Then multiply by the height and [?halve|divide by 2]."], ["add", "multiply", "halve"]];
NOTES.M728.t = [
  ["Convert 9 cm² into mm².", 900, "1 cm² = 100 mm².", ["9 × 100 = 900 mm²"], { u: "mm²" }],
  ["Convert 380 mm² into cm².", 3.8, "Divide by 100.", ["380 ÷ 100 = 3.8 cm²"], { u: "cm²" }],
  ["Convert 4.07 cm² into mm².", 407, "Multiply by 100.", ["4.07 × 100 = 407 mm²"], { u: "mm²" }],
  ["Convert 5 m² into cm².", 50000, "1 m² = 10 000 cm².", ["5 × 10 000 = 50 000 cm²"], { u: "cm²" }],
  ["Convert 6200 cm² into m².", 0.62, "Divide by 10 000.", ["6200 ÷ 10 000 = 0.62 m²"], { u: "m²" }],
  ["A rectangle is 80 cm by 150 cm. Find its area in cm², then in m².", [["Area in cm²", 12000, { u: "cm²" }], ["Area in m²", 1.2, { u: "m²" }]], "Work out the area in cm² first.", ["80 × 150 = 12 000 cm²", "12 000 ÷ 10 000 = 1.2 m²"]],
  ["Work out 1.3 m² + 4500 cm². Give your answer in m².", 1.75, "Change 4500 cm² into m² first.", ["4500 ÷ 10 000 = 0.45 m²", "1.3 + 0.45 = 1.75 m²"], { u: "m²" }],
  ["Convert 3.4 km² into m².", 3400000, "1 km² = 1000 × 1000 m².", ["3.4 × 1 000 000 = 3 400 000 m²"], { u: "m²" }]
];
NOTES.M728.g = [["1 cm = 10 mm, so 1 cm² = [?100] mm².", "1 m = 100 cm, so 1 m² = [?10000|10 000] cm²."], null, "Square the length conversion."];
})();
