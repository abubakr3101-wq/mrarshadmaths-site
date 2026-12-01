// Year 7 Summer: end of topic tests. Each test covers every Sparx learning point for every code in the lesson,
// with our own numbers, then a Stretch and challenge box built from the Sparx "deepen" ideas.
// Shapes are drawn to match their labels. Style guide: docs/worksheet-style.md
window.TESTS = window.TESTS || {};
(() => {
const TESTS = window.TESTS;
const { shp, side, rays, protractor, big } = window.Y7D;
const { spinner, tbl } = window.D;
const { tab, bars, backBars, picto } = window.Y7C;
const { scale } = window.Y7P;
const intro = "Answer every question. Show your working. The marks for each question are in brackets.";
const ansNote = "Marks are in brackets. Check each question you got wrong against the worksheet for that topic.";
const S = (title, sections, ext) => ({ title: title + " – End of Topic Test", intro, ansNote, sections, ext: { name: "Stretch and challenge", prefix: "S", qs: ext } });
// Count how often each value appears in a list.
const count = (list, v) => list.filter(x => x === v).length;
// A long data list shown as two rows of well-spaced values.
const half = L => { const h = Math.ceil(L.length / 2); return [L.slice(0, h).join("   "), L.slice(h).join("   ")]; };

// ---------- Angles: M502, M541, M780, M331 ----------
const A = (deg, r0 = 0, lab = "", label) => rays({ rays: [r0, r0 + deg], arcs: [[r0, r0 + deg, lab]] }, label || `An angle${lab ? " labelled " + lab : ""}.`);
const M = (deg, r0 = 0) => rays({ rays: [r0, r0 + deg], arcs: [[r0, r0 + deg, "", 24]], len: 120 }, "An angle to measure. It is drawn accurately.");
const base = (p, full) => rays({ rays: [0], len: 120, ctr: p, ctrd: [-6, 22], crop: full ? "full" : "upper" }, `A line with point ${p} marked at one end, with space around it to draw.`);
const P = (deg, left) => protractor({ deg, left }, `A protractor measuring an angle${left ? " from the left-hand zero line" : ""}.`);
const tri = (a, b, L = 6) => { const ta = Math.tan(a * Math.PI / 180), tb = Math.tan(b * Math.PI / 180), x = L * tb / (ta + tb); return [[0, 0], [L, 0], [x, -x * ta]]; };
const QUAD = [[0, 4], [2, 0], [6, 1], [6, 4]];
TESTS["y7-angles-y7"] = S("Angles", [
  { name: "Section A – Types of angles", qs: [
    { q: "How many degrees are there in", cols: 4, parts: ["a quarter turn?", "a half turn?", "a three-quarter turn?", "a full turn?"], m: 2, a: "(a) 90° (b) 180° (c) 270° (d) 360°" },
    { q: "Write the type of each angle: acute, right angle, obtuse or reflex.", svg: side([A(40), A(115, 20), A(90, 50), A(230)], ["a", "b", "c", "d"], "Four angles: a is less than a right angle, b is between a right angle and a straight line, c is a right angle, d is more than a straight line."), m: 4, a: "(a) acute (b) obtuse (c) right angle (d) reflex" },
    { q: "Write the type of each angle.", cols: 4, parts: ["72°", "156°", "305°", "90°"], m: 2, a: "(a) acute (b) obtuse (c) reflex (d) right angle" },
    { q: "Here is quadrilateral ABCD. What type of angle is", svg: shp({ pts: QUAD, vl: ["A", "B", "C", "D"], ra: [3] }, "Quadrilateral ABCD. A is bottom left, B is at the top, C is top right and D is bottom right with a right angle."), cols: 3, parts: ["angle DAB?", "angle ABC?", "angle CDA?"], m: 3, a: "(a) acute (b) obtuse (c) right angle", w: ["The middle letter tells you the corner"] }
  ] },
  { name: "Section B – Estimating angles", qs: [
    { q: "Estimate the size of each angle.", svg: side([A(30), A(140, 10), A(320)], ["a", "b", "c"], "Three angles: a is small and acute, b is obtuse, c is a large reflex angle."), m: 3, a: "(a) about 30° (b) about 140° (c) about 320°", w: ["Accept answers within 15° of these"] },
    { q: "Estimate the size of the obtuse angle x in this triangle.", svg: shp({ pts: tri(20, 30), angs: [[2, "x", 18]] }, "A wide triangle with an obtuse angle x at the top."), m: 1, a: "About 130°", w: ["Accept 115° to 145°"] },
    { q: "Estimate the sizes of angles p and q in this shape.", svg: shp({ pts: [[0, 0], [6, 0], [6, 3], [3, 1.5], [0, 3]], angs: [[2, "p", 22], [3, "q", 20]] }, "A five-sided shape with a dent in the bottom edge. Angle p is at the bottom right corner. Angle q is the reflex angle at the dent."), m: 2, a: "p ≈ 65°, q ≈ 235°", w: ["p is acute: about 65° (accept 50° to 80°)", "q is reflex: about 235° (accept 215° to 255°)"] }
  ] },
  { name: "Section C – Reading a protractor", qs: [
    { q: "Write down the size of this angle.", svg: P(40), m: 1, a: "40°", w: ["It is acute, so use the scale that starts at 0 on the right"] },
    { q: "Write down the size of this angle.", svg: P(125, true), m: 1, a: "125°", w: ["It is obtuse, so use the scale that starts at 0 on the left"] },
    { q: "Spot the mistake. Leah measures this angle and writes:", svg: P(120), lines: ["The angle is 60°"], after: "Explain Leah's mistake, then write the correct answer.", m: 2, a: "120°", w: ["She read the wrong scale", "The angle is obtuse, so it must be more than 90°"] }
  ] },
  { name: "Section D – Measuring angles", note: "Use a protractor.", cols: 2, qs: [
    { q: "Use a protractor to measure this angle.", svg: M(65), m: 1, a: "65°", w: ["Accept 63° to 67°"] },
    { q: "Use a protractor to measure this angle.", svg: M(110, 20), m: 1, a: "110°", w: ["Accept 108° to 112°"] },
    { q: "Use a protractor to measure this reflex angle.", svg: M(250), m: 2, a: "250°", w: ["Measure the angle on the other side: 110°", "~360 − 110 = 250~", "Accept 248° to 252°"] }
  ] },
  { name: "Section E – Drawing angles", note: "Use a protractor and a ruler.", qs: [
    { q: "Draw an angle of 70° at point X.", svg: base("X"), m: 1, a: "An accurate 70° angle at X", asvg: A(70, 0, "70°") },
    { q: "Draw an angle of 135° at point Y.", svg: base("Y"), m: 1, a: "An accurate 135° angle at Y", asvg: A(135, 0, "135°") },
    { q: "Draw a reflex angle of 290° at point Z.", svg: base("Z", true), m: 2, a: "A reflex angle of 290° at Z", w: ["~360 − 290 = 70~", "Draw a 70° angle, then mark the reflex angle on the outside"], asvg: A(290, 0, "290°") }
  ] }
], [
  { q: "(a) What is the smaller angle between the hands of a clock at 4 o'clock? (b) What is the reflex angle between the hands?", m: 2, a: "(a) 120° (b) 240°", w: ["Each hour mark is ~360 ÷ 12 = 30°~", "(a) ~4 × 30 = 120~", "(b) ~360 − 120 = 240~"] },
  { q: "You only have a 180° protractor. Write down two different ways to find the size of this reflex angle.", svg: A(230), m: 2, a: "Measure the other angle (130°) and work out ~360 − 130 = 230°~. Or measure the 50° past the straight line and work out ~180 + 50 = 230°~." },
  { q: "Ali faces North and turns clockwise until he faces West. Sam faces North and turns anticlockwise until she faces West. How many degrees does each of them turn?", m: 2, a: "Ali 270°, Sam 90°" },
  { q: "Here are five angles: 25°, 95°, 155°, 170°, 265°. Which two make (a) a half turn? (b) a full turn?", m: 2, a: "(a) 25° and 155° (b) 95° and 265°" },
  { q: "Angle PQR is three times the size of angle XYZ. Angle XYZ is acute and angle PQR is reflex. Give a possible size for angle XYZ. Explain your answer.", m: 2, a: "Any angle between 60° and 90°, for example 70°", w: ["Reflex: ~3 × XYZ > 180~, so XYZ is more than 60°", "Acute: XYZ is less than 90°"] },
  { q: "Draw triangle ABC with AB = 7 cm, angle CAB = 50° and angle ABC = 60°. (a) Measure angle ACB. (b) Measure the length of AC.", m: 3, a: "(a) 70° (b) 6.5 cm", w: ["Draw AB 7 cm long. Draw 50° at A and 60° at B. The lines meet at C", "Accept 68° to 72°, and 6.3 cm to 6.7 cm"], asvg: shp({ pts: tri(50, 60, 7), vl: ["A", "B", "C"], angs: [[0, "50°", 26], [1, "60°", 26], [2, "70°", 22]], labs: ["7 cm", null, "6.5 cm"] }, "Triangle ABC with AB 7 cm, angle A 50°, angle B 60°, angle C 70° and AC about 6.5 cm.") }
]);

// ---------- Finding unknown angles: M818, M163, M351 ----------
const L = (rs, arcs, label) => rays({ rays: rs, arcs, len: 115 }, label);
const line = (mids, labs, label) => { const rs = [0, ...mids, 180], arcs = []; for (let i = 0; i < rs.length - 1; i++) arcs.push([rs[i], rs[i + 1], labs[i], 30 + (i % 2) * 8]); return L(rs, arcs, label || "Angles on a straight line."); };
const point = (rs, labs, label) => { const arcs = rs.map((r, i) => [r, i + 1 < rs.length ? rs[i + 1] : rs[0] + 360, labs[i], 28 + (i % 2) * 8]); return L(rs, arcs, label || "Angles around a point."); };
const cross = (th, labs, label) => { const rs = [0, th, 180, 180 + th], arcs = []; rs.forEach((r, i) => { if (labs[i]) arcs.push([r, i < 3 ? rs[i + 1] : 360, labs[i], 30]); }); return L(rs, arcs, label || "Two straight lines crossing."); };
const rtri = (b, L0 = 6) => [[0, 0], [L0, 0], [0, -L0 * Math.tan(b * Math.PI / 180)]];
const T = (pts, angs, label, o = {}) => shp({ pts, angs, ...o }, label || "A triangle.");
const iso = (apex, labs, label) => { const b = (180 - apex) / 2; return T(tri(b, b), [[0, labs[0], 24], [1, labs[1], 24], [2, labs[2], 20]], label || "An isosceles triangle. The two sloping sides are equal.", { ticks: [[1, 1], [2, 1]] }); };
TESTS["y7-unknown-angles-y7"] = S("Finding Unknown Angles", [
  { name: "Section A – Angles on a line and around a point", note: "Diagrams are not drawn accurately. Work out the size of each angle marked with a letter.", cols: 2, qs: [
    { q: "", svg: line([137], ["137°", "a"]), m: 1, a: "a = 43°", w: ["~180 − 137~"] },
    { q: "", svg: line([58, 121], ["58°", "b", "59°"]), m: 2, a: "b = 63°", w: ["~58 + 59 = 117~", "~180 − 117~"] },
    { q: "", svg: line([47, 90], ["c", "43°", ""]), m: 2, a: "c = 47°", w: ["The square shows 90°", "~180 − 90 − 43~"] },
    { q: "", svg: point([0, 115], ["d", "245°"]), m: 1, a: "d = 115°", w: ["~360 − 245~"] },
    { q: "", svg: point([0, 130, 230], ["130°", "100°", "e"]), m: 2, a: "e = 130°", w: ["~360 − 130 − 100~"] },
    { q: "", svg: point([0, 110, 195, 280], ["110°", "x", "x", "80°"]), m: 2, a: "x = 85°", w: ["~360 − 110 − 80 = 170~", "~170 ÷ 2~"] }
  ] },
  { name: "Section B – Vertically opposite angles", qs: [
    { q: "Two straight lines cross. Work out the sizes of angles f, g and h.", svg: cross(40, ["40°", "f", "g", "h"]), m: 3, a: "f = 140°, g = 40°, h = 140°", w: ["g is vertically opposite 40°", "~f = 180 − 40~, and h is vertically opposite f"] },
    { q: "Three straight lines meet at a point. Which angle is vertically opposite", svg: point([0, 50, 110, 180, 230, 290], ["a", "b", "c", "d", "e", "f"], "Three straight lines meeting at a point, making six angles a to f going round."), cols: 2, parts: ["angle a?", "angle c?"], m: 2, a: "(a) d (b) f" },
    { q: "Three straight lines meet at a point. Work out the size of angle x.", svg: L([0, 40, 105, 180, 220, 285], [[0, 40, "40°", 34], [105, 180, "x", 30], [220, 285, "65°", 34]], "Three straight lines meeting at a point. One angle is 40°, angle x is on the same straight line, and 65° is opposite the angle between them."), m: 2, a: "x = 75°", w: ["The angle between 40° and x is vertically opposite 65°", "~180 − 40 − 65 = 75~"] }
  ] },
  { name: "Section C – Angles in triangles", note: "Diagrams are not drawn accurately.", cols: 2, qs: [
    { q: "Work out angle m.", svg: T(tri(55, 70), [[0, "55°", 24], [1, "70°", 24], [2, "m", 20]]), m: 1, a: "m = 55°", w: ["~180 − 55 − 70~"] },
    { q: "Work out angle n.", svg: T(rtri(34), [[1, "34°", 26], [2, "n", 20]], "A right-angled triangle with angles 34° and n.", { ra: [0] }), m: 1, a: "n = 56°", w: ["~180 − 90 − 34~"] },
    { q: "Work out angle p.", svg: iso(40, ["70°", "", "p"]), m: 2, a: "p = 40°", w: ["The base angles are equal: both 70°", "~180 − 70 − 70~"] },
    { q: "Work out angle q.", svg: iso(36, ["q", "", "36°"]), m: 2, a: "q = 72°", w: ["~180 − 36 = 144~", "~144 ÷ 2~"] },
    { q: "Work out the value of x. Then write down the size of each angle.", svg: T(tri(35, 70), [[0, "x", 26], [1, "2x", 26], [2, "x + 40°", 22]]), m: 3, a: "x = 35°. The angles are 35°, 70° and 75°", w: ["~x + 2x + x + 40 = 180~", "~4x = 140~"] },
    { q: "Spot the mistake. Ben finds the third angle of a triangle with angles 48° and 67°:", lines: ["48 + 67 = 115", "360 − 115 = 245°"], after: "Explain Ben's mistake, then write the correct answer.", m: 2, a: "65°", w: ["Angles in a triangle add up to 180°, not 360°", "~180 − 115~"] }
  ] }
], [
  { q: "Three straight lines meet at a point. Work out the value of a.", svg: L([0, 40, 100, 180, 220, 280], [[0, 40, "a", 34], [100, 180, "2a", 30], [220, 280, "a + 20°", 36]], "Three straight lines meeting at a point. Angles a and 2a are on one straight line. The angle between them is opposite a + 20°."), m: 3, a: "a = 40°", w: ["The angle between a and 2a is vertically opposite ~a + 20~", "~a + a + 20 + 2a = 180~", "~4a = 160~"] },
  { q: "Daniel draws a right-angled triangle with two sides the same length. Write down the size of each angle in his triangle.", m: 1, a: "90°, 45° and 45°" },
  { q: "A triangle has angles x, y and z. Angle x is 80°. (a) Write down a possible pair of values for y and z. (b) Write down possible values for y and z if two of the angles are the same. (c) Why can't all three angles be the same size?", m: 3, a: "(a) Any pair that adds to 100°, e.g. 30° and 70° (b) 50° and 50°, or 80° and 20° (c) Equal angles would each be 60°, but x is 80°" },
  { q: "Four angles meet at a point. They are x, 2x, 3x and 4x. Work out the size of the largest angle.", m: 2, a: "144°", w: ["~10x = 360~, so ~x = 36~", "~4 × 36~"] },
  { q: "An isosceles triangle has an angle of 50°. Find two different sets of angles the triangle could have.", m: 2, a: "50°, 50°, 80° or 50°, 65°, 65°" },
  { q: "In triangle PQR, angle P = 62° and angle Q = 47°. The side QR is extended past R to a point S. Work out angle PRS. Give a reason for each step.", m: 3, a: "109°", w: ["~PRQ = 180 − 62 − 47 = 71°~ (angles in a triangle add up to 180°)", "~PRS = 180 − 71~ (angles on a straight line add up to 180°)"] }
]);

// ---------- Averages and range: M328, M934, M841, M940 ----------
TESTS["y7-averages-range"] = S("Averages and Range", [
  { name: "Section A – Range", qs: [
    { q: "Here is a list of numbers.", line: "12   5   19   8   3   15", parts: ["Write down the largest number.", "Write down the smallest number.", "Work out the range."], cols: 3, m: 2, a: "(a) 19 (b) 3 (c) 16" },
    { q: "Work out the range of these lengths.", line: "2.4 m   3.15 m   1.8 m   2.9 m", m: 1, a: "1.35 m", w: ["~3.15 − 1.8~"] },
    { q: "Work out the range of these temperatures.", line: "−4°C   3°C   −7°C   5°C   1°C", m: 1, a: "12°C", w: ["~5 − (−7) = 5 + 7~"] },
    { q: "The range of a set of numbers is 18. The smallest number is 27. What is the largest number?", m: 1, a: "45", w: ["~27 + 18~"] }
  ] },
  { name: "Section B – Median", qs: [
    { q: "Find the median of each list.", parts: ["~3   5   8   11   14~", "~9   4   7   4   12   6   10~", "~−2°C   5°C   −6°C   1°C   −3°C~"], m: 3, a: "(a) 8 (b) 7 (c) −2°C", w: ["(b) In order: 4, 4, 6, 7, 9, 10, 12", "(c) In order: −6, −3, −2, 1, 5"] },
    { q: "Find the median of each list.", parts: ["~14   9   11   11   20   6~", "~15   22   18   30   17   25   12   19~"], m: 3, a: "(a) 11 (b) 18.5", w: ["(a) In order: 6, 9, 11, 11, 14, 20. The middle pair are both 11", "(b) In order: 12, 15, 17, 18, 19, 22, 25, 30", "Halfway between 18 and 19"] },
    { q: "Find the median of each list.", parts: ["~4.2   3.6   5.1   4.8~", "~12 cm   15 cm   9 cm   20 cm   17 cm   11 cm~"], m: 3, a: "(a) 4.5 (b) 13.5 cm", w: ["(a) In order: 3.6, 4.2, 4.8, 5.1. ~(4.2 + 4.8) ÷ 2~", "(b) In order: 9, 11, 12, 15, 17, 20. ~(12 + 15) ÷ 2~"] }
  ] },
  { name: "Section C – Mode", qs: [
    { q: "Find the mode of these colours.", line: "red   blue   green   blue   yellow   blue   red", m: 1, a: "blue" },
    { q: "Find the mode of each list.", parts: ["~7   3   9   3   5   8~", "~2.5 kg   3 kg   2.5 kg   4 kg   3 kg   2.5 kg~", "~5   6   4   6   7   5   8~"], m: 3, a: "(a) 3 (b) 2.5 kg (c) 5 and 6", w: ["(c) 5 and 6 both appear twice, so there are two modes"] }
  ] },
  { name: "Section D – Mean", qs: [
    { q: "Work out the mean of each list.", parts: ["~4   7   2   9   3~", "~6   0   8   3   0   7~", "~1.2   2.5   0.8   3.1   1.4~"], m: 6, a: "(a) 5 (b) 4 (c) 1.8", w: ["(a) ~25 ÷ 5~", "(b) ~24 ÷ 6~. The zeros still count as values", "(c) ~9 ÷ 5~"] },
    { q: "A basketball player scores 12, 15, 12, 18 and 13 points in five games. Work out the mean number of points.", m: 2, a: "14 points", w: ["~12 + 15 + 12 + 18 + 13 = 70~", "~70 ÷ 5~"] },
    { q: "The mean age of 6 children is 11. What is the total of their ages?", m: 1, a: "66", w: ["~6 × 11~"] },
    { q: "The mean of five numbers is 8. Four of the numbers are 6, 9, 11 and 5. Work out the fifth number.", m: 2, a: "9", w: ["Total: ~5 × 8 = 40~", "~40 − (6 + 9 + 11 + 5) = 40 − 31~"] },
    { q: "Spot the mistake. Kai finds the median of 7, 2, 9, 4, 5:", lines: ["The middle number is 9, so the median is 9"], after: "Explain Kai's mistake, then write the correct answer.", m: 2, a: "5", w: ["He did not put the numbers in order first", "2, 4, 5, 7, 9"] }
  ] }
], [
  { q: "Find the median of these numbers.", line: "−24   −19   3   −24   25   −15", m: 2, a: "−17", w: ["In order: −24, −24, −19, −15, 3, 25", "~(−19 + −15) ÷ 2 = −34 ÷ 2~"] },
  { q: "The numbers 1, 2, 4, 4, 5 have a mode, median and range of 4. Write down five numbers that have a mode, median and range of 5.", m: 2, a: "For example 1, 5, 5, 5, 6", w: ["Check: mode 5, median 5, range ~6 − 1 = 5~"] },
  { q: "I have four number cards. Two of them are 2 and 5. The smallest card is 2. The median is 6 and the range is 14. What are the other two cards?", m: 2, a: "7 and 16", w: ["Largest: ~2 + 14 = 16~", "Median: ~(5 + □) ÷ 2 = 6~, so □ = 7"] },
  { q: "Five people say how many paintings they own: 1, 0, 2, 196, 1. (a) Work out the mean. (b) Is the mean a good average to use here? Explain your answer.", m: 3, a: "(a) 40 (b) No", w: ["(a) ~200 ÷ 5~", "(b) 196 is an outlier, so the mean is much bigger than most of the values. The median (1) is better"] },
  { q: "The names of people in an office were: Jacqui, Alex, Richard, Lawrence, Alex, Alex, Katie, Amelia, Katie. One person left and a new person joined. Now the only mode is Katie. Who left and who joined?", m: 2, a: "An Alex left and a Katie joined", w: ["Now Alex appears 2 times and Katie 3 times"] },
  { q: "To get the top grade, the mean mark of 6 units must be at least 80. Tom has a mean of 78 on his first 5 units. What is the lowest mark he needs on the last unit?", m: 2, a: "90", w: ["Needed: ~6 × 80 = 480~", "So far: ~5 × 78 = 390~", "~480 − 390~"] }
]);

// ---------- Tables and charts: M899, M597, M644, M460, M738 ----------
const COLS = ["R", "B", "G", "B", "R", "Y", "B", "R", "G", "B", "B", "R", "Y", "B", "G", "R", "B", "Y", "B", "R"];
const CNAMES = [["Red", "R"], ["Blue", "B"], ["Green", "G"], ["Yellow", "Y"]];
const pet2 = (v) => tab([["", "Cat", "Dog", "Fish", "Total"], ["Boys", "8", v ? "12" : "", "5", "25"], ["Girls", v ? "10" : "", "9", "7", v ? "26" : ""], ["Total", "18", v ? "21" : "", v ? "12" : "", v ? "51" : ""]], v ? "Completed two-way table." : "Two-way table of favourite pets with some cells empty. Boys: cat 8, fish 5, total 25. Girls: dog 9, fish 7. Total for cat 18.", 70);
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const stack = v => bars({ cats: ["Year 7", "Year 8", "Year 9"], series: [[12, 10, v ? 8 : null], [8, 12, v ? 14 : null]], names: ["Walk", "Bus"], stacked: true, ymax: 24, ystep: 2, yt: "Number of pupils", label: v ? "Completed stacked bar chart." : "Stacked bar chart of how pupils travel to school. Year 7: walk 12, bus 8. Year 8: walk 10, bus 12. Year 9 is missing." });
TESTS["y7-tables-charts"] = S("Tables and Charts", [
  { name: "Section A – Frequency tables and two-way tables", qs: [
    { q: "The table shows the favourite sports of some pupils.", svg: tab([["Sport", "Frequency"], ["Football", "11"], ["Tennis", "6"], ["Swimming", "9"], ["Rugby", "4"]], "Football 11, tennis 6, swimming 9, rugby 4."), parts: ["Which sport is the most popular?", "How many more pupils chose swimming than rugby?", "How many pupils are there altogether?"], m: 3, a: "(a) Football (b) 5 (c) 30" },
    { q: "The table shows how many goals a team scored in each match.", svg: tab([["Goals", "0", "1", "2", "3", "4"], ["Matches", "4", "7", "5", "3", "1"]], "0 goals in 4 matches, 1 goal in 7, 2 goals in 5, 3 goals in 3, 4 goals in 1.", 60), parts: ["In how many matches did they score 2 goals?", "In how many matches did they score at least 2 goals?", "How many matches did they play?"], m: 3, a: "(a) 5 (b) 9 (c) 20", w: ["(b) ~5 + 3 + 1~", "(c) ~4 + 7 + 5 + 3 + 1~"] },
    { q: "Complete the two-way table.", svg: pet2(false), m: 4, a: "See the completed table", asvg: pet2(true), w: ["Boys dog: ~25 − 8 − 5 = 12~", "Girls cat: ~18 − 8 = 10~", "Girls total: ~10 + 9 + 7 = 26~", "Totals: dog 21, fish 12, total 51"] }
  ] },
  { name: "Section B – Tally charts and pictograms", qs: [
    { q: "Here are the favourite colours of 20 pupils. R = red, B = blue, G = green, Y = yellow. Complete the tally chart.", line: half(COLS), svg: tab([["Colour", "Tally", "Frequency"], ...CNAMES.map(([n]) => [n, "", ""])], "An empty tally chart for red, blue, green and yellow.", [110, 130, 100]), m: 3, a: "Red " + count(COLS, "R") + ", blue " + count(COLS, "B") + ", green " + count(COLS, "G") + ", yellow " + count(COLS, "Y"), asvg: tab([["Colour", "Tally", "Frequency"], ...CNAMES.map(([n, c]) => [n, "T:" + count(COLS, c), String(count(COLS, c))])], "Completed tally chart.", [110, 130, 100]) },
    { q: "Complete the tally chart. Then work out how many people there are altogether.", svg: tab([["Drink", "Tally", "Frequency"], ["Tea", "T:7", "7"], ["Coffee", "T:12", ""], ["Juice", "", "9"], ["Water", "T:4", ""]], "Tally chart of drinks. Tea: tally 7, frequency 7. Coffee: tally 12, frequency empty. Juice: tally empty, frequency 9. Water: tally 4, frequency empty.", [110, 130, 100]), m: 3, a: "Coffee 12, juice tally of 9, water 4. Total 32", asvg: tab([["Drink", "Tally", "Frequency"], ["Tea", "T:7", "7"], ["Coffee", "T:12", "12"], ["Juice", "T:9", "9"], ["Water", "T:4", "4"]], "Completed tally chart.", [110, 130, 100]) },
    { q: "The pictogram shows how many books were borrowed from a library.", svg: picto([["Mon", 12], ["Tue", 8], ["Wed", 14], ["Thu", 6]], 4, "books", "Pictogram of books borrowed. Monday 3 circles, Tuesday 2, Wednesday 3 and a half, Thursday 1 and a half. Each circle stands for 4 books."), parts: ["How many books were borrowed on Monday?", "How many books were borrowed on Wednesday?", "How many books were borrowed altogether?"], m: 3, a: "(a) 12 (b) 14 (c) 40" },
    { q: "8 people have a green car and 3 people have a yellow car. Show this on the pictogram.", svg: picto([["Red", 10], ["Blue", 6], ["Green", null], ["Yellow", null]], 4, "cars", "Pictogram of car colours. Red 2 and a half circles, blue 1 and a half. Green and yellow rows are empty. Each circle stands for 4 cars."), m: 2, a: "Green: 2 circles. Yellow: three-quarters of a circle", asvg: picto([["Red", 10], ["Blue", 6], ["Green", 8], ["Yellow", 3]], 4, "cars", "Completed pictogram.") },
    { q: "Spot the mistake. In a pictogram, one circle stands for 6 people. One row has 3 and a half circles. Mo writes:", lines: ["3 × 6 = 18, and a half more, so 18.5 people"], after: "Explain Mo's mistake, then write the correct answer.", m: 2, a: "21 people", w: ["Half a circle stands for half of 6, which is 3 people", "~18 + 3~"] }
  ] },
  { name: "Section C – Bar charts", qs: [
    { q: "On Wednesday 7 cakes were sold and on Friday 10 were sold. Complete the bar chart.", svg: bars({ cats: DAYS, series: [[6, 9, null, 4, null]], ymax: 12, ystep: 1, yt: "Cakes sold", xt: "Day", label: "Bar chart of cakes sold: Monday 6, Tuesday 9, Thursday 4. Wednesday and Friday are missing." }), m: 2, a: "Bars of 7 for Wednesday and 10 for Friday", asvg: bars({ cats: DAYS, series: [[6, 9, 7, 4, 10]], ymax: 12, ystep: 1, yt: "Cakes sold", xt: "Day", label: "Completed bar chart." }) },
    { q: "The dual bar chart shows the favourite fruit of some pupils.", svg: bars({ cats: ["Apple", "Banana", "Orange", "Grapes"], series: [[6, 8, 3, 7], [4, 9, 5, 6]], names: ["Year 7", "Year 8"], ymax: 10, ystep: 1, h: 160, xt: "Fruit", label: "Dual bar chart. Year 7: apple 6, banana 8, orange 3, grapes 7. Year 8: apple 4, banana 9, orange 5, grapes 6." }), parts: ["How many Year 8 pupils chose banana?", "For which fruits did more Year 7 than Year 8 pupils choose it?", "How many Year 7 pupils are there?"], m: 3, a: "(a) 9 (b) apple and grapes (c) 24", w: ["(c) ~6 + 8 + 3 + 7~"] },
    { q: "The back-to-back bar chart shows the number of pupils in four clubs.", svg: backBars({ rows: ["Chess", "Drama", "Football", "Choir"], L: [8, 3, 10, 5], R: [4, 9, 7, 11], names: ["Boys", "Girls"], max: 12, step: 2, label: "Back-to-back bar chart. Boys: chess 8, drama 3, football 10, choir 5. Girls: chess 4, drama 9, football 7, choir 11." }), parts: ["How many girls are in the drama club?", "Which club has the most pupils altogether?", "How many more girls than boys are in the choir?"], m: 3, a: "(a) 9 (b) football (c) 6", w: ["(b) Chess 12, drama 12, football 17, choir 16"] },
    { q: "In Year 9, 8 pupils walk and 14 take the bus.", svg: stack(false), parts: ["Complete the stacked bar chart.", "How many Year 8 pupils take the bus?", "How many Year 7 pupils are there altogether?"], m: 4, a: "(a) see the chart (b) 12 (c) 20", asvg: stack(true), w: ["(a) Walk from 0 to 8, bus from 8 to 22", "(b) ~22 − 10~"] }
  ] }
], [
  { q: "A pictogram shows the favourite sports of 150 people. Football has 4 circles, rugby has 2½ circles, tennis has 1½ circles and swimming has 2 circles. How many people does one circle stand for?", m: 2, a: "15 people", w: ["~4 + 2.5 + 1.5 + 2 = 10~ circles", "~150 ÷ 10~"] },
  { q: "Which of these is best recorded using a tally chart? Explain your answer. A: how someone's height changes each year. B: the favourite types of music of people in a class. C: the names of people in a class.", m: 1, a: "B", w: ["There are a few groups, and you add a mark each time someone chooses one"] },
  { q: "The table shows the ages of the members of a badminton club. What fraction of the male members are aged 30 to 39? Give your answer in its simplest form.", svg: tab([["", "18 to 29", "30 to 39", "40 and over"], ["Male", "12", "9", "15"], ["Female", "14", "11", "8"]], "Male: 12 aged 18 to 29, 9 aged 30 to 39, 15 aged 40 and over. Female: 14, 11 and 8.", 100), m: 2, a: "{1/4}", w: ["Males: ~12 + 9 + 15 = 36~", "~{9/36} = {1/4}~"] },
  { q: "A shop sold 1460, 1549, 1550, 1438 and 1512 books from Monday to Friday. On which days were 1500 books sold, correct to the nearest hundred?", m: 2, a: "Monday, Tuesday and Friday", w: ["1550 rounds up to 1600 and 1438 rounds to 1400"] },
  { q: "Is it possible to complete this table using only the information given? Explain your answer.", svg: tab([["", "Yes", "No", "Total"], ["Boys", "", "7", ""], ["Girls", "10", "", ""], ["Total", "", "", "40"]], "Two-way table. Boys no 7. Girls yes 10. Total 40. Every other cell is empty.", 70), m: 2, a: "No", w: ["Boys yes and girls no must add to ~40 − 7 − 10 = 23~", "There are many ways to do this, for example 3 and 20 or 13 and 10"] },
  { q: "The vertical axis of a bar chart starts at 40 instead of 0. Explain why the chart could be misleading.", m: 1, a: "The bars do not show the true sizes, so small differences look much bigger" }
]);

// ---------- Collecting data: M945, M127, M440 ----------
const TRAVEL = ["car", "walk", "bus", "walk", "car", "cycle", "walk", "bus", "car", "walk", "walk", "bus", "car", "walk", "cycle", "walk"];
const TW = ["Walk", "Car", "Bus", "Cycle"];
const PEOPLE = [1, 2, 1, 3, 1, 4, 2, 1, 2, 1, 5, 2, 1, 3, 1, 2];
const MARKS = [12, 25, 31, 8, 17, 22, 29, 35, 14, 19, 27, 33, 6, 21, 24, 16, 38, 11, 26, 30];
const GR = [[0, 9], [10, 19], [20, 29], [30, 39]];
const inG = ([lo, hi]) => MARKS.filter(m => m >= lo && m <= hi).length;
TESTS["y7-collecting-data-y7"] = S("Collecting Data", [
  { name: "Section A – Recording data", qs: [
    { q: "Here is how 16 pupils travel to school. Complete the tally chart.", line: half(TRAVEL), svg: tab([["Travel", "Tally", "Frequency"], ...TW.map(n => [n, "", ""])], "An empty tally chart for walk, car, bus and cycle.", [110, 130, 100]), m: 3, a: TW.map(n => n + " " + count(TRAVEL, n.toLowerCase())).join(", "), asvg: tab([["Travel", "Tally", "Frequency"], ...TW.map(n => [n, "T:" + count(TRAVEL, n.toLowerCase()), String(count(TRAVEL, n.toLowerCase()))])], "Completed tally chart.", [110, 130, 100]) },
    { q: "Here is the number of people in each of 16 cars. Draw a tally chart for the data.", line: half(PEOPLE), m: 3, a: [1, 2, 3, 4, 5].map(n => n + " person" + (n > 1 ? "s" : "") + ": " + count(PEOPLE, n)).join(", ").replace(/persons/g, "people"), asvg: tab([["People", "Tally", "Frequency"], ...[1, 2, 3, 4, 5].map(n => [String(n), "T:" + count(PEOPLE, n), String(count(PEOPLE, n))])], "Tally chart of the number of people in each car.", [110, 130, 100]) },
    { q: "Here are the test marks of 20 pupils. Complete the grouped tally chart.", line: half(MARKS), svg: tab([["Mark", "Tally", "Frequency"], ...GR.map(([a, b]) => [a + " to " + b, "", ""])], "An empty grouped tally chart with groups 0 to 9, 10 to 19, 20 to 29 and 30 to 39.", [110, 130, 100]), m: 3, a: GR.map(g => g[0] + " to " + g[1] + ": " + inG(g)).join(", "), asvg: tab([["Mark", "Tally", "Frequency"], ...GR.map(g => [g[0] + " to " + g[1], "T:" + inG(g), String(inG(g))])], "Completed grouped tally chart.", [110, 130, 100]) }
  ] },
  { name: "Section B – Averages from frequency tables", qs: [
    { q: "The table shows the colours of some cars. Write down the mode.", svg: tab([["Colour", "Red", "Blue", "Green", "Black"], ["Frequency", "7", "11", "5", "9"]], "Red 7, blue 11, green 5, black 9.", 64), m: 1, a: "Blue" },
    { q: "25 pupils were asked how many brothers and sisters they have.", svg: tab([["Number", "0", "1", "2", "3", "4"], ["Frequency", "5", "9", "6", "3", "2"]], "0: 5 pupils, 1: 9 pupils, 2: 6 pupils, 3: 3 pupils, 4: 2 pupils.", 60), parts: ["Write down the mode.", "Work out the range.", "Find the median.", "Work out the mean."], cols: 2, m: 6, a: "(a) 1 (b) 4 (c) 1 (d) 1.52", w: ["(b) ~4 − 0~", "(c) The 13th value. The first 5 are 0, values 6 to 14 are 1", "(d) ~0×5 + 1×9 + 2×6 + 3×3 + 4×2 = 38~", "~38 ÷ 25~"] },
    { q: "The table shows the scores of 20 players. No one scored 2.", svg: tab([["Score", "1", "2", "3", "4", "5"], ["Frequency", "3", "0", "5", "6", "6"]], "Score 1: 3 players, 2: 0, 3: 5, 4: 6, 5: 6.", 60), parts: ["Find the median.", "Work out the mean."], cols: 2, m: 4, a: "(a) 4 (b) 3.6", w: ["(a) The 10th and 11th values are both 4", "(b) ~3 + 0 + 15 + 24 + 30 = 72~", "~72 ÷ 20~"] },
    { q: "Some pupils were asked their favourite colour. Can you find (a) the mode? (b) the mean? Explain your answers.", m: 2, a: "(a) Yes (b) No", w: ["The mode is the most common colour", "Colours are not numbers, so you cannot add them up to find a mean"] }
  ] },
  { name: "Section C – Comparing data", qs: [
    { q: "Amir and Ben each play five games.", line: "Amir: 12, 15, 14, 13, 16      Ben: 5, 22, 10, 18, 20", parts: ["Work out the range of each player's scores.", "Who is more consistent? Explain your answer.", "Who has the higher mean?"], m: 4, a: "(a) Amir 4, Ben 17 (b) Amir (c) Ben", w: ["(b) Amir's range is smaller", "(c) Amir ~70 ÷ 5 = 14~, Ben ~75 ÷ 5 = 15~"] },
    { q: "Here are six times, in seconds.", line: "12   13   11   14   12   58", parts: ["Which value is an outlier?", "Work out the mean with and without the outlier.", "What effect does the outlier have on the mean?"], m: 4, a: "(a) 58 (b) 20 s and 12.4 s (c) It makes the mean much bigger", w: ["(b) ~120 ÷ 6 = 20~", "~62 ÷ 5 = 12.4~"] },
    { q: "Spot the mistake. Lucy finds the mean from this frequency table:", svg: tab([["Pets", "0", "1", "2", "3"], ["Frequency", "4", "6", "7", "3"]], "0 pets: 4 people, 1 pet: 6, 2 pets: 7, 3 pets: 3.", 60), lines: ["(4 + 6 + 7 + 3) ÷ 4 = 5"], after: "Explain Lucy's mistake, then write the correct answer.", m: 2, a: "1.45", w: ["She found the mean of the frequencies", "Total pets: ~0 + 6 + 14 + 9 = 29~", "People: 20. ~29 ÷ 20~"] }
  ] }
], [
  { q: "Design a data collection table to test this idea: \"Boys spend more time playing video games than girls.\"", m: 2, a: "A two-way table with rows Boys and Girls and columns for groups of time, such as 0 to 1 hour, 1 to 2 hours, 2 to 3 hours, more than 3 hours" },
  { q: "Charlie records how many items people buy. The mean number of items is 3. Work out x.", svg: tab([["Items", "1", "2", "3", "4", "5"], ["Frequency", "6", "5", "4", "3", "x"]], "1 item: 6 people, 2: 5, 3: 4, 4: 3, 5: x people.", 56), m: 3, a: "x = 7", w: ["Total items: ~6 + 10 + 12 + 12 + 5x = 40 + 5x~", "People: ~18 + x~", "~40 + 5x = 3(18 + x)~", "~2x = 14~"] },
  { q: "Basketball scores range from 34 to 73 points. Which grouping is better for a tally chart? Explain why. A: 30 to 49, 50 to 69, 70 to 89, 90 to 109, 110 to 129. B: 30 to 39, 40 to 49, 50 to 59, 60 to 69, 70 to 79.", m: 1, a: "B", w: ["A has empty groups and the groups are too wide to show much"] },
  { q: "Five students have a mean age of 12 and a range of 3. (a) A teacher aged 42 joins them. Work out the new mean. (b) Instead, a year later each student is one year older. What happens to the mean and the range?", m: 3, a: "(a) 17 (b) The mean is 13. The range is still 3", w: ["(a) ~5 × 12 + 42 = 102~, ~102 ÷ 6~"] },
  { q: "Write a frequency table for 10 whole numbers with a mode of 2 and a mean of 3.", m: 2, a: "For example: 1 once, 2 four times, 3 twice, 4 twice, 7 once", w: ["Total must be ~10 × 3 = 30~", "~1 + 8 + 6 + 8 + 7 = 30~"] }
]);
// ---------- Proportion word problems: M478 ----------
const RECIPE = tab([["Pancakes for 4 people", ""], ["Flour", "200 g"], ["Eggs", "2"], ["Milk", "300 ml"], ["Butter", "40 g"]], "Recipe for 4 people: 200 g flour, 2 eggs, 300 ml milk, 40 g butter.", [180, 100]);
TESTS["y7-proportion-y7"] = S("Proportion Word Problems", [
  { name: "Section A – Finding amounts", qs: [
    { q: "One pencil costs 35p. How much do 6 pencils cost?", m: 1, a: "£2.10", w: ["~6 × 35 = 210p~"] },
    { q: "8 cinema tickets cost £56. How much does one ticket cost?", m: 1, a: "£7", w: ["~56 ÷ 8~"] },
    { q: "4 boxes of eggs cost £3. How much do 12 boxes cost?", m: 1, a: "£9", w: ["12 boxes is 3 times as many", "~3 × 3~"] },
    { q: "15 m of rope costs £45. How much does 5 m cost?", m: 1, a: "£15", w: ["5 m is a third of 15 m", "~45 ÷ 3~"] },
    { q: "6 notebooks cost £9. How much do 10 notebooks cost?", m: 2, a: "£15", w: ["One notebook: ~9 ÷ 6 = £1.50~", "~10 × 1.50~"] },
    { q: "7 tins of beans weigh 2.8 kg. How much do 3 tins weigh?", m: 2, a: "1.2 kg", w: ["One tin: ~2.8 ÷ 7 = 0.4 kg~", "~3 × 0.4~"] }
  ] },
  { name: "Section B – Recipes", note: "Here is a recipe for pancakes.", svg: RECIPE, qs: [
    { q: "Work out how much flour, how many eggs and how much milk you need for 8 people.", m: 2, a: "400 g flour, 4 eggs, 600 ml milk", w: ["8 people is double 4 people"] },
    { q: "Work out how much of each ingredient you need for 6 people.", m: 3, a: "300 g flour, 3 eggs, 450 ml milk, 60 g butter", w: ["For 1 person: 50 g flour, ½ egg, 75 ml milk, 10 g butter", "Multiply by 6"] },
    { q: "Sam has 500 g of flour and plenty of everything else. What is the largest number of people Sam can make pancakes for?", m: 2, a: "10 people", w: ["50 g of flour for each person", "~500 ÷ 50~"] }
  ] },
  { name: "Section C – Problems", qs: [
    { q: "A recipe for 12 biscuits uses 75 g of sugar. How much sugar is needed for 20 biscuits?", m: 2, a: "125 g", w: ["One biscuit: ~75 ÷ 12 = 6.25 g~", "~20 × 6.25~"] },
    { q: "Pack A has 4 batteries for £3.20. Pack B has 6 batteries for £4.50. Which pack is better value? Show your working.", m: 2, a: "Pack B", w: ["A: ~320 ÷ 4 = 80p~ each", "B: ~450 ÷ 6 = 75p~ each"] },
    { q: "A car uses 5 litres of fuel to travel 60 km. How far can it travel on 12 litres?", m: 2, a: "144 km", w: ["One litre: ~60 ÷ 5 = 12 km~", "~12 × 12~"] },
    { q: "£5 is worth 23 dirhams. How many dirhams is £18 worth?", m: 2, a: "82.8 dirhams", w: ["£1: ~23 ÷ 5 = 4.6~ dirhams", "~18 × 4.6~"] },
    { q: "Spot the mistake. 5 pens cost £2. Zak works out the cost of 8 pens:", lines: ["8 is 3 more than 5, so 8 pens cost £2 + £3 = £5"], after: "Explain Zak's mistake, then write the correct answer.", m: 2, a: "£3.20", w: ["He added instead of using one pen: ~200 ÷ 5 = 40p~", "~8 × 40p = 320p~"] }
  ] }
], [
  { q: "On a car's speedometer there are 130° between 10 mph and 60 mph. How many degrees are there between 30 mph and 50 mph?", m: 2, a: "52°", w: ["50 mph takes 130°, so 1 mph takes ~130 ÷ 50 = 2.6°~", "~20 × 2.6~"] },
  { q: "When Elodie is resting, her heart beats 8 times in 6 seconds. (a) Predict how many times it beats in 1 minute. (b) Predict how many times it beats in a year of 365 days. (c) Give a reason why your predictions may not be right.", m: 4, a: "(a) 80 (b) 42 048 000 (c) Her heart beats faster when she moves, so it is not always the resting rate", w: ["(a) 60 seconds is 10 lots of 6 seconds: ~8 × 10~", "(b) ~80 × 60 × 24 × 365~"] },
  { q: "In a factory, 5 machines make 13 000 pens in 8 hours. How many pens can 3 machines make in 6 hours?", m: 3, a: "5850 pens", w: ["1 machine in 1 hour: ~13 000 ÷ 5 ÷ 8 = 325~", "~325 × 3 × 6~"] },
  { q: "A diving pool is a cuboid 8 m long, 8 m wide and 18 m deep. 25 m³ of water is pumped in every 20 minutes. How many hours does it take to fill the pool?", m: 3, a: "15.36 hours (about 15 hours 22 minutes)", w: ["Volume: ~8 × 8 × 18 = 1152 m³~", "Per hour: ~25 × 3 = 75 m³~", "~1152 ÷ 75~"] },
  { q: "A pattern has 2 triangles and 5 circles. The pattern is repeated until there are 70 triangles. How many circles are there?", m: 2, a: "175 circles", w: ["~70 ÷ 2 = 35~ patterns", "~35 × 5~"] },
  { q: "An adult man is 180 cm tall and his foot is 27 cm long. An explorer finds a giant's footprint 121.5 cm long. (a) Predict the giant's height. (b) Write down an assumption you have made.", m: 3, a: "(a) 810 cm (8.1 m) (b) The giant has the same body shape as a man", w: ["~121.5 ÷ 27 = 4.5~", "~4.5 × 180~"] }
]);

// ---------- Multiplying and dividing fractions: M216, M157, M110, M197, M265 ----------
TESTS["y7-multiplying-fractions"] = S("Multiplying and Dividing Fractions", [
  { name: "Section A – Reciprocals", qs: [
    { q: "Write down the reciprocal of", cols: 4, parts: ["~{3/7}~", "~{9/4}~", "~{1/5}~", "~6~"], m: 4, a: "(a) {7/3} (b) {4/9} (c) 5 (d) {1/6}" },
    { q: "Write down the reciprocal of", cols: 2, parts: ["~2{1/3}~", "~{5/8}~, as a mixed number"], m: 2, a: "(a) {3/7} (b) 1{3/5}", w: ["(a) ~2{1/3} = {7/3}~", "(b) ~{8/5} = 1{3/5}~"] }
  ] },
  { name: "Section B – Multiplying fractions", note: "Give each answer in its simplest form.", qs: [
    { q: "Work out", cols: 3, parts: ["~5 × {2/3}~", "~{2/5} × {3/7}~", "~{3/4} × 8~", "~{3/7} × {5/9}~", "~{4/9} × {3/8}~", "~{5/6} × {3/10}~"], m: 6, a: "(a) 3{1/3} (b) {6/35} (c) 6 (d) {5/21} (e) {1/6} (f) {1/4}", w: ["(c) ~24 ÷ 4~", "(d) Cancel 3 and 9: ~{1/7} × {5/3}~", "(e) Cancel 4 and 8, then 3 and 9: ~{1/3} × {1/2}~", "(f) Cancel 5 and 10, then 3 and 6: ~{1/2} × {1/2}~"] },
    { q: "A bag of rice weighs ~{3/4}~ kg. What do 12 bags weigh?", m: 1, a: "9 kg", w: ["~12 × {3/4} = 36 ÷ 4~"] }
  ] },
  { name: "Section C – Dividing fractions", note: "Give each answer in its simplest form.", qs: [
    { q: "Work out", cols: 3, parts: ["~6 ÷ {1/4}~", "~4 ÷ {2/5}~", "~{3/5} ÷ {2/7}~", "~9 ÷ {3/4}~", "~{4/9} ÷ {2/3}~"], m: 5, a: "(a) 24 (b) 10 (c) 2{1/10} (d) 12 (e) {2/3}", w: ["Multiply by the reciprocal of the second number", "(b) ~4 × {5/2} = {20/2}~", "(c) ~{3/5} × {7/2} = {21/10}~", "(d) ~9 × {4/3} = {36/3}~", "(e) ~{4/9} × {3/2} = {12/18}~"] },
    { q: "How many ~{1/3}~ litre glasses can be filled from 5 litres of juice?", m: 1, a: "15", w: ["~5 ÷ {1/3} = 5 × 3~"] }
  ] },
  { name: "Section D – Mixed numbers", note: "Give each answer as a mixed number or an integer.", qs: [
    { q: "Work out", cols: 3, parts: ["~2{1/4} × 3~", "~{3/5} × 2{1/2}~", "~1{1/3} × 6~", "~{2/3} × 3{3/4}~", "~1{1/2} × 2{2/3}~"], m: 5, a: "(a) 6{3/4} (b) 1{1/2} (c) 8 (d) 2{1/2} (e) 4", w: ["Write mixed numbers as improper fractions first", "(a) ~{9/4} × 3 = {27/4}~", "(b) ~{3/5} × {5/2} = {3/2}~", "(c) ~{4/3} × 6 = {24/3}~", "(d) ~{2/3} × {15/4} = {30/12}~", "(e) ~{3/2} × {8/3} = {24/6}~"] },
    { q: "Work out", cols: 3, parts: ["~2 ÷ 1{3/5}~", "~6 ÷ 1{1/2}~", "~2{1/2} ÷ {3/4}~", "~3{1/3} ÷ {5/6}~", "~2{1/4} ÷ 1{1/2}~"], m: 5, a: "(a) 1{1/4} (b) 4 (c) 3{1/3} (d) 4 (e) 1{1/2}", w: ["(a) ~2 × {5/8} = {10/8}~", "(b) ~6 × {2/3}~", "(c) ~{5/2} × {4/3} = {20/6}~", "(d) ~{10/3} × {6/5} = {60/15}~", "(e) ~{9/4} × {2/3} = {18/12}~"] },
    { q: "Spot the mistake. Helena works out ~4 ÷ {2/3}~:", lines: ["4 ÷ {2/3} = {4/1} × {2/3} = {8/3}"], after: "Explain Helena's mistake, then write the correct answer.", m: 2, a: "6", w: ["She multiplied by ~{2/3}~ instead of its reciprocal ~{3/2}~", "~4 × {3/2} = {12/2}~"] },
    { q: "Spot the mistake. Jay writes:", lines: ["2{1/2} × 3 = 6{1/2}"], after: "Explain Jay's mistake, then write the correct answer.", m: 2, a: "7{1/2}", w: ["He only multiplied the whole number part", "~{5/2} × 3 = {15/2}~"] }
  ] }
], [
  { q: "Work out the area of this rectangular billboard.", svg: shp({ pts: [[0, 0], [4.5, 0], [4.5, 2.667], [0, 2.667]], u: 40, labs: ["4{1/2} m", "2{2/3} m", null, null], ra: true }, "A rectangle 4 and a half metres long and 2 and two-thirds metres tall.").replace(/4\{1\/2\} m/, "4½ m").replace(/2\{2\/3\} m/, "2⅔ m"), m: 2, a: "12 m²", w: ["~{9/2} × {8/3} = {72/6}~"] },
  { q: "(a) Which positive number is its own reciprocal? (b) Which number does not have a reciprocal? Explain why.", m: 2, a: "(a) 1 (b) 0", w: ["(b) You cannot divide 1 by 0"] },
  { q: "Work out the reciprocal of ~{2x/x + 2}~ when ~x = 7~.", m: 2, a: "{9/14}", w: ["~{2 × 7/7 + 2} = {14/9}~"] },
  { q: "Work out the value of k.", line: "~{k/7} × 2{1/3} = 1{2/3}~", m: 2, a: "k = 5", w: ["~{k/7} × {7/3} = {k/3}~", "~{k/3} = {5/3}~"] },
  { q: "Work out ~4{1/5} ÷ 1{3/4}~", m: 2, a: "2{2/5}", w: ["~{21/5} × {4/7} = {84/35} = {12/5}~"] },
  { q: "A cake needs ~{3/4}~ of a cup of sugar. Jo has ~5{1/4}~ cups of sugar. How many cakes can she make?", m: 2, a: "7 cakes", w: ["~{21/4} ÷ {3/4} = 21 ÷ 3~"] },
  { q: "A rectangle has an area of 6 m². Its width is ~1{1/2}~ m. Work out its length.", m: 2, a: "4 m", w: ["~6 ÷ {3/2} = 6 × {2/3}~"] }
]);

// ---------- Fractions of amounts: M695, M684 ----------
TESTS["y7-fractions-of-amounts-y7"] = S("Fractions of Amounts", [
  { name: "Section A – Without a calculator", qs: [
    { q: "Work out", cols: 3, parts: ["~{1/5}~ of 45", "~{1/8}~ of 72", "~{1/3}~ of 51"], m: 3, a: "(a) 9 (b) 9 (c) 17" },
    { q: "Work out", cols: 3, parts: ["~{3/4}~ of 60", "~{2/7}~ of 42", "~{5/6}~ of 54"], m: 3, a: "(a) 45 (b) 12 (c) 45", w: ["Divide by the denominator, multiply by the numerator", "(a) ~60 ÷ 4 = 15~, ~15 × 3~", "(b) ~42 ÷ 7 = 6~, ~6 × 2~", "(c) ~54 ÷ 6 = 9~, ~9 × 5~"] },
    { q: "A school has 240 pupils. ~{3/8}~ of them walk to school. How many pupils walk?", m: 2, a: "90", w: ["~240 ÷ 8 = 30~", "~30 × 3~"] },
    { q: "Work out. Give each answer as a decimal.", cols: 2, parts: ["~{1/4}~ of 18", "~{3/5}~ of 12"], m: 2, a: "(a) 4.5 (b) 7.2", w: ["(b) ~12 ÷ 5 = 2.4~, ~2.4 × 3~"] },
    { q: "Kim had £60. She spent ~{2/5}~ of it. How much does she have left?", m: 2, a: "£36", w: ["Spent: ~60 ÷ 5 × 2 = 24~", "~60 − 24~"] },
    { q: "A film lasts 2 hours. Sam has watched ~{3/4}~ of it. How many minutes are left?", m: 2, a: "30 minutes", w: ["2 hours = 120 minutes", "~{1/4}~ is left: ~120 ÷ 4~"] }
  ] },
  { name: "Section B – With a calculator", qs: [
    { q: "Work out", cols: 2, parts: ["~{1/7}~ of 966", "~{1/12}~ of 1572"], m: 2, a: "(a) 138 (b) 131" },
    { q: "A ladder is 342 cm tall. The bottom step is ~{1/9}~ of the total height. How high is the bottom step?", m: 1, a: "38 cm" },
    { q: "Work out", cols: 2, parts: ["~{5/9}~ of 783", "~{7/16}~ of 1360"], m: 2, a: "(a) 435 (b) 595" },
    { q: "A plane has 378 seats. ~{4/9}~ of the seats are by a window. How many seats are not by a window?", m: 2, a: "210", w: ["~378 ÷ 9 × 4 = 168~", "~378 − 168~"] },
    { q: "Spot the mistake. Ali works out ~{3/5}~ of 40:", lines: ["40 ÷ 3 = 13.3", "13.3 × 5 = 66.7"], after: "Explain Ali's mistake, then write the correct answer.", m: 2, a: "24", w: ["He divided by the numerator and multiplied by the denominator", "~40 ÷ 5 = 8~, ~8 × 3~"] }
  ] }
], [
  { q: "Fill in the boxes.", cols: 2, parts: ["~{3/5}~ of □ = 27", "~{2/7}~ of □ = 18"], m: 2, a: "(a) 45 (b) 63", w: ["(a) ~27 ÷ 3 = 9~, ~9 × 5~", "(b) ~18 ÷ 2 = 9~, ~9 × 7~"] },
  { q: "In a netball match, Fiji scored ~{3/5}~ of their points in the first half. That was 21 points. New Zealand scored ~{5/6}~ of their points in the second half. That was 35 points. What was the score at full time?", m: 3, a: "Fiji 35, New Zealand 42", w: ["Fiji: ~21 ÷ 3 × 5~", "New Zealand: ~35 ÷ 5 × 6~"] },
  { q: "(a) Order ~{1/2}~, ~{1/10}~ and ~{3/20}~ from smallest to largest. (b) Without working it out, is ~{3/20}~ of 2820 bigger or smaller than ~{1/2}~ of 2820? Explain. (c) Check by working out all three fractions of 2820.", m: 3, a: "(a) {1/10}, {3/20}, {1/2} (b) Smaller, because {3/20} is less than {1/2} (c) 282, 423, 1410" },
  { q: "Cameron cuts a slice of a round cake. His slice is ~{5/36}~ of the cake. What is the angle at the centre of his slice?", m: 2, a: "50°", w: ["~360 ÷ 36 × 5~"] },
  { q: "A coat costs £80. In a sale its price is reduced by ~{3/8}~. What is the sale price?", m: 2, a: "£50", w: ["Reduction: ~80 ÷ 8 × 3 = 30~", "~80 − 30~"] },
  { q: "Which is bigger: ~{2/3}~ of 48 or ~{3/4}~ of 44? Show your working.", m: 2, a: "{3/4} of 44", w: ["~{2/3}~ of 48 = 32", "~{3/4}~ of 44 = 33"] }
]);

// ---------- Fractions, decimals and percentages: M958, M264, M553, M235 ----------
const FDP = v => tab([["Fraction", "Decimal", "Percentage"], ["1/4", v ? "0.25" : "", v ? "25%" : ""], [v ? "3/5" : "", "0.6", v ? "60%" : ""], [v ? "17/20" : "", v ? "0.85" : "", "85%"], ["7/50", v ? "0.14" : "", v ? "14%" : ""]], v ? "Completed table." : "Table with columns fraction, decimal, percentage. Row 1: one quarter. Row 2: 0.6. Row 3: 85%. Row 4: 7 fiftieths.", 110);
TESTS["y7-fdp-y7"] = S("Fractions, Decimals and Percentages", [
  { name: "Section A – Fractions and decimals", qs: [
    { q: "Write each decimal as a fraction in its simplest form.", cols: 4, parts: ["0.7", "0.37", "0.4", "0.85"], m: 4, a: "(a) {7/10} (b) {37/100} (c) {2/5} (d) {17/20}", w: ["(c) ~{4/10} = {2/5}~", "(d) ~{85/100} = {17/20}~"] },
    { q: "Write each fraction as a decimal.", cols: 4, parts: ["~{9/10}~", "~{23/100}~", "~{3/5}~", "~{7/20}~"], m: 4, a: "(a) 0.9 (b) 0.23 (c) 0.6 (d) 0.35", w: ["(c) ~{3/5} = {6/10}~", "(d) ~{7/20} = {35/100}~"] }
  ] },
  { name: "Section B – Percentages", qs: [
    { q: "Write each percentage as a fraction in its simplest form.", cols: 3, parts: ["13%", "35%", "8%"], m: 3, a: "(a) {13/100} (b) {7/20} (c) {2/25}" },
    { q: "Write each fraction as a percentage.", cols: 3, parts: ["~{47/100}~", "~{7/10}~", "~{21/50}~", "~{3/20}~", "~{4/25}~", "~{2/5}~"], m: 6, a: "(a) 47% (b) 70% (c) 42% (d) 15% (e) 16% (f) 40%", w: ["Make the denominator 100", "(c) ~× 2~ (d) ~× 5~ (e) ~× 4~ (f) ~× 20~"] },
    { q: "Write", cols: 4, parts: ["0.65 as a percentage", "0.08 as a percentage", "43% as a decimal", "7% as a decimal"], m: 4, a: "(a) 65% (b) 8% (c) 0.43 (d) 0.07" },
    { q: "Complete the table.", svg: FDP(false), m: 4, a: "See the completed table", asvg: FDP(true) }
  ] },
  { name: "Section C – Ordering", qs: [
    { q: "Write in order, smallest first.", parts: ["45%   9%   72%   38%", "0.6   0.06   0.65   0.506"], m: 2, a: "(a) 9%, 38%, 45%, 72% (b) 0.06, 0.506, 0.6, 0.65" },
    { q: "Write in order, smallest first.", line: "~{3/5}~   ~{13/20}~   ~{1/2}~   ~{27/50}~", m: 2, a: "{1/2}, {27/50}, {3/5}, {13/20}", w: ["As hundredths: 60, 65, 50, 54"] },
    { q: "Write in order, smallest first.", line: "~{33/100}~   0.3   32%", m: 1, a: "0.3, 32%, {33/100}" },
    { q: "Write in order, smallest first.", line: "0.7   ~{3/4}~   68%   ~{7/20}~   0.72", m: 2, a: "{7/20}, 68%, 0.7, 0.72, {3/4}", w: ["As decimals: 0.7, 0.75, 0.68, 0.35, 0.72"] }
  ] },
  { name: "Section D – One number as a percentage of another", qs: [
    { q: "Ali scored 7 out of 10 in a quiz. What percentage is this?", m: 1, a: "70%" },
    { q: "In a class of 25 pupils, 9 have a dog. What percentage of the class have a dog?", m: 1, a: "36%", w: ["~{9/25} = {36/100}~"] },
    { q: "Lee spends £4.20 of his £24 pocket money. What percentage does he spend?", m: 2, a: "17.5%", w: ["~4.20 ÷ 24 = 0.175~"] },
    { q: "Mia gets 17 out of 30 in a test. What percentage is this? Give your answer to 1 decimal place.", m: 2, a: "56.7%", w: ["~17 ÷ 30 = 0.5666...~"] },
    { q: "The table shows how 40 pupils travel to school. What percentage take the bus?", svg: tab([["Walk", "Bus", "Car"], ["18", "15", "7"]], "Walk 18, bus 15, car 7.", 80), m: 2, a: "37.5%", w: ["~15 ÷ 40 = 0.375~"] },
    { q: "Spot the mistake. Ella writes 0.4 as a percentage:", lines: ["0.4 = 4%"], after: "Explain Ella's mistake, then write the correct answer.", m: 2, a: "40%", w: ["0.4 is 4 tenths, which is 40 hundredths", "Multiply by 100"] }
  ] }
], [
  { q: "Work out", cols: 2, parts: ["~{3/10} + 0.5~", "~{3/4} − 0.13~"], m: 2, a: "(a) 0.8 (b) 0.62" },
  { q: "Write", cols: 2, parts: ["1.24 as a percentage", "185% as a decimal", "73.6% as a decimal", "0.538 as a percentage"], m: 4, a: "(a) 124% (b) 1.85 (c) 0.736 (d) 53.8%" },
  { q: "Write 1.7 as (a) an improper fraction in its simplest form (b) a percentage.", m: 2, a: "(a) {17/10} (b) 170%" },
  { q: "What is the median of these values?", line: "~{9/10}~   ~{1/2}~   0.3   40%   0.01", m: 2, a: "40%", w: ["As decimals in order: 0.01, 0.3, 0.4, 0.5, 0.9"] },
  { q: "Leo wants to buy 35 skiing lessons that cost £50 each. He has £1300. What percentage of the total cost does he have? Give your answer to 1 decimal place.", m: 2, a: "74.3%", w: ["~35 × 50 = 1750~", "~1300 ÷ 1750 = 0.7428...~"] },
  { q: "13 of the 40 trees in a park are oak trees. What percentage of the trees are not oak trees?", m: 2, a: "67.5%", w: ["~27 ÷ 40 = 0.675~"] }
]);

// ---------- Theoretical probability: M655, M941, M938, M755, M718, M817 ----------
const sp = (labs, label, r = 56) => big(spinner(labs, { r, label }));
const SPINS = side([sp(["R", "R", "R", "R"]), sp(["B", "B", "B", "R"]), sp(["R", "B", "R", "B"]), sp(["R", "R", "R", "B"])], ["A", "B", "C", "D"], "Four spinners with four equal sections. A: all red. B: three blue, one red. C: two red, two blue. D: three red, one blue.", 24);
const COIN = v => tab([["", "1", "2", "3", "4"], ["H", "H1", v ? "H2" : "", v ? "H3" : "", v ? "H4" : ""], ["T", v ? "T1" : "", v ? "T2" : "", "T3", v ? "T4" : ""]], v ? "Completed sample space diagram." : "Sample space diagram for a coin and a spinner numbered 1 to 4. Only H1 and T3 are filled in.", 60);
const D4 = v => tab([["+", "1", "2", "3", "4"], ...[1, 2, 3, 4].map(a => [String(a), ...[1, 2, 3, 4].map(b => (v || a === 1 || b === 1) ? String(a + b) : "")])], v ? "Completed sample space diagram for the total of two four-sided dice." : "Sample space diagram for the total of two four-sided dice. Only the first row and first column are filled in.", 56);
TESTS["y7-probability-y7"] = S("Theoretical Probability", [
  { name: "Section A – Probability words", qs: [
    { q: "Write the two missing words on the probability scale.", svg: scale({ words: false }, "Probability scale with the words at one quarter and three quarters missing."), m: 2, a: "Unlikely at 0.25 and likely at 0.75" },
    { q: "An ordinary fair dice is rolled. Is each event impossible, unlikely, even chance, likely or certain?", cols: 2, parts: ["rolling a 7", "rolling an even number", "rolling a number less than 6", "rolling a 1"], m: 4, a: "(a) impossible (b) even chance (c) likely (d) unlikely" },
    { q: "Which spinner is", svg: SPINS, cols: 3, parts: ["certain to land on red?", "unlikely to land on red?", "even chance to land on red?"], m: 3, a: "(a) A (b) B (c) C" }
  ] },
  { name: "Section B – Probabilities as fractions", qs: [
    { q: "A fair spinner has 10 equal sections numbered 1 to 10. Write down", cols: 2, parts: ["the chance of landing on 3, as a 1 in ___ chance", "P(even number)", "P(more than 7)", "P(11)"], m: 4, a: "(a) a 1 in 10 chance (b) {5/10} = {1/2} (c) {3/10} (d) 0" },
    { q: "A bag has 5 red, 3 blue and 4 green counters. One is picked at random. Find P(blue).", m: 2, a: "{1/4}", w: ["Total: ~5 + 3 + 4 = 12~", "~{3/12} = {1/4}~"] },
    { q: "A bag has red and yellow sweets. There are 8 red sweets. P(red) = ~{2/5}~. How many yellow sweets are there?", m: 2, a: "12", w: ["~{2/5} = {8/20}~, so there are 20 sweets", "~20 − 8~"] },
    { q: "The table shows the colours of the counters in a bag. One counter is picked at random. Find P(green).", svg: tab([["Colour", "Red", "Blue", "Green", "Yellow"], ["Frequency", "6", "4", "2", "8"]], "Red 6, blue 4, green 2, yellow 8.", 64), m: 2, a: "{1/10}", w: ["Total: 20", "~{2/20} = {1/10}~"] }
  ] },
  { name: "Section C – Fractions, decimals and percentages", qs: [
    { q: "Write each probability as a decimal and as a percentage.", cols: 3, parts: ["~{7/10}~", "~{3/5}~", "~{19/50}~"], m: 3, a: "(a) 0.7, 70% (b) 0.6, 60% (c) 0.38, 38%" },
    { q: "Which of these events is most likely? A: 0.45   B: ~{2/5}~   C: 42%", m: 1, a: "A", w: ["As decimals: 0.45, 0.4, 0.42"] },
    { q: "A dice is rolled. Are these pairs of events mutually exclusive?", parts: ["rolling a 2 and rolling an odd number", "rolling a 2 and rolling an even number"], m: 2, a: "(a) yes (b) no", w: ["(b) 2 is even, so both can happen at once"] },
    { q: "Write down the probability that each event does not happen.", cols: 3, parts: ["P(win) = ~{3/8}~", "P(late) = 0.15", "P(rain) = 64%"], m: 3, a: "(a) {5/8} (b) 0.85 (c) 36%" },
    { q: "The table shows the probabilities for a spinner.", svg: tab([["Colour", "Red", "Blue", "Green", "Yellow"], ["Probability", "0.3", "1/4", "", "15%"]], "Red 0.3, blue one quarter, green missing, yellow 15%.", 76), parts: ["Find P(green).", "Find P(red or blue)."], m: 3, a: "(a) 0.3 (b) 0.55", w: ["(a) ~1 − 0.3 − 0.25 − 0.15~", "(b) ~0.3 + 0.25~"] },
    { q: "P(A) = 0.2 and P(B) = 0.35. A and B are mutually exclusive. Find the probability that neither A nor B happens.", m: 2, a: "0.45", w: ["~1 − 0.2 − 0.35~"] }
  ] },
  { name: "Section D – Sample spaces and listing", qs: [
    { q: "A coin is flipped and a spinner numbered 1 to 4 is spun.", svg: COIN(false), parts: ["Complete the sample space diagram.", "Find P(heads and an even number)."], m: 3, a: "(b) {2/8} = {1/4}", asvg: COIN(true) },
    { q: "Two fair four-sided dice, numbered 1 to 4, are rolled. The scores are added.", svg: D4(false), parts: ["Complete the sample space diagram.", "Find P(total of 5).", "Find P(total more than 6)."], m: 4, a: "(b) {4/16} = {1/4} (c) {3/16}", asvg: D4(true) },
    { q: "A café sells cheese, ham or egg sandwiches, and tea or juice. List all the ways to choose one sandwich and one drink.", m: 2, a: "6 ways: cheese and tea, cheese and juice, ham and tea, ham and juice, egg and tea, egg and juice" },
    { q: "Ice cream comes in four flavours: A, B, C and D. List all the ways to choose two different flavours.", m: 2, a: "6 ways: AB, AC, AD, BC, BD, CD", w: ["AB is the same choice as BA"] },
    { q: "List all the ways to arrange the letters C, A and T.", m: 2, a: "6 ways: CAT, CTA, ACT, ATC, TCA, TAC" },
    { q: "Spot the mistake. This spinner has three equal sections. Finn writes:", svg: sp(["Red", "Red", "Blue"], "A spinner with three equal sections: red, red and blue.", 50), lines: ["It lands on red or blue, so P(red) = {1/2}"], after: "Explain Finn's mistake, then write the correct answer.", m: 2, a: "{2/3}", w: ["The two colours are not equally likely", "2 of the 3 equal sections are red"] }
  ] }
], [
  { q: "Rob has more than four coins in his pocket. They are worth 25p altogether. The probability that a coin picked at random is a 1p coin is ~{1/4}~. List all the coins in Rob's pocket.", m: 3, a: "1p, 1p, 2p, 2p, 2p, 2p, 5p, 10p", w: ["With 8 coins, 2 are 1p. The other 6 coins make 23p", "With 4 or 12 coins it does not work"] },
  { q: "Two fair spinners are spun and the scores are added. One has sections 1, 2 and 3. The other has sections 3, 4, 5 and 6. (a) Draw a sample space diagram. (b) Put these in order, least likely first: the total is even, the total is 9, the total is more than 7.", m: 4, a: "(b) total is 9 ({1/12}), more than 7 ({3/12}), even ({6/12})", asvg: tab([["+", "3", "4", "5", "6"], ["1", "4", "5", "6", "7"], ["2", "5", "6", "7", "8"], ["3", "6", "7", "8", "9"]], "Sample space diagram for the totals.", 56) },
  { q: "A bag has blue, red, green and yellow counters. The table shows the probability of picking each colour. (a) Explain why there cannot be 10 counters in the bag. (b) Work out the smallest possible number of red counters.", svg: tab([["Colour", "Blue", "Red", "Green", "Yellow"], ["Probability", "0.4", "0.25", "0.2", "0.15"]], "Blue 0.4, red 0.25, green 0.2, yellow 0.15.", 76), m: 3, a: "(a) 0.25 × 10 = 2.5, which is not a whole number of counters (b) 5", w: ["(b) Every colour must be a whole number: the smallest total is 20", "~0.25 × 20~"] },
  { q: "A prize wheel has 10 equal sections. P(holiday) = 10%, P(10 points) = ~{3/10}~ and P(lose 20 points) = 0.2. The other sections are \"spin again\". (a) Find P(spin again). (b) How many sections are \"spin again\"?", m: 2, a: "(a) 0.4 (b) 4", w: ["~1 − 0.1 − 0.3 − 0.2~"] },
  { q: "Which spinner gives a better chance of landing on 4? Explain your answer.", svg: side([sp(["1", "2", "3", "4", "4", "5"], "", 70), sp(["4", "4", "4", "1", "2", "3", "5", "6", "7", "8"], "", 70)], ["A", "B"], "Spinner A has 6 equal sections: 1, 2, 3, 4, 4, 5. Spinner B has 10 equal sections: 4, 4, 4, 1, 2, 3, 5, 6, 7, 8.", 24), m: 2, a: "Spinner A", w: ["A: ~{2/6} = {1/3}~", "B: ~{3/10}~, which is less than ~{1/3}~"] }
]);
})();
