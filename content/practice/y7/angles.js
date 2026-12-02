// Self-marking practice: Year 7 Angles, and Finding unknown angles. One generator per Sparx learning point.
(() => {
  const { ri, pick, shuffle } = window.PR;
  const D = () => window.Y7D;
  const TYPES = ["acute", "right angle", "obtuse", "reflex"];
  const type = a => a < 90 ? "acute" : a === 90 ? "right angle" : a < 180 ? "obtuse" : "reflex";
  const typeW = a => a < 90 ? "Less than 90°, so it is acute." : a === 90 ? "Exactly 90°, so it is a right angle." : a < 180 ? "Between 90° and 180°, so it is obtuse." : "More than 180°, so it is reflex.";
  const A = (deg, r0, lab, label) => D().rays({ rays: [r0, r0 + deg], arcs: [[r0, r0 + deg, lab, deg > 180 ? 22 : 28]] }, label || "An angle");
  const angAt = (pts, i) => { const n = pts.length, P = pts[i], Q = pts[(i + n - 1) % n], R = pts[(i + 1) % n];
    const a1 = Math.atan2(Q[1] - P[1], Q[0] - P[0]), a2 = Math.atan2(R[1] - P[1], R[0] - P[0]); let d = Math.abs(a1 - a2) * 180 / Math.PI; if (d > 180) d = 360 - d;
    let ar = 0; for (let k = 0; k < n; k++) ar += pts[k][0] * pts[(k + 1) % n][1] - pts[(k + 1) % n][0] * pts[k][1];
    const cr = (P[0] - Q[0]) * (R[1] - P[1]) - (P[1] - Q[1]) * (R[0] - P[0]); return Math.round(cr * ar < 0 ? 360 - d : d); };
  const SHAPES = [[[0, 4], [6, 4], [6, 0], [3, 2], [0, 0]], [[0, 4], [5, 4], [6.5, 0], [1.5, 0]], [[0, 4], [7, 4], [2, 0]], [[0, 4], [4, 4], [4, 0], [0, 0]], [[0, 5], [6, 5], [6, 2], [3, 0], [0, 2]], [[0, 3], [6, 3], [5, 0], [3, 2], [1, 0]]];
  // Triangle with angles A at the left end and B at the right end of the base (y down).
  const tri = (a, b, L = 6) => { const ta = Math.tan(a * Math.PI / 180), tb = Math.tan(b * Math.PI / 180); const x = a === 90 ? 0 : b === 90 ? L : L * tb / (ta + tb), h = a === 90 ? L * tb : x * ta; return [[0, h], [L, h], [x, 0]]; };
  const est = (true_, list) => { const o = shuffle([true_, ...shuffle(list.filter(v => Math.abs(v - true_) >= 40)).slice(0, 3)]); return o.map(v => v + "°"); };
  const L = (rs, arcs, label) => D().rays({ rays: rs, arcs, len: 115 }, label || "Angles at a point");
  const lineW = "Angles on a straight line add up to 180°.", ptW = "Angles around a point add up to 360°.";

  window.PRACTICE["y7-angles-y7"] = {
    M502: [
      () => { const [t, d] = pick([["a quarter turn", 90], ["a half turn", 180], ["three quarters of a turn", 270], ["a full turn", 360]]);
        return Math.random() < 0.6 ? { q: `How many degrees are in ${t}?`, kind: "num", ans: d, unit: "°", hint: "A full turn is 360°.", w: [`**${d}°**`] }
          : { q: `What fraction of a full turn is ${d}°?`, kind: "pick", opts: ["a quarter turn", "a half turn", "three quarters of a turn", "a full turn"], ans: [t], hint: "A full turn is 360°.", w: [`~${d} ÷ 360~`, `**${t}**`] }; },
      () => { const a = pick([ri(2, 8) * 10, 90, ri(10, 17) * 10, ri(19, 34) * 10]) + pick([0, 5]) * (Math.random() < 0.3 ? 1 : 0), r0 = pick([0, 20, 90, 200]);
        return { q: "What type of angle is this?", svg: A(a, r0, ""), kind: "pick", opts: TYPES, ans: [type(a)], hint: "Acute: less than 90°. Right angle: 90°. Obtuse: between 90° and 180°. Reflex: more than 180°.", w: [typeW(a), `**${type(a)}**`] }; },
      () => { const pts = pick(SHAPES), n = pts.length, L2 = "ABCDE".slice(0, n).split(""); let i; do i = ri(0, n - 1); while (angAt(pts, i) === 90 && Math.random() < 0.6); const a = angAt(pts, i);
        return { q: `What type of angle is the angle at ${L2[i]} inside the shape?`, svg: D().shp({ pts, u: 34, vl: L2, ra: true }, "A shape with its corners labelled"), kind: "pick", opts: TYPES, ans: [type(a)], hint: "Compare the angle with a right angle (a square corner) and a straight line.", w: [typeW(a), `**${type(a)}**`] }; },
      () => { const pts = pick(SHAPES), n = pts.length, Lt = "PQRST".slice(0, n).split(""); const i = ri(0, n - 1), a = angAt(pts, i), nm = Lt[(i + n - 1) % n] + Lt[i] + Lt[(i + 1) % n];
        return { q: `What type of angle is angle ${nm}?`, svg: D().shp({ pts, u: 34, vl: Lt, ra: true }, "A shape with its corners labelled"), kind: "pick", opts: TYPES, ans: [type(a)], hint: `Angle ${nm} is the angle at the middle letter, ${Lt[i]}.`, w: [`The angle is at ${Lt[i]}.`, typeW(a), `**${type(a)}**`] }; }
    ],
    M541: [
      () => { const a = pick([20, 30, 40, 50, 60, 70, 100, 110, 120, 130, 140, 150, 160]);
        return { q: "Which is the best estimate for the size of this angle?", svg: A(a, pick([0, 30]), ""), kind: "pick", opts: est(a, [10, 20, 30, 40, 50, 60, 70, 80, 100, 110, 120, 130, 140, 150, 160, 170, 200, 250]), ans: [a + "°"], hint: "First decide if it is more or less than a right angle (90°).", w: [typeW(a), `**${a}°**`] }; },
      () => { const a = pick([200, 210, 220, 240, 250, 270, 290, 300, 310, 320, 330]);
        return { q: "Which is the best estimate for the size of the marked angle?", svg: A(a, pick([0, 60]), ""), kind: "pick", opts: est(a, [30, 60, 90, 120, 150, 200, 220, 240, 270, 300, 330]), ans: [a + "°"], hint: "It is reflex: more than 180°. How much more than a straight line?", w: [`~360 − ${a} = ${360 - a}~ is the small angle outside it.`, `**${a}°**`] }; },
      () => { const x = pick([100, 110, 120, 130, 140]), a = ri(2, (180 - x) / 10 - 1) * 10, b = 180 - x - a, pts = tri(a, b);
        return { q: "Which is the best estimate for the obtuse angle x in this triangle?", svg: D().shp({ pts, u: 40, angs: [[2, "x", 18]] }, "A triangle with an obtuse angle x at the top"), kind: "pick", opts: est(x, [30, 50, 60, 80, 100, 110, 120, 130, 140, 160, 170]), ans: [x + "°"], hint: "x is obtuse: between 90° and 180°.", w: [`**${x}°**`] }; },
      () => { const pts = pick(SHAPES), n = pts.length, i = ri(0, n - 1), a = angAt(pts, i), r10 = Math.round(a / 10) * 10;
        return { q: "Which is the best estimate for the marked angle in this shape?", svg: D().shp({ pts, u: 34, angs: [[i, "x", 20]] }, "A shape with one angle marked x"), kind: "pick", opts: est(r10, [30, 50, 60, 90, 120, 140, 160, 200, 240, 270, 300]), ans: [r10 + "°"], hint: "Decide the type of angle first, then compare with 90° and 180°.", w: [typeW(a), `**${r10}°**`] }; }
    ],
    M780: [
      () => { const left = Math.random() < 0.5, d = ri(2, 8) * 10;
        return { q: `The angle is measured from the zero line on the ${left ? "left" : "right"}. Which scale should you read?`, svg: D().protractor({ deg: d, left, R: 150 }, "Protractor measuring an angle"), kind: "pick", opts: ["the outer black numbers", "the inner blue numbers"], ans: [left ? "the inner blue numbers" : "the outer black numbers"], hint: "Start from the 0 on the arm you measure from, and follow that scale round.", w: [`The ${left ? "inner blue" : "outer black"} scale starts at 0 on the ${left ? "left" : "right"}.`, `**${left ? "the inner blue numbers" : "the outer black numbers"}**`] }; },
      () => { const d = ri(1, 8) * 10; return { q: "What is the size of the angle?", svg: D().protractor({ deg: d, R: 150 }, "Protractor measuring an acute angle"), kind: "num", ans: d, unit: "°", hint: "Start at 0 on the right-hand side and read the outer numbers.", w: [`**${d}°**`] }; },
      () => { const d = ri(19, 35) * 5, left = Math.random() < 0.5; return { q: "What is the size of the angle?", svg: D().protractor({ deg: d, left, R: 160 }, "Protractor measuring an obtuse angle"), kind: "num", ans: d, unit: "°", hint: `It's obtuse, so the answer is more than 90°. Read the ${left ? "inner" : "outer"} scale from 0.`, w: [`**${d}°**`] }; },
      () => { const d = ri(2, 34) * 5, left = Math.random() < 0.5; return { q: "What is the size of the angle?", svg: D().protractor({ deg: d, left, R: 160 }, "Protractor measuring an angle"), kind: "num", ans: d, unit: "°", hint: `Is it acute or obtuse? Read the ${left ? "inner" : "outer"} scale from 0.`, w: [typeW(d), `**${d}°**`] }; },
      () => { const s = ri(4, 16) * 10; return { q: `To measure the reflex angle, Sam measures the angle on the other side. It is ${s}°. What is the reflex angle?`, svg: A(360 - s, 0, "?"), kind: "num", ans: 360 - s, unit: "°", hint: "The two angles make a full turn, 360°.", w: [`~360 − ${s} = ${360 - s}~`, `**${360 - s}°**`] }; }
    ],
    M331: [
      () => { const ok = "Centre on the point, zero line along the line", wrong = ["Centre on the end of the line away from the point", "Zero line at right angles to the line", "Edge of the protractor touching the point"];
        return { q: "You want to draw an angle at point P on a line. How should you place the protractor?", kind: "pick", opts: shuffle([ok, ...wrong]), ans: [ok], hint: "The cross in the middle of the protractor goes where the angle will be.", w: [`**${ok}**`] }; },
      () => { const d = ri(2, 8) * 10, left = Math.random() < 0.5; return { q: `You draw an angle of ${d}° from a line going to the ${left ? "left" : "right"} of point P. Which number do you mark next to, and on which scale?`, kind: "pick", opts: [`${d} on the scale that starts at 0 on the ${left ? "left" : "right"}`, `${180 - d} on the scale that starts at 0 on the ${left ? "left" : "right"}`, `${d} on the scale that starts at 180 on the ${left ? "left" : "right"}`], ans: [`${d} on the scale that starts at 0 on the ${left ? "left" : "right"}`], hint: "Always count up from the 0 that sits on your line.", w: [`**${d} on the scale that starts at 0 on the ${left ? "left" : "right"}**`] }; },
      () => { const d = ri(19, 35) * 5; return { q: `Sam is drawing an angle of ${d}°. Sam marks the dot at ${180 - d}° by mistake. What type of angle did Sam draw instead?`, kind: "pick", opts: TYPES, ans: [type(180 - d)], hint: `${d}° is obtuse. Which type is ${180 - d}°?`, w: [`${180 - d}° is less than 90°, so Sam drew an acute angle. Sam read the wrong scale.`, `**acute**`] }; },
      () => { const r = ri(19, 34) * 10; return { q: `To draw a reflex angle of ${r}°, you draw the angle on the other side with a protractor. What size is that angle?`, kind: "num", ans: 360 - r, unit: "°", hint: "The two angles together make 360°.", w: [`~360 − ${r} = ${360 - r}~`, `**${360 - r}°**`] }; }
    ]
  };

  window.PRACTICE["y7-unknown-angles-y7"] = {
    M818: [
      () => { const a = ri(3, 15) * 10 + pick([0, 5]), t = 180 - a; return { q: "Work out the size of angle x.", svg: L([0, 180, a], [[0, a, `${a}°`], [a, 180, "x"]]), kind: "num", ans: t, unit: "°", hint: lineW, w: [`~180 − ${a} = ${t}~`, `**${t}°**`] }; },
      () => { const a = ri(3, 8) * 10, b = ri(3, 8) * 10, x = 180 - a - b; if (x < 25) return window.PRACTICE["y7-unknown-angles-y7"].M818[1]();
        return { q: "Work out the size of angle x.", svg: L([0, 180, a, a + x], [[0, a, `${a}°`], [a, a + x, "x"], [a + x, 180, `${b}°`]]), kind: "num", ans: x, unit: "°", hint: lineW, w: [`~180 − ${a} − ${b} = ${x}~`, `**${x}°**`] }; },
      () => { const a = ri(2, 7) * 10 + pick([0, 5]), x = 90 - a; return { q: "Work out the size of angle x.", svg: L([0, 180, 90, 90 + a], [[0, 90, ""], [90, 90 + a, `${a}°`], [90 + a, 180, "x"]]), kind: "num", ans: x, unit: "°", hint: lineW + " The square corner is 90°.", w: [`~180 − 90 − ${a} = ${x}~`, `**${x}°**`] }; },
      () => { const a = ri(4, 16) * 10, x = 360 - a; return { q: "Work out the size of angle x.", svg: L([30, 30 + a], [[30, 30 + a, `${a}°`], [30 + a, 390, "x", 22]]), kind: "num", ans: x, unit: "°", hint: ptW, w: [`~360 − ${a} = ${x}~`, `**${x}°**`] }; },
      () => { const a = ri(6, 14) * 10, b = ri(6, 14) * 10, x = 360 - a - b; return { q: "Work out the size of angle x.", svg: L([0, a, a + b], [[0, a, `${a}°`], [a, a + b, `${b}°`], [a + b, 360, "x"]]), kind: "num", ans: x, unit: "°", hint: ptW, w: [`~360 − ${a} − ${b} = ${x}~`, `**${x}°**`] }; }
    ],
    M163: [
      () => { const t = ri(30, 70), labs = ["a", "b", "c", "d"], k = ri(0, 3); return { q: `Which angle is vertically opposite angle ${labs[k]}?`, svg: L([0, t, 180, 180 + t], [[0, t, "a"], [t, 180, "b"], [180, 180 + t, "c"], [180 + t, 360, "d"]]), kind: "pick", opts: labs.filter((_, i) => i !== k), ans: [labs[(k + 2) % 4]], hint: "Vertically opposite angles are across from each other where two straight lines cross.", w: [`**${labs[(k + 2) % 4]}**`] }; },
      () => { const r = [0, 50, 110], rs = r.concat(r.map(v => v + 180)), labs = "abcdef".split(""), k = ri(0, 5); return { q: `Three straight lines cross at a point. Which angle is vertically opposite angle ${labs[k]}?`, svg: L(rs, rs.map((v, i) => [v, rs[(i + 1) % 6] + (i === 5 ? 360 : 0), labs[i], 30])), kind: "pick", opts: labs.filter((_, i) => i !== k), ans: [labs[(k + 3) % 6]], hint: "Follow each line through the point. The opposite angle sits between the same two lines.", w: [`**${labs[(k + 3) % 6]}**`] }; },
      () => { const a = pick([40, 50, 60, 70, 80, 100, 110, 120, 130, 140]) + pick([0, 5]); return { q: "Two straight lines cross. Work out angles x and y.", svg: L([0, a, 180, 180 + a], [[0, a, `${a}°`], [a, 180, "y"], [180, 180 + a, "x"]]), kind: "multi", parts: [{ label: "x", ans: a, unit: "°" }, { label: "y", ans: 180 - a, unit: "°" }], hint: "x is vertically opposite the given angle. y is on a straight line with it.", w: [`x is vertically opposite ${a}°, so ~x = ${a}°~`, `~y = 180 − ${a} = ${180 - a}°~`, `**x = ${a}°, y = ${180 - a}°**`] }; },
      () => { const a = pick([40, 50, 60, 70, 80, 100, 110, 120, 130, 140]); return { q: "Two straight lines cross. Work out angles x, y and z.", svg: L([0, a, 180, 180 + a], [[0, a, `${a}°`], [a, 180, "x"], [180, 180 + a, "y"], [180 + a, 360, "z"]]), kind: "multi", parts: [{ label: "x", ans: 180 - a, unit: "°" }, { label: "y", ans: a, unit: "°" }, { label: "z", ans: 180 - a, unit: "°" }], hint: "Use vertically opposite angles and angles on a straight line.", w: [`~x = 180 − ${a} = ${180 - a}°~`, `y is opposite ${a}°, z is opposite x`, `**x = ${180 - a}°, y = ${a}°, z = ${180 - a}°**`] }; },
      () => { const a = ri(3, 6) * 10, b = ri(3, 6) * 10; return { q: "Three straight lines cross at a point. Work out angle x.", svg: L([0, a, a + b, 180, 180 + a, 180 + a + b], [[0, a, `${a}°`], [a, a + b, `${b}°`], [180, 180 + a + b, "x", 34]]), kind: "num", ans: a + b, unit: "°", hint: "x is vertically opposite the two marked angles together.", w: [`~x = ${a} + ${b} = ${a + b}~`, `**${a + b}°**`] }; }
    ],
    M351: [
      () => { let a, b; do { a = ri(30, 80); b = ri(30, 80); } while (a === b || 180 - a - b === a || 180 - a - b === b); const x = 180 - a - b;
        return { q: "Work out the size of angle x.", svg: D().shp({ pts: tri(a, b), u: 40, angs: [[0, `${a}°`, 24], [1, `${b}°`, 24], [2, "x", 18]] }, "Triangle with two angles given"), kind: "num", ans: x, unit: "°", hint: "Angles in a triangle add up to 180°.", w: [`~180 − ${a} − ${b} = ${x}~`, `**${x}°**`] }; },
      () => { const a = ri(20, 70); return { q: "Work out the size of angle x.", svg: D().shp({ pts: tri(90, a), u: 40, ra: [0], angs: [[1, `${a}°`, 24], [2, "x", 18]] }, "Right-angled triangle"), kind: "num", ans: 90 - a, unit: "°", hint: "Angles in a triangle add up to 180°. The square corner is 90°.", w: [`~180 − 90 − ${a} = ${90 - a}~`, `**${90 - a}°**`] }; },
      () => { const ap = 2 * ri(15, 60), b = (180 - ap) / 2; return { q: `This is an isosceles triangle. The angle at the top is ${ap}°. Work out angle x.`, svg: D().shp({ pts: tri(b, b), u: 40, ticks: [[1, 1], [2, 1]], angs: [[2, `${ap}°`, 18], [0, "x", 24]] }, "Isosceles triangle with the top angle given"), kind: "num", ans: b, unit: "°", hint: "The two base angles are equal. Take the top angle from 180°, then halve.", w: [`~180 − ${ap} = ${180 - ap}~`, `~${180 - ap} ÷ 2 = ${b}~`, `**${b}°**`] }; },
      () => { const b = ri(35, 80), ap = 180 - 2 * b; return { q: "This is an isosceles triangle. Work out angle x.", svg: D().shp({ pts: tri(b, b), u: 40, ticks: [[1, 1], [2, 1]], angs: [[0, `${b}°`, 24], [2, "x", 18]] }, "Isosceles triangle with one base angle given"), kind: "num", ans: ap, unit: "°", hint: "The two base angles are equal.", w: [`Both base angles are ${b}°.`, `~180 − ${b} − ${b} = ${ap}~`, `**${ap}°**`] }; },
      () => { const a = ri(40, 75), b = ri(40, 75), c = 180 - a - b, ext = 180 - b;
        return { q: `The bottom side of the triangle is extended to make a straight line. The outside angle is ${ext}°. Work out angle x.`, svg: D().shp({ pts: tri(a, b), u: 40, segs: [{ a: tri(a, b)[1], b: [7.5, tri(a, b)[1][1]], w: 2 }], angs: [[0, `${a}°`, 24], [2, "x", 18]], extra: (S) => { const [px, py] = S(tri(a, b)[1]); return `<text x="${px + 24}" y="${py - 14}" font-size="15" text-anchor="middle" fill="#17223b">${ext}°</text>`; } }, "Triangle with one side extended"), kind: "num", ans: c, unit: "°", hint: "First use the straight line to find the angle inside the triangle.", w: [`Inside angle: ~180 − ${ext} = ${b}°~`, `~x = 180 − ${a} − ${b} = ${c}°~`, `**${c}°**`] }; }
    ]
  };
})();
