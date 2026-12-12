// Year 8 Spring: Area and circumference. Notes and worksheets by Sparx code, following the Sparx learning points in order.
// Style guide: docs/worksheet-style.md
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { svg, t, ln, dot, path, arc, sector, pol, rightAngle, ticks } = window.D;
const SH = "rgba(29,78,216,0.28)";

// A circle with parts drawn on it. Angles in degrees, anticlockwise from east.
function circ(parts, label, o = {}) {
  const R = o.r || 80, cx = o.cx || 150, cy = o.cy || R + 26;
  let s = "";
  parts.forEach(p => {
    if (p.sector) s += sector(cx, cy, R, p.sector[0], p.sector[1], { fill: p.fill || SH, w: 1.6 });
    if (p.segment) { const [x1, y1] = pol(cx, cy, R, p.segment[0]), [x2, y2] = pol(cx, cy, R, p.segment[1]); const sw = ((p.segment[1] - p.segment[0]) % 360 + 360) % 360; s += path(`M${x1},${y1} A${R},${R} 0 ${sw > 180 ? 1 : 0} 0 ${x2},${y2} Z`, { fill: p.fill || SH, w: 1.6 }); }
  });
  s += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#17223b" stroke-width="2"/>`;
  if (!o.noCentre) s += dot(cx, cy, { r: 3 });
  parts.forEach(p => {
    const lab = (x, y, a) => p.lab ? t(x, y, p.lab, { size: 15, b: true, a: a || "middle" }) : "";
    if (p.rad != null) { const [x, y] = pol(cx, cy, R, p.rad); s += ln(cx, cy, x, y, { w: 2.2 }); const [mx, my] = pol(cx, cy, R / 2, p.rad), [lx, ly] = pol(mx, my, p.off || 14, p.rad + 90); s += lab(lx, ly); }
    if (p.dia != null) { const [x1, y1] = pol(cx, cy, R, p.dia), [x2, y2] = pol(cx, cy, R, p.dia + 180); s += ln(x1, y1, x2, y2, { w: 2.2 }); const [mx, my] = pol(cx, cy, R * 0.5, p.dia + 180), [lx, ly] = pol(mx, my, 14, p.dia + 90); s += lab(lx, ly); }
    if (p.chord) { const [x1, y1] = pol(cx, cy, R, p.chord[0]), [x2, y2] = pol(cx, cy, R, p.chord[1]); s += ln(x1, y1, x2, y2, { w: 2.2 }); const mid = (p.chord[0] + p.chord[1]) / 2; const [lx, ly] = pol(cx, cy, R * 0.6, mid); s += lab(lx, ly); }
    if (p.tan != null) { const a = p.tan * Math.PI / 180, [x, y] = pol(cx, cy, R, p.tan), dx = -Math.sin(a) * 85, dy = -Math.cos(a) * 85; s += ln(x - dx, y - dy, x + dx, y + dy, { w: 2.2 }) + dot(x, y, { r: 3 }); const [lx, ly] = pol(cx, cy, R + 22, p.tan + 30); s += lab(lx, ly, "start"); }
    if (p.arc) { s += arc(cx, cy, R, p.arc[0], p.arc[1], { w: 5, c: "#17223b" }); const [lx, ly] = pol(cx, cy, R + 20, (p.arc[0] + p.arc[1]) / 2); s += lab(lx, ly, lx > cx + 10 ? "start" : lx < cx - 10 ? "end" : "middle"); }
    if (p.at) s += t(p.at[0], p.at[1], p.lab, { size: 15, b: true, a: p.a || "middle" });
  });
  if (o.extra) s += o.extra;
  const W = o.W || cx + R + 120;
  return svg(W, o.H || cy + R + 24, s, label, W).replace('class="dg"', 'class="dg big"');
}

// Half or quarter circle with labelled straight edge(s).
function semi(labDia, label) {
  const cx = 160, cy = 120, R = 110;
  const s = path(`M${cx - R},${cy} A${R},${R} 0 0 1 ${cx + R},${cy} Z`, { fill: "#fff" }) + dot(cx, cy, { r: 3 }) + t(cx, cy + 18, labDia, { size: 16 });
  return svg(320, 150, s, label, 320).replace('class="dg"', 'class="dg big"');
}
function quarter(labR, label) {
  const x0 = 60, y0 = 170, R = 140;
  const s = path(`M${x0},${y0} L${x0 + R},${y0} A${R},${R} 0 0 0 ${x0},${y0 - R} Z`, { fill: "#fff" }) + rightAngle(x0, y0, [1, 0], [0, -1], 14) + t(x0 + R / 2, y0 + 16, labR, { size: 16 }) + t(x0 - 8, y0 - R / 2, labR, { size: 16, a: "end" });
  return svg(240, 196, s, label, 240).replace('class="dg"', 'class="dg big"');
}

NOTES.M595 = {
  notes: [
    { h: "Radius, diameter and circumference" },
    { svg: circ([{ rad: 50, lab: "radius", off: 30 }, { dia: 0, lab: "diameter" }], "A circle with its centre marked, a radius and a diameter.", { r: 90, extra: t(262, 30, "circumference", { size: 15, b: true, a: "start" }) + ln(260, 34, 226, 54, { w: 1.4 }) }), cap: "The circumference is the distance all the way round the circle." },
    { list: ["**Centre**: the point in the middle.", "**Radius**: a line from the centre to the circumference.", "**Diameter**: a line from one side to the other, through the centre.", "**Circumference**: the distance all the way round."] },
    { key: ["diameter = 2 × radius", "radius = diameter ÷ 2"] },
    { ex: { q: "A circle has radius 7 cm. What is its diameter?", w: ["2 × 7 = **14 cm**"] } },
    { ex: { q: "A circle has diameter 9 cm. What is its radius?", w: ["9 ÷ 2 = **4.5 cm**"] } },
    { h: "Chord and tangent" },
    { svg: circ([{ chord: [150, 20], lab: "chord" }, { tan: 270, lab: "tangent" }], "A circle with a chord across the top and a tangent touching the bottom.", { H: 210 }), cap: "A chord joins two points on the circumference. A tangent touches the circle at one point." },
    { h: "Arc, sector and segment" },
    { svg: circ([{ sector: [195, 265] }, { segment: [10, 130] }, { arc: [290, 345], lab: "arc" }, { at: [168, 52], lab: "segment" }, { at: [118, 166], lab: "sector" }], "A circle with a shaded sector, a shaded segment and a thick arc.", { r: 100 }), cap: "An arc is part of the circumference. A sector is cut off by two radii. A segment is cut off by a chord." },
    { h: "Major and minor" },
    { p: "**Minor** means the smaller part and **major** means the bigger part. This works for arcs, sectors and segments." },
    { svg: circ([{ sector: [30, 150] }, { at: [150, 50], lab: "minor" }, { at: [150, 68], lab: "sector" }, { at: [150, 186], lab: "major sector" }], "A circle cut into a small shaded minor sector and a large unshaded major sector.", { r: 100 }), cap: "The two radii split the circle into a minor sector and a major sector." },
    { tip: "A diameter is a special chord: it goes through the centre." }
  ],
  sheet: {
    title: "Parts of a Circle",
    intro: "Learn the name of each part of a circle.",
    toolkit: ["diameter = 2 × radius     radius = diameter ÷ 2", "Minor = smaller part     Major = bigger part"],
    sections: [
      { name: "Section A – Fluency", note: "Find the missing length.", cols: true, qs: [
        { q: "Radius 4 cm. Diameter?", a: "8 cm" },
        { q: "Diameter 18 cm. Radius?", a: "9 cm" },
        { q: "Radius 7.5 cm. Diameter?", a: "15 cm" },
        { q: "Diameter 3 cm. Radius?", a: "1.5 cm" },
        { q: "Radius 0.6 m. Diameter?", a: "1.2 m" },
        { q: "Diameter 25 mm. Radius?", a: "12.5 mm" }
      ] },
      { name: "Section B – Complete the table", note: "Write the name of each part.", table: { head: ["Description", "Name"], rows: [
        { cells: ["A line from the centre to the circumference", null], ans: [null, "Radius"] },
        { cells: ["The distance all the way round", null], ans: [null, "Circumference"] },
        { cells: ["A line joining two points on the circumference", null], ans: [null, "Chord"] },
        { cells: ["A line that touches the circle at one point", null], ans: [null, "Tangent"] },
        { cells: ["Part of the circumference", null], ans: [null, "Arc"] },
        { cells: ["The region between two radii and an arc", null], ans: [null, "Sector"] },
        { cells: ["The region between a chord and an arc", null], ans: [null, "Segment"] }
      ] } },
      { name: "Section C – Name the parts", note: "Name the part of the circle labelled with each letter.", svg: circ([{ rad: 150, lab: "A" }, { chord: [-10, 70], lab: "B" }, { tan: 270, lab: "C" }, { sector: [190, 250] }, { at: [112, 132], lab: "D" }, { arc: [300, 340], lab: "E" }], "A circle with a radius labelled A, a chord labelled B, a tangent labelled C, a shaded sector labelled D and an arc labelled E.", { H: 210 }), qs: [
        { q: "A", a: "Radius" },
        { q: "B", a: "Chord" },
        { q: "C", a: "Tangent" },
        { q: "D", a: "Sector" },
        { q: "E", a: "Arc" }
      ] },
      { name: "Section D – Major and minor", qs: [
        { q: "A chord splits a circle into two segments. What is the bigger one called?", a: "The major segment" },
        { q: "An arc is less than half of the circumference. What is it called?", a: "A minor arc" },
        { q: "Two radii make a sector with an angle of 100°. Is it a major or minor sector? What is the angle of the other sector?", a: "Minor sector. The other sector is 260°", w: ["360 − 100 = 260"] },
        { q: "A small circle has radius 3 cm. The radius of a big circle is the same as the diameter of the small circle. Find the diameter of the big circle.", a: "12 cm", w: ["Small diameter: 6 cm = big radius", "Big diameter: 2 × 6"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "A circle has radius 6 cm. Find its diameter.", lines: ["6 ÷ 2 = 3 cm"], a: "12 cm", w: ["The diameter is double the radius, not half", "2 × 6 = 12"] },
        { q: "Tom says, 'A diameter is not a chord, because it goes through the centre.'", lines: ["Tom is right."], a: "Tom is wrong", w: ["A chord is any line joining two points on the circumference", "A diameter does this, so it is a chord"] }
      ] }
    ],
    ext: { qs: [
      { q: "Three circles, each with radius 4 cm, fit exactly inside a rectangle. Find the length and width of the rectangle.", svg: svg(330, 130, `<rect x="15" y="15" width="300" height="100" fill="#fff" stroke="#17223b" stroke-width="2"/>` + [65, 165, 265].map(x => `<circle cx="${x}" cy="65" r="50" fill="none" stroke="#17223b" stroke-width="2"/>` + dot(x, 65, { r: 3 })).join(""), "Three equal circles in a row, touching each other and the sides of a rectangle.", 330), a: "Length 24 cm, width 8 cm", w: ["Each diameter is 8 cm", "Length: 3 × 8 = 24", "Width: one diameter, 8"] },
      { q: "A square fits exactly round a circle with diameter 10 cm. Find the perimeter of the square.", a: "40 cm", w: ["Each side of the square is a diameter: 10 cm", "4 × 10"] },
      { q: "Two circles both have radius 5 cm. Each circle goes through the centre of the other. Find the distance from the far left of one circle to the far right of the other.", svg: svg(320, 150, `<circle cx="120" cy="75" r="60" fill="none" stroke="#17223b" stroke-width="2"/><circle cx="180" cy="75" r="60" fill="none" stroke="#17223b" stroke-width="2"/>` + dot(120, 75, { r: 3 }) + dot(180, 75, { r: 3 }) + ln(60, 75, 240, 75, { dash: "6 5", w: 1.4 }), "Two overlapping circles of equal size, each passing through the centre of the other.", 320), a: "15 cm", w: ["The centres are one radius apart: 5 cm", "5 + 5 + 5 = 15"] },
      { q: "O is the centre of the circle. OA and OB are radii and angle AOB is 75°. (a) Find the angle of the major sector. (b) Explain why triangle OAB is isosceles.", svg: circ([{ rad: 15 }, { rad: 90 }, { chord: [15, 90] }, { at: [240, 80], lab: "A", a: "start" }, { at: [150, 12], lab: "B" }, { at: [140, 118], lab: "O" }, { at: [170, 90], lab: "75°", a: "start" }], "A circle with centre O. Radii OA and OB make an angle of 75 degrees. A chord joins A and B.", { extra: arc(150, 106, 18, 15, 90, { w: 1.4 }) }), a: "(a) 285° (b) OA and OB are both radii, so they are equal", w: ["360 − 75 = 285", "Two equal sides make the triangle isosceles"] }
    ] }
  }
};

NOTES.M169 = {
  notes: [
    { h: "Circumference" },
    { p: "The circumference of any circle is a little more than 3 times its diameter. The exact number is **π** (pi), which is 3.14159..." },
    { key: ["Circumference = π × diameter", "Circumference = 2 × π × radius"] },
    { h: "From the diameter" },
    { svg: circ([{ dia: 0, lab: "8 cm" }], "A circle with diameter 8 cm.", { r: 70 }), cap: "Diameter 8 cm." },
    { ex: { q: "Find the circumference of this circle. Give your answer to 1 decimal place.", w: ["C = π × 8", "= 25.132...", "= **25.1 cm**"] } },
    { h: "From the radius" },
    { ex: { q: "A circle has radius 5 cm. Find its circumference to 1 decimal place.", w: ["C = 2 × π × 5", "= 31.415...", "= **31.4 cm**"] } },
    { ex: { q: "A circle has radius 3.7 cm. Find its circumference to 2 decimal places.", w: ["C = 2 × π × 3.7", "= 23.247...", "= **23.25 cm**"] } },
    { h: "In terms of π" },
    { p: "'In terms of π' means leave π in the answer, like 9π. This is exact." },
    { ex: { q: "A circle has diameter 9 cm. Find its circumference in terms of π.", w: ["C = π × 9", "= **9π cm**"] } },
    { ex: { q: "A circle has radius 6 cm. Find its circumference in terms of π.", w: ["C = 2 × π × 6", "= **12π cm**"] } },
    { h: "Working backwards" },
    { ex: { q: "A circle has circumference 50 cm. Find its diameter and its radius, to 1 decimal place.", w: ["d = 50 ÷ π = 15.915...", "Diameter = **15.9 cm**", "Radius = 15.915... ÷ 2 = **8.0 cm**"] } },
    { h: "Real life" },
    { ex: { q: "A circular pond has radius 2.5 m. A fence goes all the way round the edge. How long is the fence?", w: ["C = 2 × π × 2.5", "= 15.707...", "= **15.7 m**"] } },
    { tip: "Check: is your answer about 3 times the diameter? A circle with diameter 8 cm must have a circumference of about 24 cm." }
  ],
  sheet: {
    title: "Circumference of a Circle",
    intro: "Circumference = π × diameter.",
    toolkit: ["Circumference = π × diameter = 2 × π × radius", "In terms of π: leave π in the answer, like 12π"],
    sections: [
      { name: "Section A – Fluency", note: "Find the circumference. Give each answer to 1 decimal place.", cols: true, qs: [
        { q: "Diameter 10 cm", a: "31.4 cm" },
        { q: "Diameter 7 cm", a: "22.0 cm" },
        { q: "Diameter 15 cm", a: "47.1 cm" },
        { q: "Radius 4 cm", a: "25.1 cm" },
        { q: "Radius 9 cm", a: "56.5 cm" },
        { q: "Radius 2.5 m", a: "15.7 m" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Radius", "Diameter", "Circumference in terms of π", "Circumference (1 d.p.)"], rows: [
        { cells: ["3 cm", null, null, null], ans: [null, "6 cm", "6π cm", "18.8 cm"] },
        { cells: ["5 cm", null, null, null], ans: [null, "10 cm", "10π cm", "31.4 cm"] },
        { cells: [null, "14 cm", null, null], ans: ["7 cm", null, "14π cm", "44.0 cm"] },
        { cells: ["8.5 cm", null, null, null], ans: [null, "17 cm", "17π cm", "53.4 cm"] },
        { cells: [null, null, "20π cm", null], ans: ["10 cm", "20 cm", null, "62.8 cm"] }
      ] } },
      { name: "Section C – In context", qs: [
        { q: "A bicycle wheel has diameter 66 cm. Find its circumference to 1 decimal place.", a: "207.3 cm", w: ["π × 66 = 207.345..."] },
        { q: "A round pond has radius 3.5 m. A fence goes all the way round it. How long is the fence, to 1 decimal place?", a: "22.0 m", w: ["2 × π × 3.5 = 21.991..."] },
        { q: "A round table has radius 0.75 m. Find the length of ribbon needed to go round its edge, to 2 decimal places.", a: "4.71 m", w: ["2 × π × 0.75 = 4.712..."] },
        { q: "A trundle wheel goes round once for every 1 m it rolls. Find its diameter in cm, to 1 decimal place.", a: "31.8 cm", w: ["Circumference = 100 cm", "d = 100 ÷ π = 31.83..."] }
      ] },
      { name: "Section D – Working backwards", qs: [
        { q: "A circle has circumference 40 cm. Find its diameter to 1 decimal place.", a: "12.7 cm", w: ["40 ÷ π = 12.732..."] },
        { q: "A circle has circumference 100 m. Find its radius to 1 decimal place.", a: "15.9 m", w: ["d = 100 ÷ π = 31.83...", "r = 31.83... ÷ 2 = 15.915..."] },
        { q: "A circle has circumference 18π cm. Find its radius.", a: "9 cm", w: ["Diameter = 18 cm", "18 ÷ 2"] },
        { q: "Find the perimeter of a semicircle with diameter 10 cm, to 1 decimal place.", a: "25.7 cm", w: ["Curved part: π × 10 ÷ 2 = 15.707...", "Add the diameter: 15.707... + 10 = 25.707..."] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "A circle has radius 5 cm. Find its circumference.", lines: ["C = π × 5", "= 15.7 cm"], a: "31.4 cm", w: ["The student used the radius in π × diameter", "π × 10 = 31.4"] },
        { q: "A circle has diameter 12 cm. Find its circumference in terms of π.", lines: ["C = 12 + π"], a: "12π cm", w: ["π and the diameter must be multiplied, not added", "π × 12 = 12π"] }
      ] }
    ],
    ext: { qs: [
      { q: "Find the perimeter of this quarter circle. Give your answer to 1 decimal place.", svg: quarter("6 cm", "A quarter circle with radius 6 cm."), a: "21.4 cm", w: ["Curved part: 2 × π × 6 ÷ 4 = 9.424...", "Add two radii: 9.424... + 12 = 21.424..."] },
      { q: "A wheel has diameter 60 cm. How many full turns does it make when it rolls 100 m?", a: "53 full turns", w: ["Circumference: π × 60 = 188.49... cm", "100 m = 10 000 cm", "10 000 ÷ 188.49... = 53.05..."] },
      { q: "A running track has two straights of 100 m and two semicircle ends with diameter 60 m. Find the total length of one lap, to 1 decimal place.", svg: svg(380, 150, path("M90,15 L290,15 A60,60 0 0 1 290,135 L90,135 A60,60 0 0 1 90,15 Z", { fill: "#fff" }) + ln(290, 15, 290, 135, { dash: "6 5", w: 1.4 }) + t(190, 32, "100 m", { size: 15 }) + t(298, 75, "60 m", { size: 15, a: "start" }), "A running track with two straight sides of 100 m and two semicircle ends with diameter 60 m.", 380), a: "388.5 m", w: ["Two semicircles make one circle: π × 60 = 188.49...", "Total: 200 + 188.49..."] },
      { q: "Circle A has radius 4 cm. Circle B has diameter 12 cm. How much longer is the circumference of B than A? Give your answer in terms of π.", a: "4π cm", w: ["A: 2 × π × 4 = 8π", "B: π × 12 = 12π", "12π − 8π"] }
    ] }
  }
};

NOTES.M231 = {
  notes: [
    { h: "Area of a circle" },
    { key: ["Area = π × radius²  (A = πr²)"] },
    { p: "Square the radius **first**, then multiply by π." },
    { h: "From the radius" },
    { svg: circ([{ rad: 20, lab: "4 cm", side: 14 }], "A circle with radius 4 cm.", { r: 70 }), cap: "Radius 4 cm." },
    { ex: { q: "Find the area of this circle to 1 decimal place.", w: ["A = π × 4²", "= π × 16 = 50.265...", "= **50.3 cm²**"] } },
    { h: "From the diameter" },
    { ex: { q: "A circle has diameter 10 cm. Find its area to 1 decimal place.", w: ["Radius = 10 ÷ 2 = 5 cm", "A = π × 5² = 78.539...", "= **78.5 cm²**"] } },
    { h: "Semicircles" },
    { svg: semi("12 cm", "A semicircle with diameter 12 cm."), cap: "A semicircle is half a circle." },
    { ex: { q: "Find the area of this semicircle to 1 decimal place.", w: ["Radius = 6 cm", "Whole circle: π × 6² = 113.097...", "Half: 113.097... ÷ 2 = **56.5 cm²**"] } },
    { h: "In terms of π" },
    { ex: { q: "A circle has radius 7 cm. Find its area in terms of π.", w: ["A = π × 7²", "= **49π cm²**"] } },
    { ex: { q: "A circle has diameter 18 cm. Find its area in terms of π.", w: ["Radius = 9 cm", "A = π × 9² = **81π cm²**"] } },
    { h: "Working backwards" },
    { p: "Undo the formula: divide by π, then square root." },
    { ex: { q: "A circle has area 100 cm². Find its radius to 2 decimal places.", w: ["r² = 100 ÷ π = 31.830...", "r = √31.830... = **5.64 cm**"] } },
    { ex: { q: "A circle has area 200 cm². Find its diameter to 1 decimal place.", w: ["r² = 200 ÷ π = 63.661...", "r = √63.661... = 7.978...", "d = 2 × 7.978... = **16.0 cm**"] } },
    { tip: "πr² means π × r × r, not π × 2r. Never use the diameter in the area formula." }
  ],
  sheet: {
    title: "Area of a Circle",
    intro: "Square the radius, then multiply by π.",
    toolkit: ["Area = π × radius²", "If you are given the diameter, halve it first"],
    sections: [
      { name: "Section A – Fluency", note: "Find the area. Give each answer to 1 decimal place.", cols: true, qs: [
        { q: "Radius 3 cm", a: "28.3 cm²" },
        { q: "Radius 5 cm", a: "78.5 cm²" },
        { q: "Radius 10 cm", a: "314.2 cm²" },
        { q: "Diameter 8 cm", a: "50.3 cm²" },
        { q: "Diameter 12 cm", a: "113.1 cm²" },
        { q: "Diameter 3 cm", a: "7.1 cm²" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Radius", "Diameter", "Area in terms of π", "Area (1 d.p.)"], rows: [
        { cells: ["2 cm", null, null, null], ans: [null, "4 cm", "4π cm²", "12.6 cm²"] },
        { cells: ["6 cm", null, null, null], ans: [null, "12 cm", "36π cm²", "113.1 cm²"] },
        { cells: [null, "14 cm", null, null], ans: ["7 cm", null, "49π cm²", "153.9 cm²"] },
        { cells: ["0.5 m", null, null, null], ans: [null, "1 m", "0.25π m²", "0.8 m²"] },
        { cells: [null, null, "81π cm²", null], ans: ["9 cm", "18 cm", null, "254.5 cm²"] }
      ] } },
      { name: "Section C – In context", qs: [
        { q: "Find the area of a semicircle with diameter 10 cm, to 1 decimal place.", a: "39.3 cm²", w: ["Radius 5", "π × 25 ÷ 2 = 39.269..."] },
        { q: "A circular rug has radius 1.2 m. Find its area to 2 decimal places.", a: "4.52 m²", w: ["π × 1.44 = 4.523..."] },
        { q: "A pizza has diameter 30 cm. Find its area to 1 decimal place.", a: "706.9 cm²", w: ["Radius 15", "π × 225 = 706.858..."] },
        { q: "Find the area of a quarter circle with radius 8 cm, to 1 decimal place.", a: "50.3 cm²", w: ["π × 64 ÷ 4 = 50.265..."] }
      ] },
      { name: "Section D – Working backwards", qs: [
        { q: "A circle has area 50 cm². Find its radius to 1 decimal place.", a: "4.0 cm", w: ["r² = 50 ÷ π = 15.915...", "r = √15.915... = 3.989..."] },
        { q: "A circle has area 36π cm². Find its diameter.", a: "12 cm", w: ["r² = 36, so r = 6", "d = 2 × 6"] },
        { q: "A circle has area 154 cm². Find its diameter to 1 decimal place.", a: "14.0 cm", w: ["r² = 154 ÷ π = 49.019...", "r = 7.001...", "d = 14.003..."] },
        { q: "Which has the bigger area: a circle with radius 5 cm or a square with sides of 9 cm?", a: "The square", w: ["Circle: π × 25 = 78.5 cm²", "Square: 9 × 9 = 81 cm²"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find the area of a circle with radius 4 cm.", lines: ["A = π × 4²", "= π × 8 = 25.1 cm²"], a: "50.3 cm²", w: ["4² means 4 × 4 = 16, not 4 × 2", "π × 16 = 50.265..."] },
        { q: "Find the area of a circle with diameter 10 cm.", lines: ["A = π × 10²", "= 314.2 cm²"], a: "78.5 cm²", w: ["The student used the diameter instead of the radius", "π × 5² = 78.539..."] }
      ] }
    ],
    ext: { qs: [
      { q: "Find the area of the shaded ring. Give your answer to 1 decimal place.", svg: svg(240, 220, `<circle cx="120" cy="110" r="98" fill="${SH}" stroke="#17223b" stroke-width="2"/><circle cx="120" cy="110" r="56" fill="#fff" stroke="#17223b" stroke-width="2"/>` + dot(120, 110, { r: 3 }) + ln(120, 110, 218, 110, { w: 1.6 }) + ln(120, 110, 120, 54, { w: 1.6 }) + t(190, 100, "7 cm", { size: 15, b: true }) + t(128, 82, "4 cm", { size: 15, b: true, a: "start" }), "Two circles with the same centre. The outer radius is 7 cm and the inner radius is 4 cm. The ring between them is shaded.", 240), a: "103.7 cm²", w: ["Big circle: π × 49", "Small circle: π × 16", "Ring: 33π = 103.672..."] },
      { q: "A circle fits exactly inside a square with sides of 10 cm. Find the shaded area outside the circle, to 1 decimal place.", svg: svg(200, 200, `<rect x="20" y="20" width="160" height="160" fill="${SH}" stroke="#17223b" stroke-width="2"/><circle cx="100" cy="100" r="80" fill="#fff" stroke="#17223b" stroke-width="2"/>` + t(100, 12, "10 cm", { size: 15 }), "A circle fitting exactly inside a square of side 10 cm. The four corners outside the circle are shaded.", 200), a: "21.5 cm²", w: ["Square: 100 cm²", "Circle: radius 5, π × 25 = 78.539...", "100 − 78.539..."] },
      { q: "Which gives more pizza: one pizza with diameter 12 inches, or two pizzas each with diameter 8 inches?", a: "One 12-inch pizza", w: ["12-inch: π × 6² = 36π = 113.1 square inches", "Two 8-inch: 2 × π × 4² = 32π = 100.5 square inches"] },
      { q: "A circle has circumference 10π cm. Find its area in terms of π.", a: "25π cm²", w: ["Diameter = 10 cm, so radius = 5 cm", "π × 5² = 25π"] }
    ] }
  }
};
// Shared with the end of topic tests.
window.Y8C = { circ, semi, quarter };
const PI = { keys: ["π"], label: "Your answer (use the π button)" };
NOTES.M595.t = [
  ["A circle has radius 11 cm. What is its diameter?", 22, "The diameter is twice the radius.", ["2 × 11 = 22 cm"], { u: "cm" }],
  ["A circle has diameter 15 cm. What is its radius?", 7.5, "Halve the diameter.", ["15 ÷ 2 = 7.5 cm"], { u: "cm" }]
];
NOTES.M595.g = [["A [?chord] is a straight line joining two points on the circumference.", "A [?tangent] touches the circle at one point.", "The [?diameter] is a chord that goes through the centre."], ["chord", "tangent", "diameter", "radius"]];
NOTES.M169.t = [
  ["Find the circumference of this circle. Give your answer to 1 decimal place.", 31.4, "C = π × diameter.", ["C = π × 10", "= 31.415...", "= 31.4 cm"], { svg: circ([{ dia: 0, lab: "10 cm" }], "A circle with diameter 10 cm.", { r: 70 }), u: "cm" }],
  ["A circle has radius 4 cm. Find its circumference to 1 decimal place.", 25.1, "C = 2 × π × radius.", ["C = 2 × π × 4", "= 25.132...", "= 25.1 cm"], { u: "cm" }],
  ["A circle has radius 2.3 cm. Find its circumference to 2 decimal places.", 14.45, "C = 2 × π × 2.3.", ["C = 2 × π × 2.3", "= 14.451...", "= 14.45 cm"], { u: "cm" }],
  ["A circle has diameter 7 cm. Find its circumference in terms of π.", "7π", "C = π × d. Leave π in your answer.", ["C = π × 7", "= 7π cm"], { ...PI, u: "cm" }],
  ["A circle has radius 8 cm. Find its circumference in terms of π.", "16π", "C = 2 × π × r.", ["C = 2 × π × 8", "= 16π cm"], { ...PI, u: "cm" }],
  ["A circle has circumference 40 cm. Find its diameter and its radius, to 1 decimal place.", [["Diameter", 12.7, { u: "cm" }], ["Radius", 6.4, { u: "cm" }]], "d = C ÷ π.", ["d = 40 ÷ π = 12.732...", "Diameter = 12.7 cm", "Radius = 12.732... ÷ 2 = 6.4 cm"]],
  ["A circular table has diameter 1.2 m. Ribbon goes all the way round the edge. How long is the ribbon, to 1 decimal place?", 3.8, "C = π × 1.2.", ["C = π × 1.2", "= 3.769...", "= 3.8 m"], { u: "m" }]
];
NOTES.M169.g = [["Circumference = π × [?diameter].", "The circumference is about [?3] times the diameter."], null, "π is about 3.14."];
NOTES.M231.t = [
  ["Find the area of this circle to 1 decimal place.", 28.3, "A = π × r².", ["A = π × 3²", "= π × 9 = 28.274...", "= 28.3 cm²"], { svg: circ([{ rad: 20, lab: "3 cm", side: 14 }], "A circle with radius 3 cm.", { r: 70 }), u: "cm²" }],
  ["A circle has diameter 12 cm. Find its area to 1 decimal place.", 113.1, "Halve the diameter to find the radius first.", ["Radius = 12 ÷ 2 = 6 cm", "A = π × 6² = 113.097...", "= 113.1 cm²"], { u: "cm²" }],
  ["Find the area of this semicircle to 1 decimal place.", 39.3, "The radius is half of 10 cm.", ["Radius = 5 cm", "Whole circle: π × 5² = 78.539...", "Half: 78.539... ÷ 2 = 39.3 cm²"], { svg: semi("10 cm", "A semicircle with diameter 10 cm."), u: "cm²" }],
  ["A circle has radius 5 cm. Find its area in terms of π.", "25π", "A = π × 5².", ["A = π × 5²", "= 25π cm²"], { ...PI, u: "cm²" }],
  ["A circle has diameter 14 cm. Find its area in terms of π.", "49π", "The radius is 7 cm.", ["Radius = 7 cm", "A = π × 7² = 49π cm²"], { ...PI, u: "cm²" }],
  ["A circle has area 80 cm². Find its radius to 2 decimal places.", 5.05, "r² = 80 ÷ π.", ["r² = 80 ÷ π = 25.464...", "r = √25.464... = 5.05 cm"], { u: "cm" }],
  ["A circle has area 150 cm². Find its diameter to 1 decimal place.", 13.8, "Find r first, then double it.", ["r² = 150 ÷ π = 47.746...", "r = √47.746... = 6.909...", "d = 2 × 6.909... = 13.8 cm"], { u: "cm" }]
];
NOTES.M231.g = [["Area of a circle = π × [?radius]².", "If you are given the diameter, [?halve|divide by 2] it first."], ["radius", "diameter", "halve", "double"]];
})();
