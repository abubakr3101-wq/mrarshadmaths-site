// IGCSE grade practice: Circle theorems. Original questions in the style of Edexcel 4MA1 Higher.
// Format: see content/igcse/practice.js. Diagrams: content/igcse/practice/geom.js (IGGEO.circle).
// Angle answers are marked from the box; the "give reasons" mark is ticked by the student from their paper.
(() => {
  const { ri, pick, show } = window.PR;
  const tryQ = f => { for (let i = 0; i < 500; i++) { const q = f(); if (q) return q; } };
  const D = Math.PI / 180;
  const NOTE = "The diagram is not drawn accurately.";
  const REASONS = "Give a reason for each stage of your working.";
  const geo = () => window.IGGEO;
  const at = a => [Math.cos(a * D), Math.sin(a * D)];
  const deg = v => `${show(v)}°`;
  const ang = v => ({ kind: "num", ans: v, unit: "°", t: String(v), show: deg(v) });
  // Angle PVQ in degrees from maths points (used to check every answer against the drawing).
  const angle = (P, V, Q) => { const a = [P[0] - V[0], P[1] - V[1]], b = [Q[0] - V[0], Q[1] - V[1]];
    return Math.acos(Math.max(-1, Math.min(1, (a[0] * b[0] + a[1] * b[1]) / (Math.hypot(...a) * Math.hypot(...b))))) / D; };
  const near = (v, P, V, Q) => Math.abs(angle(P, V, Q) - v) < 0.01;
  const even = (a, b) => 2 * ri(a / 2, b / 2);
  const reasonNote = { note: "Then write your reasons on paper.", tickMsg: "Your answers are right and ticked below. Now tick the reason marks you earned from your working on paper." };
  // Cyclic quadrilateral ABCD (anticlockwise) with angle A = al and angle B = be: returns positions in degrees.
  function quadPos(al, be, start, min = 40) {
    for (let i = 0; i < 60; i++) {
      const w = even(30, 150), v = 2 * al - w, z = 2 * be - w, u = 360 - v - w - z;
      if (Math.min(u, v, w, z) < min) continue;
      const A = start, B = A + u, C = B + v, Dp = C + w;
      return { A, B, C, D: Dp };
    }
    return null;
  }

  const G = {};

  /* ---------- Grade 6 ---------- */
  G[6] = [
    // Angle at the centre is twice the angle at the circumference.
    () => tryQ(() => {
      const s = even(70, 160), c = ri(70, 110), P = { A: 270 - s / 2, B: 270 + s / 2, C: c };
      const findCentre = Math.random() < 0.5, half = s / 2;
      const p = { A: at(P.A), B: at(P.B), C: at(P.C), O: [0, 0] };
      if (!near(half, p.A, p.C, p.B) || !near(s, p.A, p.O, p.B)) return null;
      const svg = geo().circle(P, { lines: [["C", "A"], ["C", "B"], ["O", "A"], ["O", "B"]], angles: findCentre ? { ACB: deg(half) } : { AOB: deg(s) }, label: "Circle centre O with points A, B and C" });
      const ans = findCentre ? s : half;
      return {
        q: `A, B and C are points on a circle, centre O. ${findCentre ? `Angle ACB = ${half}°.` : `Angle AOB = ${s}°.`} ${NOTE}`, svg,
        parts: [{ label: "", q: `Work out the size of angle ${findCentre ? "AOB" : "ACB"}. Give a reason for your answer.`, steps: [{ ask: "", ...ang(ans), ...reasonNote, autoTick: 1,
          marks: [["B1", `for ${deg(ans)}`], ["B1", "for the reason: the angle at the centre is twice the angle at the circumference"]],
          hint: "Compare the angle at the centre with the angle at the edge of the circle. Both stand on the arc AB." }] }],
        w: [findCentre ? `~${half} × 2 = ${s}~` : `~${s} ÷ 2 = ${half}~`, "The angle at the centre is twice the angle at the circumference.", `**${deg(ans)}**`]
      };
    }),
    // Angle in a semicircle.
    () => tryQ(() => {
      const a = ri(20, 68), P = { A: 180, B: 0, C: 2 * a };
      const p = { A: at(180), B: at(0), C: at(2 * a) }, ans = 90 - a;
      if (!near(a, p.C, p.A, p.B) || !near(ans, p.A, p.B, p.C)) return null;
      return {
        q: `A, B and C are points on a circle, centre O. AOB is a diameter of the circle. Angle CAB = ${a}°. ${NOTE}`,
        svg: geo().circle(P, { lines: [["A", "B"], ["A", "C"], ["C", "B"]], angles: { CAB: deg(a) }, label: "Circle with diameter AB and point C on the circle" }),
        parts: [{ label: "", q: `Work out the size of angle ABC. ${REASONS}`, steps: [{ ask: "", ...ang(ans), ...reasonNote, autoTick: 2,
          marks: [["B1", "for angle ACB = 90°"], ["B1", `for ${deg(ans)}`], ["B1", "for reasons: the angle in a semicircle is 90° and angles in a triangle add up to 180°"]],
          hint: "AB is a diameter. What do you know about the angle at C?" }] }],
        w: ["Angle ACB = 90° (angle in a semicircle)", `~180 − 90 − ${a} = ${ans}~ (angles in a triangle add up to 180°)`, `**${deg(ans)}**`]
      };
    }),
    // Opposite angles of a cyclic quadrilateral.
    () => tryQ(() => {
      const al = ri(62, 118), be = ri(62, 118), P = quadPos(al, be, ri(190, 230));
      if (!P) return null;
      const p = {}; Object.keys(P).forEach(k => p[k] = at(P[k]));
      const c = 180 - al, d = 180 - be;
      if (!near(al, p.D, p.A, p.B) || !near(c, p.B, p.C, p.D) || !near(d, p.A, p.D, p.C)) return null;
      return {
        q: `A, B, C and D are points on a circle. Angle DAB = ${al}° and angle ABC = ${be}°. ${NOTE}`,
        svg: geo().circle(P, { centre: false, lines: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"]], angles: { DAB: deg(al), ABC: deg(be) }, label: "Cyclic quadrilateral ABCD" }),
        parts: [
          { label: "(a)", q: "Work out the size of angle BCD. Give a reason for your answer.", steps: [{ ask: "", ...ang(c), ...reasonNote, autoTick: 1,
            marks: [["B1", `for ${deg(c)}`], ["B1", "for the reason: opposite angles of a cyclic quadrilateral add up to 180°"]],
            hint: "ABCD is a cyclic quadrilateral. Which angle is opposite angle DAB?" }] },
          { label: "(b)", q: "Work out the size of angle ADC.", steps: [{ ask: "", ...ang(d), marks: [["B1", `for ${deg(d)}`]], hint: "Angle ADC is opposite angle ABC." }] }
        ],
        w: [`(a) ~180 − ${al} = ${c}~ (opposite angles of a cyclic quadrilateral add up to 180°)`, `**${deg(c)}**`, `(b) ~180 − ${be} = ${d}~`, `**${deg(d)}**`]
      };
    })
  ];

  /* ---------- Grade 7 ---------- */
  G[7] = [
    // Tangent meets radius at 90°.
    () => tryQ(() => {
      const a = ri(24, 50), L = 1 / Math.tan(a * D), base = 250;
      const A = at(base), d = [-Math.sin(base * D), Math.cos(base * D)], T = [A[0] + d[0] * L, A[1] + d[1] * L], ans = 90 - a;
      if (!near(a, A, T, [0, 0]) || !near(ans, A, [0, 0], T) || L > 2.4) return null;
      return {
        q: `A is a point on a circle, centre O. TA is a tangent to the circle at A. Angle ATO = ${a}°. ${NOTE}`,
        svg: geo().circle({ A: base }, { points: { T }, lines: [["O", "A"], ["O", "T"], ["A", "T"]], angles: { ATO: deg(a) }, label: "Circle centre O with tangent TA" }),
        parts: [{ label: "", q: `Work out the size of angle AOT. ${REASONS}`, steps: [{ ask: "", ...ang(ans), ...reasonNote, autoTick: 2,
          marks: [["B1", "for angle OAT = 90°"], ["B1", `for ${deg(ans)}`], ["B1", "for reasons: a tangent meets a radius at 90° and angles in a triangle add up to 180°"]],
          hint: "What is the angle between a tangent and the radius at the point where they meet?" }] }],
        w: ["Angle OAT = 90° (a tangent meets a radius at 90°)", `~180 − 90 − ${a} = ${ans}~ (angles in a triangle add up to 180°)`, `**${deg(ans)}**`]
      };
    }),
    // Alternate segment theorem, then angles in a triangle.
    () => tryQ(() => {
      const arcAB = even(70, 150), a = arcAB / 2, posB = 270 + arcAB, arcBC = even(50, 320 - arcAB), c = posB + arcBC;
      const b = (360 - arcAB - arcBC) / 2;
      const ans = 180 - a - b;
      const P = { A: 270, B: posB, C: c }, p = { A: at(270), B: at(posB), C: at(c) }, T = [1.25, -1], S = [-1.25, -1];
      if (arcBC < 50 || b < 20 || ans < 20 || !near(a, T, p.A, p.B) || !near(a, p.A, p.C, p.B) || !near(b, p.A, p.B, p.C)) return null;
      return {
        q: `A, B and C are points on a circle. TAS is the tangent to the circle at A. Angle TAB = ${a}° and angle ABC = ${b}°. ${NOTE}`,
        svg: geo().circle(P, { centre: false, points: { T, S }, lines: [["T", "S"], ["A", "B"], ["B", "C"], ["C", "A"]], angles: { TAB: deg(a), ABC: deg(b) }, label: "Circle with tangent TAS and triangle ABC" }),
        parts: [{ label: "", q: `Work out the size of angle BAC. ${REASONS}`, steps: [{ ask: "", ...ang(ans), ...reasonNote, autoTick: 2,
          marks: [["B1", `for angle ACB = ${deg(a)}`], ["B1", `for ${deg(ans)}`], ["B1", "for reasons: the alternate segment theorem and angles in a triangle add up to 180°"]],
          hint: "The angle between a tangent and a chord is equal to the angle in the alternate segment." }] }],
        w: [`Angle ACB = ${a}° (alternate segment theorem)`, `~180 − ${a} − ${b} = ${ans}~ (angles in a triangle add up to 180°)`, `**${deg(ans)}**`]
      };
    }),
    // Two tangents from a point, then an isosceles triangle.
    () => tryQ(() => {
      const t = even(40, 100), h = (180 - t) / 2, P = { A: 90 + h, B: 90 - h }, T = [0, 1 / Math.cos(h * D)];
      const ans = t / 2, p = { A: at(90 + h), B: at(90 - h), O: [0, 0] };
      if (!near(t, p.A, T, p.B) || !near(ans, p.O, p.A, p.B)) return null;
      return {
        q: `A and B are points on a circle, centre O. TA and TB are tangents to the circle. Angle ATB = ${t}°. ${NOTE}`,
        svg: geo().circle(P, { points: { T }, lines: [["T", "A"], ["T", "B"], ["O", "A"], ["O", "B"], ["A", "B"]], angles: { ATB: deg(t) }, label: "Circle centre O with tangents TA and TB" }),
        parts: [{ label: "", q: `Work out the size of angle OAB. ${REASONS}`, steps: [{ ask: "", ...ang(ans), ...reasonNote, autoTick: 2,
          marks: [["M1", `for angle AOB = ${deg(180 - t)}`], ["A1", `for ${deg(ans)}`], ["B1", "for reasons: a tangent meets a radius at 90°, angles in a quadrilateral add up to 360°, base angles of an isosceles triangle are equal"]],
          hint: "Angles OAT and OBT are both 90°. Find angle AOB first. Triangle OAB is isosceles." }] }],
        w: ["Angle OAT = angle OBT = 90° (a tangent meets a radius at 90°)", `Angle AOB = ~360 − 90 − 90 − ${t} = ${180 - t}~ (angles in a quadrilateral)`, `Triangle OAB is isosceles (OA = OB), so angle OAB = ~(180 − ${180 - t}) ÷ 2 = ${ans}~`, `**${deg(ans)}**`]
      };
    })
  ];

  /* ---------- Grade 8 ---------- */
  G[8] = [
    // Isosceles triangle OAB, then angle at the circumference.
    () => tryQ(() => {
      const a = ri(18, 62), cen = 180 - 2 * a, ans = 90 - a, mid = ri(70, 110);
      const P = { A: mid + 180 + cen / 2, B: mid + 180 - cen / 2, C: mid + ri(-30, 30) };
      const p = { A: at(P.A), B: at(P.B), C: at(P.C), O: [0, 0] };
      if (!near(a, p.O, p.A, p.B) || !near(ans, p.A, p.C, p.B)) return null;
      return {
        q: `A, B and C are points on a circle, centre O. Angle OAB = ${a}°. ${NOTE}`,
        svg: geo().circle(P, { lines: [["O", "A"], ["O", "B"], ["A", "B"], ["C", "A"], ["C", "B"]], angles: { OAB: deg(a) }, label: "Circle centre O with triangle OAB and point C" }),
        parts: [{ label: "", q: `Work out the size of angle ACB. ${REASONS}`, steps: [{ ask: "", ...ang(ans), ...reasonNote, autoTick: 2,
          marks: [["M1", `for angle AOB = ${deg(cen)}`], ["A1", `for ${deg(ans)}`], ["B1", "for reasons: base angles of an isosceles triangle are equal, angles in a triangle add up to 180°, the angle at the centre is twice the angle at the circumference"]],
          hint: "OA = OB, so triangle OAB is isosceles. Find angle AOB first." }] }],
        w: [`OA = OB, so angle OBA = ${a}° (base angles of an isosceles triangle)`, `Angle AOB = ~180 − 2 × ${a} = ${cen}~ (angles in a triangle)`, `Angle ACB = ~${cen} ÷ 2 = ${ans}~ (angle at the centre is twice the angle at the circumference)`, `**${deg(ans)}**`]
      };
    }),
    // Alternate segment theorem with an isosceles triangle.
    () => tryQ(() => {
      const a = even(36, 100), posA = 270 + 2 * a, posC = (posA + 270 + 360) / 2;
      const ans = (180 - a) / 2, P = { A: posA, B: 270, C: posC }, p = { A: at(posA), B: at(270), C: at(posC) }, S = [1.25, -1], T = [-1.25, -1];
      if (!near(a, S, p.B, p.A) || !near(a, p.A, p.C, p.B) || !near(ans, T, p.B, p.C)) return null;
      return {
        q: `A, B and C are points on a circle. TBS is the tangent to the circle at B. CA = CB. Angle SBA = ${a}°. ${NOTE}`,
        svg: geo().circle(P, { centre: false, points: { T, S }, lines: [["T", "S"], ["A", "B"], ["B", "C"], ["C", "A"]], angles: { SBA: deg(a) }, label: "Circle with tangent TBS and isosceles triangle ABC" }),
        parts: [{ label: "", q: `Work out the size of angle TBC. ${REASONS}`, steps: [{ ask: "", ...ang(ans), ...reasonNote, autoTick: 2,
          marks: [["M1", `for angle ACB = ${deg(a)} or angle CBA = ${deg(ans)}`], ["A1", `for ${deg(ans)}`], ["B1", "for reasons: the alternate segment theorem, base angles of an isosceles triangle are equal, angles on a straight line add up to 180°"]],
          hint: "Use the alternate segment theorem to find angle ACB. Then use CA = CB." }] }],
        w: [`Angle ACB = ${a}° (alternate segment theorem)`, `CA = CB, so angle CBA = ~(180 − ${a}) ÷ 2 = ${ans}~ (isosceles triangle)`, `Angle TBC = ~180 − ${a} − ${ans} = ${ans}~ (angles on a straight line)`, `**${deg(ans)}**`]
      };
    }),
    // Intersecting chords.
    () => tryQ(() => {
      const ax = ri(3, 12), xb = ri(2, 10), cx = pick([2, 3, 4, 5, 6, 8].filter(v => v !== ax && v !== xb)), xd = ax * xb / cx;
      if (Math.abs(xd * 10 - Math.round(xd * 10)) > 1e-9 || xd > 25 || xd === cx) return null;
      const P = { A: 150, B: 345, C: 215, D: 55 };
      const p = {}; Object.keys(P).forEach(k => p[k] = at(P[k]));
      // Where chords AB and CD cross.
      const [x1, y1] = p.A, [x2, y2] = p.B, [x3, y3] = p.C, [x4, y4] = p.D, den = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
      const u = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / den, X = [x1 + u * (x2 - x1), y1 + u * (y2 - y1)];
      return {
        q: `A, B, C and D are points on a circle. The chords AB and CD meet at X. AX = ${ax} cm, XB = ${xb} cm and CX = ${cx} cm. ${NOTE}`,
        svg: geo().circle(P, { centre: false, points: { X }, lines: [["A", "B"], ["C", "D"]], label: "Circle with chords AB and CD meeting at X" }),
        parts: [{ label: "", q: "Work out the length of XD.", steps: [{ ask: "", kind: "num", ans: xd, unit: "cm", t: show(xd), show: `${show(xd)} cm`,
          marks: [["M1", `for ${ax} × ${xb} = ${cx} × XD`], ["A1", `for ${show(xd)}`]],
          hint: "When two chords cross, AX × XB = CX × XD." }] }],
        w: [`~AX × XB = CX × XD~`, `~${ax} × ${xb} = ${cx} × XD~`, `~XD = ${ax * xb} ÷ ${cx} = ${show(xd)}~`, `**${show(xd)} cm**`]
      };
    })
  ];

  /* ---------- Grade 9 ---------- */
  // Tangent TA and a line T, B, C through the circle (positions only for the drawing).
  const secantSvg = () => {
    const T = [2.3, -0.2], ta = Math.acos(1 / Math.hypot(...T)) / D + Math.atan2(T[1], T[0]) / D;
    const dir = Math.atan2(T[1], T[0]) + 0.28, v = [-Math.cos(dir), -Math.sin(dir)];
    // Line T + s v meets the unit circle where s² + 2s(T·v) + |T|² − 1 = 0.
    const bq = T[0] * v[0] + T[1] * v[1], cq = T[0] ** 2 + T[1] ** 2 - 1, r = Math.sqrt(bq * bq - cq);
    const sB = -bq - r, sC = -bq + r;
    if (sB < 0) throw new Error("secant");
    const B = [T[0] + sB * v[0], T[1] + sB * v[1]], C = [T[0] + sC * v[0], T[1] + sC * v[1]];
    return geo().circle({ A: ta }, { centre: false, points: { T, B, C }, lines: [["T", "A"], ["T", "C"]], label: "Circle with tangent TA and line TBC" });
  };
  G[9] = [
    // Tangent-secant theorem.
    () => tryQ(() => {
      const tb = ri(2, 12), bc = ri(3, 20), sq = tb * (tb + bc), ta = Math.sqrt(sq);
      if (!Number.isInteger(ta)) return null;
      const findTA = Math.random() < 0.5;
      return {
        q: `A, B and C are points on a circle. TA is a tangent to the circle. TBC is a straight line. ${findTA ? `TB = ${tb} cm and BC = ${bc} cm.` : `TA = ${ta} cm and TB = ${tb} cm.`} ${NOTE}`,
        svg: secantSvg(),
        parts: [{ label: "", q: `Work out the length of ${findTA ? "TA" : "BC"}.`, steps: [{ ask: "", kind: "num", ans: findTA ? ta : bc, unit: "cm", t: String(findTA ? ta : bc), show: `${findTA ? ta : bc} cm`,
          marks: findTA ? [["M1", `for TA² = ${tb} × ${tb + bc}`], ["A1", `for ${ta}`]] : [["M1", `for ${ta}² = ${tb} × TC or TC = ${tb + bc}`], ["A1", `for ${bc}`]] }] }],
        w: findTA ? ["~TA² = TB × TC~", `~TA² = ${tb} × ${tb + bc} = ${sq}~`, `~TA = √${sq} = ${ta}~`, `**${ta} cm**`]
          : ["~TA² = TB × TC~", `~${ta}² = ${tb} × TC~, so ~TC = ${sq} ÷ ${tb} = ${tb + bc}~`, `~BC = ${tb + bc} − ${tb} = ${bc}~`, `**${bc} cm**`]
      };
    }),
    // Cyclic quadrilateral with algebraic angles.
    () => tryQ(() => {
      const x = ri(8, 30), m1 = ri(2, 5), m2 = ri(1, 4), al = ri(65, 125), c1 = al - m1 * x, c2 = 180 - al - m2 * x;
      const m3 = ri(2, 4), be = ri(62, 118), c3 = be - m3 * x;
      if ([c1, c2, c3].some(c => Math.abs(c) < 3 || Math.abs(c) > 70) || c2 < 0 && c1 < 0) return null;
      const P = quadPos(al, be, ri(195, 215), 70); if (!P) return null;
      const e = (m, c) => `(${m === 1 ? "" : m}x ${c < 0 ? "−" : "+"} ${Math.abs(c)})°`, d = 180 - be;
      return {
        q: `A, B, C and D are points on a circle. Angle DAB = ${e(m1, c1)}, angle BCD = ${e(m2, c2)} and angle ABC = ${e(m3, c3)}. ${NOTE}`,
        svg: geo().circle(P, { centre: false, r: 18, lines: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"]], angles: { DAB: e(m1, c1), BCD: e(m2, c2), ABC: e(m3, c3) }, label: "Cyclic quadrilateral ABCD with angles in terms of x" }),
        parts: [
          { label: "(a)", q: "Work out the value of x.", steps: [{ ask: "", kind: "num", ans: x, t: String(x), show: `x = ${x}`,
            marks: [["M1", `for ${m1}x ${c1 < 0 ? "−" : "+"} ${Math.abs(c1)} + ${m2}x ${c2 < 0 ? "−" : "+"} ${Math.abs(c2)} = 180`], ["A1", `for x = ${x}`]] }] },
          { label: "(b)", q: "Work out the size of angle ADC. Give a reason for your answer.", steps: [{ ask: "", ...ang(d), ...reasonNote, autoTick: 1,
            marks: [["B1", `for ${deg(d)}`], ["B1", "for the reason: opposite angles of a cyclic quadrilateral add up to 180°"]] }] }
        ],
        w: [`(a) Opposite angles of a cyclic quadrilateral add up to 180°: ~${m1 + m2}x ${c1 + c2 < 0 ? "−" : "+"} ${Math.abs(c1 + c2)} = 180~`, `~${m1 + m2}x = ${180 - c1 - c2}~, so **x = ${x}**`, `(b) Angle ABC = ~${m3} × ${x} ${c3 < 0 ? "−" : "+"} ${Math.abs(c3)} = ${be}~`, `Angle ADC = ~180 − ${be} = ${d}~`, `**${deg(d)}**`]
      };
    }),
    // Tangent meets a diameter extended: radius, angle sum, then isosceles triangle.
    () => tryQ(() => {
      const t = even(20, 40), ph = 90 - t, ans = ph / 2, T = [1 / Math.cos(ph * D), 0];
      const P = { A: ph, B: 0, C: 180 }, p = { A: at(ph), C: at(180), O: [0, 0] };
      if (!near(t, p.A, T, p.C) || !near(ans, p.A, p.C, T)) return null;
      return {
        q: `A, B and C are points on a circle, centre O. BC is a diameter of the circle. The tangent to the circle at A meets CB extended at T. Angle ATC = ${t}°. ${NOTE}`,
        svg: geo().circle(P, { points: { T }, lines: [["C", "T"], ["A", "T"], ["O", "A"], ["A", "C"]], angles: { ATC: deg(t) }, label: "Circle centre O with diameter BC and tangent at A meeting CB extended at T" }),
        parts: [{ label: "", q: `Work out the size of angle ACT. ${REASONS}`, steps: [{ ask: "", ...ang(ans), ...reasonNote, autoTick: 2,
          marks: [["M1", `for angle AOT = ${deg(ph)}`], ["A1", `for ${deg(ans)}`], ["B1", "for reasons: a tangent meets a radius at 90°, angles in a triangle add up to 180°, the angle at the centre is twice the angle at the circumference (or base angles of an isosceles triangle are equal)"]] }] }],
        w: ["Angle OAT = 90° (a tangent meets a radius at 90°)", `Angle AOT = ~180 − 90 − ${t} = ${ph}~ (angles in a triangle)`, `Angle ACT = ~${ph} ÷ 2 = ${ans}~ (angle at the centre is twice the angle at the circumference)`, `**${deg(ans)}**`]
      };
    })
  ];

  window.IGPRAC.circles = { cat: "geometry", name: "Circle theorems", blurb: "Angles in circles, tangents, chords and cyclic quadrilaterals", grades: G };
})();
