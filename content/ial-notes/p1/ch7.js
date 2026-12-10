// IAL Pure 1, Chapter 7: Radians. Mr Arshad's own notes and examples, in the order of the Pure 1 book.
(() => {
const { chapter, svg, t, ln, dot, arc, sector, pol, path, INK, PEN, FILL } = window.IALD;
const { sectorFig } = window.D;
const D2 = 180 / Math.PI;

// One radian: arc length equal to the radius.
const oneRad = (() => {
  const cx = 110, cy = 150, r = 100, a = D2;
  let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${INK}" stroke-width="1.6"/>`;
  s += ln(cx, cy, ...pol(cx, cy, r, 0)) + ln(cx, cy, ...pol(cx, cy, r, a)) + arc(cx, cy, r, 0, a, { c: PEN, w: 4.5 });
  s += arc(cx, cy, 22, 0, a, { w: 1.5 }) + t(...pol(cx, cy, 38, a / 2), "1 rad", { size: 13 });
  s += t(cx + r / 2, cy + 14, "r", { size: 15, b: true }) + t(...pol(cx, cy, r + 16, a / 2), "r", { size: 15, b: true, c: PEN });
  const m = pol(cx, cy, r / 2, a); s += t(m[0] - 12, m[1] - 2, "r", { size: 15, b: true });
  s += dot(cx, cy, { r: 2.5 });
  return svg(240, 270, s, "A circle of radius r. The arc between two radii has length r, so the angle between them is 1 radian.", 240);
})();
// Sector with r, θ labelled, arc and area named.
const secRT = sectorFig({ ang: 70, r: 110, rLab: "r", aLab: "θ", arcLab: "l" }, "A sector with radius r and angle θ radians. Its arc length is l.");
const secEx = sectorFig({ ang: 1.2 * D2, r: 110, rLab: "8 cm", aLab: "1.2", arcLab: "arc" }, "A sector with radius 8 cm and angle 1.2 radians.");
// Segment: chord AB cuts a minor segment off a circle centre O.
const segFig = (() => {
  const cx = 130, cy = 125, r = 105, a1 = 90 - 50, a2 = 90 + 50;
  const A = pol(cx, cy, r, a1), B = pol(cx, cy, r, a2);
  let s = path(`M${A[0]},${A[1]} A${r},${r} 0 0 0 ${B[0]},${B[1]} Z`, { fill: "rgba(29,78,216,0.22)", c: "none", w: 0 });
  s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${INK}" stroke-width="1.6"/>`;
  s += ln(cx, cy, ...A) + ln(cx, cy, ...B) + ln(...A, ...B, { c: PEN, w: 2.4 });
  s += arc(cx, cy, 24, a1, a2, { w: 1.5 }) + t(cx, cy - 38, "θ", { size: 15 });
  s += t(A[0] + 12, A[1] - 4, "A", { b: true }) + t(B[0] - 12, B[1] - 4, "B", { b: true }) + t(cx, cy + 16, "O", { b: true });
  s += t(cx, cy - r + 24, "segment", { size: 13, c: PEN, b: true });
  const m = pol(cx, cy, r * 0.55, a1); s += t(m[0] + 12, m[1] + 4, "r", { size: 14 });
  return svg(260, 245, s, "A circle with centre O. Radii OA and OB make angle θ. The chord AB cuts off the shaded minor segment.", 260);
})();
// Problem: segment with r = 6 and θ = 2π/3.
const segEx = (() => {
  const cx = 130, cy = 150, r = 100, a1 = 90 - 60, a2 = 90 + 60;
  const A = pol(cx, cy, r, a1), B = pol(cx, cy, r, a2);
  let s = path(`M${A[0]},${A[1]} A${r},${r} 0 0 0 ${B[0]},${B[1]} Z`, { fill: "rgba(29,78,216,0.22)", c: "none", w: 0 });
  s += arc(cx, cy, r, a1, a2, { w: 2 }) + ln(cx, cy, ...A) + ln(cx, cy, ...B) + ln(...A, ...B, { w: 2 });
  s += arc(cx, cy, 22, a1, a2, { w: 1.5 }) + t(cx, cy - 36, "2π/3", { size: 13 });
  s += t(A[0] + 12, A[1], "A", { b: true }) + t(B[0] - 12, B[1], "B", { b: true }) + t(cx, cy + 16, "O", { b: true });
  const m = pol(cx, cy, r * 0.55, a1); s += t(m[0] + 18, m[1] + 6, "6 cm", { size: 13 });
  return svg(260, 175, s, "Sector OAB with radius 6 cm and angle 2π/3 radians. The segment between chord AB and the arc is shaded.", 260);
})();

chapter("p1", { n: 7, title: "Radians", secs: [
{ id: "7.1", title: "Radian measure", keys: "radians degrees convert pi", notes: [
  { p: "Angles can be measured in **radians** as well as degrees." },
  { svg: oneRad, cap: "When the arc is as long as the radius, the angle is 1 radian." },
  { p: "The whole circumference is ~2πr~, so a full turn is ~2π~ radians." },
  { key: ["~2π~ radians ~= 360°~, so ~π~ radians ~= 180°~", "1 radian ~= {180°/π} ≈ 57.3°~"] },
  { table: { head: ["Degrees", "30°", "45°", "60°", "90°", "180°", "270°", "360°"], rows: [["Radians", "~{π/6}~", "~{π/4}~", "~{π/3}~", "~{π/2}~", "~π~", "~{3π/2}~", "~2π~"]] } },
  { h: "Converting" },
  { list: ["Degrees to radians: multiply by ~{π/180}~.", "Radians to degrees: multiply by ~{180/π}~."] },
  { ex: { q: "Convert 150° to radians, as an exact multiple of ~π~.", w: ["~150 × {π/180} = {150π/180}~", "= **{5π/6}**"] } },
  { ex: { q: "Convert ~{7π/4}~ radians to degrees.", w: ["~{7π/4} × {180/π} = {7 × 180/4}~", "= **315°**"] } },
  { p: "In radians the trig graphs look the same: ~y = sin x~ crosses the ~x~-axis at ~0, π, 2π, …~ and its period is ~2π~." },
  { tip: "Put your calculator in **radian mode** (R or RAD) for any question with radians. Angles written without a degree sign are in radians." }
] },

{ id: "7.2", title: "Arc length", keys: "arc length radians r theta perimeter sector", notes: [
  { svg: secRT },
  { key: "Arc length ~l = rθ~, where ~θ~ is in **radians**" },
  { p: "This comes from ~l = {θ/2π} × 2πr = rθ~. It is much simpler than the degrees formula." },
  { ex: { q: "Find the arc length and the perimeter of a sector with radius 8 cm and angle 1.2 radians.", svg: secEx, w: ["~l = 8 × 1.2 =~ **9.6 cm**", "Perimeter ~= 8 + 8 + 9.6 =~ **25.6 cm**"] } },
  { ex: { q: "A sector has radius 5 cm and perimeter 16 cm. Find the angle ~θ~.", w: ["~5 + 5 + 5θ = 16~", "~5θ = 6~", "**θ = 1.2** radians"] } },
  { ex: { q: "An arc of length 12 cm subtends an angle of ~{2π/3}~ at the centre. Find the exact radius.", w: ["~r × {2π/3} = 12~", "~r = {36/2π}~", "**r = {18/π} cm**"] } },
  { tip: "The perimeter of a sector is **two radii plus the arc**. Don't forget the straight edges." }
] },

{ id: "7.3", title: "Areas of sectors and segments", keys: "area of sector segment radians", notes: [
  { key: ["Area of a sector ~A = {1/2}r²θ~", "Area of a segment ~A = {1/2}r²(θ − sin θ)~"] },
  { p: "~θ~ must be in **radians**. The sector formula comes from ~{θ/2π} × πr²~." },
  { ex: { q: "Find the area of a sector with radius 8 cm and angle 1.2 radians.", w: ["~A = {1/2} × 8² × 1.2~", "= **38.4 cm²**"] } },
  { h: "Segments" },
  { svg: segFig, cap: "A **segment** is the region between a chord and an arc." },
  { p: "Segment = sector ~OAB~ − triangle ~OAB~ ~= {1/2}r²θ − {1/2}r² sin θ~." },
  { ex: { q: "Find the exact area of the shaded segment.", svg: segEx, w: ["Sector: ~{1/2} × 36 × {2π/3} = 12π~", "Triangle: ~{1/2} × 36 × sin{2π/3} = 18 × {√3/2} = 9√3~", "Segment ~=~ **12π − 9√3 cm²**"] } },
  { h: "Solving problems" },
  { ex: { q: "A sector has area 30 cm² and arc length 12 cm. Find the radius and the angle.", w: ["~{1/2}r²θ = 30~ and ~rθ = 12~", "~{1/2}r(rθ) = 30~, so ~{1/2}r × 12 = 30~", "**r = 5 cm**, then ~5θ = 12~ gives **θ = 2.4** radians"] } },
  { tip: "The **major** sector uses the reflex angle ~2π − θ~. Read the question carefully to see which part is shaded." }
] }
] });
})();
