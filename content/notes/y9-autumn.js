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
    intro: "Give answers to 3 significant figures unless the question asks for an exact answer.",
    toolkit: ["Arc length = {θ/360} × 2πr", "Perimeter of a sector = arc length + 2r", "Exact answer means leave π in your answer."],
    sections: [
      { name: "Section A – Fluency", note: "Find the arc length of each sector.", cols: true, qs: [
        { q: "radius 5 cm, angle 90°", a: "7.85 cm" },
        { q: "radius 8 cm, angle 45°", a: "6.28 cm" },
        { q: "radius 12 cm, angle 150°", a: "31.4 cm" },
        { q: "radius 7.5 cm, angle 72°", a: "9.42 cm" },
        { q: "radius 4 m, angle 200°", a: "14.0 m" },
        { q: "diameter 10 cm, angle 60°", a: "5.24 cm", w: ["Radius = 5 cm, so {60/360} × 2 × π × 5 = 5.235…"] }
      ] },
      { name: "Section B – Exact answers and perimeters", qs: [
        { q: "Find the exact arc length of a sector with radius 6 cm and angle 30°.", a: "π cm", w: ["{30/360} × 12π = {1/12} × 12π"] },
        { q: "Find the exact arc length of a sector with radius 10 cm and angle 270°.", a: "15π cm", w: ["{270/360} × 20π = {3/4} × 20π"] },
        { q: "Find the perimeter of this sector.", svg: sectorFig({ ang: 40, rLab: "9 cm", aLab: "40°", r: 110, start: 20 }, "A sector with radius 9 cm and angle 40 degrees."),
          a: "24.3 cm", w: ["Arc = {40/360} × 18π = 6.283…", "Perimeter = 6.283… + 9 + 9 = 24.283…"] },
        { q: "Find the perimeter of a semicircle with diameter 14 cm.", a: "36.0 cm", w: ["Arc = {1/2} × π × 14 = 21.991…", "Perimeter = 21.991… + 14 = 35.991…"] },
        { q: "Find the exact perimeter of a quarter circle with radius 5 cm.", a: "(10 + {5π/2}) cm", w: ["Arc = {1/4} × 10π = {5π/2}", "Perimeter = {5π/2} + 5 + 5"] }
      ] },
      { name: "Section C – Working backwards and problems", qs: [
        { q: "A sector has radius 9 cm and arc length 4π cm. Find the angle of the sector.", a: "80°", w: ["{θ/360} × 18π = 4π", "{θ/360} = {4/18}", "θ = {4/18} × 360"] },
        { q: "A sector has angle 120° and arc length 10π cm. Find the radius.", a: "15 cm", w: ["{120/360} × 2πr = 10π", "{2πr/3} = 10π", "2r = 30"] },
        { q: "A sector has radius 6 cm and arc length 10 cm. Find the angle, to 1 decimal place.", a: "95.5°", w: ["{θ/360} × 12π = 10", "θ = {10/12π} × 360 = 95.49…"] },
        { q: "The minute hand on a clock is 8 cm long. How far does the tip of the hand travel in 20 minutes?", a: "16.8 cm", w: ["20 minutes is {20/60} = {1/3} of a turn, which is 120°", "{120/360} × 2 × π × 8 = 16.755…"] }
      ] },
      { name: "Section D – Spot the mistake", qs: [
        { q: "Sam finds the perimeter of a sector with radius 4 cm and angle 90°. Sam writes: {90/360} × 2 × π × 4 = 6.28 cm. Explain the mistake, then find the correct perimeter.",
          a: "14.3 cm", w: ["Sam has only found the arc length. The perimeter also includes the two radii.", "Perimeter = 6.283… + 4 + 4 = 14.283…"] },
        { q: "Priya finds the arc length of a sector with radius 5 cm and angle 72°. Priya writes: {72/360} × π × 5² = 15.7 cm. Explain the mistake, then find the correct arc length.",
          a: "6.28 cm", w: ["Priya used πr², which is the formula for area. Arc length uses 2πr.", "{72/360} × 2 × π × 5 = 2π = 6.283…"] }
      ] }
    ],
    ext: { qs: [
      { q: "A sector has angle 60°. Its perimeter is 30 cm. Find the radius of the sector, to 3 significant figures.",
        a: "9.85 cm", w: ["Perimeter = 2r + {60/360} × 2πr = 2r + {πr/3}", "r(2 + {π/3}) = 30", "r = 30 ÷ 3.0471… = 9.845…"] }
    ] }
  }
};
})();
