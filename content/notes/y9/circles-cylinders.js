// Year 9 Autumn: notes and worksheets for each Sparx subtopic, keyed by Sparx code.
// Notes blocks: {h} heading, {p} paragraph, {key} key fact box, {steps} method, {ex} worked example,
// {svg, cap} diagram, {tip} common mistake, {table}. Worksheets follow Mr Arshad's house style.
// Formatting: {a/b} stacked fraction, **bold**.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { sectorFig, svg, t, ln, dot, arc, sector, pol, PEN } = window.D;

// Parts of a circle, with one sector shaded.
const circleParts = (() => {
  const cx = 170, cy = 125, R = 95;
  let s = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#17223b" stroke-width="2"/>`;
  s += sector(cx, cy, R, 20, 95, { fill: "rgba(29,78,216,0.12)", w: 2 });
  s += arc(cx, cy, R, 20, 95, { c: PEN, w: 5 });
  s += arc(cx, cy, 24, 20, 95, { w: 1.5 });
  s += t(...pol(cx, cy, 40, 57.5), "θ", { size: 16 });
  s += t(...pol(cx, cy, 64, 57.5), "sector", { size: 14, c: PEN, b: true });
  s += t(...pol(cx, cy, R + 20, 57.5), "arc", { size: 15, c: PEN, b: true });
  const m = pol(cx, cy, R / 2, 20); s += t(m[0] + 22, m[1] + 12, "radius", { size: 14 });
  s += dot(cx, cy, { r: 3 }) + t(cx - 6, cy + 16, "centre", { size: 13, a: "end" });
  s += t(cx - R - 10, cy + 70, "circumference", { size: 14, a: "end" });
  s += ln(cx - R - 6, cy + 62, ...pol(cx, cy, R, 215).map((v, k) => v + (k ? 6 : -2)), { w: 1.2 });
  return svg(330, 250, s, "A circle with its centre, a radius, and a shaded sector whose curved edge is the arc. The angle θ is at the centre.", 330);
})();


// ---------- Worksheet diagrams for arc length ----------
const SF = (o, lab) => sectorFig({ r: 62, ...o }, lab);
const semiFig = (dLab, arcLab) => {
  const cx = 110, cy = 100, R = 80;
  let s = arc(cx, cy, R, 0, 180, { c: PEN, w: 3 }) + ln(cx - R, cy, cx + R, cy, {}) + dot(cx, cy, { r: 2.5 });
  s += t(cx, cy + 18, dLab, { size: 14 });
  if (arcLab) s += t(cx, cy - R - 14, arcLab, { size: 14, b: true });
  return svg(220, 128, s, "A semicircle with diameter " + dLab, 220);
};
const rectSemiFig = (() => {
  const x = 20, y = 24, w = 170, h = 102, R = h / 2;
  let s = `<path d="M${x + w},${y} L${x},${y} L${x},${y + h} L${x + w},${y + h} A${R},${R} 0 0 0 ${x + w},${y}" fill="none" stroke="#17223b" stroke-width="2"/>`;
  s += ln(x + w, y, x + w, y + h, { dash: "5 5", w: 1.5 });
  s += t(x + w / 2, y - 12, "10 cm", { size: 14 }) + t(x - 8, y + h / 2, "6 cm", { size: 14, a: "end" });
  return svg(x + w + R + 20, y + h + 20, s, "A rectangle 10 cm by 6 cm with a semicircle on one of the 6 cm sides.", 280);
})();
const trackFig = (() => {
  const x = 85, y = 24, L = 190, D = 120, R = D / 2;
  let s = `<path d="M${x},${y} L${x + L},${y} A${R},${R} 0 0 1 ${x + L},${y + D} L${x},${y + D} A${R},${R} 0 0 1 ${x},${y}" fill="none" stroke="#17223b" stroke-width="2"/>`;
  s += ln(x, y, x, y + D, { dash: "5 5", w: 1.5 }) + ln(x + L, y, x + L, y + D, { dash: "5 5", w: 1.5 });
  s += t(x + L / 2, y - 14, "80 m", { size: 19 }) + t(x + 10, y + D / 2, "50 m", { size: 19, a: "start" });
  return svg(x + L + R + 25, y + D + 20, s, "A running track: two straight sides of 80 m joined by two semicircles of diameter 50 m.", 340);
})();
const annulusFig = (() => {
  const cx = 120, cy = 190, R1 = 165, R2 = 110, a1 = 65, a2 = 115;
  const P = (r, a) => pol(cx, cy, r, a).map(v => Math.round(v * 100) / 100);
  const [o1, o2, i1, i2] = [P(R1, a1), P(R1, a2), P(R2, a1), P(R2, a2)];
  let s = `<path d="M${i1} L${o1} A${R1},${R1} 0 0 0 ${o2} L${i2} A${R2},${R2} 0 0 1 ${i1} Z" fill="none" stroke="#17223b" stroke-width="2"/>`;
  s += ln(cx, cy, ...i1, { dash: "4 4", w: 1.3 }) + ln(cx, cy, ...i2, { dash: "4 4", w: 1.3 }) + dot(cx, cy, { r: 2.5 });
  s += arc(cx, cy, 22, a1, a2, { w: 1.4 }) + t(cx, cy - 36, "50°", { size: 13 });
  const m1 = P(R2 / 2, a1), m2 = P((R1 + R2) / 2, a1);
  s += t(m1[0] + 22, m1[1] + 4, "8 cm", { size: 13 }) + t(m2[0] + 24, m2[1] + 4, "4 cm", { size: 13 });
  return svg(240, 210, s, "A shape between two arcs with the same centre, angle 50 degrees. Inner radius 8 cm, the straight edges are 4 cm.", 240);
})();

NOTES.U221 = {
  notes: [
    { h: "Parts of a circle" },
    { svg: circleParts, cap: "A sector is a slice of a circle. Its curved edge is an arc." },
    { list: [
      "The **circumference** is the distance all the way round a circle.",
      "An **arc** is part of the circumference.",
      "A **sector** is the slice between two radii and an arc, like a slice of pizza.",
      "The angle at the centre, θ, tells you what fraction of the circle the sector is."
    ] },
    { key: ["Circumference of a circle = 2πr  (or πd)"] },
    { h: "Arc length" },
    { p: "A sector with angle θ is {θ/360} of the whole circle, so its arc is {θ/360} of the whole circumference." },
    { key: ["Arc length = {θ/360} × 2πr"] },
    { table: { head: ["Sector", "Angle θ", "Fraction of the circle"], rows: [["Semicircle", "180°", "{1/2}"], ["Quarter circle", "90°", "{1/4}"], ["Any sector", "θ", "{θ/360}"]] } },
    { ex: { q: "Find the arc length of a sector with radius 6 cm and angle 80°. Give your answer to 3 significant figures.",
      svg: sectorFig({ ang: 80, rLab: "6 cm", aLab: "80°", r: 110 }, "A sector with radius 6 cm and angle 80 degrees, arc highlighted."),
      w: ["Arc length = {80/360} × 2 × π × 6", "= 8.37758…", "= **8.38 cm** (3 s.f.)"] } },
    { ex: { q: "Find the exact arc length of a sector with radius 9 cm and angle 120°.",
      w: ["Exact means leave π in your answer.", "Arc length = {120/360} × 2 × π × 9 = {1/3} × 18π", "= **6π cm**"] } },
    { ex: { q: "A circle has radius 5 cm. (a) Find its circumference. (b) The minor arc CD has angle 60°. Find its length. Give both to 1 d.p.",
      w: ["(a) 2 × π × 5 = 31.415… = **31.4 cm**", "(b) 60° is {60/360} = {1/6} of the circle", "{1/6} × 31.415… = **5.2 cm**"] } },
    { h: "Major sectors" },
    { p: "A **major** sector is the bigger part of the circle. If you are given the minor angle, subtract it from 360° first." },
    { ex: { q: "A circle has radius 12 m. The minor sector has angle 90°. Find the length of the major arc in terms of π.",
      svg: sectorFig({ ang: 270, start: 0, rLab: "12 m", r: 90 }, "A major sector of radius 12 m. The missing minor sector has angle 90 degrees."),
      w: ["Major angle = 360° − 90° = 270°", "{270/360} × 2 × π × 12 = {3/4} × 24π", "= **18π m**"] } },
    { h: "Perimeter of a sector" },
    { p: "The perimeter is the distance all the way round the outside. For a sector that is the arc **plus the two straight radii**." },
    { key: ["Perimeter of a sector = arc length + 2r"] },
    { ex: { q: "Find the perimeter of a sector with radius 10 cm and angle 135°.",
      svg: sectorFig({ ang: 135, rLab: "10 cm", aLab: "135°", r: 100 }, "A sector with radius 10 cm and angle 135 degrees."),
      w: ["Arc length = {135/360} × 2 × π × 10 = 23.5619…", "Perimeter = 23.5619… + 10 + 10", "= **43.6 cm** (3 s.f.)"] } },
    { h: "Working backwards" },
    { p: "If you know the arc length, put it into the formula and solve for the missing angle or radius." },
    { ex: { q: "A sector has radius 9 cm and an arc length of 5π cm. Find the angle θ.",
      w: ["{θ/360} × 2 × π × 9 = 5π", "{θ/360} × 18π = 5π", "{θ/360} = {5/18}", "θ = {5/18} × 360 = **100°**"] } },
    { tip: "Arc length uses 2πr, not πr² (that is for area). For a perimeter, remember to add both radii. Keep the full calculator value until the end, then round." }
  ],
  sheet: {
    title: "Arc Length of Sectors",
    intro: "Show your working. Give answers to 3 significant figures unless told otherwise.",
    toolkit: ["Arc length = {θ/360} × 2πr", "Perimeter of a sector = arc length + 2r", "In terms of π: leave π in your answer, e.g. 6π cm"],
    sections: [
      { name: "Section A – Fluency", note: "Find the arc length of each sector.", cols: true, qs: [
        { svg: SF({ ang: 90, rLab: "5 cm", aLab: "90°", start: 0 }, "Sector radius 5 cm, angle 90°"), a: "7.85 cm", w: ["{90/360} × 2 × π × 5"] },
        { svg: SF({ ang: 45, rLab: "8 cm", aLab: "45°", start: 30 }, "Sector radius 8 cm, angle 45°"), a: "6.28 cm", w: ["{45/360} × 2 × π × 8"] },
        { svg: SF({ ang: 150, rLab: "12 cm", aLab: "150°", start: 15 }, "Sector radius 12 cm, angle 150°"), a: "31.4 cm", w: ["{150/360} × 2 × π × 12"] },
        { svg: SF({ ang: 72, rLab: "7.5 cm", aLab: "72°", start: 200 }, "Sector radius 7.5 cm, angle 72°"), a: "9.42 cm", w: ["{72/360} × 2 × π × 7.5"] },
        { svg: SF({ ang: 200, rLab: "4 m", aLab: "200°", start: 170 }, "Sector radius 4 m, angle 200°"), a: "14.0 m", w: ["{200/360} × 2 × π × 4"] },
        { svg: SF({ ang: 115, rLab: "6.2 cm", aLab: "115°", start: 300 }, "Sector radius 6.2 cm, angle 115°"), a: "12.4 cm", w: ["{115/360} × 2 × π × 6.2"] }
      ] },
      { name: "Section B – Exact and rounded", note: "Fill in the table.", table: {
        head: ["Radius", "Angle", "Fraction of the circle", "Arc length in terms of π", "Arc length (3 s.f.)"],
        rows: [
          { cells: ["6 cm", "30°", null, null, null], ans: [null, null, "{1/12}", "π cm", "3.14 cm"] },
          { cells: ["9 cm", "80°", null, null, null], ans: [null, null, "{2/9}", "4π cm", "12.6 cm"] },
          { cells: ["10 cm", "270°", null, null, null], ans: [null, null, "{3/4}", "15π cm", "47.1 cm"] },
          { cells: ["4 cm", "135°", null, null, null], ans: [null, null, "{3/8}", "3π cm", "9.42 cm"] },
          { cells: ["15 cm", "48°", null, null, null], ans: [null, null, "{2/15}", "4π cm", "12.6 cm"] },
          { cells: ["7 cm", "300°", null, null, null], ans: [null, null, "{5/6}", "{35π/3} cm", "36.7 cm"] }
        ] } },
      { name: "Section C – Circles and major sectors", qs: [
        { q: "A circle has radius 8 cm. (a) Find its circumference. (b) Minor arc AB has angle 45°. Find its length. Give both to 1 d.p.", a: "(a) 50.3 cm (b) 6.3 cm", w: ["2 × π × 8 = 50.265…", "{45/360} × 50.265… = 6.283…"] },
        { q: "The shaded shape is a major sector of radius 9 m. The minor sector has angle 80°. Find the length of the major arc in terms of π.", svg: SF({ ang: 280, start: 50, rLab: "9 m", r: 70 }, "A major sector of radius 9 m. The missing minor sector has angle 80 degrees."), a: "14π m", w: ["360° − 80° = 280°", "{280/360} × 18π = 14π"] },
        { q: "OXY is a major sector of radius 15 m. The minor angle XOY is 100°. Find the perimeter of OXY to 2 d.p.", svg: SF({ ang: 260, start: 140, rLab: "15 m", r: 70 }, "A major sector of radius 15 m. The minor angle is 100 degrees."), a: "98.07 m", w: ["Major angle = 260°", "Arc = {260/360} × 2 × π × 15 = 68.067…", "68.067… + 15 + 15"] }
      ] },
      { name: "Section D – Perimeters", note: "Find the perimeter of each shape.", cols: true, qs: [
        { q: "Sector", svg: SF({ ang: 40, rLab: "9 cm", aLab: "40°", start: 20, r: 95 }, "Sector radius 9 cm, angle 40°"), a: "24.3 cm", w: ["Arc = {40/360} × 2 × π × 9 = 6.283…", "6.283… + 9 + 9 = 24.283…"] },
        { q: "Semicircle", svg: semiFig("14 cm"), a: "36.0 cm", w: ["Arc = {1/2} × π × 14 = 21.991…", "21.991… + 14 = 35.991…"] },
        { q: "Quarter circle", svg: SF({ ang: 90, rLab: "5 cm", start: 0, r: 80 }, "Quarter circle radius 5 cm"), a: "17.9 cm", w: ["Arc = {1/4} × 2 × π × 5 = 7.853…", "7.853… + 5 + 5 = 17.853…"] },
        { q: "Major sector", svg: SF({ ang: 240, rLab: "6 cm", aLab: "240°", start: 150 }, "Sector radius 6 cm, angle 240°"), a: "37.1 cm", w: ["Arc = {240/360} × 2 × π × 6 = 8π = 25.132…", "25.132… + 6 + 6 = 37.132…"] },
        { q: "Window: a rectangle with a semicircle on one end", svg: rectSemiFig, a: "35.4 cm", w: ["Semicircle arc = {1/2} × π × 6 = 9.424…", "Straight edges = 10 + 6 + 10 = 26", "26 + 9.424… = 35.424…"] },
        { q: "Running track", svg: trackFig, a: "317 m", w: ["Two semicircles make one full circle: π × 50 = 157.07…", "Straights = 80 + 80 = 160", "160 + 157.07… = 317.07…"] }
      ] },
      { name: "Section E – Working backwards", qs: [
        { q: "Find the angle θ.", svg: SF({ ang: 80, rLab: "9 cm", aLab: "θ", arcLab: "4π cm", start: 50, r: 80 }, "Sector radius 9 cm, arc length 4π cm, angle θ"), a: "θ = 80°", w: ["{θ/360} × 2 × π × 9 = 4π", "{θ/360} × 18π = 4π", "θ = {4/18} × 360"] },
        { q: "Find the radius r.", svg: SF({ ang: 120, rLab: "r", aLab: "120°", arcLab: "10π cm", start: 30, r: 80 }, "Sector angle 120°, arc length 10π cm, radius r"), a: "r = 15 cm", w: ["{120/360} × 2πr = 10π", "{1/3} × 2πr = 10π", "2r = 30"] },
        { q: "Find the angle θ, to 1 decimal place.", svg: SF({ ang: 95.5, rLab: "6 cm", aLab: "θ", arcLab: "10 cm", start: 40, r: 80 }, "Sector radius 6 cm, arc length 10 cm, angle θ"), a: "θ = 95.5°", w: ["{θ/360} × 2 × π × 6 = 10", "θ = 10 ÷ 12π × 360 = 95.49…"] },
        { q: "The curved edge of this semicircle is 20 cm. Find the diameter d.", svg: semiFig("d", "20 cm"), a: "d = 12.7 cm", w: ["{1/2} × π × d = 20", "πd = 40", "d = 40 ÷ π = 12.73…"] }
      ] },
      { name: "Section F – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Sam finds the **perimeter** of a sector with radius 4 cm and angle 90°.", lines: ["{90/360} × 2 × π × 4 = 6.28 cm"],
          a: "14.3 cm", w: ["Sam has only found the arc length. The perimeter also includes the two radii.", "6.283… + 4 + 4 = 14.283…"] },
        { q: "Priya finds the **arc length** of a sector with radius 5 cm and angle 72°.", lines: ["{72/360} × π × 5² = 15.7 cm"],
          a: "6.28 cm", w: ["Priya used πr², which is for area. Arc length uses 2πr.", "{72/360} × 2 × π × 5 = 2π = 6.283…"] }
      ] }
    ],
    ext: { qs: [
      { q: "A sector has angle 60° and perimeter 30 cm. Find its radius.", svg: SF({ ang: 60, rLab: "r", aLab: "60°", arcLab: "", start: 60, r: 90 }, "A sector with angle 60 degrees and radius r."), a: "9.85 cm", w: ["Perimeter = 2r + {60/360} × 2πr = 2r + {πr/3}", "r(2 + {π/3}) = 30", "r = 30 ÷ 3.0471… = 9.845…"] },
      { q: "Show that the perimeter of a quarter circle with radius 8 cm is ~4(4 + π) cm~.", a: "~16 + 4π = 4(4 + π) cm~", w: ["Arc = {1/4} × 2 × π × 8 = 4π", "Perimeter = 4π + 8 + 8 = 16 + 4π"] },
      { q: "Sector A has radius 6 cm and angle 150°. Sector B has radius 10 cm. Both sectors have the same arc length. Find the angle of sector B.", svg: SF({ ang: 150, rLab: "6 cm", aLab: "150°", start: 15, r: 70 }, "Sector A: radius 6 cm, angle 150 degrees."), a: "90°", w: ["Arc of A = {150/360} × 12π = 5π", "{θ/360} × 20π = 5π", "θ = {5/20} × 360"] },
      { q: "The shape below is made by removing a small sector from a larger one with the same centre. Find its perimeter.", svg: annulusFig, a: "25.5 cm", w: ["Outer arc: {50/360} × 2 × π × 12 = 10.471…", "Inner arc: {50/360} × 2 × π × 8 = 6.981…", "Straight edges: 4 + 4 = 8", "10.471… + 6.981… + 8 = 25.453…"] },
      { q: "A sector's arc length is exactly equal to its radius. Find the angle of the sector, to 1 decimal place.", a: "57.3°", w: ["{θ/360} × 2πr = r", "θ = {360/2π} = 57.29…"] }
    ] }
  }
};

// ---------- Cylinders ----------
// Cylinder: radius label (or diameter with o.d), height label. Hidden back edge dashed.
function cyl(rLab, hLab, o = {}) {
  const cx = 80, rx = o.rx || 52, ry = Math.round(rx * 0.28), y0 = 26, H = o.h || 110, y1 = y0 + H;
  let s = `<ellipse cx="${cx}" cy="${y0}" rx="${rx}" ry="${ry}" fill="${o.top ? "rgba(29,78,216,0.12)" : "none"}" stroke="#17223b" stroke-width="2"/>`;
  s += ln(cx - rx, y0, cx - rx, y1) + ln(cx + rx, y0, cx + rx, y1);
  s += `<path d="M${cx - rx},${y1} A${rx},${ry} 0 0 0 ${cx + rx},${y1}" fill="none" stroke="#17223b" stroke-width="2"/>`;
  s += `<path d="M${cx - rx},${y1} A${rx},${ry} 0 0 1 ${cx + rx},${y1}" fill="none" stroke="#17223b" stroke-width="1.4" stroke-dasharray="5 4"/>`;
  s += dot(cx, y0, { r: 2.5 });
  if (o.d) s += ln(cx - rx, y0, cx + rx, y0, { w: 1.5 }) + t(cx, y0 - ry - 10, rLab, { size: 14 });
  else s += ln(cx, y0, cx + rx, y0, { w: 1.5 }) + t(cx + rx / 2, y0 - ry - 10 + (o.labIn ? 0 : 0), rLab, { size: 14 });
  s += t(cx + rx + 10, y0 + H / 2, hLab, { size: 14, a: "start" });
  return svg(cx + rx + 70, y1 + ry + 8, s, o.label || `A cylinder with ${o.d ? "diameter" : "radius"} ${rLab} and height ${hLab}.`, o.max || 200);
}
const cylNet = (() => {
  const x = 40, y = 70, w = 230, h = 90, r = 36;
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="rgba(29,78,216,0.08)" stroke="#17223b" stroke-width="2"/>`;
  s += `<circle cx="${x + 40}" cy="${y - r}" r="${r}" fill="none" stroke="#17223b" stroke-width="2"/><circle cx="${x + 40}" cy="${y + h + r}" r="${r}" fill="none" stroke="#17223b" stroke-width="2"/>`;
  s += ln(x + 40, y - r, x + 40 + r, y - r, { w: 1.5 }) + t(x + 40 + r / 2, y - r - 10, "r", { size: 15 });
  s += t(x + w / 2 + 20, y + h / 2, "curved surface", { size: 14, c: PEN, b: true });
  s += t(x + w / 2 + 50, y + h + 18, "length = 2πr", { size: 14 }) + t(x + w + 10, y + h / 2, "h", { size: 15, a: "start" });
  return svg(x + w + 40, y + h + 2 * r + 10, s, "Net of a cylinder: a rectangle of length 2 pi r and height h, with a circle of radius r on the top and bottom.", 320);
})();
// Labelled net of a cylinder: circles of radius rLab, rectangle of height hLab.
function netFig(rLab, hLab, label) {
  const x = 40, y = 70, w = 230, h = 90, r = 36;
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="rgba(29,78,216,0.08)" stroke="#17223b" stroke-width="2"/>`;
  s += `<circle cx="${x + 40}" cy="${y - r}" r="${r}" fill="none" stroke="#17223b" stroke-width="2"/><circle cx="${x + 40}" cy="${y + h + r}" r="${r}" fill="none" stroke="#17223b" stroke-width="2"/>`;
  s += ln(x + 40, y - r, x + 40 + r, y - r, { w: 1.5 }) + t(x + 40 + r / 2 + 4, y - r - 15, rLab, { size: 15 });
  s += t(x + w + 10, y + h / 2, hLab, { size: 15, a: "start" });
  return svg(x + w + 70, y + h + 2 * r + 10, s, label, 340).replace('class="dg"', 'class="dg big"');
}
// Quarter circle with the segment cut off by the chord shaded.
const segFig = (() => {
  const O = [40, 170], R = 140;
  let s = `<path d="M${O[0] + R},${O[1]} A${R},${R} 0 0 0 ${O[0]},${O[1] - R} Z" fill="rgba(29,78,216,0.14)" stroke="none"/>`;
  s += `<polygon points="${O[0]},${O[1]} ${O[0] + R},${O[1]} ${O[0]},${O[1] - R}" fill="#fff" stroke="#17223b" stroke-width="2"/>`;
  s += arc(O[0], O[1], R, 0, 90, {}) + path0(O) + t(O[0] + R / 2, O[1] + 16, "10 cm", { size: 14 }) + t(O[0] - 8, O[1] - R / 2, "10 cm", { size: 14, a: "end" });
  return svg(200, 195, s, "A quarter circle of radius 10 cm. The chord joining the ends of the arc cuts off a shaded segment.", 200);
})();
function path0(O) { return `<path d="M${O[0] + 12},${O[1]} L${O[0] + 12},${O[1] - 12} L${O[0]},${O[1] - 12}" fill="none" stroke="#17223b" stroke-width="1.5"/>`; }

NOTES.U373 = {
  notes: [
    { h: "A sector is a fraction of a circle" },
    { p: "The angle at the centre tells you what fraction of the whole circle the sector is. So the sector's area is that fraction of πr²." },
    { key: ["Area of a sector = {θ/360} × πr²"] },
    { svg: SF({ ang: 72, r: 80, rLab: "10 cm", aLab: "72°" }, "A sector with radius 10 cm and angle 72 degrees."), cap: "72° is {72/360} = {1/5} of a full turn, so this sector is {1/5} of the circle." },
    { ex: { q: "Find the area of a sector with radius 10 cm and angle 72°.", w: ["{72/360} × π × 10²", "= {1/5} × 100π = 20π", "**= 62.8 cm²** (1 d.p.)"] } },
    { ex: { q: "Find the area of a sector with radius 6 cm and angle 135°. Leave your answer in terms of π.", w: ["{135/360} × π × 6²", "= {3/8} × 36π", "**= 13.5π cm²**"] } },
    { ex: { q: "A circle has radius 8 cm. (a) Find its area. (b) Sector OEF has angle 40°. Find its area. Give both to 1 d.p.", w: ["(a) π × 8² = 201.06… = **201.1 cm²**", "(b) {40/360} × 201.06… = **22.3 cm²**"] } },
    { h: "Major sectors" },
    { ex: { q: "A circle has radius 20 m. The minor sector has angle 60°. Find the area of the major sector to 2 d.p.", w: ["Major angle = 360° − 60° = 300°", "{300/360} × π × 20² = 1047.197…", "= **1047.20 m²**"] } },
    { h: "Working backwards" },
    { ex: { q: "A sector has radius 8 cm and area 30 cm². Find its angle.", w: ["{θ/360} × π × 64 = 30", "θ = {30 × 360/64π}", "**θ = 53.7°** (1 d.p.)"] } },
    { tip: "Arc length uses 2πr (a length, cm). Sector area uses πr² (an area, cm²). Square the radius before multiplying by π." }
  ],
  sheet: {
    title: "Area of Sectors",
    intro: "Give answers to 1 decimal place unless told otherwise.",
    toolkit: ["Sector area = {θ/360} × πr²", "Semicircle = {1/2}πr²      Quarter circle = {1/4}πr²"],
    sections: [
      { name: "Section A – Fluency", note: "Find the area of each sector.", cols: true, qs: [
        { q: "", svg: SF({ ang: 40, rLab: "9 cm", aLab: "40°" }, "Sector radius 9 cm, angle 40 degrees."), a: "28.3 cm²", w: ["{40/360} × π × 81 = 9π"] },
        { q: "", svg: SF({ ang: 90, rLab: "5 cm", aLab: "90°" }, "Quarter circle radius 5 cm."), a: "19.6 cm²", w: ["{1/4} × π × 25"] },
        { q: "", svg: SF({ ang: 150, rLab: "12 cm", aLab: "150°" }, "Sector radius 12 cm, angle 150 degrees."), a: "188.5 cm²", w: ["{150/360} × π × 144 = 60π"] },
        { q: "", svg: SF({ ang: 200, rLab: "7 cm", aLab: "200°" }, "Sector radius 7 cm, angle 200 degrees."), a: "85.5 cm²", w: ["{200/360} × π × 49"] },
        { q: "", svg: SF({ ang: 72, rLab: "4.5 cm", aLab: "72°" }, "Sector radius 4.5 cm, angle 72 degrees."), a: "12.7 cm²", w: ["{1/5} × π × 20.25"] },
        { q: "", svg: SF({ ang: 300, rLab: "10 cm", aLab: "300°" }, "Sector radius 10 cm, angle 300 degrees."), a: "261.8 cm²", w: ["{300/360} × π × 100"] }
      ] },
      { name: "Section B – Complete the table", note: "Give areas in terms of π.", table: { head: ["Radius", "Angle", "Area"], rows: [
        { cells: ["6 cm", "60°", null], ans: [null, null, "6π cm²"] },
        { cells: ["12 cm", "30°", null], ans: [null, null, "12π cm²"] },
        { cells: ["3 cm", "120°", null], ans: [null, null, "3π cm²"] },
        { cells: ["8 cm", "45°", null], ans: [null, null, "8π cm²"] },
        { cells: ["6 cm", null, "9π cm²"], ans: [null, "90°", null] }
      ] } },
      { name: "Section C – Circles and major sectors", qs: [
        { q: "A circle has radius 6 cm. (a) Find its area. (b) Sector OAB has angle 50°. Find its area. Give both to 1 d.p.", a: "(a) 113.1 cm² (b) 15.7 cm²", w: ["π × 36 = 113.097…", "{50/360} × 113.097… = 15.707…"] },
        { q: "OXY is a major sector of radius 30 m. The minor angle is 110°. Find the area of OXY to 2 d.p.", svg: SF({ ang: 250, start: 145, rLab: "30 m", r: 70 }, "A major sector of radius 30 m. The minor angle is 110 degrees."), a: "1963.50 m²", w: ["Major angle = 250°", "{250/360} × π × 900 = 1963.495…"] }
      ] },
      { name: "Section D – Shapes made from sectors", qs: [
        { q: "Find the area of this semicircle.", svg: semiFig("14 cm"), a: "77.0 cm²", w: ["r = 7", "{1/2} × π × 49 = 24.5π"] },
        { q: "The shape is a rectangle with a semicircle on one end. Find its area.", svg: rectSemiFig, a: "74.1 cm²", w: ["Rectangle: 10 × 6 = 60", "Semicircle: {1/2} × π × 3² = 14.137…", "60 + 14.137…"] },
        { q: "Find the area of this shape. It is a sector of radius 12 cm with a sector of radius 8 cm removed.", svg: annulusFig, a: "34.9 cm²", w: ["{50/360} × π × 12² − {50/360} × π × 8²", "= {50/360} × 80π = 34.906…"] },
        { q: "A pizza has radius 15 cm. It is cut into 8 equal slices. Find the area of one slice.", a: "88.4 cm²", w: ["Each slice is 45°", "{1/8} × π × 225 = 88.357…"] }
      ] },
      { name: "Section E – Working backwards", qs: [
        { q: "A sector has radius 10 cm and area 50 cm². Find its angle.", a: "57.3°", w: ["{θ/360} × 100π = 50", "θ = {50 × 360/100π}"] },
        { q: "A sector has angle 80° and area 40 cm². Find its radius to 3 significant figures.", a: "7.57 cm", w: ["{80/360} × πr² = 40", "r² = 57.29…"] },
        { q: "A quarter circle has area 25π cm². Find its radius.", a: "10 cm", w: ["{1/4}πr² = 25π", "r² = 100"] }
      ] },
      { name: "Section F – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find the area of a sector with radius 6 cm and angle 60°.", lines: ["{60/360} × 2 × π × 6 = 6.28 cm²"], a: "18.8 cm²", w: ["That is the arc length formula. Area uses πr²: {1/6} × π × 36 = 6π"] },
        { q: "Find the area of a sector with radius 10 cm and angle 90°.", lines: ["{90/360} × π × 20 = 15.7 cm²"], a: "78.5 cm²", w: ["10² is 100, not 20: {1/4} × π × 100 = 25π"] }
      ] }
    ],
    ext: { qs: [
      { q: "A sector has radius 6 cm and area 12π cm². Find its arc length. Give your answer in terms of π.", svg: SF({ ang: 120, rLab: "6 cm", aLab: "θ", start: 30, r: 80 }, "A sector with radius 6 cm and unknown angle."), a: "4π cm", w: ["{θ/360} × 36π = 12π, so θ = 120°", "Arc = {1/3} × 2π × 6"] },
      { q: "Find the area of the shaded segment.", svg: segFig, a: "28.5 cm²", w: ["Quarter circle: {1/4} × π × 100 = 25π", "Triangle: {1/2} × 10 × 10 = 50", "25π − 50 = 28.539…"] },
      { q: "Show that the area of a sector = {1/2} × arc length × radius.", a: "{1/2} × {θ/360} × 2πr × r = {θ/360} × πr²", w: ["Arc length = {θ/360} × 2πr"] }
    ] }
  }
};

NOTES.U464 = {
  notes: [
    { h: "The net of a cylinder" },
    { p: "Unroll a cylinder and you get two circles and a rectangle. The rectangle wraps all the way round the circle, so its length is the **circumference**, 2πr." },
    { svg: cylNet, cap: "Curved surface = 2πr × h. Each circle = πr²." },
    { key: ["Surface area of a cylinder = 2πr² + 2πrh", "(two circles + curved surface)"] },
    { ex: { q: "Find the surface area of a cylinder with radius 3 cm and height 8 cm.", svg: cyl("3 cm", "8 cm"), w: ["Two circles: 2 × π × 3² = 18π", "Curved surface: 2 × π × 3 × 8 = 48π", "Total: 66π **= 207.3 cm²**"] } },
    { ex: { q: "A cylinder has diameter 10 cm and height 4 cm. Find its surface area.", w: ["Radius = 5 cm", "Two circles: 2 × π × 25 = 50π", "Curved surface: 2 × π × 5 × 4 = 40π", "Total: 90π **= 282.7 cm²**"] } },
    { ex: { q: "The net of a cylinder is shown. Use it to find the surface area of the cylinder.", svg: netFig("3 cm", "7 cm", "Net of a cylinder: two circles of radius 3 cm and a rectangle of height 7 cm."), w: ["The rectangle is 2 × π × 3 = 6π long and 7 high: 42π", "Two circles: 2 × π × 9 = 18π", "Total: 60π **= 188.5 cm²**"] } },
    { ex: { q: "A cylinder has radius 7 mm and height 15 mm. Find its surface area in terms of π.", w: ["2 × π × 49 + 2 × π × 7 × 15", "= 98π + 210π = **308π mm²**"] } },
    { h: "Open cylinders" },
    { p: "Read the question carefully. A cup or bin with no lid has only **one** circle. A tube or pipe open at both ends has **no** circles, only the curved surface." },
    { tip: "Halve the diameter first. Most mistakes come from putting the diameter into the formula." }
  ],
  sheet: {
    title: "Surface Area of Cylinders",
    intro: "Give answers to 1 decimal place unless told otherwise.",
    toolkit: ["Curved surface = 2πrh", "Each circle = πr²", "Total = 2πr² + 2πrh"],
    sections: [
      { name: "Section A – Fluency", note: "Find the total surface area.", cols: true, qs: [
        { q: "", svg: cyl("2 cm", "5 cm"), a: "88.0 cm²", w: ["8π + 20π = 28π"] },
        { q: "", svg: cyl("4 cm", "10 cm"), a: "351.9 cm²", w: ["32π + 80π = 112π"] },
        { q: "", svg: cyl("6 cm", "3 cm", { rx: 60, h: 50 }), a: "339.3 cm²", w: ["72π + 36π = 108π"] },
        { q: "", svg: cyl("10 cm", "12 cm", { d: true }), a: "534.1 cm²", w: ["r = 5", "50π + 120π = 170π"] }
      ] },
      { name: "Section B – From the net", qs: [
        { q: "Use the net to find the surface area of the cylinder.", svg: netFig("4 cm", "9 cm", "Net of a cylinder: two circles of radius 4 cm and a rectangle of height 9 cm."), a: "326.7 cm²", w: ["Rectangle: 2 × π × 4 × 9 = 72π", "Circles: 2 × π × 16 = 32π", "104π = 326.72…"] }
      ] },
      { name: "Section C – Complete the table", note: "Give answers in terms of π.", table: { head: ["Radius", "Height", "Curved surface", "Two circles", "Total"], rows: [
        { cells: ["1 cm", "5 cm", null, null, null], ans: [null, null, "10π", "2π", "12π"] },
        { cells: ["3 cm", "4 cm", null, null, null], ans: [null, null, "24π", "18π", "42π"] },
        { cells: ["5 cm", "2 cm", null, null, null], ans: [null, null, "20π", "50π", "70π"] },
        { cells: ["10 cm", "1 cm", null, null, null], ans: [null, null, "20π", "200π", "220π"] }
      ] } },
      { name: "Section D – Problems", qs: [
        { q: "A tin of beans has radius 3.5 cm and height 11 cm. The paper label covers the curved surface only. Find the area of the label.", svg: cyl("3.5 cm", "11 cm"), a: "241.9 cm²", w: ["2 × π × 3.5 × 11 = 77π"] },
        { q: "A bin is a cylinder with no lid. It has radius 15 cm and height 40 cm. Find its outside surface area.", a: "4476.8 cm²", w: ["One circle: π × 225 = 225π", "Curved: 2 × π × 15 × 40 = 1200π", "1425π"] },
        { q: "A pillar is a cylinder with radius 0.3 m and height 4 m. Its curved surface is painted. One tin of paint covers 2 m². How many tins are needed?", a: "4 tins", w: ["2 × π × 0.3 × 4 = 7.539… m²", "7.539… ÷ 2 = 3.77, so round up"] }
      ] },
      { name: "Section E – Working backwards", qs: [
        { q: "A cylinder has radius 5 cm. Its curved surface area is 120π cm². Find its height.", a: "12 cm", w: ["2 × π × 5 × h = 120π", "10πh = 120π"] },
        { q: "A cylinder has radius 4 cm and total surface area 200 cm². Find its height to 3 significant figures.", a: "3.96 cm", w: ["2π × 16 + 2π × 4 × h = 200", "100.53… + 25.13…h = 200", "h = 99.46… ÷ 25.13…"] }
      ] },
      { name: "Section F – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find the surface area of a cylinder with radius 3 cm and height 10 cm.", lines: ["2 × π × 3² + π × 3 × 10", "= 18π + 30π = 48π"], a: "78π = 245.0 cm²", w: ["The curved surface is 2πrh, so it should be 60π"] },
        { q: "Find the surface area of a cylinder with diameter 8 cm and height 5 cm.", lines: ["2 × π × 8² + 2 × π × 8 × 5 = 208π"], a: "72π = 226.2 cm²", w: ["Used the diameter. r = 4: 32π + 40π"] }
      ] }
    ],
    ext: { qs: [
      { q: "A cylinder's height is equal to its radius, r. Show that its surface area is 4πr².", svg: cyl("r", "r", { h: 52, rx: 52 }), a: "2πr² + 2πr × r = 4πr²" },
      { q: "A cube has side 10 cm. A cylinder with radius 5 cm and height 10 cm fits exactly inside it. Which has the bigger surface area, and by how much?", a: "The cube, by 128.8 cm²", w: ["Cube: 6 × 100 = 600", "Cylinder: 50π + 100π = 150π = 471.2…"] },
      { q: "A cylinder with radius 6 cm and length 20 cm is cut in half along its length. Find the surface area of one half.", svg: cyl("6 cm", "20 cm", { h: 130 }), a: "730.1 cm²", w: ["Flat face: 12 × 20 = 240", "Half the curved surface: π × 6 × 20 = 120π", "Two semicircles: π × 36 = 36π", "240 + 156π"] }
    ] }
  }
};

NOTES.U915 = {
  notes: [
    { h: "A cylinder is a circular prism" },
    { p: "Like any prism, its volume is the area of the cross-section times the length. The cross-section is a circle." },
    { key: ["Volume of a cylinder = πr²h", "(area of the circle × height)"] },
    { svg: cyl("r", "h", { top: true }), cap: "The shaded circle, πr², stacked up through the height h." },
    { ex: { q: "A cylinder has a cross-sectional area of 28 cm² and a length of 15 cm. Find its volume.", w: ["Volume = area of cross-section × length", "28 × 15 = **420 cm³**"] } },
    { ex: { q: "Find the volume of a cylinder with radius 4 cm and height 10 cm.", w: ["π × 4² × 10 = 160π", "**= 502.7 cm³**"] } },
    { ex: { q: "A cylinder has diameter 6 cm and height 7 cm. Find its volume.", w: ["Radius = 3 cm", "π × 9 × 7 = 63π", "**= 197.9 cm³**"] } },
    { h: "Capacity" },
    { p: "**1 cm³ = 1 ml**, so 1000 cm³ = 1 litre. And 1 m³ = 1000 litres." },
    { h: "Working backwards" },
    { ex: { q: "A cylinder has volume 500 cm³ and radius 5 cm. Find its height.", w: ["π × 25 × h = 500", "h = {500/25π}", "**h = 6.37 cm** (3 s.f.)"] } },
    { tip: "Square the radius only, not π or the height. Volumes are in cubed units: cm³ or m³." }
  ],
  sheet: {
    title: "Volume of Cylinders",
    intro: "Give answers to 1 decimal place unless told otherwise.",
    toolkit: ["Volume = πr²h", "1000 cm³ = 1 litre      1 m³ = 1000 litres"],
    sections: [
      { name: "Section A – Fluency", note: "Find the volume.", cols: true, qs: [
        { q: "Cross-sectional area 33 cm², length 10 cm", a: "330 cm³", w: ["33 × 10"] },
        { q: "Cross-sectional area 12.5 cm², length 8 cm", a: "100 cm³", w: ["12.5 × 8"] },
        { q: "", svg: cyl("3 cm", "7 cm"), a: "197.9 cm³", w: ["π × 9 × 7 = 63π"] },
        { q: "", svg: cyl("5 cm", "12 cm"), a: "942.5 cm³", w: ["π × 25 × 12 = 300π"] },
        { q: "", svg: cyl("1.5 cm", "4 cm"), a: "28.3 cm³", w: ["π × 2.25 × 4 = 9π"] },
        { q: "", svg: cyl("20 cm", "8 cm", { d: true, rx: 60, h: 70 }), a: "2513.3 cm³", w: ["r = 10", "π × 100 × 8 = 800π"] }
      ] },
      { name: "Section B – Complete the table", note: "Give answers in terms of π.", table: { head: ["Radius", "Height", "Area of circle", "Volume"], rows: [
        { cells: ["2 cm", "5 cm", null, null], ans: [null, null, "4π cm²", "20π cm³"] },
        { cells: ["3 cm", "10 cm", null, null], ans: [null, null, "9π cm²", "90π cm³"] },
        { cells: ["4 cm", "0.5 cm", null, null], ans: [null, null, "16π cm²", "8π cm³"] },
        { cells: ["10 cm", "3 cm", null, null], ans: [null, null, "100π cm²", "300π cm³"] },
        { cells: ["5 cm", null, null, "75π cm³"], ans: [null, "3 cm", "25π cm²", null] }
      ] } },
      { name: "Section C – Problems", qs: [
        { q: "A glass is a cylinder with radius 4 cm and height 12 cm. How much water can it hold? Give your answer in ml.", a: "603.2 ml", w: ["π × 16 × 12 = 192π = 603.18… cm³"] },
        { q: "A water tank is a cylinder with radius 0.5 m and height 1.2 m. How many litres does it hold?", svg: cyl("0.5 m", "1.2 m", { h: 90 }), a: "942.5 litres", w: ["π × 0.25 × 1.2 = 0.3π = 0.9424… m³", "× 1000"] },
        { q: "A pipe is 100 cm long. Its outer radius is 5 cm and its inner radius is 4 cm. Find the volume of material in the pipe.", a: "2827.4 cm³", w: ["Cross-section: π × 25 − π × 16 = 9π", "9π × 100 = 900π"] }
      ] },
      { name: "Section D – Working backwards", qs: [
        { q: "A cylinder has volume 500 cm³ and radius 5 cm. Find its height to 3 significant figures.", a: "6.37 cm", w: ["25πh = 500"] },
        { q: "A cylinder has volume 1000 cm³ and height 15 cm. Find its radius to 3 significant figures.", a: "4.61 cm", w: ["15πr² = 1000", "r² = 21.22…"] },
        { q: "A glass has radius 3 cm and height 10 cm. How many full glasses can be poured from a 2 litre bottle?", a: "7 glasses", w: ["Glass: 90π = 282.7… cm³", "2000 ÷ 282.7… = 7.07…"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Find the volume of a cylinder with radius 5 cm and height 8 cm.", lines: ["π × 5 × 8 = 125.7 cm³"], a: "628.3 cm³", w: ["The radius must be squared: π × 25 × 8 = 200π"] },
        { q: "Find the volume of a cylinder with diameter 10 cm and height 6 cm.", lines: ["π × 10² × 6 = 1885.0 cm³"], a: "471.2 cm³", w: ["Used the diameter. r = 5: π × 25 × 6 = 150π"] }
      ] }
    ],
    ext: { qs: [
      { q: "Cylinder A has radius 2 cm and height 9 cm. Cylinder B has radius 3 cm and height 4 cm. Show that they have the same volume.", svg: cyl("2 cm", "9 cm", { rx: 36, h: 120, label: "Cylinder A: radius 2 cm, height 9 cm." }) + cyl("3 cm", "4 cm", { rx: 54, h: 54, label: "Cylinder B: radius 3 cm, height 4 cm." }), a: "Both are 36π cm³", w: ["A: π × 4 × 9 = 36π", "B: π × 9 × 4 = 36π"] },
      { svg: cyl("6 cm", "", { top: true }), q: "A cylinder has radius 6 cm and contains water. A metal cube with side 4 cm is dropped in and sinks. By how much does the water level rise? Give your answer to 2 decimal places.", a: "0.57 cm", w: ["Cube volume: 64 cm³", "36π × rise = 64", "rise = 0.565…"] },
      { q: "The radius of a cylinder is doubled. The height stays the same. What happens to the volume? Explain.", a: "It is multiplied by 4", w: ["π(2r)²h = 4πr²h"] }
    ] }
  }
};
// Shared with the end of topic tests.
window.Y9C = { SF, cyl, netFig };
const PIK = { keys: ["π"], label: "Your answer (use the π button)" };
NOTES.U221.t = [
  ["Find the arc length of a sector with radius 8 cm and angle 70°. Give your answer to 3 significant figures.", 9.77, "{70/360} × 2 × π × 8.", ["{70/360} × 2 × π × 8 = 9.7738…", "9.77 cm"], { svg: sectorFig({ ang: 70, rLab: "8 cm", aLab: "70°", r: 110 }, "A sector with radius 8 cm and angle 70 degrees."), u: "cm" }],
  ["Find the exact arc length of a sector with radius 12 cm and angle 150°.", "10π", "Leave π in your answer.", ["{150/360} × 2 × π × 12 = {5/12} × 24π", "10π cm"], { ...PIK, u: "cm" }],
  ["A circle has radius 7 cm. (a) Find its circumference. (b) The minor arc AB has angle 45°. Find its length. Give both to 1 d.p.", [["(a) Circumference", 44.0, { u: "cm" }], ["(b) Arc AB", 5.5, { u: "cm" }]], "45° is {1/8} of the circle.", ["(a) 2 × π × 7 = 43.98… = 44.0 cm", "(b) {1/8} × 43.98… = 5.5 cm"]],
  ["A circle has radius 10 m. The minor sector has angle 72°. Find the length of the major arc in terms of π.", "16π", "Major angle = 360° − 72°.", ["Major angle = 288°", "{288/360} × 2 × π × 10 = {4/5} × 20π", "16π m"], { svg: sectorFig({ ang: 288, start: 0, rLab: "10 m", r: 90 }, "A major sector of radius 10 m. The missing minor sector has angle 72 degrees."), ...PIK, u: "m" }],
  ["Find the perimeter of a sector with radius 6 cm and angle 100°. Give your answer to 3 s.f.", 22.5, "Arc length + 2 radii.", ["Arc = {100/360} × 2 × π × 6 = 10.471…", "Perimeter = 10.471… + 6 + 6 = 22.5 cm"], { svg: sectorFig({ ang: 100, rLab: "6 cm", aLab: "100°", r: 100 }, "A sector with radius 6 cm and angle 100 degrees."), u: "cm" }],
  ["A sector has radius 12 cm and an arc length of 4π cm. Find the angle θ.", 60, "{θ/360} × 24π = 4π.", ["{θ/360} × 24π = 4π", "{θ/360} = {1/6}", "θ = 60°"], { u: "°" }]
];
NOTES.U221.g = [["Arc length = {θ/360} × [?2πr|πd].", "The perimeter of a sector = arc length + [?2] radii."], null, "Arc length is a fraction of the circumference."];
NOTES.U373.t = [
  ["Find the area of a sector with radius 5 cm and angle 144°. Give your answer to 1 d.p.", 31.4, "{144/360} = {2/5}.", ["{144/360} × π × 5² = {2/5} × 25π = 10π", "31.4 cm²"], { u: "cm²" }],
  ["Find the area of a sector with radius 4 cm and angle 225°. Leave your answer in terms of π.", "10π", "{225/360} = {5/8}.", ["{225/360} × π × 4² = {5/8} × 16π", "10π cm²"], { ...PIK, u: "cm²" }],
  ["A circle has radius 9 cm. (a) Find its area. (b) A sector has angle 50°. Find its area. Give both to 1 d.p.", [["(a) Area of circle", 254.5, { u: "cm²" }], ["(b) Area of sector", 35.3, { u: "cm²" }]], "(b) is {50/360} of (a).", ["(a) π × 9² = 254.46… = 254.5 cm²", "(b) {50/360} × 254.46… = 35.3 cm²"]],
  ["A circle has radius 15 m. The minor sector has angle 80°. Find the area of the major sector to 2 d.p.", 549.78, "Major angle = 280°.", ["Major angle = 360° − 80° = 280°", "{280/360} × π × 15² = 549.778…", "549.78 m²"], { u: "m²" }],
  ["A sector has radius 6 cm and area 40 cm². Find its angle, to 1 d.p.", 127.3, "{θ/360} × π × 36 = 40.", ["θ = {40 × 360/36π}", "θ = 127.3°"], { u: "°" }]
];
NOTES.U373.g = [["Area of a sector = {θ/360} × [?πr²|πr^2].", "Area is measured in [?square] units, like cm²."], null, "Square the radius."];
NOTES.U464.t = [
  ["Find the surface area of a cylinder with radius 4 cm and height 9 cm. Give your answer to 1 d.p.", 326.7, "Two circles + curved surface.", ["Two circles: 2 × π × 4² = 32π", "Curved surface: 2 × π × 4 × 9 = 72π", "Total: 104π = 326.7 cm²"], { svg: cyl("4 cm", "9 cm", { h: 117 }), u: "cm²" }],
  ["A cylinder has diameter 12 cm and height 5 cm. Find its surface area to 1 d.p.", 414.7, "Halve the diameter first.", ["Radius = 6 cm", "Two circles: 2 × π × 36 = 72π", "Curved surface: 2 × π × 6 × 5 = 60π", "Total: 132π = 414.7 cm²"], { u: "cm²" }],
  ["The net of a cylinder is shown. Use it to find the surface area of the cylinder, to 1 d.p.", 326.7, "The rectangle is 2 × π × 4 long.", ["Rectangle: 2 × π × 4 × 9 = 72π", "Two circles: 2 × π × 16 = 32π", "Total: 104π = 326.7 cm²"], { svg: netFig("4 cm", "9 cm", "Net of a cylinder: two circles of radius 4 cm and a rectangle of height 9 cm."), u: "cm²" }],
  ["A cylinder has radius 5 mm and height 11 mm. Find its surface area in terms of π.", "160π", "2πr² + 2πrh.", ["2 × π × 25 + 2 × π × 5 × 11", "= 50π + 110π = 160π mm²"], { ...PIK, u: "mm²" }]
];
NOTES.U464.g = [["A cylinder has two circles and a [?curved] surface.", "The curved surface opens out into a [?rectangle]."], ["curved", "rectangle", "triangle"]];
NOTES.U915.t = [
  ["A cylinder has a cross-sectional area of 35 cm² and a length of 12 cm. Find its volume.", 420, "Area of cross-section × length.", ["35 × 12 = 420 cm³"], { u: "cm³" }],
  ["Find the volume of a cylinder with radius 5 cm and height 8 cm, to 1 d.p.", 628.3, "π × 5² × 8.", ["π × 25 × 8 = 200π", "= 628.3 cm³"], { u: "cm³" }],
  ["A cylinder has diameter 8 cm and height 6 cm. Find its volume, to 1 d.p.", 301.6, "The radius is 4 cm.", ["Radius = 4 cm", "π × 16 × 6 = 96π", "= 301.6 cm³"], { u: "cm³" }],
  ["A cylinder has volume 800 cm³ and radius 6 cm. Find its height, to 3 s.f.", 7.07, "π × 36 × h = 800.", ["h = {800/36π}", "h = 7.07 cm"], { u: "cm" }]
];
NOTES.U915.g = [["Volume of a cylinder = π × [?radius]² × height."], ["radius", "diameter"]];
})();
