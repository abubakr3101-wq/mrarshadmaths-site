// Year 7 Summer: Finding unknown angles. Style guide: docs/worksheet-style.md
// Built to match the Sparx learning points for each code, in order.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { shp, side, rays, angArc } = window.Y7D;
// Lines from one point. rs: ray angles; arcs: [[from, to, label, r]] anticlockwise.
const L = (rs, arcs, label) => rays({ rays: rs, arcs, len: 115 }, label);
// A straight line (rays at 0 and 180) with extra rays between.
const line = (mids, labs, label) => { const rs = [0, ...mids, 180], arcs = []; for (let i = 0; i < rs.length - 1; i++) arcs.push([rs[i], rs[i + 1], labs[i], 30 + (i % 2) * 8]); return L(rs, arcs, label || "Angles on a straight line."); };
// Angles around a point: rays at rs (going round), labels for each gap.
const point = (rs, labs, label) => { const arcs = rs.map((r, i) => [r, i + 1 < rs.length ? rs[i + 1] : rs[0] + 360, labs[i], 28 + (i % 2) * 8]); return L(rs, arcs, label || "Angles around a point."); };
// Two straight lines crossing: one at 0/180, the other at th/th+180. labs for the four angles going round from 0.
const cross = (th, labs, label) => { const rs = [0, th, 180, 180 + th], arcs = []; rs.forEach((r, i) => { if (labs[i]) arcs.push([r, i < 3 ? rs[i + 1] : 360, labs[i], 30]); }); return L(rs, arcs, label || "Two straight lines crossing."); };
// Triangle with base angles a, b on base L (grid units, y down).
const tri = (a, b, L0 = 6) => { const ta = Math.tan(a * Math.PI / 180), tb = Math.tan(b * Math.PI / 180), x = L0 * tb / (ta + tb); return [[0, 0], [L0, 0], [x, -x * ta]]; };
// Right-angled triangle: right angle at the first corner, angle b at the second.
const rtri = (b, L0 = 6) => [[0, 0], [L0, 0], [0, -L0 * Math.tan(b * Math.PI / 180)]];
const T = (pts, angs, label, o = {}) => shp({ pts, angs, ...o }, label || "A triangle.");
const iso = (apex, labs, label) => { const b = (180 - apex) / 2; return T(tri(b, b), [[0, labs[0], 24], [1, labs[1], 24], [2, labs[2], 20]], label || "An isosceles triangle. The two sloping sides are equal.", { ticks: [[1, 1], [2, 1]] }); };

// ---------- M818 Angles on a line and around a point ----------
NOTES.M818 = {
  notes: [
    { h: "Two angle facts" },
    { key: ["Angles on a straight line add up to 180°", "Angles around a point add up to 360°"] },
    { h: "Angles on a straight line" },
    { ex: { q: "Work out the size of angle t.", svg: line([148], ["148°", "t"]), w: ["180 − 148", "t = **32°**"] } },
    { ex: { q: "Work out the value of x.", svg: line([61, 128], ["61°", "x", "52°"]), w: ["61 + 52 = 113", "180 − 113", "x = **67°**"] } },
    { ex: { q: "Work out the size of angle f.", svg: line([49, 90], ["f", "41°", ""]), w: ["The square shows a right angle, 90°", "90 + 41 = 131", "180 − 131", "f = **49°**"] } },
    { h: "Angles around a point" },
    { ex: { q: "Work out the size of angle x.", svg: point([0, 108], ["x", "252°"]), w: ["360 − 252", "x = **108°**"] } },
    { ex: { q: "Work out the size of angle c.", svg: point([0, 140, 235], ["140°", "95°", "c"]), w: ["140 + 95 = 235", "360 − 235", "c = **125°**"] } },
    { tip: "Add the angles you know first, then subtract the total from 180° or 360°." }
  ],
  sheet: {
    title: "Angles on a Line and Around a Point",
    toolkit: ["Angles on a straight line add up to 180°", "Angles around a point add up to 360°", "A small square means 90°"],
    sections: [
      { name: "Section A – Fluency", note: "Work out the size of each angle marked with a letter.", cols: 2, qs: [
        { q: "", svg: line([125], ["125°", "a"]), a: "a = 55°", w: ["180 − 125"] },
        { q: "", svg: line([142], ["b", "38°"]), a: "b = 142°", w: ["180 − 38"] },
        { q: "", svg: line([72, 131], ["72°", "c", "49°"]), a: "c = 59°", w: ["72 + 49 = 121", "180 − 121"] },
        { q: "", svg: line([90, 154], ["", "d", "26°"]), a: "d = 64°", w: ["90 + 26 = 116", "180 − 116"] },
        { q: "", svg: point([0, 130], ["e", "230°"]), a: "e = 130°", w: ["360 − 230"] },
        { q: "", svg: point([0, 150, 285], ["150°", "135°", "f"]), a: "f = 75°", w: ["150 + 135 = 285", "360 − 285"] }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Where", "Angles you know", "Missing angle"], rows: [
        { cells: ["Straight line", "35°", null], ans: [null, null, "145°"] },
        { cells: ["Straight line", "118°", null], ans: [null, null, "62°"] },
        { cells: ["Straight line", "40° and 75°", null], ans: [null, null, "65°"] },
        { cells: ["Straight line", "90° and 18°", null], ans: [null, null, "72°"] },
        { cells: ["Around a point", "100° and 145°", null], ans: [null, null, "115°"] },
        { cells: ["Around a point", "90°, 90° and 125°", null], ans: [null, null, "55°"] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "Four angles around a point are 85°, 95°, 110° and x. Work out x.", a: "x = 70°", w: ["85 + 95 + 110 = 290", "360 − 290"] },
        { q: "Three equal angles fit together on a straight line. How big is each angle?", a: "60°", w: ["180 ÷ 3"] },
        { q: "A pizza is cut into 8 equal slices from the centre. What is the angle at the centre of each slice?", a: "45°", w: ["360 ÷ 8"] },
        { q: "Work out the size of angle y. The two angles marked y are equal.", svg: point([0, 90, 225], ["", "y", "y"]), a: "y = 135°", w: ["360 − 90 = 270", "270 ÷ 2"] }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Angles a and b lie together on a straight line. Angle a is 40° bigger than angle b. Work out both angles.", a: "a = 110°, b = 70°", w: ["180 − 40 = 140", "b = 140 ÷ 2 = 70", "a = 70 + 40"] },
        { q: "Work out the value of x.", svg: line([30, 90], ["x", "2x", "3x"]), a: "x = 30°", w: ["x + 2x + 3x = 6x", "6x = 180", "x = 180 ÷ 6"] },
        { q: "Two angles next to each other are 87° and 92°. Do the outside arms make a straight line? Explain.", a: "No", w: ["87 + 92 = 179°, not 180°"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out angle x.", svg: line([135], ["135°", "x"]), lines: ["x = 360 − 135 = 225°"], a: "x = 45°", w: ["The angles are on a straight line, so they add to 180°, not 360°", "180 − 135"] },
        { q: "Work out angle x.", svg: line([90, 125], ["", "35°", "x"]), lines: ["x = 180 − 35 = 145°"], a: "x = 55°", w: ["The right angle was left out", "90 + 35 = 125", "180 − 125"] }
      ] }
    ],
    ext: { qs: [
      { q: "Five equal angles fit together around a point. How big is each one?", a: "72°", w: ["360 ÷ 5"] },
      { q: "Angles around a point are x, x + 20°, x + 40° and 90°. Work out x.", a: "x = 70°", w: ["3x + 150 = 360", "3x = 210", "x = 70"] },
      { q: "A bike wheel has 9 equally spaced spokes. What is the angle between two spokes next to each other?", a: "40°", w: ["360 ÷ 9"] },
      { q: "One straight line goes through the point. Work out angles b and d.", svg: L([0, 50, 180, 250], [[0, 50, "50°", 30], [50, 180, "b", 38], [180, 250, "70°", 30], [250, 360, "d", 38]], "A straight line with two more lines from a point on it. Angles 50°, b, 70° and d go round the point."), a: "b = 130°, d = 110°", w: ["b: 180 − 50", "70 + d = 180, so d = 110"] }
    ] }
  }
};

// ---------- M163 Vertically opposite angles ----------
const THREE = (labs, label) => point([0, 50, 120, 180, 230, 300], labs, label || "Three straight lines meeting at one point, making six angles.");
NOTES.M163 = {
  notes: [
    { h: "Vertically opposite angles" },
    { p: "When two straight lines cross, the angles opposite each other are equal. They are called **vertically opposite angles**." },
    { ex: { q: "Name the pairs of vertically opposite angles.", svg: cross(40, ["a", "b", "c", "d"]), w: ["**a and c**", "**b and d**"] } },
    { ex: { q: "Three straight lines meet at a point. Which angle is vertically opposite angle a?", svg: THREE(["a", "b", "c", "d", "e", "f"]), w: ["Follow both arms of a through the point", "**d**"] } },
    { h: "Using angle facts together" },
    { ex: { q: "Find the sizes of angles j and k.", svg: cross(96, ["96°", "k", "j", ""]), w: ["j is vertically opposite 96°, so j = **96°**", "k is on a straight line with 96°: 180 − 96", "k = **84°**"] } },
    { ex: { q: "Find the sizes of angles d, e and f.", svg: cross(45, ["45°", "d", "e", "f"]), w: ["d = 180 − 45 = **135°**", "e is opposite 45°, so e = **45°**", "f is opposite d, so f = **135°**"] } },
    { ex: { q: "Three straight lines meet at a point. Work out angle x.", svg: L([0, 30, 72, 180, 210, 252], [[0, 30, "30°", 40], [30, 72, "42°", 30], [180, 252, "x", 30]], "Three straight lines meeting at a point. Angles 30° and 42° sit next to each other. Angle x is opposite both of them."), w: ["30° and 42° together are opposite x", "30 + 42", "x = **72°**"] } },
    { tip: "Opposite angles are equal. Angles next to each other on a line add to 180°." }
  ],
  sheet: {
    title: "Vertically Opposite Angles",
    toolkit: ["Vertically opposite angles are equal", "Angles on a straight line add up to 180°", "Angles around a point add up to 360°"],
    sections: [
      { name: "Section A – Fluency", note: "Two straight lines cross. Work out each angle marked with a letter.", cols: 2, qs: [
        { q: "", svg: cross(50, ["50°", "", "a", ""]), a: "a = 50°", w: ["Vertically opposite"] },
        { q: "", svg: cross(128, ["128°", "", "b", ""]), a: "b = 128°", w: ["Vertically opposite"] },
        { q: "", svg: cross(64, ["64°", "c", "", ""]), a: "c = 116°", w: ["180 − 64"] },
        { q: "", svg: cross(145, ["145°", "", "", "d"]), a: "d = 35°", w: ["180 − 145"] },
        { q: "", svg: cross(70, ["70°", "q", "p", ""]), a: "p = 70°, q = 110°" },
        { q: "", svg: cross(38, ["38°", "s", "r", ""]), a: "r = 38°, s = 142°", w: ["r is opposite 38°", "s = 180 − 38"] }
      ] },
      { name: "Section B – Complete the table", note: "Two straight lines cross.", table: { head: ["One angle", "Angle opposite it", "Angle next to it"], rows: [
        { cells: ["40°", null, null], ans: [null, "40°", "140°"] },
        { cells: ["115°", null, null], ans: [null, "115°", "65°"] },
        { cells: ["90°", null, null], ans: [null, "90°", "90°"] },
        { cells: [null, "25°", null], ans: ["25°", null, "155°"] },
        { cells: [null, null, "100°"], ans: ["80°", "80°", null] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "Three straight lines meet at a point. Write down all the pairs of vertically opposite angles.", svg: THREE(["a", "b", "c", "d", "e", "f"]), a: "a and d, b and e, c and f" },
        { q: "Find the sizes of angles g, h and i.", svg: cross(55, ["55°", "g", "h", "i"]), a: "g = 125°, h = 55°, i = 125°", w: ["g = 180 − 55", "h is opposite 55°", "i is opposite g"] },
        { q: "Three straight lines meet at a point. Work out angle x.", svg: L([0, 35, 75, 180, 215, 255], [[0, 35, "35°", 40], [35, 75, "40°", 30], [180, 255, "x", 30]], "Three straight lines meeting at a point. Angles 35° and 40° sit next to each other. Angle x is opposite both."), a: "x = 75°", w: ["x is opposite 35° and 40° together", "35 + 40"] }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Three straight lines meet at a point. Angle a = 60° and angle b = 50°. Work out angles c, d, e and f.", svg: point([0, 60, 110, 180, 240, 290], ["a", "b", "c", "d", "e", "f"], "Three straight lines meeting at a point, making angles a to f going round."), a: "c = 70°, d = 60°, e = 50°, f = 70°", w: ["a + b + c = 180, so c = 180 − 110", "d, e and f are opposite a, b and c"] },
        { q: "Two straight lines cross. One angle is 4 times the size of the angle next to it. Work out all four angles.", a: "36°, 144°, 36°, 144°", w: ["x + 4x = 180", "5x = 180, x = 36"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Work out angle y.", svg: cross(70, ["70°", "y", "", ""]), lines: ["y = 70° because vertically opposite angles are equal"], a: "y = 110°", w: ["y is next to 70° on a straight line, not opposite it", "180 − 70"] },
        { q: "Name an angle that is vertically opposite angle a.", svg: THREE(["a", "b", "c", "d", "e", "f"]), lines: ["b, because a and b meet at the point"], a: "d", w: ["a and b are next to each other. The opposite angle shares no arm with a"] }
      ] }
    ],
    ext: { qs: [
      { q: "Two straight lines cross. Two vertically opposite angles add up to 100°. Work out all four angles.", a: "50°, 130°, 50°, 130°", w: ["100 ÷ 2 = 50", "180 − 50 = 130"] },
      { q: "Two straight lines cross. Two vertically opposite angles are x + 20° and 3x − 40°. Work out x and the size of the angles.", a: "x = 30, each angle is 50°", w: ["x + 20 = 3x − 40", "60 = 2x"] },
      { q: "Three straight lines meet at a point. Two angles next to each other are 40° and 75°. Work out the other four angles.", a: "65°, 40°, 75°, 65°", w: ["180 − 40 − 75 = 65", "The other three are opposite these"] },
      { q: "Explain why vertically opposite angles are always equal.", a: "Each one adds to the same angle to make 180°", w: ["a + b = 180 and c + b = 180, so a = c"] }
    ] }
  }
};

// ---------- M351 Angles in triangles ----------
const ext = (pts, lab) => (S, u) => { const B = S(pts[1]), A = S(pts[0]), C = S(pts[2]), E = [B[0] + 2 * u, B[1]]; return `<line x1="${B[0]}" y1="${B[1]}" x2="${E[0]}" y2="${E[1]}" stroke="#17223b" stroke-width="2"/>` + angArc(B, C, E, lab, 26); };
const EXT = tri(50, 55);
NOTES.M351 = {
  notes: [
    { h: "Angles in a triangle" },
    { key: ["The three angles in a triangle add up to 180°"] },
    { ex: { q: "Work out angle x.", svg: T(tri(65, 61), [[0, "65°", 24], [1, "61°", 24], [2, "x", 20]]), w: ["65 + 61 = 126", "180 − 126", "x = **54°**"] } },
    { ex: { q: "Work out angle c.", svg: T(rtri(40), [[1, "40°", 26], [2, "c", 20]], "A right-angled triangle.", { ra: [0] }), w: ["The right angle is 90°", "90 + 40 = 130", "180 − 130", "c = **50°**"] } },
    { h: "Isosceles triangles" },
    { p: "An isosceles triangle has two equal sides (marked with dashes). The two **base angles** are equal. The other angle is the **apex** angle." },
    { ex: { q: "The apex angle is 44°. Work out each base angle.", svg: iso(44, ["b", "b", "44°"]), w: ["180 − 44 = 136", "136 ÷ 2", "Each base angle is **68°**"] } },
    { ex: { q: "Each base angle is 37°. Work out the apex angle.", svg: iso(106, ["37°", "37°", "a"]), w: ["37 + 37 = 74", "180 − 74", "a = **106°**"] } },
    { h: "Using more than one fact" },
    { ex: { q: "Work out angles q and r.", svg: T(EXT, [[0, "50°", 24], [1, "q", 22], [2, "r", 20]], "A triangle with its base extended past the right corner. The outside angle there is 125°.", { extra: ext(EXT, "125°"), pad: 56 }), w: ["q is on a straight line with 125°: q = 180 − 125 = **55°**", "r = 180 − 50 − 55 = **75°**"] } },
    { tip: "Look for the right-angle square and the equal-side dashes. They give you extra facts." }
  ],
  sheet: {
    title: "Angles in Triangles",
    toolkit: ["Angles in a triangle add up to 180°", "Isosceles: the two base angles are equal", "Angles on a straight line add up to 180°"],
    sections: [
      { name: "Section A – Fluency", note: "Work out the angle marked x.", cols: 2, qs: [
        { q: "", svg: T(tri(50, 60), [[0, "50°", 24], [1, "60°", 24], [2, "x", 20]]), a: "x = 70°", w: ["180 − 50 − 60"] },
        { q: "", svg: T(tri(35, 40), [[0, "35°", 26], [1, "40°", 26], [2, "x", 20]]), a: "x = 105°", w: ["180 − 35 − 40"] },
        { q: "", svg: T(rtri(28), [[1, "28°", 28], [2, "x", 20]], "A right-angled triangle.", { ra: [0] }), a: "x = 62°", w: ["180 − 90 − 28"] },
        { q: "", svg: T(tri(47, 71), [[0, "47°", 24], [1, "71°", 24], [2, "x", 20]]), a: "x = 62°", w: ["180 − 47 − 71"] },
        { q: "", svg: T(rtri(55, 4), [[1, "55°", 22], [2, "x", 22]], "A right-angled triangle.", { ra: [0] }), a: "x = 35°", w: ["180 − 90 − 55"] },
        { q: "", svg: T(tri(25, 30), [[0, "25°", 30], [1, "30°", 30], [2, "x", 18]]), a: "x = 125°", w: ["180 − 25 − 30"] }
      ] },
      { name: "Section B – Complete the table", note: "Each row gives the angles of one triangle.", table: { head: ["Angle 1", "Angle 2", "Angle 3"], rows: [
        { cells: ["40°", "80°", null], ans: [null, null, "60°"] },
        { cells: ["90°", "33°", null], ans: [null, null, "57°"] },
        { cells: ["112°", "29°", null], ans: [null, null, "39°"] },
        { cells: [null, "45°", "45°"], ans: ["90°", null, null] },
        { cells: ["60°", "60°", null], ans: [null, null, "60°"] }
      ] } },
      { name: "Section C – Isosceles triangles", note: "Work out the angles marked with letters.", cols: 2, qs: [
        { q: "", svg: iso(40, ["a", "a", "40°"]), a: "a = 70°", w: ["180 − 40 = 140", "140 ÷ 2"] },
        { q: "", svg: iso(100, ["b", "b", "100°"]), a: "b = 40°", w: ["180 − 100 = 80", "80 ÷ 2"] },
        { q: "", svg: iso(76, ["52°", "52°", "c"]), a: "c = 76°", w: ["52 + 52 = 104", "180 − 104"] },
        { q: "", svg: iso(30, ["75°", "d", "e"]), a: "d = 75°, e = 30°", w: ["Base angles are equal", "180 − 150"] }
      ] },
      { name: "Section D – Problem solving", qs: [
        { q: "Work out angles q and r.", svg: T(tri(65, 45), [[0, "65°", 24], [1, "q", 22], [2, "r", 20]], "A triangle with its base extended past the right corner. The outside angle there is 135°.", { extra: ext(tri(65, 45), "135°"), pad: 56 }), a: "q = 45°, r = 70°", w: ["q = 180 − 135", "r = 180 − 65 − 45"] },
        { q: "What is the size of each angle in an equilateral triangle?", a: "60°", w: ["All three angles are equal", "180 ÷ 3"] },
        { q: "A right-angled triangle is also isosceles. Work out its other two angles.", a: "45° and 45°", w: ["180 − 90 = 90", "90 ÷ 2"] },
        { q: "The angles of a triangle are x, 2x and 3x. Work out each angle.", a: "30°, 60°, 90°", w: ["6x = 180", "x = 30"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "An isosceles triangle has an apex angle of 50°. Work out a base angle.", lines: ["Base angle = 180 − 50 = 130°"], a: "65°", w: ["The 130° is shared between two equal base angles", "130 ÷ 2"] },
        { q: "A triangle has angles of 90°, 40° and x. Work out x.", lines: ["x = 180 − 90 + 40 = 130°"], a: "x = 50°", w: ["Both angles must be taken away", "180 − 90 − 40"] }
      ] }
    ],
    ext: { qs: [
      { q: "Can a triangle have angles of 95°, 45° and 50°? Explain.", a: "No", w: ["95 + 45 + 50 = 190°, not 180°"] },
      { q: "An isosceles triangle has one angle of 70°. Find the two possible sets of angles.", a: "70°, 70°, 40° or 70°, 55°, 55°", w: ["70° is a base angle: 180 − 140 = 40", "70° is the apex: 110 ÷ 2 = 55"] },
      { q: "The angles of a triangle are x, x + 10° and x + 20°. Work out each angle.", a: "50°, 60°, 70°", w: ["3x + 30 = 180", "x = 50"] },
      { q: "In triangle ABC, the base AB is extended past B. The outside angle at B is 110°. Angle A is 40°. Work out angle C.", a: "70°", w: ["Angle B = 180 − 110 = 70", "C = 180 − 40 − 70"] }
    ] }
  }
};

// ---------- Your turn and Fill in the gaps ----------
const DG = { u: "°" };
NOTES.M818.t = [
  ["Work out the size of angle p.", 57, "Angles on a straight line add up to 180°.", ["180 − 123", "p = 57°"], { svg: line([123], ["123°", "p"]), pre: "p =", ...DG }],
  ["Work out the value of y.", 76, "Add the angles you know, then subtract from 180°.", ["48 + 56 = 104", "180 − 104", "y = 76°"], { svg: line([48, 124], ["48°", "y", "56°"]), pre: "y =", ...DG }],
  ["Work out the size of angle g.", 63, "The square is a right angle: 90°.", ["90 + 27 = 117", "180 − 117", "g = 63°"], { svg: line([63, 90], ["g", "27°", ""]), pre: "g =", ...DG }],
  ["Work out the size of angle w.", 145, "Angles around a point add up to 360°.", ["360 − 215", "w = 145°"], { svg: point([90, 235], ["w", "215°"]), pre: "w =", ...DG }],
  ["Work out the size of angle d.", 105, "Add the two angles you know, then subtract from 360°.", ["130 + 125 = 255", "360 − 255", "d = 105°"], { svg: point([0, 130, 255], ["130°", "125°", "d"]), pre: "d =", ...DG }]
];
NOTES.M818.g = [["Angles on a straight line add up to [?180]°.", "Angles around a point add up to [?360]°.", "A right angle is [?90]°."], ["90", "180", "360"]];
NOTES.M163.t = [
  ["Which angle is vertically opposite angle q?", { pick: ["p", "r", "s"], i: 2 }, "Vertically opposite angles are across the crossing point from each other.", ["q and s are vertically opposite"], { svg: cross(55, ["p", "q", "r", "s"]) }],
  ["Three straight lines meet at a point. Which angle is vertically opposite angle b?", { pick: ["c", "d", "e", "f"], i: 2 }, "Follow both arms of b through the point.", ["Opposite b is e"], { svg: THREE(["a", "b", "c", "d", "e", "f"]) }],
  ["Find the sizes of angles m and n.", [["m", 112, { unit: "°" }], ["n", 68, { unit: "°" }]], "m is opposite 112°. n is on a straight line with 112°.", ["m is vertically opposite 112°: **m = 112°**", "n = 180 − 112 = **68°**"], { svg: cross(112, ["112°", "n", "m", ""]) }],
  ["Find the sizes of angles a, b and c.", [["a", 142, { unit: "°" }], ["b", 38, { unit: "°" }], ["c", 142, { unit: "°" }]], "a is on a straight line with 38°.", ["a = 180 − 38 = **142°**", "b is opposite 38°: **38°**", "c is opposite a: **142°**"], { svg: cross(38, ["38°", "a", "b", "c"]) }],
  ["Three straight lines meet at a point. Work out angle x.", 85, "The two angles next to each other are opposite x together.", ["35 + 50", "x = 85°"], { svg: L([0, 35, 85, 180, 215, 265], [[0, 35, "35°", 40], [35, 85, "50°", 30], [180, 265, "x", 30]], "Three straight lines meeting at a point. Angles 35° and 50° sit next to each other. Angle x is opposite both of them."), pre: "x =", ...DG }]
];
NOTES.M163.g = [["Vertically opposite angles are [?equal].", "If one angle where two lines cross is 70°, the angle next to it is [?110]°."], ["equal", "110", "70"]];
NOTES.M351.t = [
  ["Work out angle x.", 63, "Angles in a triangle add up to 180°.", ["58 + 59 = 117", "180 − 117", "x = 63°"], { svg: T(tri(58, 59), [[0, "58°", 24], [1, "59°", 24], [2, "x", 20]]), pre: "x =", ...DG }],
  ["Work out angle d.", 55, "The right angle is 90°.", ["90 + 35 = 125", "180 − 125", "d = 55°"], { svg: T(rtri(35), [[1, "35°", 26], [2, "d", 20]], "A right-angled triangle.", { ra: [0] }), pre: "d =", ...DG }],
  ["The apex angle of an isosceles triangle is 50°. Work out each base angle.", 65, "Take 50 from 180, then halve.", ["180 − 50 = 130", "130 ÷ 2 = 65°"], { svg: iso(50, ["b", "b", "50°"]), ...DG }],
  ["Each base angle of an isosceles triangle is 41°. Work out the apex angle.", 98, "Add the two base angles, then take from 180°.", ["41 + 41 = 82", "180 − 82 = 98°"], { svg: iso(98, ["41°", "41°", "a"]), pre: "a =", ...DG }],
  ["Work out angles q and r.", [["q", 50, { unit: "°" }], ["r", 75, { unit: "°" }]], "q is on a straight line with 130°.", ["q = 180 − 130 = **50°**", "r = 180 − 55 − 50 = **75°**"], { svg: T(tri(55, 50), [[0, "55°", 24], [1, "q", 22], [2, "r", 20]], "A triangle with its base extended past the right corner. The outside angle there is 130°.", { extra: ext(tri(55, 50), "130°"), pad: 56 }) }]
];
NOTES.M351.g = [["Angles in a triangle add up to [?180]°.", "An isosceles triangle has two equal [?angles|sides]."], ["180", "360", "angles"]];
})();
