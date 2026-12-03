// Year 8 Accelerated, Summer: Stretch and challenge sheets (STRETCH["<topic id>"]).
// Worksheet style: docs/worksheet-style.md. Pitched above KS3 (IGCSE grades 6 to 8). Every answer checked by calculation.
window.STRETCH = window.STRETCH || {};
(() => {
const ST = window.STRETCH;
const { svg, t, ln, dot, arc, plot, numberLine, poly, path } = window.D;
const { fig, shape } = window.SD;
const big = s => s.replace('class="dg"', 'class="dg big"');
const intro = "Show your working. The questions get harder as you go.";
const title = s => s + " – Stretch and Challenge";
const rad = d => d * Math.PI / 180;
const GREY = "rgba(29,78,216,0.28)";

// ---------- Angles ----------
// Two parallel lines cut by a transversal at angle th (degrees). labs: [[0 = bottom line / 1 = top line, from°, to°, text]]
function par(th, labs, label) {
  const k = 34, P = [4, 0], Q = [4 + 3 / Math.tan(rad(th)), 3], X = x => 30 + x * k, Y = y => 40 + (3 - y) * k;
  const ext = 1.4, d = [Math.cos(rad(th)), Math.sin(rad(th))];
  let s = ln(X(0), Y(0), X(10), Y(0)) + ln(X(0), Y(3), X(10), Y(3));
  s += ln(X(P[0] - d[0] * ext), Y(P[1] - d[1] * ext), X(Q[0] + d[0] * ext), Y(Q[1] + d[1] * ext));
  const chev = (x, y) => `<path d="M${X(x) - 6},${Y(y) - 6} L${X(x)},${Y(y)} L${X(x) - 6},${Y(y) + 6}" fill="none" stroke="#17223b" stroke-width="2"/>`;
  s += chev(8.6, 0) + chev(8.6, 3);
  labs.forEach(([which, a1, a2, txt]) => {
    const I = which ? Q : P, m = (a1 + a2) / 2;
    const r = 30 + txt.length * 2.6;
    s += arc(X(I[0]), Y(I[1]), 18, a1, a2, { w: 1.5 }) + t(X(I[0]) + Math.cos(rad(m)) * r, Y(I[1]) - Math.sin(rad(m)) * r * 0.8, txt, { size: 14 });
  });
  return big(svg(X(10) + 30, Y(0) + 40, s, label, 380));
}
const parA = par(68, [[0, 0, 68, "68°"], [1, 248, 360, "x"]], "Two parallel lines cut by a transversal. The angle of 68° is on the lower line; x is on the upper line on the same side, between the lines.");
const parC = par(70, [[0, 0, 70, "(3x + 10)°"], [1, 180, 250, "(5x − 30)°"]], "Two parallel lines cut by a transversal. Alternate angles (3x + 10)° and (5x − 30)°.");
// Quadrilateral with angles 50°, 100°, 130°, 80° (to scale).
const quad = (() => {
  // Turning anticlockwise: AB at 0°, BC at 80°, CD at 130°, DA at 230°. Fix AB = 6 and BC = 3, then D is where
  // the ray from A at 50° meets the ray from C at 130°.
  const A = [0, 0], B = [6, 0], C = [6 + 3 * Math.cos(rad(80)), 3 * Math.sin(rad(80))];
  const u = [Math.cos(rad(50)), Math.sin(rad(50))], v = [Math.cos(rad(130)), Math.sin(rad(130))];
  const det = u[0] * -v[1] + v[0] * u[1], tA = (C[0] * -v[1] + v[0] * C[1]) / det, D = [u[0] * tA, u[1] * tA];
  return shape([A, B, C, D], { angles: { 0: "x°", 1: "2x°", 2: "(3x − 20)°", 3: "(x + 30)°" }, scale: 32 }, "A quadrilateral with angles x, 2x, 3x − 20 and x + 30 degrees.");
})();
const pent = (() => {
  const P = [0, 1, 2, 3, 4].map(i => [3 * Math.cos(rad(90 + 72 * i)), 3 * Math.sin(rad(90 + 72 * i))]);
  // A top, then anticlockwise: A, B (left), C, D, E (right)
  return fig([[P, { verts: ["A", "B", "C", "D", "E"] }], [[P[0], P[2]], {}], [[P[0], P[3]], {}]], { scale: 34 }, "Regular pentagon ABCDE with diagonals AC and AD drawn.");
})();
ST["angles"] = {
  title: title("Angles"), intro,
  toolkit: ["Angles on a line add to 180°, around a point 360°   Alternate and corresponding angles are equal; co-interior angles add to 180°", "Interior angles of an n-sided polygon add to (n − 2) × 180°   Exterior angles of any polygon add to 360°"],
  sections: [
    { name: "Section A – Fluency", cols: 2, qs: [
      { q: "Find the sum of the interior angles of a hexagon.", a: "720°", w: ["(6 − 2) × 180"] },
      { q: "Find each interior angle of a regular octagon.", a: "135°", w: ["(8 − 2) × 180 = 1080", "1080 ÷ 8"] },
      { q: "Find each exterior angle of a regular decagon.", a: "36°", w: ["360 ÷ 10"] },
      { q: "A regular polygon has exterior angles of 24°. How many sides does it have?", a: "15", w: ["360 ÷ 24"] },
      { q: "Find x.", svg: parA, a: "112°", w: ["Co-interior angles add to 180°", "180 − 68"] },
      { q: "An isosceles triangle has an angle of 40° between its two equal sides. Find the other two angles.", a: "70° and 70°", w: ["(180 − 40) ÷ 2"] },
      { q: "The bearing of B from A is 065°. Find the bearing of A from B.", a: "245°", w: ["065 + 180"] },
      { q: "Each interior angle of a regular polygon is 160°. How many sides does it have?", a: "18", w: ["Exterior angle = 180 − 160 = 20°", "360 ÷ 20"] }
    ] },
    { name: "Section B – Regular polygons", table: { head: ["Number of sides", "Sum of interior angles", "Each interior angle", "Each exterior angle"], rows: [
      { cells: ["5", null, null, null], ans: [null, "540°", "108°", "72°"] },
      { cells: [null, null, null, "30°"], ans: ["12", "1800°", "150°", null] },
      { cells: [null, "1440°", null, null], ans: ["10", null, "144°", "36°"] },
      { cells: ["9", null, null, null], ans: [null, "1260°", "140°", "40°"] },
      { cells: [null, null, "165°", null], ans: ["24", "3960°", null, "15°"] },
      { cells: ["20", null, null, null], ans: [null, "3240°", "162°", "18°"] }
    ] } },
    { name: "Section C – Problems", qs: [
      { q: "Find x. Give a reason for each step.", svg: parC, a: "x = 20", w: ["Alternate angles are equal", "3x + 10 = 5x − 30", "40 = 2x"] },
      { q: "Find the size of each angle in the quadrilateral.", svg: quad, a: "50°, 100°, 130°, 80°", w: ["Angles in a quadrilateral add to 360°", "x + 2x + 3x − 20 + x + 30 = 360", "7x + 10 = 360, so x = 50"] },
      { q: "A regular hexagon, a square and a regular polygon P fit together around a point with no gaps. How many sides does P have?", a: "12", w: ["Hexagon 120° + square 90° = 210°", "P's interior angle = 360 − 210 = 150°", "Exterior 30°, and 360 ÷ 30 = 12"] },
      { q: "A ship sails from P on a bearing of 040° to Q. It then sails on a bearing of 130° to R. Find angle PQR.", a: "90°", w: ["The bearing of P from Q is 040 + 180 = 220°", "Angle PQR = 220 − 130"] },
      { q: "Triangle ABC is isosceles with AB = AC. Angle BAC = (2x)° and angle ABC = (x + 30)°. Find x. What type of triangle is ABC?", a: "x = 30, an equilateral triangle", w: ["Angle ACB = angle ABC = (x + 30)°", "2x + 2(x + 30) = 180, so 4x = 120", "Every angle is 60°"] }
    ] },
    { name: "Section D – Working backwards", qs: [
      { q: "The interior angles of a polygon add up to 2340°. How many sides does it have?", a: "15", w: ["(n − 2) × 180 = 2340", "n − 2 = 13"] },
      { q: "Each interior angle of a regular polygon is 4 times each exterior angle. How many sides does it have?", a: "10", w: ["e + 4e = 180, so e = 36°", "360 ÷ 36"] },
      { q: "Can a regular polygon have interior angles of 125°? Explain.", a: "No", w: ["Exterior angle = 55°", "360 ÷ 55 = 6.54…, not a whole number of sides"] }
    ] },
    { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
      { q: "Find each interior angle of a regular hexagon.", lines: ["360 ÷ 6 = 60°"], a: "120°", w: ["60° is the exterior angle", "Interior = 180 − 60"] },
      { q: "Angles a and b are co-interior angles between parallel lines. a = 70°. Find b.", lines: ["Co-interior angles are equal,", "so b = 70°"], a: "110°", w: ["Co-interior angles add up to 180°", "180 − 70"] }
    ] }
  ],
  ext: { qs: [
    { q: "ABCDE is a regular pentagon. Find angle CAD.", svg: pent, a: "36°", w: ["Each interior angle is 108°", "Triangle ABC is isosceles, so angle BAC = (180 − 108) ÷ 2 = 36°", "Angle EAD = 36° too, so CAD = 108 − 36 − 36"] },
    { q: "The exterior angle of a regular polygon is (x + 10)° and the interior angle is (5x − 10)°. How many sides does the polygon have?", a: "9", w: ["x + 10 + 5x − 10 = 180, so x = 30", "Exterior angle = 40°", "360 ÷ 40"] },
    { q: "Prove that the angles in a triangle add up to 180°. (Hint: draw a line through one corner, parallel to the opposite side.)", a: "Shown", w: ["Draw a line through A parallel to BC", "The angles either side of A at the line are equal to angles B and C (alternate angles)", "Together with angle A they make a straight line: 180°"] },
    { q: "Show that each interior angle of a regular n-sided polygon is ~180 − {360/n}~. Hence find n when the interior angle is 175°.", a: "n = 72", w: ["Each exterior angle is {360/n}, and interior + exterior = 180", "180 − {360/n} = 175, so {360/n} = 5"] }
  ] }
};

// ---------- Surds ----------
const surdRect = shape([[0, 0], [4.41, 0], [4.41, 1.59], [0, 1.59]], { sides: ["", "3 − √2", "3 + √2", ""], scale: 40 }, "A rectangle 3 + √2 cm long and 3 − √2 cm wide.");
const surdTri = shape([[0, 0], [Math.sqrt(11), 0], [0, Math.sqrt(5)]], { sides: ["√11 cm", "x", "√5 cm"], right: [0], scale: 44 }, "A right-angled triangle with shorter sides √5 cm and √11 cm and hypotenuse x.");
ST["surds"] = {
  title: title("Surds"), intro: "Give every answer exactly, in its simplest form. No calculators.",
  toolkit: ["√a × √b = √(ab)   √a ÷ √b = √{a/b}   √a × √a = a", "Simplify using the biggest square factor: √50 = √25 × √2 = 5√2   Rationalise: multiply the top and bottom by the surd"],
  sections: [
    { name: "Section A – Fluency", cols: 2, qs: [
      { q: "Simplify √48", a: "4√3", w: ["√16 × √3"] },
      { q: "Simplify √200", a: "10√2", w: ["√100 × √2"] },
      { q: "Work out √3 × √12", a: "6", w: ["√36"] },
      { q: "Work out 2√5 × 3√5", a: "30", w: ["6 × 5"] },
      { q: "Simplify √18 + √50", a: "8√2", w: ["3√2 + 5√2"] },
      { q: "Simplify √75 − √27", a: "2√3", w: ["5√3 − 3√3"] },
      { q: "Simplify ~{√40/√10}~", a: "2", w: ["√4"] },
      { q: "Work out (√7)² + (2√3)²", a: "19", w: ["7 + 4 × 3"] }
    ] },
    { name: "Section B – Rational or irrational?", table: { head: ["Expression", "Simplest form", "Rational or irrational?"], rows: [
      { cells: ["√72", null, null], ans: [null, "6√2", "irrational"] },
      { cells: ["√8 × √2", null, null], ans: [null, "4", "rational"] },
      { cells: ["(√5)³", null, null], ans: [null, "5√5", "irrational"] },
      { cells: ["{12/√3}", null, null], ans: [null, "4√3", "irrational"] },
      { cells: ["√{9/16}", null, null], ans: [null, "{3/4}", "rational"] },
      { cells: ["(1 + √2)(1 − √2)", null, null], ans: [null, "−1", "rational"] }
    ] } },
    { name: "Section C – Expanding and rationalising", cols: 2, qs: [
      { q: "Expand √2(3 + √2)", a: "3√2 + 2" },
      { q: "Expand and simplify (3 + √5)(2 − √5)", a: "1 − √5", w: ["6 − 3√5 + 2√5 − 5"] },
      { q: "Expand and simplify (√3 + 1)²", a: "4 + 2√3", w: ["3 + √3 + √3 + 1"] },
      { q: "Rationalise the denominator of ~{6/√2}~", a: "3√2", w: ["{6√2/2}"] },
      { q: "Rationalise the denominator of ~{10/√5}~", a: "2√5", w: ["{10√5/5}"] },
      { q: "Simplify ~{2√3 + √12/√3}~", a: "4", w: ["√12 = 2√3, so the top is 4√3", "{4√3/√3}"] }
    ] },
    { name: "Section D – Problems", qs: [
      { q: "Find the exact area and perimeter of this rectangle (lengths in cm).", svg: surdRect, a: "Area 7 cm², perimeter 12 cm", w: ["(3 + √2)(3 − √2) = 9 − 3√2 + 3√2 − 2", "2(3 + √2) + 2(3 − √2) = 12"] },
      { q: "Find x.", svg: surdTri, a: "4 cm", w: ["x² = 5 + 11 = 16"] },
      { q: "A square has an area of 50 cm². Find the exact length of its side and of its diagonal.", a: "Side 5√2 cm, diagonal 10 cm", w: ["Side = √50 = 5√2", "Diagonal² = 50 + 50 = 100"] },
      { q: "A triangle has a base of 2√6 cm and a height of √3 cm. Find its exact area in its simplest form.", a: "3√2 cm²", w: ["{1/2} × 2√6 × √3 = √18", "√18 = √9 × √2"] }
    ] },
    { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
      { q: "Work out √9 + √16", lines: ["√9 + √16 = √25 = 5"], a: "7", w: ["You can't add under the root sign", "3 + 4"] },
      { q: "Simplify √32", lines: ["√32 = √16 × √2 = 16√2"], a: "4√2", w: ["√16 = 4, not 16"] },
      { q: "Expand (2 + √3)²", lines: ["(2 + √3)² = 4 + 3 = 7"], a: "7 + 4√3", w: ["(2 + √3)(2 + √3) has a middle term", "4 + 2√3 + 2√3 + 3"] }
    ] }
  ],
  ext: { qs: [
    { q: "Rationalise the denominator of ~{4/3 − √5}~", a: "3 + √5", w: ["Multiply top and bottom by 3 + √5", "Bottom: (3 − √5)(3 + √5) = 9 − 5 = 4", "{4(3 + √5)/4}"] },
    { q: "Show that ~{(√5 + 1)²/2} = 3 + √5~", a: "Shown", w: ["(√5 + 1)² = 5 + 2√5 + 1 = 6 + 2√5", "{6 + 2√5/2} = 3 + √5"] },
    { q: "A rectangle has an area of 20 cm². One side is (√5 + 1) cm. Find the other side in the form ~a√5 + b~.", a: "(5√5 − 5) cm", w: ["{20/√5 + 1} × {√5 − 1/√5 − 1}", "= {20(√5 − 1)/4} = 5(√5 − 1)"] },
    { q: "Solve ~x√3 = x + 2~. Give x in the form ~a + √b~.", a: "x = 1 + √3", w: ["x√3 − x = 2, so x(√3 − 1) = 2", "x = {2/√3 − 1} = {2(√3 + 1)/3 − 1}"] }
  ] }
};

// ---------- Surface area and volume ----------
// Triangular prism in oblique view: right-angled cross-section (base 8, height 6), going back 15 cm.
const triPrism = (() => {
  const k = 15, dx = 110, dy = -50, ox = 50, oy = 30 - dy + 6 * k;
  const F = [[ox, oy], [ox + 8 * k, oy], [ox, oy - 6 * k]], B = F.map(p => [p[0] + dx, p[1] + dy]);
  let s = ln(F[0][0], F[0][1], B[0][0], B[0][1], { dash: "5 4", w: 1.5 }) + ln(B[0][0], B[0][1], B[1][0], B[1][1], { dash: "5 4", w: 1.5 }) + ln(B[0][0], B[0][1], B[2][0], B[2][1], { dash: "5 4", w: 1.5 });
  s += ln(F[1][0], F[1][1], B[1][0], B[1][1]) + ln(F[2][0], F[2][1], B[2][0], B[2][1]) + ln(B[2][0], B[2][1], B[1][0], B[1][1]);
  s += poly(F, { w: 2.2 });
  s += t(ox + 4 * k, oy + 17, "8 cm", { size: 15 }) + t(ox - 8, oy - 3 * k, "6 cm", { size: 15, a: "end" }) + t(ox + 4 * k + 24, oy - 3 * k - 4, "10 cm", { size: 14 }) + t(ox + 8 * k + dx / 2 + 14, oy + dy / 2 + 8, "15 cm", { size: 15, a: "start" });
  return big(svg(ox + 8 * k + dx + 30, oy + 30, s, "A triangular prism. The cross-section is a right-angled triangle with sides 6 cm, 8 cm and 10 cm. The prism is 15 cm long.", 340));
})();
const capsule = (() => {
  const k = 16, r = 3 * k, h = 8 * k, cx = 80, top = 20 + r, bot = top + h;
  let s = `<path d="M${cx - r},${top} A${r},${r} 0 0 1 ${cx + r},${top}" fill="none" stroke="#17223b" stroke-width="2.2"/>`;
  s += ln(cx - r, top, cx - r, bot) + ln(cx + r, top, cx + r, bot);
  s += `<ellipse cx="${cx}" cy="${bot}" rx="${r}" ry="10" fill="none" stroke="#17223b" stroke-width="2.2"/>`;
  s += `<path d="M${cx - r},${top} A${r},10 0 0 0 ${cx + r},${top}" fill="none" stroke="#17223b" stroke-width="1.5" stroke-dasharray="5 4"/>`;
  s += ln(cx, bot, cx + r, bot, { w: 1.5 }) + dot(cx, bot, { r: 2.5 }) + t(cx + r / 2, bot - 15, "3 cm", { size: 14 }) + t(cx + r + 10, (top + bot) / 2, "8 cm", { size: 15, a: "start" });
  return big(svg(cx + r + 60, bot + 20, s, "A solid made of a cylinder of radius 3 cm and height 8 cm with a hemisphere on top.", 200));
})();
ST["surface-area-volume"] = {
  title: title("Surface Area and Volume"), intro: "Show your working. Give answers to 1 decimal place unless told otherwise.",
  toolkit: ["Prism: volume = area of cross-section × length   Cylinder: V = πr²h, curved surface area = 2πrh", "Cone: V = {1/3}πr²h, curved area = πrl   Sphere: V = {4/3}πr³, area = 4πr²   Pyramid: V = {1/3} × base area × height"],
  sections: [
    { name: "Section A – Fluency", cols: 2, qs: [
      { q: "Find the volume of a cuboid 5 cm by 4 cm by 2.5 cm.", a: "50 cm³" },
      { q: "Find the surface area of the same cuboid.", a: "85 cm²", w: ["2 × (5 × 4 + 5 × 2.5 + 4 × 2.5) = 2 × 42.5"] },
      { q: "Find the volume of a cylinder with radius 3 cm and height 10 cm.", a: "282.7 cm³ (90π)", w: ["π × 3² × 10 = 90π"] },
      { q: "Find the curved surface area of the same cylinder.", a: "188.5 cm² (60π)", w: ["2 × π × 3 × 10 = 60π"] },
      { q: "Find the volume of a sphere with radius 6 cm.", a: "904.8 cm³ (288π)", w: ["{4/3} × π × 216 = 288π"] },
      { q: "Find the volume of a cone with radius 4 cm and height 9 cm.", a: "150.8 cm³ (48π)", w: ["{1/3} × π × 16 × 9 = 48π"] }
    ] },
    { name: "Section B – Cylinders", note: "Lengths in cm. Leave your answers in terms of π.", table: { head: ["Radius", "Height", "Volume", "Total surface area"], rows: [
      { cells: ["2", "5", null, null], ans: [null, null, "20π", "28π"] },
      { cells: ["5", "4", null, null], ans: [null, null, "100π", "90π"] },
      { cells: ["3", null, "72π", null], ans: [null, "8", null, "66π"] },
      { cells: [null, "7", "175π", null], ans: ["5", null, null, "120π"] },
      { cells: ["1.5", "10", null, null], ans: [null, null, "22.5π", "34.5π"] }
    ] } },
    { name: "Section C – Problems", qs: [
      { q: "Find the volume and the total surface area of the prism.", svg: triPrism, a: "Volume 360 cm³, surface area 408 cm²", w: ["Cross-section = {1/2} × 8 × 6 = 24 cm²", "Volume = 24 × 15", "Two triangles 48, plus rectangles (6 + 8 + 10) × 15 = 360"] },
      { q: "A cylindrical tank has a radius of 40 cm and a height of 1.2 m. How many litres does it hold? (1 litre = 1000 cm³)", a: "603.2 litres", w: ["Use cm: π × 40² × 120 = 603 185.7… cm³", "÷ 1000"] },
      { q: "Find the volume of this solid.", svg: capsule, a: "282.7 cm³ (90π)", w: ["Cylinder: π × 9 × 8 = 72π", "Hemisphere: {1/2} × {4/3} × π × 27 = 18π"] },
      { q: "A full tank shaped like a cuboid, 30 cm by 20 cm by 10 cm, is emptied into a cylinder of radius 10 cm. How deep is the water in the cylinder?", a: "19.1 cm", w: ["Volume = 6000 cm³", "π × 10² × d = 6000, so d = 6000 ÷ 100π = 19.09…"] },
      { q: "A cone has a base radius of 5 cm and a slant height of 13 cm. Find its volume and its curved surface area.", a: "314.2 cm³ (100π) and 204.2 cm² (65π)", w: ["Height = √(13² − 5²) = 12", "V = {1/3} × π × 25 × 12 = 100π", "Curved area = π × 5 × 13 = 65π"] }
    ] },
    { name: "Section D – Working backwards", qs: [
      { q: "A cube has a volume of 343 cm³. Find its surface area.", a: "294 cm²", w: ["Side = cube root of 343 = 7", "6 × 7²"] },
      { q: "A sphere has a volume of 36π cm³. Find its radius and its surface area.", a: "r = 3 cm, area 36π cm²", w: ["{4/3}πr³ = 36π, so r³ = 27", "4 × π × 9"] },
      { q: "A cylinder has a volume of 500 cm³ and a radius of 5 cm. Find its height.", a: "6.4 cm", w: ["π × 25 × h = 500", "h = 500 ÷ 25π = 6.36…"] }
    ] },
    { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
      { q: "Find the volume of a cylinder with radius 4 cm and height 10 cm.", lines: ["π × 4 × 10 = 125.7 cm³"], a: "502.7 cm³ (160π)", w: ["The radius must be squared", "π × 4² × 10 = 160π"] },
      { q: "Find the volume of a sphere with a diameter of 10 cm.", lines: ["{4/3} × π × 10³ = 4188.8 cm³"], a: "523.6 cm³", w: ["They used the diameter. The radius is 5 cm", "{4/3} × π × 5³ = 523.59…"] }
    ] }
  ],
  ext: { qs: [
    { q: "A sphere and a cylinder both have radius r. The cylinder's height is 2r. Show that the sphere's volume is ~{2/3}~ of the cylinder's volume.", a: "Shown", w: ["Cylinder: πr² × 2r = 2πr³", "{4/3}πr³ ÷ 2πr³ = {4/6} = {2/3}"] },
    { q: "A cone has height 12 cm and base radius 6 cm. The top 4 cm of the cone is cut off, leaving a frustum. Find the volume of the frustum.", a: "435.6 cm³ ({416/3}π)", w: ["The small cone is similar: height 4, radius 2", "Big cone: {1/3} × π × 36 × 12 = 144π", "Small cone: {1/3} × π × 4 × 4 = {16/3}π", "144π − {16/3}π = {416/3}π"] },
    { q: "A metal sphere of radius 6 cm is melted down and made into a cylinder of radius 4 cm. Find the height of the cylinder.", a: "18 cm", w: ["Sphere: {4/3} × π × 216 = 288π", "π × 16 × h = 288π"] },
    { q: "A cone has a curved surface area of 60π cm² and a base radius of 6 cm. Find its volume.", a: "301.6 cm³ (96π)", w: ["π × 6 × l = 60π, so l = 10", "h = √(10² − 6²) = 8", "{1/3} × π × 36 × 8 = 96π"] }
  ] }
};

// ---------- Inequalities ----------
const nl = big(numberLine({ min: -4, max: 5, pts: [{ v: -2, open: true }, { v: 3 }], range: [-2, 3] }, "Number line: an open circle at −2 and a filled circle at 3, joined by a line."));
const regionQ = big(plot({ xmin: 0, xmax: 5, ymin: 0, ymax: 5, u: 40, zero: false }, null, "A blank grid with x and y from 0 to 5."));
const regionA = big(plot({ xmin: 0, xmax: 5, ymin: 0, ymax: 5, u: 40, zero: false }, P => P.poly([[1, 1], [3, 1], [3, 3]]) + P.seg(0, 1, 5, 1, { dash: "6 4", w: 2 }) + P.seg(0, 0, 5, 5, { dash: "6 4", w: 2 }) + P.seg(3, 0, 3, 5, { w: 2 }) + P.pt(3, 2), "The shaded triangle with corners (1, 1), (3, 1) and (3, 3). y = 1 and y = x are dashed, x = 3 is solid. The point (3, 2) is marked."));
const triReg = big(plot({ xmin: -1, xmax: 5, ymin: -1, ymax: 5, u: 36 }, P => P.poly([[0, 0], [4, 0], [0, 4]]), "A shaded triangle with corners (0, 0), (4, 0) and (0, 4)."));
ST["inequalities"] = {
  title: title("Inequalities"), intro,
  toolkit: ["Solve like an equation, but when you multiply or divide by a negative number, reverse the inequality sign", "Number lines: open circle for < or >, filled circle for ≤ or ≥   x² < 9 means −3 < x < 3"],
  sections: [
    { name: "Section A – Fluency", cols: 2, qs: [
      { q: "Solve ~3x − 5 > 16~", a: "x > 7", w: ["3x > 21"] },
      { q: "Solve ~4 − 2x ≤ 10~", a: "x ≥ −3", w: ["−2x ≤ 6", "Divide by −2 and reverse the sign"] },
      { q: "Solve ~{x/3} + 2 < 5~", a: "x < 9", w: ["{x/3} < 3"] },
      { q: "Solve ~5x + 3 ≥ 2x − 9~", a: "x ≥ −4", w: ["3x ≥ −12"] },
      { q: "Solve ~−7 < 2x + 1 ≤ 9~", a: "−4 < x ≤ 4", w: ["−8 < 2x ≤ 8"] },
      { q: "List the integers n where ~−3 ≤ n < 2~", a: "−3, −2, −1, 0, 1" },
      { q: "Write down the inequality shown.", svg: nl, a: "−2 < x ≤ 3" },
      { q: "Solve ~3(x − 4) < x + 2~", a: "x < 7", w: ["3x − 12 < x + 2", "2x < 14"] }
    ] },
    { name: "Section B – Solve and list", note: "Write 'none' if there is no smallest or largest integer.", table: { head: ["Inequality", "Solution", "Smallest integer", "Largest integer"], rows: [
      { cells: ["~2x + 3 > 11~", null, null, null], ans: [null, "x > 4", "5", "none"] },
      { cells: ["~−5 < 3x + 1 ≤ 13~", null, null, null], ans: [null, "−2 < x ≤ 4", "−1", "4"] },
      { cells: ["~6 − x ≥ 2~", null, null, null], ans: [null, "x ≤ 4", "none", "4"] },
      { cells: ["~1 ≤ {x + 3/2} < 6~", null, null, null], ans: [null, "−1 ≤ x < 9", "−1", "8"] },
      { cells: ["~5 − 2x < 1~", null, null, null], ans: [null, "x > 2", "3", "none"] },
      { cells: ["~−4 ≤ 4 − 2x < 10~", null, null, null], ans: [null, "−3 < x ≤ 4", "−2", "4"] }
    ] } },
    { name: "Section C – Problems", qs: [
      { q: "A rectangle has sides of (x + 3) cm and (2x − 1) cm. Its perimeter is less than 40 cm. Find the range of possible values of x.", a: "0.5 < x < 6", w: ["2(x + 3) + 2(2x − 1) < 40, so 6x + 4 < 40, giving x < 6", "Each side must be positive: 2x − 1 > 0, so x > 0.5"] },
      { q: "Phone plan A costs £15 a month plus 5p a minute. Plan B costs £8 a month plus 12p a minute. For what numbers of whole minutes is plan B cheaper?", a: "0 to 99 minutes", w: ["800 + 12m < 1500 + 5m", "7m < 700, so m < 100"] },
      { q: "Solve", parts: ["~x² < 25~", "~x² ≥ 49~"], cols: 2, a: "(a) −5 < x < 5 (b) x ≤ −7 or x ≥ 7" },
      { q: "On the grid, shade the region where ~y > 1~, ~x ≤ 3~ and ~y < x~. Write down the coordinates of the only point with whole-number coordinates inside the region.", svg: regionQ, a: "(3, 2)", asvg: regionA, w: ["Draw y = 1 and y = x dashed (strict), x = 3 solid", "The region is the triangle (1, 1), (3, 1), (3, 3)"] },
      { q: "x is an integer. ~2x + 1 > 5~ and ~3x − 2 ≤ 16~. List the possible values of x.", a: "3, 4, 5, 6", w: ["x > 2 and x ≤ 6"] }
    ] },
    { name: "Section D – Working backwards", qs: [
      { q: "The solution of ~ax + 3 < 15~ is ~x < 4~, and a is positive. Find a.", a: "a = 3", w: ["4a + 3 = 15"] },
      { q: "Write a double inequality whose only integer solutions are −2, −1, 0 and 1.", a: "For example −3 < x < 2", w: ["−2 ≤ x ≤ 1 also works"] },
      { q: "n is a positive integer. ~3n − 7 < 20~ and ~n² > 30~. Find all the possible values of n.", a: "6, 7, 8", w: ["3n < 27, so n < 9", "n² > 30 means n ≥ 6 (5² = 25 is too small)"] }
    ] },
    { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
      { q: "Solve ~10 − 3x > 4~", lines: ["−3x > −6", "x > 2"], a: "x < 2", w: ["Dividing by −3 reverses the inequality sign"] },
      { q: "Solve ~x² > 16~", lines: ["x > 4"], a: "x < −4 or x > 4", w: ["Negative numbers like −5 work too: (−5)² = 25 > 16"] }
    ] }
  ],
  ext: { qs: [
    { q: "Solve ~x² − 5x − 6 < 0~", a: "−1 < x < 6", w: ["(x − 6)(x + 1) < 0", "The U-shaped graph is below the x-axis between its roots"] },
    { q: "Solve ~x² + 2x − 15 ≥ 0~", a: "x ≤ −5 or x ≥ 3", w: ["(x + 5)(x − 3) ≥ 0", "The graph is above the x-axis outside its roots"] },
    { q: "Write down the three inequalities that describe the shaded region.", svg: triReg, a: "x ≥ 0, y ≥ 0, x + y ≤ 4", w: ["The sloping side is the line x + y = 4"] },
    { q: "Show that ~x² + 4x + 7 > 0~ for every value of x.", a: "Shown", w: ["x² + 4x + 7 = (x + 2)² + 3", "(x + 2)² ≥ 0, so the expression is at least 3"] }
  ] }
};

// ---------- Transformations ----------
// Grid with labelled shapes. o: { x0, x1, y0, y1 }, shapes: [[pts, "A"], ...]
function grid(o, shapes, label, u = 26) {
  return big(plot({ xmin: o.x0, xmax: o.x1, ymin: o.y0, ymax: o.y1, u }, P => shapes.map(([pts, lab]) => {
    const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length, cy = pts.reduce((a, p) => a + p[1], 0) / pts.length;
    return P.poly(pts) + P.text(cx, cy, lab, { size: 14, b: true });
  }).join("") + (o.extra ? o.extra(P) : ""), label));
}
const gR = grid({ x0: -4, x1: 5, y0: -1, y1: 4 }, [[[[2, 1], [4, 1], [2, 3]], "A"], [[[0, 1], [-2, 1], [0, 3]], "B"]], "Triangle A has corners (2, 1), (4, 1), (2, 3). Triangle B has corners (0, 1), (−2, 1), (0, 3).");
const gRot = grid({ x0: -1, x1: 5, y0: -5, y1: 4 }, [[[[1, 1], [4, 1], [1, 3]], "A"], [[[1, -1], [1, -4], [3, -1]], "B"]], "Triangle A has corners (1, 1), (4, 1), (1, 3). Triangle B has corners (1, −1), (1, −4), (3, −1).");
const gE = grid({ x0: -3, x1: 7, y0: -2, y1: 6 }, [[[[0, 0], [2, 0], [0, 2]], "A"], [[[2, 1], [6, 1], [2, 5]], "B"]], "Triangle A has corners (0, 0), (2, 0), (0, 2). Triangle B has corners (2, 1), (6, 1), (2, 5).");
const gNeg = grid({ x0: -7, x1: 4, y0: -5, y1: 3 }, [[[[1, 1], [3, 1], [3, 2]], "A"], [[[-2, -2], [-6, -2], [-6, -4]], "B"]], "Triangle A has corners (1, 1), (3, 1), (3, 2). Triangle B has corners (−2, −2), (−6, −2), (−6, −4).", 24);
ST["transformations"] = {
  title: title("Transformations"), intro,
  toolkit: ["Describe fully: reflection – the mirror line   rotation – angle, direction and centre", "translation – the column vector   enlargement – scale factor and centre (a negative scale factor puts the image on the other side of the centre)"],
  sections: [
    { name: "Section A – Fluency", note: "Write down the image of each point.", cols: 2, qs: [
      { q: "(3, −2) reflected in the x-axis", a: "(3, 2)" },
      { q: "(3, −2) reflected in the line y = x", a: "(−2, 3)" },
      { q: "(4, 1) rotated 90° clockwise about (0, 0)", a: "(1, −4)" },
      { q: "(−5, 2) rotated 180° about (0, 0)", a: "(5, −2)" },
      { q: "(2, 7) translated by {{−3,4}}", a: "(−1, 11)" },
      { q: "(2, 3) enlarged by scale factor 3, centre (0, 0)", a: "(6, 9)" },
      { q: "(4, 6) enlarged by scale factor {1/2}, centre (0, 0)", a: "(2, 3)" },
      { q: "(1, 2) enlarged by scale factor −2, centre (0, 0)", a: "(−2, −4)" }
    ] },
    { name: "Section B – Complete the table", table: { head: ["Point", "Transformation", "Image"], rows: [
      { cells: ["(2, 5)", "Reflect in the line y = 1", null], ans: [null, null, "(2, −3)"] },
      { cells: ["(−1, 4)", "Rotate 90° anticlockwise about (0, 0)", null], ans: [null, null, "(−4, −1)"] },
      { cells: ["(3, 0)", "Translate by {{−5,2}}", null], ans: [null, null, "(−2, 2)"] },
      { cells: ["(6, 2)", "Enlarge by scale factor 2, centre (2, 1)", null], ans: [null, null, "(10, 3)"] },
      { cells: ["(4, 4)", "Rotate 180° about (1, 2)", null], ans: [null, null, "(−2, 0)"] },
      { cells: ["(1, −3)", "Reflect in the line y = −x", null], ans: [null, null, "(3, −1)"] }
    ] } },
    { name: "Section C – Describe fully", note: "Describe fully the single transformation that maps A onto B.", qs: [
      { q: "", svg: gR, a: "Reflection in the line x = 1" },
      { q: "", svg: gRot, a: "Rotation 90° clockwise about (0, 0)" },
      { q: "", svg: gE, a: "Enlargement, scale factor 2, centre (−2, −1)", w: ["Draw lines from each corner of B back through the matching corner of A: they meet at (−2, −1)", "Each side of B is twice as long"] },
      { q: "Triangle A is reflected in the x-axis, then the image is reflected in the y-axis. Describe fully the single transformation that does the same thing.", a: "Rotation 180° about (0, 0)", w: ["(x, y) goes to (x, −y), then to (−x, −y)"] }
    ] },
    { name: "Section D – Working backwards", qs: [
      { q: "Point P is translated by {{4,−3}}. Its image is (1, 5). Find P.", a: "(−3, 8)", w: ["Undo the translation: 1 − 4, 5 + 3"] },
      { q: "A point is rotated 90° anticlockwise about (0, 0). Its image is (2, −5). Find the original point.", a: "(−5, −2)", w: ["Rotate (2, −5) back 90° clockwise", "Check: (−5, −2) rotated 90° anticlockwise is (2, −5)"] },
      { q: "A triangle with an area of 6 cm² is enlarged by scale factor 3. Find the area of the image.", a: "54 cm²", w: ["Area × 3² = 6 × 9"] }
    ] },
    { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
      { q: "Describe fully the transformation in question 16.", lines: ["It's a turn of 90°"], a: "Rotation 90° clockwise about (0, 0)", w: ["Use the word rotation, and give the direction and the centre"] },
      { q: "Reflect the point (4, −1) in the line y = 2.", lines: ["(4, 1)"], a: "(4, 5)", w: ["They reflected in the x-axis", "(4, −1) is 3 below y = 2, so the image is 3 above it"] }
    ] }
  ],
  ext: { qs: [
    { q: "Describe fully the single transformation that maps A onto B.", svg: gNeg, a: "Enlargement, scale factor −2, centre (0, 0)", w: ["Lines from A's corners through (0, 0) reach B's corners", "B is twice as big and upside down on the other side of the centre"] },
    { q: "Triangle A has corners (1, 1), (3, 1) and (1, 2). It is rotated 90° clockwise about (2, 0). Find the corners of the image.", a: "(3, 1), (3, −1) and (4, 1)", w: ["Work from the centre: (1, 1) is 1 left and 1 up", "After a quarter turn clockwise it is 1 right and 1 up: (3, 1)"] },
    { q: "A shape is reflected in the line y = x, then rotated 90° clockwise about (0, 0). Describe fully the single transformation that does the same thing.", a: "Reflection in the x-axis", w: ["(x, y) goes to (y, x), then to (x, −y)"] },
    { q: "A shape is enlarged by scale factor ~{1/3}~. The image has an area of 5 cm². Find the area of the original shape.", a: "45 cm²", w: ["Area factor = ({1/3})² = {1/9}", "5 × 9"] }
  ] }
};
})();
