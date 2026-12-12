// Year 9 Autumn: Constructions. Style guide: docs/worksheet-style.md
// All construction diagrams are computed exactly, so the arcs really do cross where the lines go.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;
const { svg, t, ln, dot, arc, poly, pol, rightAngle, PEN } = window.D;
const R2D = 180 / Math.PI;
const ang = (from, to) => Math.atan2(-(to[1] - from[1]), to[0] - from[0]) * R2D; // maths angle of vector
const mark = (c, p, a0, spread = 14) => arc(c[0], c[1], Math.hypot(p[0] - c[0], p[1] - c[1]), a0 - spread, a0 + spread, { c: PEN, w: 1.6 });
const lab = (p, s, dx, dy) => t(p[0] + dx, p[1] + dy, s, { size: 16, b: true });

// Angle at vertex V between directions rot and rot + th (degrees, anticlockwise).
// stage: 0 = angle only, 1 = first arc, 2 = crossing arcs, 3 = full bisector.
function angBis(th, o = {}) {
  const rot = o.rot || 0, L = o.L || 170, r1 = o.r1 || 62, W = o.W || 240, H = o.H || 170;
  const V = o.V || [30, H - 25];
  const A = pol(V[0], V[1], L, rot), B = pol(V[0], V[1], L, rot + th);
  let s = ln(...V, ...A) + ln(...V, ...B);
  const st = o.stage == null ? 0 : o.stage;
  const P1 = pol(V[0], V[1], r1, rot), P2 = pol(V[0], V[1], r1, rot + th);
  const h = th / 2 * Math.PI / 180, r2 = Math.max(o.r2 || 55, r1 * Math.sin(h) + 22);
  const d = r1 * Math.cos(h) + Math.sqrt(r2 * r2 - r1 * r1 * Math.sin(h) ** 2);
  const Q = pol(V[0], V[1], d, rot + th / 2);
  if (th > 180) s += arc(V[0], V[1], 20, rot, rot + th, { w: 1.4 });
  if (st >= 1) s += arc(V[0], V[1], r1, rot - 10, rot + th + 10, { c: PEN, w: 1.6 });
  if (st >= 2) s += mark(P1, Q, ang(P1, Q)) + mark(P2, Q, ang(P2, Q));
  if (st >= 3) s += ln(...V, ...pol(V[0], V[1], Math.min(L, d + 40), rot + th / 2), { c: PEN, w: 2 });
  if (o.labels) s += lab(A, o.labels[0], 0, 14) + lab(V, o.labels[1], th > 180 ? 0 : -12, th > 180 ? 30 : 4) + lab(B, o.labels[2], -6, -10);
  return svg(W, H, s, o.label || `An angle of ${th} degrees${st >= 3 ? " with its bisector constructed" : ""}.`, o.max || W);
}

// Perpendicular bisector of AB. stage: 0 line only, 1 arcs from A, 2 arcs from both, 3 full.
function perpBis(A, B, o = {}) {
  const W = o.W || 260, H = o.H || 190, st = o.stage == null ? 0 : o.stage;
  const M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], half = Math.hypot(B[0] - A[0], B[1] - A[1]) / 2;
  const r = half * (o.k || 1.35), hgt = Math.sqrt(r * r - half * half);
  const n = [-(B[1] - A[1]) / (2 * half), (B[0] - A[0]) / (2 * half)];
  const X1 = [M[0] + n[0] * hgt, M[1] + n[1] * hgt], X2 = [M[0] - n[0] * hgt, M[1] - n[1] * hgt];
  let s = ln(...A, ...B) + dot(...A) + dot(...B);
  if (st >= 1) s += mark(A, X1, ang(A, X1), 18) + mark(A, X2, ang(A, X2), 18);
  if (st >= 2) s += mark(B, X1, ang(B, X1), 18) + mark(B, X2, ang(B, X2), 18);
  if (st >= 3) { const e = 18; s += ln(X1[0] + n[0] * e, X1[1] + n[1] * e, X2[0] - n[0] * e, X2[1] - n[1] * e, { c: PEN });
    if (o.ra !== false) s += rightAngle(M[0], M[1], [(B[0] - A[0]) / (2 * half), (B[1] - A[1]) / (2 * half)], n.map(v => -v), 10); }
  const la = o.labels || ["A", "B"];
  s += lab(A, la[0], -14, 0) + lab(B, la[1], 14, 0) + (o.extra || "");
  return svg(W, H, s, o.label || `Line ${la[0]}${la[1]}${st >= 3 ? " with its perpendicular bisector constructed" : ""}.`, o.max || W);
}

// Perpendicular from point P (above) to a horizontal line at height y.
function perpFrom(P, y, o = {}) {
  const W = o.W || 280, H = o.H || 200, st = o.stage == null ? 0 : o.stage, r = o.r || (y - P[1]) * 1.4;
  const a = Math.sqrt(r * r - (y - P[1]) ** 2), X1 = [P[0] - a, y], X2 = [P[0] + a, y], Q = [P[0], 2 * y - P[1]];
  let s = ln(15, y, W - 15, y) + dot(...P) + lab(P, o.p || "P", 0, -16);
  if (st >= 1) s += arc(P[0], P[1], r, ang(P, X1) - 8, ang(P, X2) + 8, { c: PEN, w: 1.6 });
  if (st >= 2) s += mark(X1, Q, ang(X1, Q)) + mark(X2, Q, ang(X2, Q));
  if (st >= 3) s += ln(P[0], P[1], P[0], Math.min(H - 6, Q[1] + 12), { c: PEN }) + rightAngle(P[0], y, [1, 0], [0, -1], 10);
  return svg(W, H, s, o.label || `Point ${o.p || "P"} above a line${st >= 3 ? ", with the perpendicular from the point to the line constructed" : ""}.`, o.max || W);
}

// Perpendicular at point P on a horizontal line.
function perpAt(P, o = {}) {
  const W = o.W || 280, H = o.H || 180, st = o.stage == null ? 0 : o.stage, a = o.a || 50, r = o.r || 80;
  const X1 = [P[0] - a, P[1]], X2 = [P[0] + a, P[1]], Q = [P[0], P[1] - Math.sqrt(r * r - a * a)];
  let s = ln(15, P[1], W - 15, P[1]) + dot(...P) + lab(P, o.p || "P", 0, 18);
  if (st >= 1) s += arc(P[0], P[1], a, 150, 210, { c: PEN, w: 1.6 }) + arc(P[0], P[1], a, -30, 30, { c: PEN, w: 1.6 });
  if (st >= 2) s += mark(X1, Q, ang(X1, Q)) + mark(X2, Q, ang(X2, Q));
  if (st >= 3) s += ln(P[0], P[1], P[0], Q[1] - 18, { c: PEN }) + rightAngle(P[0], P[1], [1, 0], [0, -1], 10);
  return svg(W, H, s, o.label || `Point ${o.p || "P"} on a line${st >= 3 ? ", with the perpendicular at P constructed" : ""}.`, o.max || W);
}

// Triangle with all three angle bisectors (meeting at the incentre).
const TRI = [[30, 170], [270, 170], [110, 30]];
function triBis(show) {
  let s = poly(TRI) + lab(TRI[0], "A", -10, 8) + lab(TRI[1], "B", 10, 8) + lab(TRI[2], "C", 0, -14);
  if (show) {
    const [A, B, C] = TRI, d = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
    const a = d(B, C), b = d(A, C), c = d(A, B), P = a + b + c;
    const I = [(a * A[0] + b * B[0] + c * C[0]) / P, (a * A[1] + b * B[1] + c * C[1]) / P];
    [A, B, C].forEach(V => { const u = [I[0] - V[0], I[1] - V[1]], k = 1 + 30 / d(V, I); s += ln(...V, V[0] + u[0] * k, V[1] + u[1] * k, { c: PEN, w: 1.6 }); });
    s += dot(...I, { c: PEN });
  }
  return svg(300, 195, s, show ? "Triangle ABC with all three angle bisectors meeting at one point." : "Triangle ABC.", 300);
}
function triPerp(show) {
  let s = poly(TRI) + lab(TRI[0], "A", -10, 8) + lab(TRI[1], "B", 10, 8) + lab(TRI[2], "C", 0, -14);
  if (show) {
    const [A, B, C] = TRI;
    const D = 2 * (A[0] * (B[1] - C[1]) + B[0] * (C[1] - A[1]) + C[0] * (A[1] - B[1]));
    const sq = p => p[0] * p[0] + p[1] * p[1];
    const O = [(sq(A) * (B[1] - C[1]) + sq(B) * (C[1] - A[1]) + sq(C) * (A[1] - B[1])) / D, (sq(A) * (C[0] - B[0]) + sq(B) * (A[0] - C[0]) + sq(C) * (B[0] - A[0])) / D];
    [[A, B], [B, C], [C, A]].forEach(([p, q]) => { const M = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], u = [O[0] - M[0], O[1] - M[1]], L = Math.hypot(...u) || 1;
      const n = [-(q[1] - p[1]), q[0] - p[0]], nl = Math.hypot(...n), un = n.map(v => v / nl);
      s += ln(M[0] - un[0] * 30, M[1] - un[1] * 30, M[0] + un[0] * (L + 30) * Math.sign(un[0] * u[0] + un[1] * u[1] || 1), M[1] + un[1] * (L + 30) * Math.sign(un[0] * u[0] + un[1] * u[1] || 1), { c: PEN, w: 1.6 }); });
    const rr = Math.hypot(A[0] - O[0], A[1] - O[1]);
    s += dot(...O, { c: PEN }) + `<circle cx="${O[0].toFixed(1)}" cy="${O[1].toFixed(1)}" r="${rr.toFixed(1)}" fill="none" stroke="${PEN}" stroke-width="1.4" stroke-dasharray="5 4"/>`;
    return svg(300, 300, `<g transform="translate(0,${(rr - O[1] + 12).toFixed(1)})">${s}</g>`, "Triangle ABC with the perpendicular bisectors of all three sides meeting at one point, the centre of a circle through A, B and C.", 300);
  }
  return svg(300, 195, s, "Triangle ABC.", 300);
}

NOTES.U787 = {
  notes: [
    { h: "What an angle bisector is" },
    { p: "An **angle bisector** is a line that cuts an angle exactly in half. You construct it with a ruler and a pair of compasses only, and you **leave all your arcs showing** because they are your working." },
    { key: ["Every point on an angle bisector is the same distance from both arms of the angle."] },
    { h: "How to construct it" },
    { steps: [
      "Put the compass point on the corner (vertex). Draw an arc that crosses both arms.",
      "Put the compass point where the arc crosses one arm and draw an arc in the middle of the angle. Keep the same radius and do the same from the other arm, so the two small arcs cross.",
      "Use a ruler to draw a straight line from the vertex through the point where the arcs cross."
    ] },
    { svg: angBis(70, { stage: 1, W: 230, H: 170, max: 200 }), cap: "Step 1: one arc from the vertex crossing both arms." },
    { svg: angBis(70, { stage: 2, W: 230, H: 170, max: 200 }), cap: "Step 2: equal arcs from the two crossing points." },
    { svg: angBis(70, { stage: 3, W: 230, H: 170, max: 200 }), cap: "Step 3: join the vertex to the crossing point. Each half is 35°." },
    { tip: "Check with a protractor: both halves should be equal. Small mistakes come from the compasses slipping, so keep them tight." },
    { h: "Obtuse and reflex angles" },
    { p: "The steps are the same for any angle. For a **reflex** angle (more than 180°), draw the first arc round the reflex side, and draw the crossing arcs on that side too." },
    { svg: angBis(130, { V: [120, 150], W: 260, H: 175, L: 120, rot: 25, stage: 3 }), cap: "An obtuse angle of 130° bisected: each half is 65°." },
    { svg: angBis(240, { V: [150, 120], W: 300, H: 210, L: 120, rot: -30, stage: 3 }), cap: "A reflex angle of 240° bisected: each half is 120°." },
    { h: "Why it works" },
    { p: "The first arc makes two points the same distance from the vertex. The equal arcs from those points find a third point the same distance from both. That gives two matching triangles, so the two angles at the vertex are equal." }
  ],
  sheet: {
    title: "Constructing Angle Bisectors",
    intro: "Use a ruler and compasses only. Leave all construction arcs showing.",
    toolkit: ["1. Arc from the vertex across both arms", "2. Equal arcs from the two crossing points", "3. Join the vertex to where the arcs cross"],
    sections: [
      { name: "Section A – Fluency", note: "Construct the bisector of each angle. Then measure both halves.", cols: true, qs: [
        { q: "", svg: angBis(70, {}), a: "Each half = 35°", asvg: angBis(70, { stage: 3 }) },
        { q: "", svg: angBis(110, { V: [110, 145], W: 240, H: 170 }), a: "Each half = 55°", asvg: angBis(110, { V: [110, 145], W: 240, H: 170, stage: 3 }) },
        { q: "", svg: angBis(150, { V: [150, 125], W: 300, H: 150, L: 140 }), a: "Each half = 75°", asvg: angBis(150, { V: [150, 125], W: 300, H: 150, L: 140, stage: 3 }) }
      ] },
      { name: "Section B – Reflex angles", note: "Construct the bisector of the reflex angle ABC.", qs: [
        { q: "Reflex angle ABC = 240°", svg: angBis(240, { V: [150, 120], W: 300, H: 210, L: 120, rot: -30, labels: ["A", "B", "C"] }), a: "Each half = 120°", asvg: angBis(240, { V: [150, 120], W: 300, H: 210, L: 120, rot: -30, labels: ["A", "B", "C"], stage: 3 }) },
        { q: "Reflex angle ABC = 290°", svg: angBis(290, { V: [150, 115], W: 300, H: 210, L: 110, rot: -55, labels: ["A", "B", "C"] }), a: "Each half = 145°", asvg: angBis(290, { V: [150, 115], W: 300, H: 210, L: 110, rot: -55, labels: ["A", "B", "C"], stage: 3 }) }
      ] },
      { name: "Section C – Complete the table", table: { head: ["Angle", "Size of each half after bisecting"], rows: [
        { cells: ["64°", null], ans: [null, "32°"] },
        { cells: ["90°", null], ans: [null, "45°"] },
        { cells: ["125°", null], ans: [null, "62.5°"] },
        { cells: ["180° (a straight line)", null], ans: [null, "90°"] },
        { cells: ["250° (reflex)", null], ans: [null, "125°"] },
        { cells: [null, "38°"], ans: ["76°", null] }
      ] } },
      { name: "Section D – Using bisectors", qs: [
        { q: "Construct the bisector of angle ABC.", svg: angBis(80, { rot: 10, L: 140, V: [40, 170], W: 260, H: 195, labels: ["A", "B", "C"] }), a: "Bisector drawn from B", asvg: angBis(80, { rot: 10, L: 140, V: [40, 170], W: 260, H: 195, labels: ["A", "B", "C"], stage: 3 }) },
        { q: "Angle PQR = 120°. Hassan bisects it, then bisects one of the halves. What size are the two smallest angles?", a: "30°", w: ["120 ÷ 2 = 60", "60 ÷ 2 = 30"] },
        { q: "Point X lies on the bisector of angle ABC. X is 4 cm from the line AB. How far is X from the line BC?", a: "4 cm", w: ["Every point on the bisector is the same distance from both arms"] },
        { q: "Two straight fences meet at a corner. A tree must be planted the same distance from both fences. Construct the line where the tree could go.", svg: angBis(55, { rot: 5, V: [30, 160], W: 260, H: 185, label: "Two fences meeting at a corner at an angle of 55 degrees." }), a: "Anywhere on the angle bisector", asvg: angBis(55, { rot: 5, V: [30, 160], W: 260, H: 185, stage: 3, label: "The fences with the angle bisector constructed." }) }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake.", qs: [
        { q: "Ella bisected an angle.", lines: ["I opened my compasses to 5 cm for the arc from one arm,", "then 3 cm for the arc from the other arm."], a: "The two arcs must have the same radius", w: ["With different radii the crossing point is not in the middle, so the line does not split the angle equally"] },
        { q: "Sam bisected an angle accurately, then rubbed out all the arcs to make it neat.", a: "Leave the arcs showing", w: ["The arcs are the working: they prove the line was constructed, not guessed"] }
      ] }
    ],
    ext: { qs: [
      { q: "Construct the bisectors of all three angles of triangle ABC. What do you notice?", svg: triBis(false), a: "They all meet at one point", w: ["This point is the same distance from all three sides, so it is the centre of a circle that just touches every side"], asvg: triBis(true) },
      { q: "Two walls meet at a right angle. A lamp is placed on the bisector of the corner, 3 m from each wall. How far is the lamp from the corner? Give your answer to 2 decimal places.", svg: angBis(90, { V: [40, 190], W: 230, H: 210, L: 170, stage: 3, label: "Two walls at a right angle with the bisector of the corner drawn." }), a: "4.24 m", w: ["The lamp, the corner and the walls make a 3 m by 3 m square", "Distance = √(3² + 3²) = √18 = 4.242…"] },
      { q: "Construct the reflex angle bisector of angle ABC below. Then explain why the reflex bisector and the bisector of the 120° angle make one straight line.", svg: angBis(240, { V: [150, 120], W: 300, H: 210, L: 120, rot: -30, labels: ["A", "B", "C"] }), a: "They point in opposite directions, so together they form a straight line", w: ["Reflex bisector: 120° from each arm", "Acute bisector: 60° from each arm", "120° + 60° = 180°"], asvg: angBis(240, { V: [150, 120], W: 300, H: 210, L: 120, rot: -30, labels: ["A", "B", "C"], stage: 3 }) }
    ] }
  }
};

NOTES.U245 = {
  notes: [
    { h: "Perpendicular bisector" },
    { p: "A **perpendicular bisector** cuts a line segment in half (bisects it) at a right angle (perpendicular)." },
    { key: ["Every point on the perpendicular bisector of AB is the same distance from A and from B."] },
    { steps: [
      "Open the compasses to **more than half** the length of AB.",
      "Put the point on A and draw an arc above and below the line.",
      "Without changing the radius, do the same from B. The arcs cross in two places.",
      "Join the two crossing points with a ruler."
    ] },
    { svg: perpBis([50, 95], [210, 95], { stage: 3, W: 260, H: 190, max: 240 }), cap: "The line through the two crossing points meets AB at its midpoint, at 90°." },
    { tip: "If your arcs don't meet, your compasses are open less than half of AB. Open them wider." },
    { h: "Perpendicular from a point to a line" },
    { p: "This finds the **shortest distance** from a point P to a line." },
    { steps: [
      "With the point on P, draw an arc that crosses the line twice.",
      "From each crossing point, draw arcs with the same radius on the other side of the line, so they cross.",
      "Join P to the point where these arcs cross."
    ] },
    { svg: perpFrom([140, 40], 105, { stage: 3, W: 280, H: 185, max: 260 }), cap: "The perpendicular from P meets the line at 90°." },
    { h: "Perpendicular at a point on a line" },
    { steps: [
      "With the point on P, draw arcs crossing the line either side of P, the same distance away.",
      "Open the compasses wider. From each crossing point, draw arcs above the line so they cross.",
      "Join P to the crossing point."
    ] },
    { svg: perpAt([140, 115], { stage: 3, W: 280, H: 140, max: 260 }), cap: "This makes a 90° angle at P." }
  ],
  sheet: {
    title: "Perpendicular Bisectors and Perpendicular Lines",
    intro: "Use a ruler and compasses only. Leave all construction arcs showing.",
    toolkit: ["Compasses open more than half of AB", "Same radius from both ends", "Points on the bisector are equidistant from A and B"],
    sections: [
      { name: "Section A – Fluency", note: "Construct the perpendicular bisector of each line.", cols: true, qs: [
        { q: "", svg: perpBis([40, 95], [200, 95], { W: 240 }), a: "Bisector through the midpoint", asvg: perpBis([40, 95], [200, 95], { W: 240, stage: 3 }) },
        { q: "", svg: perpBis([50, 150], [190, 50], { W: 240, H: 200 }), a: "Bisector through the midpoint", asvg: perpBis([50, 150], [190, 50], { W: 240, H: 200, stage: 3 }) },
        { q: "", svg: perpBis([120, 30], [120, 170], { W: 240, H: 200, labels: ["P", "Q"], k: 1.3 }), a: "Bisector through the midpoint", asvg: perpBis([120, 30], [120, 170], { W: 240, H: 200, labels: ["P", "Q"], k: 1.3, stage: 3 }) }
      ] },
      { name: "Section B – Perpendicular lines", qs: [
        { q: "Construct the perpendicular from P to the line.", svg: perpFrom([140, 40], 105, { W: 280, H: 185 }), a: "Perpendicular from P", asvg: perpFrom([140, 40], 105, { W: 280, H: 185, stage: 3 }) },
        { q: "Construct the perpendicular to the line at the point P.", svg: perpAt([140, 115], { W: 280, H: 140 }), a: "Perpendicular at P", asvg: perpAt([140, 115], { W: 280, H: 140, stage: 3 }) }
      ] },
      { name: "Section C – Using the facts", qs: [
        { q: "Point P is on the perpendicular bisector of AB. PA = 6.5 cm. How long is PB?", a: "6.5 cm", w: ["Points on the bisector are the same distance from A and B"] },
        { q: "AB = 10 cm. The perpendicular bisector of AB crosses it at M. Write down the length AM and the angle between the two lines.", a: "AM = 5 cm, angle = 90°" },
        { q: "Two phone masts A and B are 8 km apart. A new mast must be the same distance from A and from B. Construct the line where it could go.", svg: perpBis([50, 100], [230, 100], { W: 280, H: 200 }), a: "Anywhere on the perpendicular bisector of AB", asvg: perpBis([50, 100], [230, 100], { W: 280, H: 200, stage: 3 }) }
      ] },
      { name: "Section D – Spot the mistake", note: "Explain the mistake.", qs: [
        { q: "AB is 8 cm long. Ryan tried to construct its perpendicular bisector.", lines: ["I opened my compasses to 3 cm.", "The arcs from A and B never crossed."], a: "The radius must be more than half of AB", w: ["Half of 8 cm is 4 cm, so open the compasses wider than 4 cm"] },
        { q: "Maya drew arcs above the line only, then drew a line straight down from where they crossed, judging the right angle by eye.", a: "She needs two crossing points", w: ["Draw arcs above and below the line, then join the two crossing points with a ruler"] }
      ] }
    ],
    ext: { qs: [
      { q: "Construct the perpendicular bisectors of all three sides of triangle ABC. What do you notice about where they meet?", svg: triPerp(false), a: "They meet at one point", w: ["It is the same distance from A, B and C, so it is the centre of a circle through all three corners"], asvg: triPerp(true) },
      { q: "Explain how to construct an angle of 45° using only a ruler and compasses. Then construct it at point P.", svg: perpAt([140, 115], { W: 280, H: 140 }), a: "Construct a perpendicular (90°), then bisect the right angle", w: ["90 ÷ 2 = 45"], asvg: perpAt([140, 115], { W: 280, H: 140, stage: 3 }) }
    ] }
  }
};
// Shared with the end of topic tests.
window.Y9K = { angBis, perpBis, perpFrom, perpAt };
NOTES.U787.g = [["An angle bisector cuts an angle into two [?equal] parts.", "Every point on it is the same [?distance] from both arms of the angle.", "To construct it you need a ruler and a pair of [?compasses]."], ["equal", "distance", "compasses", "protractor"]];
NOTES.U245.g = [["A perpendicular bisector cuts a line in half at [?right|90°] angles.", "Every point on it is the same distance from [?both ends|A and B]."], null, "Open the compasses more than half the length of AB."];
})();
