// IGCSE grade practice: angles and polygons, bearings, Pythagoras, right-angled trigonometry, sine and cosine rules,
// area of a triangle, and 3D trigonometry. Original questions in the style of Edexcel 4MA1 Higher.
// Some question types come from trig.js (it loads first) and quadratics.js.
(() => {
  const { ri, pick, show, shuffle } = window.PR;
  const { tryQ, part, showPart, frac } = window.IGK;
  const geo = () => window.IGGEO;
  const D = Math.PI / 180, sin = a => Math.sin(a * D), cos = a => Math.cos(a * D), tan = a => Math.tan(a * D);
  const asin = v => Math.asin(v) / D, acos = v => Math.acos(v) / D, atan = v => Math.atan(v) / D;
  const r1 = v => Math.round(v * 10) / 10;
  const safe = (v, dp = 1) => { const x = Math.abs(v * 10 ** dp) % 1; return Math.abs(x - 0.5) > 0.03; };
  const cm = (v, u = "cm") => `${show(v)} ${u}`;
  const NOTE = "The diagram is not drawn accurately.";
  const num1 = (A, unit, extra = {}) => ({ kind: "num", dp: 1, ans: A, t: A.toFixed(1), unit, show: `${A.toFixed(1)}${unit === "°" ? "°" : unit ? " " + unit : ""}`, ...extra });
  const ang = v => ({ kind: "num", ans: v, unit: "°", t: String(v), show: `${show(v)}°` });
  const brg = v => String(Math.round(v)).padStart(3, "0") + "°";
  const bearing = v => ({ kind: "num", ans: Math.round(v), unit: "°", t: String(Math.round(v)), show: brg(v) });
  const reasonNote = { note: "Then write your reason on paper.", tickMsg: "Your answer is right and ticked below. Now tick the reason mark if you wrote a correct reason." };
  const TG = window.IGPRAC.trig.grades;                       // trig.js generators, by grade
  const QD = (g, i) => () => window.IGPRAC.quadratics.grades[g][i]();
  const sas = (b, c, Aang) => ({ A: [0, 0], B: [c, 0], C: [b * cos(Aang), b * sin(Aang)] });
  const rightTri = (adj, opp, o) => geo().poly({ A: [0, 0], B: [adj, 0], C: [adj, opp] }, { right: ["B"], ...o });
  const svgWrap = (s, W, H, label) => `<svg class="dg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}" style="max-width:${W}px">${s}</svg>`;

  /* =================================== Angles and polygons =================================== */
  const POLY = { 5: "pentagon", 6: "hexagon", 8: "octagon", 9: "nonagon", 10: "decagon", 12: "12-sided polygon", 15: "15-sided polygon", 18: "18-sided polygon", 20: "20-sided polygon", 24: "24-sided polygon", 30: "30-sided polygon", 36: "36-sided polygon" };
  const A = {};
  // Regular polygons: forwards and backwards.
  A.regular = () => tryQ(() => {
    const n = pick([5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36]), e = 360 / n, i = 180 - e, T = ri(0, 3);
    if (T === 0) return { parts: [part("", `Work out the size of each interior angle of a regular ${POLY[n]}.`, ang(i), [["M1", `for 360 ÷ ${n} = ${show(e)} or (${n} − 2) × 180 = ${(n - 2) * 180}`], ["A1", `for ${show(i)}°`]], "Find the exterior angle first.")],
      w: [`Exterior angle ~360 ÷ ${n} = ${show(e)}°~`, `Interior angle ~180 − ${show(e)} = ${show(i)}°~`, `**${show(i)}°**`] };
    if (T === 1) return { parts: [part("", `Each exterior angle of a regular polygon is ${show(e)}°. Work out the number of sides of the polygon.`, { kind: "num", ans: n, t: String(n), show: String(n) }, [["M1", `for 360 ÷ ${show(e)}`], ["A1", `for ${n}`]], "The exterior angles of a polygon add up to 360°.")],
      w: [`~360 ÷ ${show(e)} = ${n}~`, `**${n} sides**`] };
    if (T === 2) return { parts: [part("", `Each interior angle of a regular polygon is ${show(i)}°. How many sides does the polygon have?`, { kind: "num", ans: n, t: String(n), show: String(n) }, [["M1", `for 180 − ${show(i)} = ${show(e)}`], ["M1", `for 360 ÷ ${show(e)}`], ["A1", `for ${n}`]], "Find the exterior angle first.")],
      w: [`Exterior angle ~180 − ${show(i)} = ${show(e)}°~`, `~360 ÷ ${show(e)} = ${n}~`, `**${n} sides**`] };
    const m = ri(5, 14), S = (m - 2) * 180;
    return { parts: [part("", `Work out the sum of the interior angles of a polygon with ${m} sides.`, ang(S), [["M1", `for (${m} − 2) × 180`], ["A1", `for ${S}°`]], "Split the polygon into triangles from one vertex.")], w: [`~(${m} − 2) × 180 = ${S}~`, `**${S}°**`] };
  });
  // Parallel lines.
  A.parallel = () => tryQ(() => {
    const th = ri(40, 75), pos = ["ar", "al", "bl", "br"];                      // above-right, above-left, below-left, below-right
    const val = p => (p === "ar" || p === "bl" ? th : 180 - th);
    const RULES = [["corresponding", (p, q) => p === q], ["alternate", (p, q) => (p === "br" && q === "al") || (p === "bl" && q === "ar")], ["co-interior", (p, q) => (p === "bl" && q === "al") || (p === "br" && q === "ar")]];
    const rule = pick(RULES), opts = []; pos.forEach(p => pos.forEach(q => { if (rule[1](p, q)) opts.push([p, q]); }));
    const [pt, pb] = pick(opts), given = val(pt), x = val(pb), flip = Math.random() < 0.5;
    // Draw: top line y = 60, bottom line y = 170, transversal through (200, 60).
    const P = [200, 60], Qp = [200 - 110 / tan(th), 170], dir = [Math.cos(th * D), -Math.sin(th * D)];
    const lab = (C, p, t) => { const phi = { ar: th / 2, al: (th + 180) / 2, bl: (360 + th) / 2, br: (180 + th + 360) / 2 }[p], r = p === "ar" || p === "bl" ? 34 : 24; return `<text x="${(C[0] + r * Math.cos(phi * D)).toFixed(1)}" y="${(C[1] - r * Math.sin(phi * D) + 5).toFixed(1)}" text-anchor="middle" font-size="15">${t}</text>`; };
    const chev = y => `<path d="M${262} ${y - 6} L${272} ${y} L${262} ${y + 6}" fill="none" stroke="currentColor" stroke-width="1.6"/>`;
    let s = `<line x1="20" y1="60" x2="360" y2="60" stroke="currentColor" stroke-width="2"/><line x1="20" y1="170" x2="360" y2="170" stroke="currentColor" stroke-width="2"/>${chev(60)}${chev(170)}`;
    s += `<line x1="${(Qp[0] - dir[0] * 50).toFixed(1)}" y1="${(Qp[1] - dir[1] * 50).toFixed(1)}" x2="${(P[0] + dir[0] * 50).toFixed(1)}" y2="${(P[1] + dir[1] * 50).toFixed(1)}" stroke="currentColor" stroke-width="2"/>`;
    s += flip ? lab(Qp, pb, `${given}°`) + lab(P, pt, "x") : lab(P, pt, `${given}°`) + lab(Qp, pb, "x");
    return { q: `The diagram shows two parallel lines crossed by a straight line. ${NOTE}`, svg: svgWrap(s, 380, 230, "Two parallel lines crossed by a transversal"),
      parts: [{ label: "", q: "Work out the value of x. Give a reason for your answer.", steps: [{ ask: "", ...ang(x), label: "x =", ...reasonNote, autoTick: 1,
        marks: [["B1", `for x = ${x}`], ["B1", `for the reason: ${rule[0]} angles ${rule[0] === "co-interior" ? "add up to 180°" : "are equal"}`]], hint: "Look for an F shape, a Z shape or a C shape." }] }],
      w: [`${rule[0][0].toUpperCase() + rule[0].slice(1)} angles ${rule[0] === "co-interior" ? `add up to 180°: ~180 − ${given} = ${x}~` : "are equal"}`, `**x = ${x}°**`] };
  });
  // Algebra with the angles of a polygon.
  A.algebra = () => tryQ(() => {
    const n = pick([4, 5, 6]), S = (n - 2) * 180, x = ri(15, 60);
    const terms = shuffle([[1, 0], [2, 0], [1, ri(10, 40)], [3, -ri(10, 40)], [2, ri(5, 30)], [1, -ri(5, 20)]]).slice(0, n - 1);
    const sumK = terms.reduce((a, t) => a + t[0], 0), sumC = terms.reduce((a, t) => a + t[1], 0), last = S - sumK * x - sumC;
    if (last < 30 || last > 200) return null;
    const vals = terms.map(t => t[0] * x + t[1]).concat(last);
    if (vals.some(v => v <= 0 || v >= 180 * (n === 4 ? 1 : 1.5)) || new Set(vals).size < vals.length) return null;
    const ex = t => (t[0] === 1 ? "" : t[0]) + "x" + (t[1] ? (t[1] > 0 ? ` + ${t[1]}` : ` − ${-t[1]}`) : "");
    const big = Math.random() < 0.5, v = big ? Math.max(...vals) : Math.min(...vals);
    const name = { 4: "quadrilateral", 5: "pentagon", 6: "hexagon" }[n];
    return { q: `The angles of a ${name}, in degrees, are ${terms.map(ex).join(", ")} and ${last}.`,
      parts: [part("", `Work out the size of the ${big ? "largest" : "smallest"} angle of the ${name}.`, ang(v), [["M1", `for the angle sum ${S}°`], ["M1", `for ${sumK}x ${sumC + last >= 0 ? "+ " + (sumC + last) : "− " + -(sumC + last)} = ${S}`], ["A1", `for ${v}°`]], `First work out what the angles of a ${name} add up to.`)],
      w: [`Angle sum ~(${n} − 2) × 180 = ${S}~`, `~${sumK}x + ${sumC + last} = ${S}~, so ~x = ${x}~`, `The angles are ${vals.join("°, ")}°`, `**${v}°**`] };
  });
  // Two regular polygons sharing a side.
  A.twoPoly = () => tryQ(() => {
    const [n, m] = pick([[5, 6], [6, 8], [5, 8], [8, 5], [4, 6], [4, 5], [6, 10], [5, 10], [8, 6], [12, 4]]), i1 = 180 - 360 / n, i2 = 180 - 360 / m, x = 360 - i1 - i2;
    const P = { A: [0, 0], B: [1, 0] }, names = "CDEFGHIJKLMNOPQRSTUVWXYZ".split(""); let k = 0;
    const p1 = ["A", "B"], p2 = ["A", "B"];
    let v = [1, 0]; for (let j = 1; j < n - 1; j++) { const a = j * 360 / n; v = [v[0] + cos(a), v[1] + sin(a)]; const nm = names[k++]; P[nm] = v; p1.push(nm); }
    v = [1, 0]; for (let j = 1; j < m - 1; j++) { const a = -j * 360 / m; v = [v[0] + cos(a), v[1] + sin(a)]; const nm = names[k++]; P[nm] = v; p2.push(nm); }
    const extra = []; for (let j = 1; j < p2.length; j++) extra.push([p2[j], p2[(j + 1) % p2.length]]);
    const X = p1[p1.length - 1], Y = p2[p2.length - 1];
    const svg = geo().poly(P, { order: p1, extra, angles: { [`${X}AY`.replace("AY", "A" + Y)]: "x" }, hide: Object.keys(P), w: 300, h: 300, label: `A regular ${POLY[n] || "square"} and a regular ${POLY[m] || "square"} sharing a side` });
    const nm = k2 => k2 === 4 ? "square" : POLY[k2];
    return { q: `The diagram shows a regular ${nm(n)} and a regular ${nm(m)} that share a side. ${NOTE}`, svg,
      parts: [part("", "Work out the size of the angle marked x.", ang(x), [["M1", `for an interior angle of ${show(i1)}° or ${show(i2)}°`], ["M1", `for 360 − ${show(i1)} − ${show(i2)}`], ["A1", `for ${show(x)}°`]], "Work out the interior angle of each shape. Angles around a point add up to 360°.")],
      w: [`Interior angle of the ${nm(n)}: ~${show(i1)}°~`, `Interior angle of the ${nm(m)}: ~${show(i2)}°~`, `~360 − ${show(i1)} − ${show(i2)} = ${show(x)}~`, `**${show(x)}°**`] };
  });
  // Ratio of interior to exterior angle, or an impossible polygon.
  A.ratio = () => tryQ(() => {
    if (Math.random() < 0.6) {
      const n = pick([6, 8, 10, 12, 18, 20, 24, 30, 36]), e = 360 / n, i = 180 - e, k = i / e;
      if (!Number.isInteger(k)) return null;
      return { parts: [part("", `The interior angle of a regular polygon is ${k} times the size of its exterior angle. Work out the number of sides of the polygon.`, { kind: "num", ans: n, t: String(n), show: String(n) },
        [["M1", `for e + ${k}e = 180`], ["M1", `for e = ${show(e)}`], ["A1", `for ${n}`]], "An interior angle and an exterior angle add up to 180°.")],
        w: [`~e + ${k}e = 180~, so ~e = ${show(e)}°~`, `~360 ÷ ${show(e)} = ${n}~`, `**${n} sides**`] };
    }
    const i = pick([155, 145, 130, 125, 115, 170.5, 165.5]), e = 180 - i;
    if (Number.isInteger(360 / e)) return null;
    return { parts: [showPart("", `Show that it is not possible for a regular polygon to have an interior angle of ${show(i)}°.`, [["M1", `for exterior angle 180 − ${show(i)} = ${show(e)}°`], ["M1", `for 360 ÷ ${show(e)} = ${show(Math.round(360 / e * 100) / 100)}`], ["C1", "for saying this is not a whole number, so there can be no such polygon"]])],
      w: [`Exterior angle ~180 − ${show(i)} = ${show(e)}°~`, `~360 ÷ ${show(e)} = ${show(Math.round(360 / e * 1000) / 1000)}…~`, "**This is not a whole number**, so the polygon cannot exist."] };
  });

  /* =================================== Bearings =================================== */
  const B = {};
  B.back = () => tryQ(() => {
    if (Math.random() < 0.5) {
      const b = ri(5, 355); if (b === 180) return null;
      const back = (b + 180) % 360, rev = Math.random() < 0.5;
      const [p, q] = pick([["A", "B"], ["P", "Q"], ["the lighthouse", "the ship"]]);
      return { parts: [part("", rev ? `The bearing of ${q} from ${p} is ${brg(back)}. Work out the bearing of ${p} from ${q}.` : `The bearing of ${q} from ${p} is ${brg(b)}. Work out the bearing of ${p} from ${q}.`, bearing(rev ? b : back),
        [["M1", `for ${rev ? brg(back) : brg(b)} ${(rev ? back : b) < 180 ? "+" : "−"} 180°`], ["A1", `for ${brg(rev ? b : back)}`]], "Draw a north line at each point. The two bearings differ by 180°.")],
        w: [`~${(rev ? back : b)} ${(rev ? back : b) < 180 ? "+" : "−"} 180 = ${rev ? b : back}~`, `**${brg(rev ? b : back)}**`] };
    }
    const a = ri(10, 170), b = a + ri(30, 150); if (b >= 350) return null;
    const ctx = pick([["a lighthouse L", "ship A", "ship B", "ALB"], ["a radio mast M", "town A", "town B", "AMB"], ["a campsite C", "hill A", "lake B", "ACB"]]);
    const x = b - a;
    return { q: `From ${ctx[0]}, the bearing of ${ctx[1]} is ${brg(a)} and the bearing of ${ctx[2]} is ${brg(b)}.`,
      parts: [part("", `Work out the size of angle ${ctx[3]}.`, ang(x > 180 ? 360 - x : x), [["M1", `for ${b} − ${a}`], ["A1", `for ${x > 180 ? 360 - x : x}°`]], "Both bearings are measured clockwise from the same north line.")],
      w: [`~${b} − ${a} = ${x}~`, `**${x > 180 ? 360 - x : x}°**`] };
  });
  B.components = () => tryQ(() => {
    const d = ri(30, 150) / 10 * pick([1, 10]), b = ri(10, 350); if (b % 90 === 0) return null;
    const N = d * cos(b), E = d * sin(b), askN = Math.random() < 0.5, v = askN ? N : E;
    if (!safe(Math.abs(v)) || Math.abs(v) < 1) return null;
    const dirW = askN ? (N > 0 ? "north" : "south") : (E > 0 ? "east" : "west"), unit = d > 20 ? "km" : "km";
    const who = pick(["A plane flies", "A ship sails", "A hiker walks"]);
    return { q: `${who} ${show(d)} ${unit} from a point A on a bearing of ${brg(b)}.`,
      parts: [part("", `How far ${dirW} of A is it now? Give your answer correct to 1 decimal place.`, num1(r1(Math.abs(v)), unit), [["M1", `for a right-angled triangle with angle ${[b % 90, 90 - (b % 90)].map(show).join("° or ")}° and hypotenuse ${show(d)}`], ["M1", `for ${show(d)} × ${askN ? "cos" : "sin"} ${b}° or equivalent`], ["A1", `for ${r1(Math.abs(v)).toFixed(1)}`]], "Draw a north line and a right-angled triangle.")],
      w: [`${askN ? "North" : "East"} component: ~${show(d)} × ${askN ? "cos" : "sin"} ${b}° = ${v.toFixed(3)}…~`, `**${r1(Math.abs(v)).toFixed(1)} ${unit} ${dirW}**`] };
  });
  // Two legs: cosine rule for the distance, and (grade 9) the bearing back.
  const twoLegs = back => tryQ(() => {
    const a = ri(40, 150) / 10, b = ri(40, 150) / 10, p = ri(10, 170), q = (p + ri(50, 140)) % 360;
    const P1 = [a * sin(p), a * cos(p)], P2 = [P1[0] + b * sin(q), P1[1] + b * cos(q)], dist = Math.hypot(...P2);
    const BA = [-P1[0], -P1[1]], BC = [b * sin(q), b * cos(q)], angB0 = acos((BA[0] * BC[0] + BA[1] * BC[1]) / (a * b));
    let br = Math.atan2(-P2[0], -P2[1]) / D; if (br < 0) br += 360;
    const angB = Math.round(angB0);
    if (!safe(dist) || angB < 30 || angB > 150 || Math.abs(angB - angB0) > 1e-6 || (back && !safe(br, 0))) return null;
    const ship = pick(["A ship", "A boat", "A yacht"]);
    const intro = `${ship} sails ${show(a)} km from a port P on a bearing of ${brg(p)} to a point Q. It then sails ${show(b)} km on a bearing of ${brg(q)} to a point R.`;
    if (!back) return { q: intro,
      parts: [part("", "Work out the distance PR. Give your answer correct to 1 decimal place.", num1(r1(dist), "km"), [["M1", `for angle PQR = ${show(angB)}°`], ["M1", `for PR² = ${show(a)}² + ${show(b)}² − 2 × ${show(a)} × ${show(b)} × cos ${show(angB)}°`], ["A1", `for ${r1(dist).toFixed(1)}`]], "Draw north lines at P and Q. Use angle facts to find angle PQR, then the cosine rule.")],
      w: [`Angle PQR = ~${show(angB)}°~ (from the north lines)`, `~PR² = ${show(a)}² + ${show(b)}² − 2 × ${show(a)} × ${show(b)} × cos ${show(angB)}°~`, `~PR = ${dist.toFixed(4)}…~`, `**${r1(dist).toFixed(1)} km**`] };
    return { q: intro,
      parts: [part("", "Work out the bearing of P from R. Give your answer correct to the nearest degree.", bearing(br), [["M1", `for angle PQR = ${show(angB)}°`], ["M1", `for PR = ${dist.toFixed(2)}… from the cosine rule`], ["M1", "for a correct method to find angle PRQ, e.g. the sine rule"], ["A1", `for ${brg(br)}`]])],
      w: [`Angle PQR = ~${show(angB)}°~`, `~PR = ${dist.toFixed(4)}…~ (cosine rule)`, `Angle PRQ from the sine rule, then use the north line at R.`, `**${brg(br)}**`] };
  });

  /* =================================== Pythagoras =================================== */
  const P = {};
  P.side = () => tryQ(() => {
    const a = ri(30, 150) / 10, b = ri(30, 150) / 10, hyp = Math.random() < 0.5;
    const c = Math.hypot(a, b), H = hyp ? c : Math.max(a, b) + ri(5, 40) / 10, s = Math.min(a, b), other = Math.sqrt(H * H - s * s), v = hyp ? c : other;
    if (!safe(v) || Number.isInteger(v)) return null;
    const adj = hyp ? a : s, opp = hyp ? b : other;
    const sides = hyp ? { AB: cm(a), BC: cm(b), AC: "x cm" } : { AB: cm(s), AC: cm(r1(H)), BC: "x cm" };
    return { q: `ABC is a right-angled triangle. ${NOTE}`, svg: rightTri(adj, opp, { sides, label: "Right-angled triangle ABC" }),
      parts: [part("", "Work out the value of x. Give your answer correct to 1 decimal place.", num1(r1(v), "cm", { label: "x =" }), [["M1", hyp ? `for ${show(a)}² + ${show(b)}²` : `for ${show(r1(H))}² − ${show(s)}²`], ["A1", `for ${r1(v).toFixed(1)}`]], hyp ? "x is the longest side." : "x is a shorter side, so subtract.")],
      w: [hyp ? `~x² = ${show(a)}² + ${show(b)}² = ${show(Math.round((a * a + b * b) * 100) / 100)}~` : `~x² = ${show(r1(H))}² − ${show(s)}² = ${show(Math.round((r1(H) ** 2 - s * s) * 100) / 100)}~`, `~x = ${(hyp ? c : Math.sqrt(r1(H) ** 2 - s * s)).toFixed(4)}…~`, `**${r1(v).toFixed(1)} cm**`] };
  }) ;
  P.real = () => tryQ(() => {
    const T = ri(0, 2);
    if (T === 0) {   // Coordinates.
      const x1 = ri(-6, 6), y1 = ri(-6, 6), x2 = ri(-6, 8), y2 = ri(-6, 8), d = Math.hypot(x2 - x1, y2 - y1);
      if (x1 === x2 || y1 === y2 || !safe(d) || Number.isInteger(d)) return null;
      return { q: `A is the point (${show(x1)}, ${show(y1)}). B is the point (${show(x2)}, ${show(y2)}).`,
        parts: [part("", "Work out the length of AB. Give your answer correct to 1 decimal place.", num1(r1(d), ""), [["M1", `for ${Math.abs(x2 - x1)}² + ${Math.abs(y2 - y1)}²`], ["A1", `for ${r1(d).toFixed(1)}`]], "Find the change in x and the change in y, then use Pythagoras' theorem.")],
        w: [`Change in x: ${Math.abs(x2 - x1)}, change in y: ${Math.abs(y2 - y1)}`, `~AB = √(${Math.abs(x2 - x1)}² + ${Math.abs(y2 - y1)}²) = √${(x2 - x1) ** 2 + (y2 - y1) ** 2} = ${d.toFixed(4)}…~`, `**${r1(d).toFixed(1)}**`] };
    }
    if (T === 1) {   // Screen size.
      const w = ri(40, 140), h = Math.round(w * pick([9 / 16, 3 / 4, 10 / 16])), d = Math.hypot(w, h), rev = Math.random() < 0.5;
      if (!safe(d)) return null;
      if (rev) { const D2 = Math.round(d), hh = Math.sqrt(D2 * D2 - w * w); if (!safe(hh)) return null;
        return { q: `A rectangular screen is ${w} cm wide. The diagonal of the screen is ${D2} cm long.`, parts: [part("", "Work out the height of the screen. Give your answer correct to 1 decimal place.", num1(r1(hh), "cm"), [["M1", `for ${D2}² − ${w}²`], ["A1", `for ${r1(hh).toFixed(1)}`]], "The diagonal is the hypotenuse.")],
          w: [`~h² = ${D2}² − ${w}² = ${D2 * D2 - w * w}~`, `~h = ${hh.toFixed(4)}…~`, `**${r1(hh).toFixed(1)} cm**`] }; }
      return { q: `A rectangular screen is ${w} cm wide and ${h} cm high.`, parts: [part("", "Work out the length of the diagonal of the screen. Give your answer correct to 1 decimal place.", num1(r1(d), "cm"), [["M1", `for ${w}² + ${h}²`], ["A1", `for ${r1(d).toFixed(1)}`]], "The diagonal makes a right-angled triangle with two sides of the screen.")],
        w: [`~d² = ${w}² + ${h}² = ${w * w + h * h}~`, `~d = ${d.toFixed(4)}…~`, `**${r1(d).toFixed(1)} cm**`] };
    }
    const l = ri(40, 150), w = ri(20, 100), d = Math.hypot(l, w), save = l + w - d, who = pick(["Amir", "Bella", "Chen", "Dana", "Farah", "Kofi"]);
    if (!safe(save)) return null;
    return { q: `A rectangular field is ${l} m long and ${w} m wide. ${who} walks from one corner to the opposite corner along two edges of the field. Another time, ${who} walks straight across the field, from corner to corner.`,
      parts: [part("", "How much shorter is the walk straight across the field? Give your answer correct to 1 decimal place.", num1(r1(save), "m"), [["M1", `for ${l}² + ${w}²`], ["M1", `for ${l + w} − ${d.toFixed(2)}…`], ["A1", `for ${r1(save).toFixed(1)}`]], "Work out the diagonal with Pythagoras' theorem.")],
      w: [`Diagonal ~= √(${l}² + ${w}²) = ${d.toFixed(4)}…~`, `~${l + w} − ${d.toFixed(4)}… = ${save.toFixed(4)}…~`, `**${r1(save).toFixed(1)} m**`] };
  });
  P.twoStep = () => tryQ(() => {
    const T = ri(0, 2);
    if (T === 0) {   // Two right-angled triangles.
      const ab = ri(30, 120) / 10, bc = ri(30, 120) / 10, cd = ri(20, 90) / 10, ac = Math.hypot(ab, bc), ad = Math.hypot(ac, cd);
      if (!safe(ad)) return null;
      const C = [bc, 0], u = [ab / ac, bc / ac], Dp = [C[0] + cd * u[0], C[1] + cd * u[1]];
      return { q: `The diagram shows two right-angled triangles, ABC and ACD. ${NOTE}`,
        svg: geo().poly({ A: [0, ab], B: [0, 0], C, D: Dp }, { order: ["A", "B", "C", "D"], extra: [["A", "C"]], right: ["B", "C"], rightAt: { C: ["A", "D"] }, sides: { AB: cm(ab), BC: cm(bc), CD: cm(cd), AD: "x cm" }, pad: 56, label: "Two right-angled triangles ABC and ACD" }),
        parts: [part("", "Work out the value of x. Give your answer correct to 1 decimal place.", num1(r1(ad), "cm", { label: "x =" }), [["M1", `for AC² = ${show(ab)}² + ${show(bc)}²`], ["M1", `for x² = AC² + ${show(cd)}²`], ["A1", `for ${r1(ad).toFixed(1)}`]], "Find AC first.")],
        w: [`~AC² = ${show(ab)}² + ${show(bc)}² = ${show(Math.round(ac * ac * 100) / 100)}~`, `~x² = ${show(Math.round(ac * ac * 100) / 100)} + ${show(cd)}² = ${show(Math.round(ad * ad * 100) / 100)}~`, `~x = ${ad.toFixed(4)}…~`, `**${r1(ad).toFixed(1)} cm**`] };
    }
    if (T === 1) {   // Isosceles triangle area.
      const s = ri(6, 20), b = ri(4, 2 * s - 2), h = Math.sqrt(s * s - b * b / 4), A2 = b * h / 2;
      if (!safe(A2) || b % 2 === 1 && Math.random() < 0.5) return null;
      return { q: `ABC is an isosceles triangle with AB = AC = ${s} cm and BC = ${b} cm. ${NOTE}`, svg: geo().poly({ B: [0, 0], C: [b, 0], A: [b / 2, h] }, { sides: { AB: cm(s), AC: cm(s), BC: cm(b) }, label: "Isosceles triangle ABC" }),
        parts: [part("", "Work out the area of the triangle. Give your answer correct to 1 decimal place.", num1(r1(A2), "cm²"), [["M1", `for the height: ${s}² − ${show(b / 2)}²`], ["M1", `for {1/2} × ${b} × ${h.toFixed(2)}…`], ["A1", `for ${r1(A2).toFixed(1)}`]], "Split the triangle down the middle to find its height.")],
        w: [`Height ~= √(${s}² − ${show(b / 2)}²) = ${h.toFixed(4)}…~`, `Area ~= {1/2} × ${b} × ${h.toFixed(4)}… = ${A2.toFixed(4)}…~`, `**${r1(A2).toFixed(1)} cm²**`] };
    }
    const [a, b, c] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41]]), k = pick([1, 2, 3]), sides = [a * k, b * k, c * k];
    return { q: `A triangle has sides of length ${sides[0]} cm, ${sides[1]} cm and ${sides[2]} cm.`,
      parts: [showPart("", "Show that the triangle is right-angled.", [["M1", `for ${sides[0]}² + ${sides[1]}² = ${sides[0] ** 2 + sides[1] ** 2}`], ["M1", `for ${sides[2]}² = ${sides[2] ** 2}`], ["C1", "for saying they are equal, so the triangle is right-angled (by the converse of Pythagoras' theorem)"]])],
      w: [`~${sides[0]}² + ${sides[1]}² = ${sides[0] ** 2} + ${sides[1] ** 2} = ${sides[0] ** 2 + sides[1] ** 2}~`, `~${sides[2]}² = ${sides[2] ** 2}~`, "**They are equal, so the triangle is right-angled.**"] };
  });
  P.chord = () => tryQ(() => {
    const r = ri(5, 15), L = ri(4, 2 * r - 2), d = Math.sqrt(r * r - L * L / 4), rev = Math.random() < 0.5;
    if (rev) { const dd = ri(2, r - 1), LL = 2 * Math.sqrt(r * r - dd * dd); if (!safe(LL)) return null;
      return { q: `A circle has centre O and radius ${r} cm. AB is a chord of the circle. The perpendicular distance from O to AB is ${dd} cm.`, parts: [part("", "Work out the length of AB. Give your answer correct to 1 decimal place.", num1(r1(LL), "cm"), [["M1", `for ${r}² − ${dd}²`], ["M1", `for 2 × √${r * r - dd * dd}`], ["A1", `for ${r1(LL).toFixed(1)}`]], "The perpendicular from the centre cuts the chord in half.")],
        w: [`Half of AB ~= √(${r}² − ${dd}²) = ${(LL / 2).toFixed(4)}…~`, `~AB = ${LL.toFixed(4)}…~`, `**${r1(LL).toFixed(1)} cm**`] }; }
    if (!safe(d)) return null;
    return { q: `A circle has centre O and radius ${r} cm. AB is a chord of length ${L} cm.`, parts: [part("", "Work out the perpendicular distance from O to the chord AB. Give your answer correct to 1 decimal place.", num1(r1(d), "cm"), [["M1", `for ${r}² − ${show(L / 2)}²`], ["A1", `for ${r1(d).toFixed(1)}`]], "The perpendicular from the centre cuts the chord in half.")],
      w: [`~d = √(${r}² − ${show(L / 2)}²) = ${d.toFixed(4)}…~`, `**${r1(d).toFixed(1)} cm**`] };
  });

  /* =================================== Right-angled trigonometry (extra) =================================== */
  const R = {};
  R.elevation = () => tryQ(() => {
    const T = ri(0, 2), th = ri(15, 70);
    if (T === 0) { const d = ri(15, 90), h = d * tan(th); if (!safe(h)) return null;
      return { q: `A point P on level ground is ${d} m from the foot of a vertical tower. The angle of elevation of the top of the tower from P is ${th}°.`,
        parts: [part("", "Work out the height of the tower. Give your answer correct to 1 decimal place.", num1(r1(h), "m"), [["M1", `for tan ${th}° = {h/${d}}`], ["A1", `for ${r1(h).toFixed(1)}`]], "Sketch the right-angled triangle first.")],
        w: [`~h = ${d} × tan ${th}° = ${h.toFixed(4)}…~`, `**${r1(h).toFixed(1)} m**`] }; }
    if (T === 1) { const h = ri(20, 120), d = h / tan(th); if (!safe(d)) return null;
      return { q: `A boat is out at sea. From the top of a vertical cliff ${h} m high, the angle of depression of the boat is ${th}°.`,
        parts: [part("", "Work out the distance from the boat to the foot of the cliff. Give your answer correct to 1 decimal place.", num1(r1(d), "m"), [["M1", `for tan ${th}° = {${h}/d} (the angle of elevation from the boat is also ${th}°)`], ["A1", `for ${r1(d).toFixed(1)}`]], "The angle of depression from the cliff equals the angle of elevation from the boat.")],
        w: [`~d = {${h}/tan ${th}°} = ${d.toFixed(4)}…~`, `**${r1(d).toFixed(1)} m**`] }; }
    const h = ri(20, 80), d = ri(20, 120), a = atan(h / d); if (!safe(a)) return null;
    return { q: `A kite is flying directly above a point K on level ground. The kite is ${h} m above K. A child holds the string at a point C on the ground, ${d} m from K. The string is straight.`,
      parts: [part("", "Work out the angle between the string and the ground. Give your answer correct to 1 decimal place.", num1(r1(a), "°"), [["M1", `for tan x = {${h}/${d}}`], ["A1", `for ${r1(a).toFixed(1)}`]], "You know the opposite and the adjacent sides.")],
      w: [`~tan x = {${h}/${d}}~`, `~x = ${a.toFixed(4)}…~`, `**${r1(a).toFixed(1)}°**`] };
  });
  R.exact = () => {
    const E = pick([["sin 30° × cos 60°", 1, 4], ["tan 45° + sin 30°", 3, 2], ["cos 30° × tan 60°", 3, 2], ["sin 60° × tan 30°", 1, 2], ["tan 60° × tan 30°", 1, 1], ["2 sin 30° + tan 45°", 2, 1], ["cos 60° + sin 30°", 1, 1], ["4 cos 60° − tan 45°", 1, 1], ["(sin 60°)² + (cos 60°)²", 1, 1], ["(cos 30°)²", 3, 4], ["sin 30° ÷ cos 60°", 1, 1], ["(sin 45°)² + cos 60°", 1, 1]]);
    return { parts: [part("", `Without using a calculator, work out the exact value of ~${E[0]}~`, frac(E[1], E[2]), [["B1", "for using correct exact values of the trigonometric ratios"], ["B1", `for ${E[2] === 1 ? E[1] : E[1] + "/" + E[2]}`]], "Use sin 30° = 1/2, cos 60° = 1/2, tan 45° = 1, sin 60° = cos 30° = √3/2, tan 60° = √3, tan 30° = 1/√3, sin 45° = √2/2.")],
      w: ["Exact values: ~sin 30° = cos 60° = {1/2}~, ~tan 45° = 1~, ~sin 60° = cos 30° = {√3/2}~, ~tan 60° = √3~, ~tan 30° = {1/√3}~, ~sin 45° = {√2/2}~", `**${E[2] === 1 ? E[1] : `{${E[1]}/${E[2]}}`}**`] };
  };
  R.trapezium = () => tryQ(() => {
    const t = ri(4, 12), th = ri(40, 75), h = ri(30, 90) / 10, over = h / tan(th), slant = h / sin(th), b = t + 2 * over, per = b + t + 2 * slant;
    if (!safe(per)) return null;
    return { q: `ABCD is an isosceles trapezium with AB parallel to DC. DC = ${t} cm. The height of the trapezium is ${show(h)} cm. Angle DAB = angle CBA = ${th}°. ${NOTE}`,
      svg: geo().poly({ A: [0, 0], B: [b, 0], C: [b - over, h], D: [over, h] }, { order: ["A", "B", "C", "D"], sides: { DC: cm(t) }, angles: { A: `${th}°`, B: `${th}°` }, dashed: [], label: "Isosceles trapezium ABCD" }),
      parts: [part("", "Work out the perimeter of the trapezium. Give your answer correct to 1 decimal place.", num1(r1(per), "cm"), [["M1", `for AD = {${show(h)}/sin ${th}°} (= ${slant.toFixed(3)}…)`], ["M1", `for the extra length on AB: {${show(h)}/tan ${th}°} (= ${over.toFixed(3)}…)`], ["M1", "for a complete method for the perimeter"], ["A1", `for ${r1(per).toFixed(1)}`]], "Draw the heights from D and C to make two right-angled triangles.")],
      w: [`~AD = BC = {${show(h)}/sin ${th}°} = ${slant.toFixed(4)}…~`, `~AB = ${t} + 2 × {${show(h)}/tan ${th}°} = ${b.toFixed(4)}…~`, `Perimeter ~= ${per.toFixed(4)}…~`, `**${r1(per).toFixed(1)} cm**`] };
  });

  /* =================================== Sine and cosine rules (extra) =================================== */
  const S = {};
  S.real = () => tryQ(() => {
    const T = ri(0, 1);
    if (T === 0) { const a = ri(20, 90) / 10, b = ri(20, 90) / 10, th = ri(35, 140), c = Math.sqrt(a * a + b * b - 2 * a * b * cos(th));
      if (!safe(c)) return null;
      const ctx = pick([["Two straight roads meet at a junction J", "A town A is", "along one road and a town B is", "along the other road", "the direct distance between A and B", "km"], ["Two straight paths start from a gate G", "A bench A is", "along one path and a tree T is", "along the other path", "the distance from the bench to the tree", "km"]]);
      return { q: `${ctx[0]}. The angle between the roads is ${th}°. ${ctx[1]} ${show(a)} ${ctx[5]} ${ctx[2]} ${show(b)} ${ctx[5]} ${ctx[3]}.`.replace("between the roads", ctx[0].includes("paths") ? "between the paths" : "between the roads"),
        parts: [part("", `Work out ${ctx[4]}. Give your answer correct to 1 decimal place.`, num1(r1(c), ctx[5]), [["M1", `for ${show(a)}² + ${show(b)}² − 2 × ${show(a)} × ${show(b)} × cos ${th}°`], ["A1", `for ${r1(c).toFixed(1)}`]], "You know two sides and the angle between them.")],
        w: [`~d² = ${show(a)}² + ${show(b)}² − 2 × ${show(a)} × ${show(b)} × cos ${th}°~`, `~d = ${c.toFixed(4)}…~`, `**${r1(c).toFixed(1)} ${ctx[5]}**`] }; }
    const a = ri(8, 30), b = ri(8, 30), c = ri(8, 30);
    if (a + b <= c + 3 || a + c <= b + 3 || b + c <= a + 3) return null;
    const th = acos((a * a + b * b - c * c) / (2 * a * b)); if (!safe(th)) return null;
    return { q: `A triangular garden has sides of length ${a} m, ${b} m and ${c} m.`,
      parts: [part("", `Work out the size of the angle between the ${a} m side and the ${b} m side. Give your answer correct to 1 decimal place.`, num1(r1(th), "°"), [["M1", `for cos x = {${a}² + ${b}² − ${c}²/2 × ${a} × ${b}}`], ["A1", `for ${r1(th).toFixed(1)}`]], "Use the cosine rule for an angle. The side opposite the angle is the one you leave out of the pair.")],
      w: [`~cos x = {${a}² + ${b}² − ${c}²/2 × ${a} × ${b}} = ${((a * a + b * b - c * c) / (2 * a * b)).toFixed(5)}…~`, `~x = ${th.toFixed(4)}…~`, `**${r1(th).toFixed(1)}°**`] };
  });
  S.asaArea = () => tryQ(() => {
    const Aa = ri(30, 80), Ba = ri(30, 80), Ca = 180 - Aa - Ba, c = ri(50, 140) / 10;
    if (Ca < 25) return null;
    const b = c * sin(Ba) / sin(Ca), area = 0.5 * b * c * sin(Aa);
    if (!safe(area)) return null;
    return { q: `ABC is a triangle. AB = ${show(c)} cm, angle CAB = ${Aa}° and angle ABC = ${Ba}°. ${NOTE}`, svg: geo().poly(sas(b, c, Aa), { sides: { AB: cm(c) }, angles: { A: `${Aa}°`, B: `${Ba}°` }, label: "Triangle ABC" }),
      parts: [part("", "Work out the area of the triangle. Give your answer correct to 1 decimal place.", num1(r1(area), "cm²"), [["B1", `for angle ACB = ${Ca}°`], ["M1", `for AC = {${show(c)} × sin ${Ba}°/sin ${Ca}°} (= ${b.toFixed(3)}…)`], ["M1", `for {1/2} × ${show(c)} × AC × sin ${Aa}°`], ["A1", `for ${r1(area).toFixed(1)}`]])],
      w: [`Angle ~ACB = 180 − ${Aa} − ${Ba} = ${Ca}°~`, `~AC = {${show(c)} sin ${Ba}°/sin ${Ca}°} = ${b.toFixed(4)}…~`, `Area ~= {1/2} × ${show(c)} × ${b.toFixed(4)}… × sin ${Aa}° = ${area.toFixed(4)}…~`, `**${r1(area).toFixed(1)} cm²**`] };
  });

  /* =================================== Area of a triangle (extra) =================================== */
  const T = {};
  T.shapes = () => tryQ(() => {
    if (Math.random() < 0.5) { const a = ri(5, 15), b = ri(5, 15), th = ri(35, 80), A2 = a * b * sin(th); if (!safe(A2)) return null;
      return { q: `ABCD is a parallelogram. AB = ${a} cm, AD = ${b} cm and angle DAB = ${th}°. ${NOTE}`, svg: geo().poly({ A: [0, 0], B: [a, 0], C: [a + b * cos(th), b * sin(th)], D: [b * cos(th), b * sin(th)] }, { order: ["A", "B", "C", "D"], sides: { AB: cm(a), AD: cm(b) }, angles: { A: `${th}°` }, label: "Parallelogram ABCD" }),
        parts: [part("", "Work out the area of the parallelogram. Give your answer correct to 1 decimal place.", num1(r1(A2), "cm²"), [["M1", `for {1/2} × ${a} × ${b} × sin ${th}° (one triangle) or ${a} × ${b} sin ${th}°`], ["A1", `for ${r1(A2).toFixed(1)}`]], "The diagonal BD splits it into two identical triangles.")],
        w: [`Area ~= 2 × {1/2} × ${a} × ${b} × sin ${th}° = ${A2.toFixed(4)}…~`, `**${r1(A2).toFixed(1)} cm²**`] }; }
    const n = pick([5, 6, 8, 10, 12]), r = ri(4, 15), A2 = n / 2 * r * r * sin(360 / n);
    if (!safe(A2)) return null;
    return { q: `A regular ${POLY[n]} is drawn inside a circle so that all its vertices are on the circle. The radius of the circle is ${r} cm.`,
      parts: [part("", `Work out the area of the ${POLY[n]}. Give your answer correct to 1 decimal place.`, num1(r1(A2), "cm²"), [["M1", `for the angle at the centre: 360 ÷ ${n} = ${show(360 / n)}°`], ["M1", `for ${n} × {1/2} × ${r} × ${r} × sin ${show(360 / n)}°`], ["A1", `for ${r1(A2).toFixed(1)}`]], `Split the ${POLY[n]} into ${n} triangles from the centre.`)],
      w: [`Angle at the centre ~= 360 ÷ ${n} = ${show(360 / n)}°~`, `Area ~= ${n} × {1/2} × ${r}² × sin ${show(360 / n)}° = ${A2.toFixed(4)}…~`, `**${r1(A2).toFixed(1)} cm²**`] };
  });
  T.findAngle = () => tryQ(() => {
    const a = ri(5, 15), b = ri(5, 15), area = ri(10, Math.floor(a * b / 2) - 1), th = asin(2 * area / (a * b));
    if (!safe(th) || th < 15 || th > 80) return null;
    return { q: `ABC is a triangle. AB = ${a} cm and AC = ${b} cm. The area of the triangle is ${area} cm². Angle BAC is acute. ${NOTE}`, svg: geo().poly(sas(b, a, th), { sides: { AB: cm(a), AC: cm(b) }, angles: { A: "x" }, label: "Triangle ABC" }),
      parts: [part("", "Work out the size of angle BAC. Give your answer correct to 1 decimal place.", num1(r1(th), "°"), [["M1", `for {1/2} × ${a} × ${b} × sin x = ${area}`], ["M1", `for sin x = {${2 * area}/${a * b}}`], ["A1", `for ${r1(th).toFixed(1)}`]], "Use area = ½ab sin C and rearrange.")],
      w: [`~{1/2} × ${a} × ${b} × sin x = ${area}~`, `~sin x = {${2 * area}/${a * b}}~`, `~x = ${th.toFixed(4)}…~`, `**${r1(th).toFixed(1)}°**`] };
  });
  T.segment = () => tryQ(() => {
    const r = ri(5, 15), th = pick([40, 50, 60, 70, 80, 100, 110, 120, 130]), sec = th / 360 * Math.PI * r * r, tri = 0.5 * r * r * sin(th), seg = sec - tri;
    if (!safe(seg)) return null;
    const svg = (() => { const s = 150 / r, C = [170, 150], a1 = (90 + th / 2) * D, a2 = (90 - th / 2) * D, P1 = [C[0] + r * s * Math.cos(a1) * 0.8, C[1] - r * s * Math.sin(a1) * 0.8], P2 = [C[0] + r * s * Math.cos(a2) * 0.8, C[1] - r * s * Math.sin(a2) * 0.8], R2 = r * s * 0.8;
      return svgWrap(`<path d="M${C[0]} ${C[1]} L${P1[0].toFixed(1)} ${P1[1].toFixed(1)} A${R2.toFixed(1)} ${R2.toFixed(1)} 0 0 1 ${P2[0].toFixed(1)} ${P2[1].toFixed(1)} Z" fill="none" stroke="currentColor" stroke-width="2"/><line x1="${P1[0].toFixed(1)}" y1="${P1[1].toFixed(1)}" x2="${P2[0].toFixed(1)}" y2="${P2[1].toFixed(1)}" stroke="currentColor" stroke-width="2"/>
        <text x="${C[0]}" y="${C[1] + 18}" text-anchor="middle" font-size="15">O</text><text x="${(P1[0] - 12).toFixed(1)}" y="${(P1[1] - 4).toFixed(1)}" text-anchor="end" font-size="15">A</text><text x="${(P2[0] + 12).toFixed(1)}" y="${(P2[1] - 4).toFixed(1)}" font-size="15">B</text>
        <text x="${C[0]}" y="${C[1] - 28}" text-anchor="middle" font-size="14">${th}°</text><text x="${((C[0] + P2[0]) / 2 + 14).toFixed(1)}" y="${((C[1] + P2[1]) / 2 + 6).toFixed(1)}" font-size="14">${r} cm</text>`, 340, 190, "Sector OAB with chord AB"); })();
    return { q: `OAB is a sector of a circle with centre O and radius ${r} cm. Angle AOB = ${th}°. ${NOTE}`, svg,
      parts: [part("", "Work out the area of the segment between the chord AB and the arc AB. Give your answer correct to 1 decimal place.", num1(r1(seg), "cm²"), [["M1", `for the sector: {${th}/360} × π × ${r}² (= ${sec.toFixed(3)}…)`], ["M1", `for the triangle: {1/2} × ${r} × ${r} × sin ${th}° (= ${tri.toFixed(3)}…)`], ["A1", `for ${r1(seg).toFixed(1)}`]])],
      w: [`Sector ~= {${th}/360} × π × ${r}² = ${sec.toFixed(4)}…~`, `Triangle ~= {1/2} × ${r}² × sin ${th}° = ${tri.toFixed(4)}…~`, `Segment ~= ${seg.toFixed(4)}…~`, `**${r1(seg).toFixed(1)} cm²**`] };
  });

  /* =================================== 3D (extra) =================================== */
  const Q3 = {};
  Q3.diagonal = () => tryQ(() => {
    if (Math.random() < 0.5) {
      const room = Math.random() < 0.5, u = room ? "m" : "cm", l = room ? ri(30, 80) / 10 : ri(5, 30), w = room ? ri(25, 60) / 10 : ri(3, 20), h = room ? ri(22, 32) / 10 : ri(3, 25), d = Math.sqrt(l * l + w * w + h * h);
      if (!safe(d)) return null;
      const ask = room ? "Work out the distance from one corner of the floor to the opposite corner of the ceiling." : "Work out the length of the longest straight rod that fits inside the box.";
      return { q: `${room ? "A room" : "A box"} is in the shape of a cuboid ${show(l)} ${u} long, ${show(w)} ${u} wide and ${show(h)} ${u} high.`,
        parts: [part("", `${ask} Give your answer correct to 1 decimal place.`, num1(r1(d), u), [["M1", `for ${show(l)}² + ${show(w)}² (the diagonal of the base)`], ["M1", `for √(${show(l)}² + ${show(w)}² + ${show(h)}²)`], ["A1", `for ${r1(d).toFixed(1)}`]], "Find the diagonal of the base first, then use it with the height.")],
        w: [`Base diagonal² ~= ${show(l)}² + ${show(w)}² = ${show(Math.round((l * l + w * w) * 100) / 100)}~`, `~d = √(${show(Math.round((l * l + w * w) * 100) / 100)} + ${show(h)}²) = ${d.toFixed(4)}…~`, `**${r1(d).toFixed(1)} ${u}**`] };
    }
    const r = ri(3, 15), h = ri(5, 40), d = Math.hypot(2 * r, h); if (!safe(d)) return null;
    return { q: `A tin is a cylinder with radius ${r} cm and height ${h} cm.`,
      parts: [part("", "Work out the length of the longest straight stick that fits inside the tin. Give your answer correct to 1 decimal place.", num1(r1(d), "cm"), [["M1", `for the diameter ${2 * r}`], ["M1", `for √(${2 * r}² + ${h}²)`], ["A1", `for ${r1(d).toFixed(1)}`]], "The stick goes from the edge of the bottom to the opposite edge of the top.")],
      w: [`~d = √(${2 * r}² + ${h}²) = ${d.toFixed(4)}…~`, `**${r1(d).toFixed(1)} cm**`] };
  });
  Q3.cone = () => tryQ(() => {
    const r = ri(3, 12), h = ri(4, 20), sl = Math.hypot(r, h), th = atan(h / r), askA = Math.random() < 0.5, v = askA ? th : sl;
    if (!safe(v)) return null;
    const svg = svgWrap(`<ellipse cx="150" cy="180" rx="90" ry="22" fill="none" stroke="currentColor" stroke-width="2"/><path d="M60 180 L150 30 L240 180" fill="none" stroke="currentColor" stroke-width="2"/><line x1="150" y1="30" x2="150" y2="180" stroke="currentColor" stroke-dasharray="6 5"/><line x1="150" y1="180" x2="240" y2="180" stroke="currentColor" stroke-dasharray="6 5"/>
      <path d="M150 168 h12 v12" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="195" y="174" text-anchor="middle" font-size="14">${r} cm</text><text x="157" y="115" font-size="14">${h} cm</text>`, 300, 215, "A cone with its vertical height and base radius marked");
    return { q: `A solid cone has a base radius of ${r} cm and a vertical height of ${h} cm. ${NOTE}`, svg,
      parts: [part("", askA ? "Work out the angle between the slant edge of the cone and its base. Give your answer correct to 1 decimal place." : "Work out the slant height of the cone. Give your answer correct to 1 decimal place.", num1(r1(v), askA ? "°" : "cm"),
        askA ? [["M1", `for tan x = {${h}/${r}}`], ["A1", `for ${r1(v).toFixed(1)}`]] : [["M1", `for ${r}² + ${h}²`], ["A1", `for ${r1(v).toFixed(1)}`]], "Use the right-angled triangle made by the height, the radius and the slant edge.")],
      w: askA ? [`~tan x = {${h}/${r}}~`, `~x = ${th.toFixed(4)}…~`, `**${r1(th).toFixed(1)}°**`] : [`~l = √(${r}² + ${h}²) = ${sl.toFixed(4)}…~`, `**${r1(sl).toFixed(1)} cm**`] };
  });
  Q3.pyramidVol = () => tryQ(() => {
    const s = ri(4, 14), e = ri(s + 1, Math.round(1.5 * s) + 3), half = s * Math.SQRT2 / 2;
    if (e <= half + 0.5) return null;
    const h = Math.sqrt(e * e - half * half), V = s * s * h / 3;
    if (!safe(V)) return null;
    return { q: `VABCD is a pyramid with a square base ABCD of side ${s} cm. The vertex V is directly above the centre of the base. Each sloping edge (VA, VB, VC and VD) is ${e} cm long.`,
      parts: [part("", "Work out the volume of the pyramid. Give your answer correct to 1 decimal place.", num1(r1(V), "cm³"), [["M1", `for AC = √(${s}² + ${s}²) or half of it: ${half.toFixed(3)}…`], ["M1", `for the height: √(${e}² − ${half.toFixed(3)}…²) (= ${h.toFixed(3)}…)`], ["M1", `for {1/3} × ${s}² × height`], ["A1", `for ${r1(V).toFixed(1)}`]])],
      w: [`Half the base diagonal ~= {1/2}√(${s}² + ${s}²) = ${half.toFixed(4)}…~`, `Height ~= √(${e}² − ${half.toFixed(4)}…²) = ${h.toFixed(4)}…~`, `Volume ~= {1/3} × ${s * s} × ${h.toFixed(4)}… = ${V.toFixed(4)}…~`, `**${r1(V).toFixed(1)} cm³**`] };
  });

  /* =================================== Register the topics =================================== */
  const reg = (id, name, blurb, grades) => { window.IGPRAC[id] = { cat: "geometry", name, blurb, grades }; };
  // Maths Genie: angles in parallel lines 4-5, polygons 5-6; bearings 5, with trigonometry 6-8; Pythagoras 5;
  // trigonometry 5-6, exact values 7; sine and cosine rules 7-8; area ½ab sin C 7; 3D 8-9.
  reg("angles", "Angles and polygons", "Parallel lines, interior and exterior angles, and regular polygons", { 5: [A.regular, A.parallel], 6: [A.algebra, A.twoPoly], 7: [A.ratio, A.twoPoly] });
  reg("bearings", "Bearings", "Back bearings, bearings with trigonometry and with the cosine rule", { 5: [B.back], 6: [TG[6][2], B.components], 8: [() => twoLegs(false)], 9: [() => twoLegs(true)] });
  reg("pythagoras", "Pythagoras' theorem", "Missing sides, coordinates, real-life problems and two-step diagrams", { 5: [P.side, P.real], 6: [P.twoStep, P.chord], 7: [QD(6, 2), P.twoStep] });
  const RT = { 5: [TG[5][0], TG[5][1], TG[5][2]], 6: [TG[6][0], TG[6][1], R.elevation], 7: [R.exact, R.trapezium] };
  reg("sinecos", "Sine and cosine rules", "Missing sides and angles in any triangle, with real-life problems", { 7: [TG[7][0], TG[7][1], S.real], 8: [TG[8][0], TG[8][1], () => twoLegs(false)], 9: [TG[9][1], S.asaArea, () => twoLegs(true)] });
  reg("triarea", "Area of a triangle", "Area = ½ab sin C, forwards and backwards, and segments", { 7: [TG[7][2], T.shapes], 8: [T.findAngle, T.shapes], 9: [TG[9][0], T.segment] });
  reg("threed", "3D trigonometry", "Lengths and angles in cuboids, cylinders, cones and pyramids", { 7: [Q3.diagonal, Q3.cone], 8: [TG[8][2], Q3.cone], 9: [TG[9][2], Q3.pyramidVol] });
  // The original Trigonometry page now covers right-angled trigonometry (same link).
  reg("trig", "Right-angled trigonometry", "Sin, cos and tan for sides and angles, elevation, depression and exact values", RT);
})();
