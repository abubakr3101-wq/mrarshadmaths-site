// Year 7 Summer: Angles. Style guide: docs/worksheet-style.md
// Built to match the Sparx learning points for each code, in order.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { shp, side, rays, protractor } = window.Y7D;
// An angle of deg, with its first arm at r0 (degrees anticlockwise from east).
const A = (deg, r0 = 0, lab = "", label) => rays({ rays: [r0, r0 + deg], arcs: [[r0, r0 + deg, lab]] }, label || `An angle${lab ? " labelled " + lab : ""}.`);
// An angle to measure with a real protractor: no label, longer arms.
const M = (deg, r0 = 0) => rays({ rays: [r0, r0 + deg], arcs: [[r0, r0 + deg, "", 24]], len: 120 }, "An angle to measure.");
// A base line with a point marked at its left end, ready for drawing an angle.
const base = (p = "X", full) => rays({ rays: [0], len: 120, ctr: p, ctrd: [-6, 22], crop: full ? "full" : "upper" }, `A line with point ${p} marked at one end, with space around it to draw.`);
const P = (deg, left) => protractor({ deg, left }, `A protractor measuring an angle${left ? " from the left-hand zero line" : ""}.`);
// Triangle with base angles a and b on a base of length L.
const tri = (a, b, L = 6) => { const ta = Math.tan(a * Math.PI / 180), tb = Math.tan(b * Math.PI / 180), x = L * tb / (ta + tb); return [[0, 0], [L, 0], [x, -x * ta]]; };

// ---------- M502 Types of angles ----------
const QUAD = [[0, 4], [2, 0], [6, 1], [6, 4]];
const quad = (o = {}) => shp({ pts: QUAD, vl: ["A", "B", "C", "D"], ra: [3], ...o }, "Quadrilateral ABCD. Angle A is acute, angle B is obtuse, angle C is obtuse and angle D is a right angle.");
const DART = [[0, 0], [6, 2], [0, 4], [2, 2]];
NOTES.M502 = {
  notes: [
    { h: "Turns and degrees" },
    { p: "We measure turns in **degrees** (°). A full turn is 360°." },
    { key: ["Quarter turn = 90°", "Half turn = 180°", "Three-quarter turn = 270°", "Full turn = 360°"] },
    { ex: { q: "A robot makes a half turn, then a quarter turn. How many degrees does it turn in total?", w: ["180 + 90", "**270°**"] } },
    { h: "Types of angle" },
    { table: { head: ["Type", "Size"], rows: [["Acute", "less than 90°"], ["Right angle", "exactly 90°"], ["Obtuse", "more than 90° but less than 180°"], ["Straight line", "exactly 180°"], ["Reflex", "more than 180° but less than 360°"]] } },
    { ex: { q: "Write the type of each angle.", svg: side([A(50), A(90, 30), A(130), A(240)], ["a", "b", "c", "d"], "Four angles: a is less than a right angle, b is a right angle, c is between a right angle and a straight line, d is more than a straight line."), w: ["a: **acute**", "b: **right angle**", "c: **obtuse**", "d: **reflex**"] } },
    { h: "Naming angles with three letters" },
    { p: "**Angle ABC** means the angle at **B**, between the lines BA and BC. The middle letter is always the corner." },
    { ex: { q: "What type of angle is a) angle ABC b) angle DAB c) angle CDA?", svg: quad(), w: ["a) the angle at B: **obtuse**", "b) the angle at A: **acute**", "c) the angle at D: **right angle**"] } },
    { tip: "A right angle is marked with a small square, not an arc." }
  ],
  sheet: {
    title: "Types of Angles",
    toolkit: ["Acute < 90°, right angle = 90°, obtuse between 90° and 180°, reflex > 180°", "Quarter turn 90°, half turn 180°, full turn 360°", "Angle ABC is the angle at B"],
    sections: [
      { name: "Section A – Fluency", note: "Write the type of each angle.", cols: true, qs: [
        { q: "", svg: A(35), a: "Acute" },
        { q: "", svg: A(120, 20), a: "Obtuse" },
        { q: "", svg: A(90, 60), a: "Right angle" },
        { q: "", svg: A(250), a: "Reflex" },
        { q: "", svg: A(165, 10), a: "Obtuse" },
        { q: "", svg: A(300, 90), a: "Reflex" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Angle", "Type of angle"], rows: [
        { cells: ["65°", null], ans: [null, "Acute"] },
        { cells: ["145°", null], ans: [null, "Obtuse"] },
        { cells: ["90°", null], ans: [null, "Right angle"] },
        { cells: ["210°", null], ans: [null, "Reflex"] },
        { cells: ["179°", null], ans: [null, "Obtuse"] },
        { cells: ["330°", null], ans: [null, "Reflex"] }
      ] } },
      { name: "Section C – Applied", qs: [
        { q: "A robot turns a quarter turn, then another quarter turn, then a half turn. How many degrees does it turn in total?", a: "360°", w: ["90 + 90 + 180"] },
        { q: "The minute hand of a clock moves from 12 to 9. What fraction of a turn is this? How many degrees?", a: "Three-quarters of a turn, 270°" },
        { q: "What type of angle is a) angle BCD b) angle ADC c) angle ABC?", svg: quad(), a: "a) obtuse  b) right angle  c) obtuse" },
        { q: "Triangle PQR has one obtuse angle. Name the obtuse angle using three letters.", svg: shp({ pts: [[0, 3], [2, 1.6], [7, 3]], vl: ["P", "Q", "R"] }, "Triangle PQR. The angle at Q is obtuse."), a: "Angle PQR" }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "An angle is three times as big as a right angle. What type of angle is it?", a: "Reflex", w: ["3 × 90 = 270°"] },
        { q: "Two acute angles are put together to make one bigger angle. Can the new angle be obtuse? Give an example.", a: "Yes, for example 50° + 60° = 110°" },
        { q: "Shape WXYZ has one reflex angle. Name it using three letters.", svg: shp({ pts: DART, vl: ["W", "X", "Y", "Z"], vlo: { 3: [-24, 5] } }, "Arrowhead shape WXYZ. The angle at Z points inwards."), a: "Angle WZY (or YZW)", w: ["The inside angle at Z is more than 180°"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "What type of angle is 190°?", lines: ["190° is obtuse because it is bigger than 90°"], a: "Reflex", w: ["Obtuse angles are less than 180°. 190° is more than 180°"] },
        { q: "Which corner is angle PQR at?", lines: ["Angle PQR is at P because P comes first"], a: "At Q", w: ["The middle letter is the corner"] }
      ] }
    ],
    ext: { qs: [
      { q: "How many degrees does the minute hand of a clock turn through in 20 minutes?", a: "120°", w: ["20 minutes is {1/3} of an hour", "360 ÷ 3"] },
      { q: "A robot faces north. It turns 90° clockwise, then 180° clockwise, then 270° clockwise. Which way is it facing now?", a: "South", w: ["90 + 180 + 270 = 540°", "540 − 360 = 180°, a half turn from north"] },
      { q: "Can a triangle have two obtuse angles? Explain your answer.", a: "No", w: ["Two obtuse angles would add to more than 180°, so the sides could never meet"] },
      { q: "Name every acute angle in quadrilateral ABCD using three letters. Is there a reflex angle inside the shape?", svg: quad(), a: "Angle DAB only. No reflex angle", w: ["B and C are obtuse, D is a right angle"] }
    ] }
  }
};

// ---------- M541 Estimating angles ----------
const OBT = tri(25, 40);
NOTES.M541 = {
  notes: [
    { h: "Use angles you know" },
    { p: "Compare the angle with ones you know well." },
    { key: ["Half a right angle = 45°", "Right angle = 90°", "Straight line = 180°", "Three-quarter turn = 270°", "Full turn = 360°"] },
    { ex: { q: "Estimate the size of the angle.", svg: A(80), w: ["A bit less than a right angle", "About **80°**"] } },
    { ex: { q: "Estimate the size of the angle.", svg: A(160, 10), w: ["Obtuse, close to a straight line", "About **160°**"] } },
    { h: "Reflex angles" },
    { ex: { q: "Estimate the size of the reflex angle.", svg: A(350), w: ["Almost a full turn. The gap is small, about 10°", "360 − 10", "About **350°**"] } },
    { h: "Angles in shapes" },
    { ex: { q: "Estimate the size of the obtuse angle in the triangle.", svg: shp({ pts: OBT, angs: [[2, "x", 18]] }, "A triangle with one obtuse angle x at the top."), w: ["More than a right angle, less than a straight line", "About **115°**"] } },
    { tip: "First decide the type of angle. Then your estimate must fit that type." }
  ],
  sheet: {
    title: "Estimating Angles",
    intro: "Do not measure. Give each estimate to the nearest 10°.",
    toolkit: ["Half a right angle 45°, right angle 90°, straight line 180°, full turn 360°", "Decide the type of angle first"],
    sections: [
      { name: "Section A – Fluency", note: "Estimate the size of each angle.", cols: true, qs: [
        { q: "", svg: A(30), a: "About 30° (20° to 40°)" },
        { q: "", svg: A(80, 40), a: "About 80° (70° to 90°)" },
        { q: "", svg: A(140), a: "About 140° (130° to 150°)" },
        { q: "", svg: A(100, 20), a: "About 100° (90° to 110°)" },
        { q: "", svg: A(170), a: "About 170° (160° to 180°)" },
        { q: "", svg: A(60, 70), a: "About 60° (50° to 70°)" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Description", "Size"], rows: [
        { cells: ["Half a right angle", null], ans: [null, "45°"] },
        { cells: ["One third of a right angle", null], ans: [null, "30°"] },
        { cells: ["A right angle and a half", null], ans: [null, "135°"] },
        { cells: ["Three right angles", null], ans: [null, "270°"] },
        { cells: ["A straight line and a half of a right angle", null], ans: [null, "225°"] }
      ] } },
      { name: "Section C – Reflex angles", note: "Estimate the size of each reflex angle.", cols: true, qs: [
        { q: "", svg: A(200), a: "About 200° (190° to 210°)" },
        { q: "", svg: A(280, 30), a: "About 280° (270° to 290°)" },
        { q: "", svg: A(330), a: "About 330° (320° to 340°)" }
      ] },
      { name: "Section D – Angles in shapes", qs: [
        { q: "Estimate the size of the obtuse angle in this triangle.", svg: shp({ pts: tri(20, 30), angs: [[2, "x", 18]] }, "A wide triangle with an obtuse angle x at the top."), a: "About 130° (120° to 140°)", w: ["The angle is 130°"] },
        { q: "Estimate the sizes of angles p, q and r.", svg: shp({ pts: [[0, 0], [5, 0], [5, 4], [2.5, 1.5], [0, 4]], angs: [[0, "p", 20], [3, "q", 20], [1, "r", 20]] }, "A five-sided shape with a dent. Angle p is at the top left corner, q is a reflex angle at the dent and r is at the top right corner."), a: "p ≈ 90°, q ≈ 270°, r ≈ 90°", w: ["p and r are right angles", "q points inwards, about 270°"] },
        { q: "Put these angles in order of size, smallest first.", svg: side([A(110), A(45, 30), A(300), A(85)], ["A", "B", "C", "D"], "Four angles: A is obtuse, B is half a right angle, C is reflex, D is just under a right angle."), a: "B, D, A, C" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write a better estimate.", qs: [
        { q: "Estimate the size of the angle.", svg: A(120), lines: ["About 60°"], a: "About 120°", w: ["The angle is obtuse, so it must be more than 90°"] },
        { q: "Estimate the size of the reflex angle.", svg: A(300), lines: ["About 60°"], a: "About 300°", w: ["60° is the small angle on the other side", "360 − 60 = 300"] }
      ] }
    ],
    ext: { qs: [
      { q: "Estimate the angle between the hands of a clock at 4 o'clock. Then work it out exactly.", a: "120°", w: ["Each hour is 360 ÷ 12 = 30°", "4 × 30"] },
      { q: "Estimate each angle inside a regular hexagon.", svg: shp({ pts: window.Y7D.reg(6, 3, 0, 0, 0) }, "A regular hexagon."), a: "About 120° (each is exactly 120°)" },
      { q: "Ali estimates an angle as 95°. Bea estimates it as 85°. The angle is a right angle. Whose estimate is better?", a: "Both are equally good: each is 5° away" },
      { q: "Draw, without a protractor, an angle you think is 45°. Then measure it. How close were you?", a: "Answers will vary" }
    ] }
  }
};

// ---------- M780 Measuring angles ----------
const T3 = tri(50, 60);
NOTES.M780 = {
  notes: [
    { h: "Using a protractor" },
    { key: ["Put the centre cross on the corner of the angle", "Line up the zero line with one arm", "Count up from **that** 0 to the other arm", "Check the answer fits the type of angle"] },
    { ex: { q: "What is the size of the angle?", svg: P(50), w: ["The arm on the right is on 0 of the outer scale", "Count up the outer scale: the other arm is at 50", "The angle is acute, so **50°**", "(The inner scale says 130. That is the wrong scale.)"] } },
    { ex: { q: "What is the size of the angle?", svg: P(155, true), w: ["The arm on the left is on 0 of the inner scale", "Count up the inner scale", "The angle is obtuse, so **155°**"] } },
    { h: "Reflex angles" },
    { p: "A protractor only goes up to 180°. Measure the small angle, then take it away from 360°." },
    { ex: { q: "What is the size of the reflex angle?", svg: A(305), w: ["The small angle measures 55°", "360 − 55", "**305°**"] } },
    { tip: "If the arms are too short to reach the scale, extend them with a ruler first." }
  ],
  sheet: {
    title: "Measuring Angles",
    toolkit: ["Centre on the corner, 0 on one arm, count up from that 0", "Acute: answer under 90°. Obtuse: answer over 90°", "Reflex angle = 360° − small angle"],
    sections: [
      { name: "Section A – Read the protractor", note: "Write the size of each angle.", qs: [
        { q: "", svg: P(30), a: "30°" },
        { q: "", svg: P(40, true), a: "40°" },
        { q: "", svg: P(125), a: "125°" },
        { q: "", svg: P(145, true), a: "145°" }
      ] },
      { name: "Section B – Complete the table", note: "The small angle and the reflex angle make a full turn.", table: { head: ["Small angle", "Reflex angle"], rows: [
        { cells: ["60°", null], ans: [null, "300°"] },
        { cells: ["105°", null], ans: [null, "255°"] },
        { cells: [null, "310°"], ans: ["50°", null] },
        { cells: ["35°", null], ans: [null, "325°"] },
        { cells: [null, "200°"], ans: ["160°", null] }
      ] } },
      { name: "Section C – Measure", note: "Use your protractor to measure each angle. Answers within 2° are fine.", cols: 2, qs: [
        { q: "", svg: M(40), a: "40°" },
        { q: "", svg: M(75, 30), a: "75°" },
        { q: "", svg: M(125, 10), a: "125°" },
        { q: "", svg: M(160, 0), a: "160°" }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Measure the reflex angle.", svg: M(230, 0), a: "230°", w: ["The small angle is 130°", "360 − 130"] },
        { q: "Measure the reflex angle.", svg: M(305, 60), a: "305°", w: ["The small angle is 55°", "360 − 55"] },
        { q: "Measure the three angles in the triangle. Add them up. What do you notice?", svg: shp({ pts: T3, vl: ["A", "B", "C"] }, "Triangle ABC."), a: "A = 50°, B = 60°, C = 70°. They add to 180°" }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "What is the size of the angle?", svg: P(40), lines: ["The angle is 140°"], a: "40°", w: ["The student read the wrong scale. The angle is acute, so it is less than 90°"] },
        { q: "The small angle is 70°. Find the reflex angle.", lines: ["180 − 70 = 110°"], a: "290°", w: ["A full turn is 360°, not 180°", "360 − 70"] }
      ] }
    ],
    ext: { qs: [
      { q: "Measure the four angles of the quadrilateral. Find their total.", svg: shp({ pts: [[0, 4], [1.5, 0], [6, 0], [7, 4]], vl: ["P", "Q", "R", "S"] }, "Quadrilateral PQRS."), a: "P ≈ 69°, Q ≈ 111°, R ≈ 104°, S ≈ 76°. Total 360°" },
      { q: "Sam says: \"My protractor reads 65 and 115 for this angle, so I cannot tell which it is.\" How can Sam decide?", a: "Decide if the angle is acute or obtuse first. Acute means 65°, obtuse means 115°" },
      { q: "Measure angle x and angle y. What do they add up to?", svg: rays({ rays: [0, 70, 180], arcs: [[0, 70, "x"], [70, 180, "y", 36]], len: 120 }, "Two angles x and y next to each other on a straight line."), a: "x = 70°, y = 110°. Total 180°" },
      { q: "The two hands of a clock show 5 o'clock. Work out the reflex angle between the hands.", a: "210°", w: ["Small angle: 5 × 30 = 150°", "360 − 150"] }
    ] }
  }
};

// ---------- M331 Drawing angles ----------
NOTES.M331 = {
  notes: [
    { h: "Drawing an angle" },
    { key: ["Draw a straight line with a ruler. Mark the point where the angle goes", "Put the centre cross on the point and the zero line along your line", "Count up from the 0 on your line to the angle you want and make a small mark", "Take the protractor away. Join the point to the mark with a ruler", "Label the angle"] },
    { ex: { q: "Draw an angle of 30° at X.", svg: A(30, 0, "30°"), w: ["Centre on X, 0 on the line", "Count 0, 10, 20, **30**, mark, join"] } },
    { ex: { q: "Draw an angle of 145°.", svg: A(145, 0, "145°"), w: ["It is obtuse, so the arm must lean back past the 90 mark", "Count up to **145** on the scale that starts at 0 on your line"] } },
    { h: "Reflex angles" },
    { ex: { q: "Draw an angle of 335°.", svg: A(335, 0, "335°"), w: ["360 − 335 = 25", "Draw a 25° angle", "The reflex angle is the angle on the outside. Mark it with an arc"] } },
    { tip: "Always check: does the angle you drew look acute, obtuse or reflex as it should?" }
  ],
  sheet: {
    title: "Drawing Angles",
    intro: "You need a sharp pencil, a ruler and a protractor.",
    toolkit: ["Centre on the point, 0 on the line, count from that 0", "Mark, then join with a ruler", "Reflex: draw 360° − angle, then mark the outside"],
    sections: [
      { name: "Section A – Fluency", note: "Draw each angle at X. Check with your teacher or a partner.", cols: 2, qs: [
        { q: "30°", svg: base(), a: "30°", asvg: A(30, 0, "30°") },
        { q: "60°", svg: base(), a: "60°", asvg: A(60, 0, "60°") },
        { q: "80°", svg: base(), a: "80°", asvg: A(80, 0, "80°") },
        { q: "115°", svg: base(), a: "115°", asvg: A(115, 0, "115°") },
        { q: "145°", svg: base(), a: "145°", asvg: A(145, 0, "145°") },
        { q: "165°", svg: base(), a: "165°", asvg: A(165, 0, "165°") }
      ] },
      { name: "Section B – Complete the table", note: "To draw a reflex angle, draw the small angle instead.", table: { head: ["Reflex angle", "Small angle to draw"], rows: [
        { cells: ["300°", null], ans: [null, "60°"] },
        { cells: ["250°", null], ans: [null, "110°"] },
        { cells: ["335°", null], ans: [null, "25°"] },
        { cells: ["200°", null], ans: [null, "160°"] },
        { cells: [null, "45°"], ans: ["315°", null] }
      ] } },
      { name: "Section C – Reflex angles", note: "Draw each reflex angle at X.", cols: 2, qs: [
        { q: "210°", svg: base("X", true), a: "210°", asvg: A(210, 0, "210°") },
        { q: "290°", svg: base("X", true), a: "290°", asvg: A(290, 0, "290°") }
      ] },
      { name: "Section D – Applied", qs: [
        { q: "Draw a line AB 8 cm long. At A, draw an angle of 50°. At B, draw an angle of 60° on the same side. Extend the lines until they meet at C. Measure angle ACB.", a: "70°", asvg: shp({ pts: tri(50, 60), vl: ["A", "B", "C"], angs: [[0, "50°", 24], [1, "60°", 24], [2, "70°", 20]] }, "Triangle ABC with angles 50°, 60° and 70°.") },
        { q: "Draw a triangle with a base of 7 cm and base angles of 40° and 40°. Measure the third angle. What type of triangle is it?", a: "100°. It is isosceles", w: ["Two equal base angles"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then say what should be done.", qs: [
        { q: "Draw an angle of 70° at X.", svg: A(110, 0, "", "Angle drawn by a student. It is obtuse."), lines: ["I put the centre on X and counted up to 70 on the scale that starts at 0 on the left"], a: "The angle drawn is 110°", w: ["Count up from the 0 that sits on your line. 70° is acute, so the arm should lean forwards"] },
        { q: "Draw an angle of 250°.", lines: ["250 − 180 = 70, so I drew a 70° angle"], a: "Draw 110°, then mark the outside angle", w: ["A full turn is 360°", "360 − 250 = 110"] }
      ] }
    ],
    ext: { qs: [
      { q: "Draw an isosceles triangle with a base of 6 cm and base angles of 65°. Measure the top angle.", a: "50°", asvg: shp({ pts: tri(65, 65), angs: [[0, "65°", 24], [1, "65°", 24], [2, "50°", 20]] }, "Isosceles triangle with base angles 65° and top angle 50°.") },
      { q: "Draw a line PQ 6 cm long. At P draw an angle of 90°. Make that new line 6 cm long. What shape can you finish?", a: "A square (or a right-angled isosceles triangle)" },
      { q: "Draw an angle of 120°, then draw a line that cuts it into two equal angles. How big is each one?", a: "60°" },
      { q: "Draw any reflex angle. Ask a partner to measure it. Were they correct to within 2°?", a: "Answers will vary" }
    ] }
  }
};

// ---------- Your turn and Fill in the gaps ----------
const TYPES = ["acute", "right angle", "obtuse", "reflex"];
const ty = i => ({ pick: TYPES, i });
NOTES.M502.t = [
  ["A wheel makes a three-quarter turn, then a half turn. How many degrees does it turn in total?", 450, "A three-quarter turn is 270°. A half turn is 180°.", ["270 + 180", "450°"], { u: "°" }],
  ["Write the type of each angle.", [["a", ty(2)], ["b", ty(3)], ["c", ty(0)]], "Acute: less than 90°. Obtuse: between 90° and 180°. Reflex: more than 180°.", ["a: **obtuse**", "b: **reflex**", "c: **acute**"], { svg: side([A(120), A(220), A(35)], ["a", "b", "c"], "Three angles: a is between a right angle and a straight line, b is more than a straight line, c is less than a right angle.") }],
  ["Use the quadrilateral ABCD above. What type of angle is a) angle BCD b) angle ADC?", [["a) angle BCD", ty(2)], ["b) angle ADC", ty(1)]], "The middle letter tells you which corner the angle is at.", ["a) the angle at C: **obtuse**", "b) the angle at D: **right angle**"]]
];
NOTES.M502.g = [["An [?acute] angle is less than 90°.", "An angle between 90° and 180° is [?obtuse].", "A full turn is [?360]°."], ["acute", "obtuse", "reflex", "360", "180"]];
NOTES.M541.t = [
  ["Estimate the size of the angle.", { kind: "num", ans: 40, tol: 10, near: "Close! Look again: is it nearer to half a right angle (45°)?" }, "Compare it with half a right angle (45°).", ["A bit less than half a right angle", "About 40°"], { svg: A(40), u: "°", hint: "Compare it with half a right angle (45°)." }],
  ["Estimate the size of the angle.", { kind: "num", ans: 130, tol: 10 }, "It's obtuse. Is it nearer 90° or 180°?", ["Obtuse, about halfway between 90° and 180°", "About 130°"], { svg: A(130, 20), u: "°" }],
  ["Estimate the size of the reflex angle.", { kind: "num", ans: 300, tol: 10 }, "Estimate the small angle first, then take it from 360°.", ["The small angle is about 60°", "360 − 60", "About 300°"], { svg: A(300), u: "°" }],
  ["Estimate the size of the obtuse angle y in the triangle.", { kind: "num", ans: 120, tol: 10 }, "More than 90° but well less than 180°.", ["More than a right angle, less than a straight line", "About 120°"], { svg: shp({ pts: tri(25, 35), angs: [[2, "y", 18]] }, "A triangle with one obtuse angle y at the top."), u: "°" }]
];
NOTES.M541.g = [["Half a right angle is [?45]°.", "An angle a bit less than a straight line could be about [?170]°."], ["45", "90", "170", "350"]];
NOTES.M780.t = [
  ["What is the size of the angle?", 70, "Find the arm on 0. Count up from that 0.", ["The arm on the right is on 0 of the outer scale", "The angle is acute: 70°"], { svg: P(70), u: "°" }],
  ["What is the size of the angle?", 125, "The left arm is on the 0 of the inner scale. Count up from there.", ["Inner scale from 0", "The angle is obtuse: 125°"], { svg: P(125, true), u: "°" }],
  ["The small angle measures 72°. What is the size of the reflex angle?", 288, "The reflex angle and the small angle make a full turn.", ["360 − 72", "288°"], { u: "°" }]
];
NOTES.M780.g = [["Put the centre [?cross] of the protractor on the corner of the angle.", "Count up from the [?0|zero] on one arm.", "An obtuse angle must measure between 90° and [?180]°."], ["cross", "0", "180", "360"]];
NOTES.M331.t = [
  ["To draw an angle of 40°, you put the centre on the point and the 0 line along your line. Which number do you count up to?", 40, "Count up from the 0 on your line.", ["Count 0, 10, 20, 30, 40", "40"]],
  ["You are drawing an angle of 115°. Which type of angle should it look like?", ty(2), "115° is between 90° and 180°.", ["115° is obtuse: the arm leans back past the 90 mark"]],
  ["To draw a reflex angle of 310°, what size small angle do you draw first?", 50, "The reflex angle and the small angle add up to 360°.", ["360 − 310 = 50", "Draw 50°, then mark the outside angle"], { u: "°" }]
];
NOTES.M331.g = [["To draw a reflex angle of 300°, first draw an angle of [?60]°.", "Always draw angles with a sharp pencil, a ruler and a [?protractor]."], ["60", "300", "protractor", "compass"]];
})();
