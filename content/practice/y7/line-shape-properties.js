// Self-marking practice: Year 7 Line and shape properties. One generator per Sparx learning point.
(() => {
  const { ri, pick, shuffle } = window.PR;
  const D = () => window.Y7D;
  const both = s => [s, s.split("").reverse().join("")];
  const pairOn = (a, b, c, d) => D().shp({ pts: [], grid: true, u: 26, segs: [{ a, b, w: 3 }, { a: c, b: d, w: 3 }] }, "Two line segments on a square grid");
  const MARKS = { parallel: { par: 1 }, perpendicular: null, "equal in length": { tick: 2 } };
  const marked = kind => {
    if (kind === "perpendicular") return D().shp({ pts: [], u: 40, pad: 20, segs: [{ a: [0, 3], b: [4, 3], w: 2.5 }, { a: [1.5, 0], b: [1.5, 3], w: 2.5, ra: [1, 0] }] }, "Two segments meeting with a right-angle mark");
    const m = MARKS[kind]; return D().shp({ pts: [], u: 40, pad: 20, segs: [{ a: [0, 0], b: [4, 0.6], w: 2.5, ...m }, { a: [0.5, 2.6], b: [4.5, 3.2], w: 2.5, ...m }] }, `Two segments with matching ${kind === "parallel" ? "arrows" : "dashes"}`);
  };
  // Shapes: points (y down), vertex labels go A, B, C... in order.
  const RECT = [[0, 3], [5, 3], [5, 0], [0, 0]], TRAP = [[0, 3], [6, 3], [4.5, 0], [1.5, 0]], PARA = [[0, 3], [4, 3], [5.5, 0], [1.5, 0]], KITE = [[2, 5], [4, 1.5], [2, 0], [0, 1.5]], HOUSE = [[0, 5], [4, 5], [4, 2], [2, 0], [0, 2]];
  const L = "ABCDE";
  const sideName = (n, i) => L[i] + L[(i + 1) % n];
  const TRI = (a, b, c) => a === b && b === c ? "equilateral" : a === b || b === c || a === c ? "isosceles" : "scalene";
  const triOpts = ["equilateral", "isosceles", "scalene"];
  const QUADS = [
    ["square", { pts: [[0, 4], [4, 4], [4, 0], [0, 0]], ticks: [[0, 1], [1, 1], [2, 1], [3, 1]], ra: true }, "four equal sides and four right angles"],
    ["rectangle", { pts: [[0, 3], [6, 3], [6, 0], [0, 0]], ticks: [[0, 1], [2, 1], [1, 2], [3, 2]], ra: true }, "four right angles and two pairs of equal sides"],
    ["rhombus", { pts: [[0, 3], [4, 3], [5.6, 0], [1.6, 0]], ticks: [[0, 1], [1, 1], [2, 1], [3, 1]] }, "four equal sides but no right angles"],
    ["parallelogram", { pts: PARA, par: [[0, 1], [2, 1], [1, 2], [3, 2]] }, "two pairs of parallel sides, no right angles and the sides are not all equal"],
    ["trapezium", { pts: TRAP, par: [[0, 1], [2, 1]] }, "exactly one pair of parallel sides"],
    ["kite", { pts: KITE, ticks: [[0, 1], [3, 1], [1, 2], [2, 2]] }, "two pairs of equal sides next to each other, and no parallel sides"]
  ];
  const qOpts = QUADS.map(q => q[0]);
  const POLY = [[3, "triangle"], [4, "quadrilateral"], [5, "pentagon"], [6, "hexagon"], [7, "heptagon"], [8, "octagon"], [9, "nonagon"], [10, "decagon"]];

  window.PRACTICE["y7-line-shape-properties"] = {
    M814: [
      () => { const t = ri(0, 2), x = ri(0, 1);
        const [svg, ans] = t === 0 ? [pairOn([0, x], [4, x], [0, x + 2], [4, x + 2]), "parallel"] : t === 1 ? pick([[pairOn([0, 3], [3, 0], [0, 0], [3, 3]), "perpendicular"], [pairOn([0, 0], [4, 0], [2, 1], [2, 4]), "perpendicular"], [pairOn([0, 0], [2, 1], [1, 2], [3, 1]), "perpendicular"]]) : pick([[pairOn([0, 0], [4, 1], [0, 2], [4, 4]), "neither"], [pairOn([0, 0], [4, 2], [0, 2], [4, 4]), "parallel"], [pairOn([0, 3], [4, 1], [0, 1], [3, 4]), "neither"]]);
        return { q: "Are these two lines parallel, perpendicular or neither?", svg, kind: "pick", opts: ["parallel", "perpendicular", "neither"], ans: [ans], hint: "Parallel lines go in the same direction and never meet. Perpendicular lines meet at a right angle.", w: [ans === "parallel" ? "They go in exactly the same direction." : ans === "perpendicular" ? "They meet (or would meet) at a right angle." : "They are not the same direction and do not meet at a right angle.", `**${ans}**`] }; },
      () => { const k = pick(Object.keys(MARKS));
        return { q: "What do the marks tell you about these two line segments?", svg: marked(k), kind: "pick", opts: ["parallel", "perpendicular", "equal in length"], ans: [k], hint: "Arrows mean parallel. A square corner means perpendicular. Dashes mean equal length.", w: [k === "parallel" ? "Matching arrows show the lines are parallel." : k === "perpendicular" ? "The square corner shows a right angle." : "Matching dashes show the lines are the same length.", `**${k}**`] }; },
      () => { const k = pick(Object.keys(MARKS)), m = { parallel: "matching arrows", perpendicular: "a square corner (right-angle mark)", "equal in length": "matching dashes" };
        return { q: `Lines PQ and RS are ${k}. Which marks would you draw to show this?`, kind: "pick", opts: shuffle(Object.values(m)), ans: [m[k]], hint: "Arrows mean parallel. A square corner means perpendicular. Dashes mean equal length.", w: [`**${m[k]}**`] }; },
      () => { const [pts, par, ra, n] = pick([[RECT, [[0, 1], [2, 1], [1, 2], [3, 2]], true, 4], [TRAP, [[0, 1], [2, 1]], null, 4], [HOUSE, [[1, 1], [4, 1]], [0, 1], 5], [PARA, [[0, 1], [2, 1], [1, 2], [3, 2]], null, 4]]);
        const i = pick(par)[0], other = par.find(p => p[1] === par.find(q => q[0] === i)[1] && p[0] !== i)[0], perp = ra ? (ra === true ? [(i + 1) % n, (i + n - 1) % n] : null) : null;
        const askPerp = perp && Math.random() < 0.4, ans = askPerp ? sideName(n, perp[0]) : sideName(n, other);
        return { q: askPerp ? `Which side is perpendicular to ${sideName(n, i)} and goes through ${L[(i + 1) % n]}?` : `Which side is parallel to ${sideName(n, i)}?`, svg: D().shp({ pts, u: 34, vl: L.slice(0, n).split(""), par, ra: ra || undefined }, "Shape with parallel arrows" + (ra ? " and right angles" : "")),
          kind: "word", ans: both(ans), show: ans, hint: askPerp ? "Perpendicular sides meet at a right angle." : "Look for the side with the same number of arrows.", w: [askPerp ? `${ans} meets ${sideName(n, i)} at a right angle.` : `${ans} has the same arrows as ${sideName(n, i)}.`, `**${ans}**`] }; },
      () => { const [pts, ticks, n] = pick([[KITE, [[0, 1], [3, 1], [1, 2], [2, 2]], 4], [HOUSE, [[1, 1], [4, 1], [2, 2], [3, 2]], 5], [[[0, 4], [6, 4], [6, 0], [0, 0]], [[0, 1], [2, 1], [1, 2], [3, 2]], 4]]);
        const [i, k] = pick(ticks), j = ticks.find(t => t[1] === k && t[0] !== i)[0], ans = sideName(n, j);
        return { q: `Which side is the same length as ${sideName(n, i)}?`, svg: D().shp({ pts, u: 34, vl: L.slice(0, n).split(""), ticks }, "Shape with dash marks on its sides"), kind: "word", ans: both(ans), show: ans, hint: "Look for the side with the same number of dashes.", w: [`${ans} has ${k === 1 ? "one dash" : "two dashes"}, the same as ${sideName(n, i)}.`, `**${ans}**`] }; },
      () => { const [desc, k, s1] = pick([["ABCD is a trapezium. AB is parallel to DC.", "matching arrows", "AB and DC"], ["ABCD is a kite. AB is the same length as AD.", "matching dashes", "AB and AD"], ["ABCD is a rectangle. AB meets BC at a right angle.", "a square corner (right-angle mark)", "AB and BC"], ["ABCD is a parallelogram. AD is parallel to BC.", "matching arrows", "AD and BC"], ["ABCD is a rhombus. All four sides are the same length.", "matching dashes", "all four sides"]]);
        return { q: `${desc} Which marks would you add to ${s1} to show this?`, kind: "pick", opts: ["matching arrows", "matching dashes", "a square corner (right-angle mark)"], ans: [k], hint: "Arrows mean parallel. A square corner means perpendicular. Dashes mean equal length.", w: [`**${k}**`] }; }
    ],
    M276: [
      () => { const t = ri(0, 2), a = ri(4, 12), sides = t === 0 ? [a, a, a] : t === 1 ? shuffle([a, a, a + pick([-3, -2, 2, 3])]) : shuffle([a, a + 2, a + 5]), ans = TRI(...sides);
        return { q: `A triangle has sides of ${sides.join(" cm, ")} cm. What type of triangle is it?`, kind: "pick", opts: triOpts, ans: [ans], hint: "Equilateral: 3 equal sides. Isosceles: 2 equal sides. Scalene: no equal sides.", w: [ans === "equilateral" ? "All three sides are equal." : ans === "isosceles" ? "Two sides are equal." : "No sides are equal.", `**${ans}**`] }; },
      () => { const t = ri(0, 2), a = t === 0 ? 60 : t === 1 ? pick([40, 50, 70, 80, 30]) : 0;
        const ang = t === 0 ? [60, 60] : t === 1 ? pick([[a, a], [a, 180 - 2 * a]]) : (() => { const x = ri(25, 70); let y = ri(30, 100); while (y === x || 180 - x - y === x || 180 - x - y === y || 180 - x - y < 20) y = ri(30, 100); return [x, y]; })();
        const third = 180 - ang[0] - ang[1], ans = TRI(ang[0], ang[1], third);
        return { q: `Two angles in a triangle are ${ang[0]}° and ${ang[1]}°. What type of triangle is it?`, kind: "pick", opts: triOpts, ans: [ans], hint: "Find the third angle first: angles in a triangle add up to 180°. Equal angles mean equal sides.", w: [`Third angle: ~180 − ${ang[0]} − ${ang[1]} = ${third}°~`, ans === "equilateral" ? "All three angles are 60°." : ans === "isosceles" ? "Two angles are equal." : "All three angles are different.", `**${ans}**`] }; },
      () => { const [o, ans] = pick([[{ pts: [[0, 3], [3, 3], [0, 0]], ticks: [[0, 1], [2, 1]], ra: [0] }, "right-angled isosceles"], [{ pts: [[0, 3], [5, 3], [0, 0]], ra: [0] }, "right-angled scalene"], [{ pts: [[0, 3.46], [4, 3.46], [2, 0]], ticks: [[0, 1], [1, 1], [2, 1]] }, "equilateral"], [{ pts: [[0, 4], [3, 4], [1.5, 0]], ticks: [[1, 1], [2, 1]] }, "isosceles"], [{ pts: [[0, 3], [6, 3], [1.5, 0]] }, "scalene"]]);
        return { q: "Use the marks to name this triangle as fully as you can.", svg: D().shp({ ...o, u: 40 }, "Triangle with marks"), kind: "pick", opts: ["right-angled isosceles", "right-angled scalene", "equilateral", "isosceles", "scalene"], ans: [ans], hint: "Dashes show equal sides. A square corner shows a right angle.", w: [`**${ans}**`] }; },
      () => { const [ans, o] = pick(QUADS);
        return { q: "Use the marks to name this quadrilateral.", svg: D().shp({ ...o, u: 32 }, "Quadrilateral with marks"), kind: "pick", opts: qOpts, ans: [ans], hint: "Dashes show equal sides, arrows show parallel sides, square corners show right angles.", w: [`It has ${QUADS.find(q => q[0] === ans)[2]}.`, `**${ans}**`] }; },
      () => { const [ans, , d] = pick(QUADS);
        return { q: `Which quadrilateral has ${d}?`, kind: "pick", opts: qOpts, ans: [ans], hint: "Sketch each shape and check its sides and angles.", w: [`**${ans}**`] }; },
      () => { const reg = D().reg, [o, ans, why] = pick([[{ pts: reg(6, 2) }, "regular polygon", "All sides and all angles are equal."], [{ pts: reg(5, 2) }, "regular polygon", "All sides and all angles are equal."], [{ pts: HOUSE }, "irregular polygon", "The sides are not all equal."], [{ pts: [[0, 3], [6, 3], [6, 0], [0, 0]] }, "irregular polygon", "The sides are not all equal."], [{ pts: [[0, 2]].concat(Array.from({ length: 25 }, (_, i) => [2 + 2 * Math.cos(Math.PI * i / 24), 2 - 2 * Math.sin(Math.PI * i / 24)])) }, "not a polygon", "A polygon only has straight sides. This shape has a curved side."]]);
        return { q: "Is this shape a regular polygon, an irregular polygon, or not a polygon?", svg: D().shp({ ...o, u: 30 }, "A shape"), kind: "pick", opts: ["regular polygon", "irregular polygon", "not a polygon"], ans: [ans], hint: "A polygon has only straight sides. Regular means all sides and all angles are equal.", w: [why, `**${ans}**`] }; },
      () => { const [n, name] = pick(POLY);
        return Math.random() < 0.5 ? { q: `How many sides does a ${name} have?`, kind: "num", ans: n, hint: "tri = 3, quad = 4, pent = 5, hex = 6, hept = 7, oct = 8, non = 9, dec = 10", w: [`**${n}**`] }
          : { q: `What is the name of a polygon with ${n} sides?`, kind: "word", ans: n === 4 ? ["quadrilateral", "quadrilaterals"] : [name, name + "s"], show: name, hint: "tri = 3, quad = 4, pent = 5, hex = 6, hept = 7, oct = 8, non = 9, dec = 10", w: [`**${name}**`] }; }
    ],
    M523: (() => {
      // [name, pts (y down), lines, order]
      const reg = (n, r) => D().reg(n, r);
      const GRID = [["plus", [[1, 0], [2, 0], [2, 1], [3, 1], [3, 2], [2, 2], [2, 3], [1, 3], [1, 2], [0, 2], [0, 1], [1, 1]], 4, 4, [[[1.5, -0.6], [1.5, 3.6]], [[-0.6, 1.5], [3.6, 1.5]]]],
        ["T", [[0, 0], [3, 0], [3, 1], [2, 1], [2, 3], [1, 3], [1, 1], [0, 1]], 1, 1, [[[1.5, -0.6], [1.5, 3.6]]]],
        ["L", [[0, 0], [1, 0], [1, 2], [3, 2], [3, 3], [0, 3]], 0, 1, []],
        ["S", [[1, 0], [3, 0], [3, 1], [2, 1], [2, 2], [0, 2], [0, 1], [1, 1]], 0, 2, []],
        ["H", [[0, 0], [1, 0], [1, 1], [2, 1], [2, 0], [3, 0], [3, 3], [2, 3], [2, 2], [1, 2], [1, 3], [0, 3]], 2, 2, [[[1.5, -0.6], [1.5, 3.6]], [[-0.6, 1.5], [3.6, 1.5]]]],
        ["arrow", [[1, 0], [2, 0], [2, 2], [3, 2], [1.5, 3.5], [0, 2], [1, 2]], 1, 1, [[[1.5, -0.6], [1.5, 4.1]]]],
        ["step", [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2], [3, 3], [0, 3]], 1, 1, [[[-0.5, -0.5], [3.5, 3.5]]]],
        ["rect", [[0, 0], [4, 0], [4, 2], [0, 2]], 2, 2, [[[2, -0.6], [2, 2.6]], [[-0.6, 1], [4.6, 1]]]]];
      const NAMED = [["square", [[0, 4], [4, 4], [4, 0], [0, 0]], 4, 4], ["rectangle", [[0, 3], [6, 3], [6, 0], [0, 0]], 2, 2], ["rhombus", [[2, 0], [4, 3], [2, 6], [0, 3]], 2, 2], ["parallelogram", PARA, 0, 2], ["kite", KITE, 1, 1], ["isosceles trapezium", TRAP, 1, 1], ["equilateral triangle", [[0, 3.46], [4, 3.46], [2, 0]], 3, 3], ["isosceles triangle", [[0, 4], [3, 4], [1.5, 0]], 1, 1], ["scalene triangle", [[0, 3], [6, 3], [1.5, 0]], 0, 1]];
      const g = (s, extra) => D().shp({ pts: s[1], grid: true, u: 36, ...extra }, `Shape on a square grid`);
      const W = { lines: "Imagine folding along the line: the two halves must match exactly.", order: "Turn the shape round a full turn. Count how many times it looks exactly the same (including the start)." };
      return [
        () => { const s = pick(GRID.filter(x => x[2] === 1)); const [a, b] = s[4][0];
          const wrong = pick([[[a[0] + 0.5, a[1]], [b[0] + 0.5, b[1]]], [[-0.6, 1.5], [3.6, 1.5]]]), good = Math.random() < 0.5, ln = good ? [a, b] : wrong;
          return { q: "Is the dashed line a line of symmetry of the shape?", svg: g(s, { segs: [{ a: ln[0], b: ln[1], dash: true, w: 2.4, c: "#1d4ed8" }] }), kind: "pick", opts: ["Yes", "No"], ans: [good ? "Yes" : "No"], hint: W.lines, w: [good ? "Folding along the line, both halves match." : "Folding along the line, the halves do not match.", `**${good ? "Yes" : "No"}**`] }; },
        () => { const s = pick(NAMED.concat(GRID)), ans = s[3] > 1 ? "Yes" : "No", grid = GRID.includes(s);
          return { q: "Does this shape have rotational symmetry?", svg: grid ? g(s) : D().shp({ pts: s[1], u: 32 }, s[0]), kind: "pick", opts: ["Yes", "No"], ans: [ans], hint: "A shape has rotational symmetry if it looks the same before a full turn.", w: [ans === "Yes" ? `It looks the same ${s[3]} times in a full turn.` : "It only looks the same after a full turn.", `**${ans}**`] }; },
        () => { const s = pick(GRID), ans = s[2] > 0 ? "Yes" : "No";
          return { q: "Does this shape have a line of symmetry?", svg: g(s), kind: "pick", opts: ["Yes", "No"], ans: [ans], hint: W.lines, w: [ans === "Yes" ? `It has ${s[2]} line${s[2] > 1 ? "s" : ""} of symmetry.` : "No fold makes the two halves match.", `**${ans}**`] }; },
        () => { const s = pick(GRID);
          return { q: "What is the order of rotational symmetry of this shape?", svg: g(s), kind: "num", ans: s[3], hint: W.order, w: [s[3] === 1 ? "It only looks the same after a full turn, so the order is 1." : `It looks the same ${s[3]} times in a full turn.`, `**${s[3]}**`] }; },
        () => { const s = pick(GRID);
          return { q: "How many lines of symmetry does this shape have?", svg: g(s), kind: "num", ans: s[2], hint: W.lines, wsvg: s[4].length ? g(s, { segs: s[4].map(([a, b]) => ({ a, b, dash: true, w: 2.4, c: "#1d4ed8" })) }) : undefined, w: [s[2] ? `The dashed lines show the ${s[2]} line${s[2] > 1 ? "s" : ""} of symmetry.` : "No fold makes the halves match.", `**${s[2]}**`] }; },
        () => { const s = pick(NAMED);
          return { q: `What is the order of rotational symmetry of ${/^[aeiou]/.test(s[0]) ? "an" : "a"} ${s[0]}?`, svg: D().shp({ pts: s[1], u: 32 }, s[0]), kind: "num", ans: s[3], hint: W.order, w: [`**${s[3]}**`] }; },
        () => { const s = pick(NAMED);
          return { q: `How many lines of symmetry does ${/^[aeiou]/.test(s[0]) ? "an" : "a"} ${s[0]} have?`, svg: D().shp({ pts: s[1], u: 32 }, s[0]), kind: "num", ans: s[2], hint: W.lines, w: [`**${s[2]}**`] }; },
        () => { const [n, name] = pick(POLY.slice(2));
          return { q: `What is the order of rotational symmetry of a regular ${name}?`, svg: D().shp({ pts: reg(n, 2), u: 34 }, `Regular ${name}`), kind: "num", ans: n, hint: "A regular polygon looks the same once for every side as it turns.", w: [`A regular polygon with ${n} sides has rotational symmetry of order ${n}.`, `**${n}**`] }; },
        () => { const [n, name] = pick(POLY.slice(2));
          return { q: `How many lines of symmetry does a regular ${name} have?`, svg: D().shp({ pts: reg(n, 2), u: 34 }, `Regular ${name}`), kind: "num", ans: n, hint: "A regular polygon has the same number of lines of symmetry as sides.", w: [`A regular polygon with ${n} sides has ${n} lines of symmetry.`, `**${n}**`] }; }
      ];
    })()
  };
})();
