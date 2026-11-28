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
      { name: "Section C – Perimeters", note: "Find the perimeter of each shape.", cols: true, qs: [
        { q: "Sector", svg: SF({ ang: 40, rLab: "9 cm", aLab: "40°", start: 20, r: 95 }, "Sector radius 9 cm, angle 40°"), a: "24.3 cm", w: ["Arc = {40/360} × 2 × π × 9 = 6.283…", "6.283… + 9 + 9 = 24.283…"] },
        { q: "Semicircle", svg: semiFig("14 cm"), a: "36.0 cm", w: ["Arc = {1/2} × π × 14 = 21.991…", "21.991… + 14 = 35.991…"] },
        { q: "Quarter circle", svg: SF({ ang: 90, rLab: "5 cm", start: 0, r: 80 }, "Quarter circle radius 5 cm"), a: "17.9 cm", w: ["Arc = {1/4} × 2 × π × 5 = 7.853…", "7.853… + 5 + 5 = 17.853…"] },
        { q: "Major sector", svg: SF({ ang: 240, rLab: "6 cm", aLab: "240°", start: 150 }, "Sector radius 6 cm, angle 240°"), a: "37.1 cm", w: ["Arc = {240/360} × 2 × π × 6 = 8π = 25.132…", "25.132… + 6 + 6 = 37.132…"] },
        { q: "Window: a rectangle with a semicircle on one end", svg: rectSemiFig, a: "35.4 cm", w: ["Semicircle arc = {1/2} × π × 6 = 9.424…", "Straight edges = 10 + 6 + 10 = 26", "26 + 9.424… = 35.424…"] },
        { q: "Running track", svg: trackFig, a: "317 m", w: ["Two semicircles make one full circle: π × 50 = 157.07…", "Straights = 80 + 80 = 160", "160 + 157.07… = 317.07…"] }
      ] },
      { name: "Section D – Working backwards", qs: [
        { q: "Find the angle θ.", svg: SF({ ang: 80, rLab: "9 cm", aLab: "θ", arcLab: "4π cm", start: 50, r: 80 }, "Sector radius 9 cm, arc length 4π cm, angle θ"), a: "θ = 80°", w: ["{θ/360} × 2 × π × 9 = 4π", "{θ/360} × 18π = 4π", "θ = {4/18} × 360"] },
        { q: "Find the radius r.", svg: SF({ ang: 120, rLab: "r", aLab: "120°", arcLab: "10π cm", start: 30, r: 80 }, "Sector angle 120°, arc length 10π cm, radius r"), a: "r = 15 cm", w: ["{120/360} × 2πr = 10π", "{1/3} × 2πr = 10π", "2r = 30"] },
        { q: "Find the angle θ, to 1 decimal place.", svg: SF({ ang: 95.5, rLab: "6 cm", aLab: "θ", arcLab: "10 cm", start: 40, r: 80 }, "Sector radius 6 cm, arc length 10 cm, angle θ"), a: "θ = 95.5°", w: ["{θ/360} × 2 × π × 6 = 10", "θ = 10 ÷ 12π × 360 = 95.49…"] },
        { q: "The curved edge of this semicircle is 20 cm. Find the diameter d.", svg: semiFig("d", "20 cm"), a: "d = 12.7 cm", w: ["{1/2} × π × d = 20", "πd = 40", "d = 40 ÷ π = 12.73…"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Sam finds the **perimeter** of a sector with radius 4 cm and angle 90°.", lines: ["{90/360} × 2 × π × 4 = 6.28 cm"],
          a: "14.3 cm", w: ["Sam has only found the arc length. The perimeter also includes the two radii.", "6.283… + 4 + 4 = 14.283…"] },
        { q: "Priya finds the **arc length** of a sector with radius 5 cm and angle 72°.", lines: ["{72/360} × π × 5² = 15.7 cm"],
          a: "6.28 cm", w: ["Priya used πr², which is for area. Arc length uses 2πr.", "{72/360} × 2 × π × 5 = 2π = 6.283…"] }
      ] }
    ],
    ext: { qs: [
      { q: "A sector has angle 60° and perimeter 30 cm. Find its radius.", a: "9.85 cm", w: ["Perimeter = 2r + {60/360} × 2πr = 2r + {πr/3}", "r(2 + {π/3}) = 30", "r = 30 ÷ 3.0471… = 9.845…"] },
      { q: "Show that the perimeter of a quarter circle with radius 8 cm is ~4(4 + π) cm~.", a: "~16 + 4π = 4(4 + π) cm~", w: ["Arc = {1/4} × 2 × π × 8 = 4π", "Perimeter = 4π + 8 + 8 = 16 + 4π"] },
      { q: "Sector A has radius 6 cm and angle 150°. Sector B has radius 10 cm. Both sectors have the same arc length. Find the angle of sector B.", a: "90°", w: ["Arc of A = {150/360} × 12π = 5π", "{θ/360} × 20π = 5π", "θ = {5/20} × 360"] },
      { q: "The shape below is made by removing a small sector from a larger one with the same centre. Find its perimeter.", svg: annulusFig, a: "25.5 cm", w: ["Outer arc: {50/360} × 2 × π × 12 = 10.471…", "Inner arc: {50/360} × 2 × π × 8 = 6.981…", "Straight edges: 4 + 4 = 8", "10.471… + 6.981… + 8 = 25.453…"] },
      { q: "A sector's arc length is exactly equal to its radius. Find the angle of the sector, to 1 decimal place.", a: "57.3°", w: ["{θ/360} × 2πr = r", "θ = {360/2π} = 57.29…"] }
    ] }
  }
};
})();
