// IGCSE grade practice: transformations, coordinate geometry, arcs and sectors, congruence, constructions and loci.
// Original questions in the style of Edexcel 4MA1 Higher. Some sector questions come from mensuration.js.
(() => {
  const { ri, pick, show, fr, gcd, shuffle } = window.PR;
  const { tryQ, part, showPart, frac, plot, name } = window.IGK;
  const geo = () => window.IGGEO;
  const D = Math.PI / 180, sin = a => Math.sin(a * D), cos = a => Math.cos(a * D);
  const r1 = v => Math.round(v * 10) / 10;
  const safe = (v, dp = 1) => { const x = Math.abs(v * 10 ** dp) % 1; return Math.abs(x - 0.5) > 0.03; };
  const nz = (lo, hi) => { let v; do v = ri(lo, hi); while (!v); return v; };
  const NOTE = "The diagram is not drawn accurately.";
  const pt = (x, y) => `(${show(x)}, ${show(y)})`;
  const pair = (x, y, extra = {}) => ({ kind: "pair", ans: [x, y], t: `(${x}, ${y})`, show: pt(x, y), ...extra });
  const num1 = (A, unit, extra = {}) => ({ kind: "num", dp: 1, ans: A, t: A.toFixed(1), unit, show: `${A.toFixed(1)}${unit === "°" ? "°" : unit ? " " + unit : ""}`, ...extra });
  const vec = (x, y) => `{{${show(x)},${show(y)}}}`;
  const colAns = (x, y) => ({ col: true, fields: [{ kind: "num", neg: true, ans: x, t: String(x) }, { kind: "num", neg: true, ans: y, t: String(y) }], show: vec(x, y) });
  const MS = (g, i) => () => window.IGPRAC.mensuration.grades[g][i]();
  const G = {};

  /* =================================== Transformations =================================== */
  const SHAPES = [[[0, 0], [2, 0], [0, 3]], [[0, 0], [3, 0], [3, 2]], [[0, 0], [1, 2], [3, 0]], [[0, 0], [2, 0], [2, 1], [1, 1], [1, 3], [0, 3]], [[0, 0], [3, 0], [1, 2]], [[0, 0], [2, 0], [2, 2], [0, 1]]];
  const shape = (lo = -6, hi = 4) => { const S = pick(SHAPES), ox = ri(lo, hi), oy = ri(lo, hi); return S.map(([x, y]) => [x + ox, y + oy]); };
  const inR = (S, m = 7) => S.every(([x, y]) => Math.abs(x) <= m && Math.abs(y) <= m);
  const cen = S => [S.reduce((a, p) => a + p[0], 0) / S.length, S.reduce((a, p) => a + p[1], 0) / S.length];
  const grid = (shapes, o = {}) => plot({ x: [-8, 8, 1, 2], y: [-8, 8, 1, 2], w: 400, h: 400, curves: shapes.map(S => ({ pts: [...S, S[0]] })).concat(o.lines || []), texts: shapes.map((S, i) => [...cen(S), (o.names || "AB")[i]]).filter(t => t[2] !== " "), dots: o.dots || [], label: o.label || "Shapes on a coordinate grid" });
  const rot = (p, c, a) => a === 180 ? [2 * c[0] - p[0], 2 * c[1] - p[1]] : a === 90 ? [c[0] - (p[1] - c[1]), c[1] + (p[0] - c[0])] : [c[0] + (p[1] - c[1]), c[1] - (p[0] - c[0])]; // 90 = anticlockwise, -90 = clockwise
  const enl = (p, c, k) => [c[0] + k * (p[0] - c[0]), c[1] + k * (p[1] - c[1])];
  const MIRRORS = [
    { eq: k => `x = ${show(k)}`, f: (p, k) => [2 * k - p[0], p[1]], ans: k => [`x = ${k}`, `x=${k}`], draw: k => ({ pts: [[k, -8], [k, 8]], dashed: true }) },
    { eq: k => `y = ${show(k)}`, f: (p, k) => [p[0], 2 * k - p[1]], ans: k => [`y = ${k}`, `y=${k}`], draw: k => ({ pts: [[-8, k], [8, k]], dashed: true }) },
    { eq: () => "y = x", f: p => [p[1], p[0]], ans: () => ["y = x", "y=x"], draw: () => ({ pts: [[-8, -8], [8, 8]], dashed: true }) },
    { eq: () => "y = −x", f: p => [-p[1], -p[0]], ans: () => ["y = -x", "y=-x", "y = −x", "y=−x"], draw: () => ({ pts: [[-8, 8], [8, -8]], dashed: true }) }
  ];
  const TR = {};
  TR.translate = () => tryQ(() => {
    const S = shape(), a = nz(-6, 6), b = nz(-6, 6), I = S.map(([x, y]) => [x + a, y + b]);
    if (!inR(S) || !inR(I)) return null;
    if (Math.random() < 0.5) return { q: "Shape A is drawn on the grid.", svg: grid([S], { dots: [[...S[0], "P"]] }),
      parts: [part("", `Shape A is translated by the vector ~${vec(a, b)}~. Write down the coordinates of the image of the point P.`, pair(...I[0]), [["B1", `for ${pt(...I[0])}`]], "The top number moves right (or left if negative), the bottom number moves up (or down).")],
      w: [`P is ~${pt(...S[0])}~`, `~${pt(...S[0])} → (${show(S[0][0])} ${a < 0 ? "−" : "+"} ${Math.abs(a)}, ${show(S[0][1])} ${b < 0 ? "−" : "+"} ${Math.abs(b)})~`, `**${pt(...I[0])}**`] };
    return { q: "Shape A and shape B are drawn on the grid.", svg: grid([S, I]),
      parts: [{ label: "", q: "Shape A is translated to shape B. Write down the vector for this translation.", steps: [{ ask: "", ...colAns(a, b), marks: [["B1", `for ${a} in the top`], ["B1", `for ${b} in the bottom`]], hint: "Pick one corner of A and count how far it moves to the same corner of B." }] }],
      w: [`Each point moves ${Math.abs(a)} ${a > 0 ? "right" : "left"} and ${Math.abs(b)} ${b > 0 ? "up" : "down"}.`, `**${vec(a, b)}**`] };
  });
  TR.reflect = () => tryQ(() => {
    const M = pick(MIRRORS), k = nz(-3, 3), S = shape(), I = S.map(p => M.f(p, k));
    if (!inR(S) || !inR(I) || S.some(p => I.some(q => q[0] === p[0] && q[1] === p[1]))) return null;
    if (Math.random() < 0.5) return { q: "Shape A is drawn on the grid.", svg: grid([S], { dots: [[...S[0], "P"]] }),
      parts: [part("", `Shape A is reflected in the line ~${M.eq(k)}~. Write down the coordinates of the image of the point P.`, pair(...I[0]), [["B1", `for ${pt(...I[0])}`]], `Draw the line ${M.eq(k)} first. The image is the same distance from the line, on the other side.`)],
      w: [`P is ~${pt(...S[0])}~. Reflect it in ~${M.eq(k)}~.`, `**${pt(...I[0])}**`] };
    return { q: "Shape A and shape B are drawn on the grid.", svg: grid([S, I]),
      parts: [part("", "Shape A is reflected to give shape B. Write down the equation of the mirror line.", { kind: "word", ans: M.ans(k), t: M.ans(k)[0], show: M.eq(k), label: "Mirror line" }, [["B1", `for ${M.eq(k)}`]], "The mirror line is halfway between matching corners.")],
      w: [`Halfway between matching points of A and B is the line ~${M.eq(k)}~.`, `**${M.eq(k)}**`] };
  });
  TR.rotate = () => tryQ(() => {
    const a = pick([90, -90, 180]), c = [ri(-3, 3), ri(-3, 3)], S = shape(), I = S.map(p => rot(p, c, a));
    if (!inR(S) || !inR(I)) return null;
    const desc = a === 180 ? "180°" : `90° ${a === 90 ? "anticlockwise" : "clockwise"}`;
    if (Math.random() < 0.5) return { q: "Shape A is drawn on the grid.", svg: grid([S], { dots: [[...S[0], "P"]] }),
      parts: [part("", `Shape A is rotated ${desc} about the point ~${pt(...c)}~. Write down the coordinates of the image of the point P.`, pair(...I[0]), [["B1", `for ${pt(...I[0])}`]], "Use tracing paper, or turn the line from the centre to P through the angle.")],
      w: [`From the centre ~${pt(...c)}~ to P is ~${vec(S[0][0] - c[0], S[0][1] - c[1])}~.`, `After the rotation it is ~${vec(I[0][0] - c[0], I[0][1] - c[1])}~.`, `**${pt(...I[0])}**`] };
    return { q: "Shape A and shape B are drawn on the grid.", svg: grid([S, I]),
      parts: [{ label: "", q: "Shape A is rotated to give shape B. Give the angle, the direction and the centre of the rotation.", steps: [{ ask: "", fields: [
        { label: "Angle", kind: "num", ans: Math.abs(a), unit: "°", t: String(Math.abs(a)) },
        { label: "Direction", kind: "word", ans: a === 180 ? ["clockwise", "anticlockwise", "either", "any"] : [a === 90 ? "anticlockwise" : "clockwise", a === 90 ? "anti-clockwise" : "clockwise", a === 90 ? "counterclockwise" : "clockwise"], t: a === 90 ? "anticlockwise" : "clockwise" },
        { label: "Centre", ...pair(...c) }], show: `Rotation ${desc} about ${pt(...c)}`,
        marks: [["B1", `for ${desc}`], ["B1", `for centre ${pt(...c)}`]], hint: "Try tracing paper. Find the point that does not move." }] }],
      w: [`The point ~${pt(...c)}~ stays fixed and the shape turns ${desc}.`, `**Rotation ${desc} about ${pt(...c)}**`] };
  });
  TR.enlarge = neg => tryQ(() => {
    const k = neg ? pick([-1, -2, -0.5]) : pick([2, 3, 0.5]), c = [ri(-6, 6), ri(-6, 6)], S = shape(), I = S.map(p => enl(p, c, k));
    if (!inR(S, 8) || !inR(I, 8) || I.some(p => !Number.isInteger(p[0]) || !Number.isInteger(p[1]))) return null;
    if (S.some(p => p[0] === c[0] && p[1] === c[1])) return null;
    const kS = Number.isInteger(k) ? show(k) : `${k < 0 ? "−" : ""}{1/2}`;
    if (neg || Math.random() < 0.5) return { q: "Shape A is drawn on the grid.", svg: grid([S], { dots: [[...S[0], "P"], [...c, "C"]] }),
      parts: [part("", `Shape A is enlarged by scale factor ~${kS}~ with centre C ~${pt(...c)}~. Write down the coordinates of the image of the point P.`, pair(...I[0]), [["M1", `for the vector from C to P: ${vec(S[0][0] - c[0], S[0][1] - c[1])}, multiplied by ${kS}`], ["A1", `for ${pt(...I[0])}`]], k < 0 ? "With a negative scale factor, the image is on the other side of the centre." : "Multiply the distance from the centre to P by the scale factor.")],
      w: [`~CP = ${vec(S[0][0] - c[0], S[0][1] - c[1])}~`, `~${kS} × ${vec(S[0][0] - c[0], S[0][1] - c[1])} = ${vec(I[0][0] - c[0], I[0][1] - c[1])}~`, `**${pt(...I[0])}**`] };
    return { q: "Shape A and shape B are drawn on the grid.", svg: grid([S, I]),
      parts: [{ label: "", q: "Shape A is enlarged to give shape B. Give the scale factor and the centre of the enlargement.", steps: [{ ask: "", fields: [
        { label: "Scale factor", ...(Number.isInteger(k) ? { kind: "num", ans: k, t: String(k) } : frac(1, 2)) }, { label: "Centre", ...pair(...c) }], show: `Enlargement, scale factor ${Number.isInteger(k) ? k : "1/2"}, centre ${pt(...c)}`,
        marks: [["B1", `for scale factor ${Number.isInteger(k) ? k : "1/2"}`], ["B1", `for centre ${pt(...c)}`]], hint: "Draw lines through matching corners. They meet at the centre." }] }],
      w: [`Lines through matching corners meet at ~${pt(...c)}~.`, `Lengths in B are ${Number.isInteger(k) ? k + " times" : "half"} the lengths in A.`, `**Scale factor ${Number.isInteger(k) ? k : "1/2"}, centre ${pt(...c)}**`] };
  });
  TR.combined = () => tryQ(() => {
    const S = shape(-5, 3), M = pick(MIRRORS.slice(0, 3)), k = nz(-2, 2), a = pick([90, -90, 180]), c = [0, 0];
    const I1 = S.map(p => M.f(p, k)), I2 = I1.map(p => rot(p, c, a));
    if (!inR(S) || !inR(I1) || !inR(I2)) return null;
    const desc = a === 180 ? "180°" : `90° ${a === 90 ? "anticlockwise" : "clockwise"}`;
    return { q: "Shape A is drawn on the grid.", svg: grid([S], { dots: [[...S[0], "P"]] }),
      parts: [part("", `Shape A is reflected in the line ~${M.eq(k)}~ to give shape B. Shape B is then rotated ${desc} about the origin to give shape C. Write down the coordinates of the image of P on shape C.`, pair(...I2[0]), [["M1", `for the image of P on shape B: ${pt(...I1[0])}`], ["A1", `for ${pt(...I2[0])}`]], "Do one transformation at a time.")],
      w: [`Reflect P ~${pt(...S[0])}~ in ~${M.eq(k)}~: ~${pt(...I1[0])}~`, `Rotate ~${pt(...I1[0])}~ ${desc} about ~(0, 0)~: ~${pt(...I2[0])}~`, `**${pt(...I2[0])}**`] };
  });

  /* =================================== Coordinate geometry =================================== */
  const CO = {};
  const fracShow = (n, d) => { const g = gcd(n, d) || 1; n /= g; d /= g; if (d < 0) { n = -n; d = -d; } return d === 1 ? show(n) : `${n < 0 ? "−" : ""}{${Math.abs(n)}/${d}}`; };
  CO.midpoint = () => tryQ(() => {
    const A = [ri(-8, 8), ri(-8, 8)], B = [ri(-8, 10), ri(-8, 10)];
    if ((A[0] + B[0]) % 2 || (A[1] + B[1]) % 2 || (A[0] === B[0] && A[1] === B[1])) return null;
    const M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
    if (Math.random() < 0.5) return { q: `A is the point ${pt(...A)} and B is the point ${pt(...B)}.`, parts: [part("", "Work out the coordinates of the midpoint of AB.", pair(...M), [["M1", `for (${show(A[0])} + ${show(B[0])}) ÷ 2 or (${show(A[1])} + ${show(B[1])}) ÷ 2`], ["A1", `for ${pt(...M)}`]], "Add the x coordinates and halve. Do the same with the y coordinates.")],
      w: [`~x = (${show(A[0])} + ${show(B[0])}) ÷ 2 = ${show(M[0])}~, ~y = (${show(A[1])} + ${show(B[1])}) ÷ 2 = ${show(M[1])}~`, `**${pt(...M)}**`] };
    return { q: `The midpoint of the line segment AB is M ${pt(...M)}. A is the point ${pt(...A)}.`, parts: [part("", "Work out the coordinates of B.", pair(...B), [["M1", `for a correct method for one coordinate, e.g. 2 × ${show(M[0])} − ${show(A[0])}`], ["A1", `for ${pt(...B)}`]], "B is as far beyond M as A is before it.")],
      w: [`From A to M is ~${vec(M[0] - A[0], M[1] - A[1])}~, so B is the same again from M.`, `**${pt(...B)}**`] };
  });
  CO.area = () => tryQ(() => {
    const y0 = ri(-5, 3), x1 = ri(-6, 0), x2 = x1 + ri(3, 10), x3 = ri(-6, 8), y3 = y0 + nz(-8, 8), A2 = (x2 - x1) * Math.abs(y3 - y0) / 2;
    if (Math.abs(y3) > 9) return null;
    return { q: `A ${pt(x1, y0)}, B ${pt(x2, y0)} and C ${pt(x3, y3)} are the vertices of a triangle.`,
      parts: [part("", "Work out the area of triangle ABC.", { kind: "num", ans: A2, t: String(A2), show: `${show(A2)} square units`, unit: "square units" }, [["M1", `for base AB = ${x2 - x1} and height ${Math.abs(y3 - y0)}`], ["A1", `for ${show(A2)}`]], "AB is horizontal. Use it as the base.")],
      w: [`Base AB = ~${x2} − ${br(x1)} = ${x2 - x1}~, height = ~${Math.abs(y3 - y0)}~`, `Area = ~{1/2} × ${x2 - x1} × ${Math.abs(y3 - y0)} = ${show(A2)}~`, `**${show(A2)}**`] };
  });
  const br = v => (v < 0 ? `(${show(v)})` : show(v));
  CO.ratio = () => tryQ(() => {
    const m = ri(1, 4), n = ri(1, 4), A = [ri(-8, 6), ri(-8, 6)], s = m + n, dx = nz(-4, 4) * s, dy = nz(-4, 4) * s, B = [A[0] + dx, A[1] + dy];
    if (m === n || gcd(m, n) > 1 || Math.abs(B[0]) > 14 || Math.abs(B[1]) > 14) return null;
    const P = [A[0] + dx * m / s, A[1] + dy * m / s];
    return { q: `A is the point ${pt(...A)} and B is the point ${pt(...B)}. P is the point on AB such that AP : PB = ${m} : ${n}.`,
      parts: [part("", "Work out the coordinates of P.", pair(...P), [["M1", `for {${m}/${s}} of the way from A to B, e.g. {${m}/${s}} × ${vec(dx, dy)}`], ["A1", `for ${pt(...P)}`]], `P is ${m}/${s} of the way along AB from A.`)],
      w: [`~AB = ${vec(dx, dy)}~`, `~AP = {${m}/${s}} × ${vec(dx, dy)} = ${vec(dx * m / s, dy * m / s)}~`, `**P = ${pt(...P)}**`] };
  });
  CO.perpBis = () => tryQ(() => {
    const M = [ri(-5, 5), ri(-5, 5)], h = [nz(-4, 4), nz(-4, 4)], A = [M[0] - h[0], M[1] - h[1]], B = [M[0] + h[0], M[1] + h[1]];
    // AB has gradient h1/h0; the bisector has gradient −h0/h1 through M.
    const mn = -h[0], md = h[1], g = gcd(mn, md) || 1; let pn = mn / g, pd = md / g; if (pd < 0) { pn = -pn; pd = -pd; }
    const cn = M[1] * pd - pn * M[0], cd = pd;   // c = M1 − (pn/pd) M0
    const mS = fracShow(pn, pd), cS = fracShow(cn, cd), eq = `y = ${mS === "1" ? "" : mS === "−1" ? "−" : mS}x${cn === 0 ? "" : cn > 0 ? " + " + cS : " − " + cS.replace("−", "")}`;
    return { q: `A is the point ${pt(...A)} and B is the point ${pt(...B)}.`,
      parts: [part("", "Find an equation of the perpendicular bisector of AB.", { kind: "line", ans: `y-(${pn}/${pd})x-(${cn}/${cd})`, t: `y=(${pn}/${pd})x+(${cn}/${cd})`, show: eq, label: "Equation" },
        [["B1", `for the midpoint ${pt(...M)}`], ["M1", `for the gradient of AB = ${fracShow(h[1], h[0])}`], ["M1", `for the perpendicular gradient ${mS}`], ["A1", `for ${eq} or an equivalent equation`]], "You need the midpoint of AB and the gradient perpendicular to AB.")],
      w: [`Midpoint ~${pt(...M)}~`, `Gradient of AB ~= ${fracShow(h[1], h[0])}~, so the perpendicular gradient is ~${mS}~`, `~y − ${br(M[1])} = ${mS}(x − ${br(M[0])})~`, `**${eq}**`] };
  });
  CO.findK = () => tryQ(() => {
    const T = ri(0, 1), x1 = ri(-4, 2), y1 = ri(-6, 6), m = nz(-3, 3), x2 = x1 + ri(1, 4), x3 = x2 + ri(1, 5), y2 = y1 + m * (x2 - x1), y3 = y1 + m * (x3 - x1);
    if (T === 0) return { q: `The points A ${pt(x1, y1)}, B (${show(x2)}, k) and C ${pt(x3, y3)} lie on a straight line.`,
      parts: [part("", "Work out the value of k.", { kind: "num", neg: true, ans: y2, t: String(y2), show: show(y2), label: "k =" }, [["M1", `for the gradient of AC: {${show(y3 - y1)}/${x3 - x1}} = ${show(m)}`], ["A1", `for k = ${show(y2)}`]], "The gradient from A to B must equal the gradient from A to C.")],
      w: [`Gradient of AC ~= {${show(y3)} − ${br(y1)}/${show(x3)} − ${br(x1)}} = ${show(m)}~`, `~k = ${show(y1)} + ${show(m)} × ${x2 - x1} = ${show(y2)}~`, `**k = ${show(y2)}**`] };
    const p = nz(-3, 3), K = y1 + (-1 / p) * (x2 - x1);
    if (!Number.isInteger(K) || Math.abs(p) === 0) return null;
    return { q: `The line L has gradient ${show(p)}. The line through A ${pt(x1, y1)} and B (${show(x2)}, k) is perpendicular to L.`,
      parts: [part("", "Work out the value of k.", { kind: "num", neg: true, ans: K, t: String(K), show: show(K), label: "k =" }, [["M1", `for the perpendicular gradient ${fracShow(-1, p)}`], ["M1", `for {k − ${br(y1)}/${x2 - x1}} = ${fracShow(-1, p)}`], ["A1", `for k = ${show(K)}`]], "Perpendicular gradients multiply to give −1.")],
      w: [`Perpendicular gradient ~= ${fracShow(-1, p)}~`, `~{k − ${br(y1)}/${x2 - x1}} = ${fracShow(-1, p)}~`, `**k = ${show(K)}**`] };
  });

  /* =================================== Arcs and sectors =================================== */
  const sectorSvg = (r, th, lab = true) => { const C = [170, 150], R2 = 120, a1 = (90 + th / 2) * D, a2 = (90 - th / 2) * D, P1 = [C[0] + R2 * Math.cos(a1), C[1] - R2 * Math.sin(a1)], P2 = [C[0] + R2 * Math.cos(a2), C[1] - R2 * Math.sin(a2)], big = th > 180 ? 1 : 0;
    return `<svg class="dg" viewBox="0 0 340 ${th > 180 ? 300 : 190}" role="img" aria-label="A sector of a circle" style="max-width:340px"><path d="M${C[0]} ${C[1]} L${P1[0].toFixed(1)} ${P1[1].toFixed(1)} A${R2} ${R2} 0 ${big} 1 ${P2[0].toFixed(1)} ${P2[1].toFixed(1)} Z" fill="none" stroke="currentColor" stroke-width="2"/>
      <text x="${C[0]}" y="${C[1] + 18}" text-anchor="middle" font-size="15">O</text><text x="${C[0]}" y="${C[1] - 24}" text-anchor="middle" font-size="14">${th}°</text>${lab ? `<text x="${((C[0] + P2[0]) / 2 + 14).toFixed(1)}" y="${((C[1] + P2[1]) / 2 + 10).toFixed(1)}" font-size="14">${r} cm</text>` : ""}</svg>`; };
  const SE = {};
  SE.basic = () => tryQ(() => {
    const r = ri(4, 20), th = pick([30, 40, 45, 50, 60, 72, 75, 80, 100, 110, 120, 135, 140, 150, 160, 210, 240, 270]), arc = th / 360 * 2 * Math.PI * r, area = th / 360 * Math.PI * r * r, T = ri(0, 2);
    const ctx = pick([["", ""], ["A slice of pizza is in the shape of a sector of a circle. ", ""], ["A flower bed is in the shape of a sector of a circle. ", " m"]]), u = ctx[1] ? "m" : "cm";
    const v = T === 0 ? arc : T === 1 ? area : arc + 2 * r;
    if (!safe(v)) return null;
    const q = `${ctx[0]}The sector has radius ${r} ${u} and angle ${th}°.`;
    const ask = ["Work out the length of the arc.", "Work out the area of the sector.", "Work out the perimeter of the sector."][T];
    return { q, svg: sectorSvg(r, th).replace(`${r} cm`, `${r} ${u}`),
      parts: [part("", `${ask} Give your answer correct to 1 decimal place.`, num1(r1(v), T === 1 ? u + "²" : u), T === 2 ? [["M1", `for {${th}/360} × 2 × π × ${r}`], ["M1", `for adding 2 × ${r}`], ["A1", `for ${r1(v).toFixed(1)}`]] : [["M1", `for {${th}/360} × ${T === 0 ? `2 × π × ${r}` : `π × ${r}²`}`], ["A1", `for ${r1(v).toFixed(1)}`]], T === 2 ? "The perimeter is the arc plus two radii." : "Find the fraction of the whole circle first.")],
      w: [T === 1 ? `~{${th}/360} × π × ${r}² = ${area.toFixed(4)}…~` : `Arc ~= {${th}/360} × 2 × π × ${r} = ${arc.toFixed(4)}…~`, ...(T === 2 ? [`Perimeter ~= ${arc.toFixed(4)}… + ${2 * r} = ${v.toFixed(4)}…~`] : []), `**${r1(v).toFixed(1)} ${T === 1 ? u + "²" : u}**`] };
  });
  SE.reverse = () => tryQ(() => {
    const T = ri(0, 1);
    if (T === 0) { const r = ri(5, 20), arc = ri(30, 200) / 10, th = arc * 360 / (2 * Math.PI * r); if (!safe(th) || th < 20 || th > 300) return null;
      return { q: `A sector of a circle has radius ${r} cm. The arc length of the sector is ${show(arc)} cm.`, parts: [part("", "Work out the angle of the sector. Give your answer correct to 1 decimal place.", num1(r1(th), "°"), [["M1", `for {θ/360} × 2 × π × ${r} = ${show(arc)}`], ["A1", `for ${r1(th).toFixed(1)}`]], "Write an equation using the arc length formula.")],
        w: [`~{θ/360} × 2π × ${r} = ${show(arc)}~`, `~θ = {${show(arc)} × 360/2π × ${r}} = ${th.toFixed(4)}…~`, `**${r1(th).toFixed(1)}°**`] }; }
    const th = pick([40, 45, 60, 72, 80, 90, 120, 150]), A2 = ri(20, 300), r = Math.sqrt(A2 * 360 / (th * Math.PI)); if (!safe(r)) return null;
    return { q: `A sector of a circle has angle ${th}° and area ${A2} cm².`, parts: [part("", "Work out the radius of the sector. Give your answer correct to 1 decimal place.", num1(r1(r), "cm"), [["M1", `for {${th}/360} × π × r² = ${A2}`], ["M1", `for r² = {${A2} × 360/${th} × π}`], ["A1", `for ${r1(r).toFixed(1)}`]], "Write an equation using the sector area formula.")],
      w: [`~{${th}/360} × πr² = ${A2}~`, `~r² = ${(A2 * 360 / (th * Math.PI)).toFixed(4)}…~`, `~r = ${r.toFixed(4)}…~`, `**${r1(r).toFixed(1)} cm**`] };
  });
  SE.compound = () => tryQ(() => {
    const T = ri(0, 1);
    if (T === 0) { const L = ri(50, 120), d = ri(40, 80), per = 2 * L + Math.PI * d; if (!safe(per)) return null;
      return { q: `A running track is made from two straight sections, each ${L} m long, and two semicircular ends. The diameter of each semicircle is ${d} m.`,
        parts: [part("", "Work out the total length of the track. Give your answer correct to 1 decimal place.", num1(r1(per), "m"), [["M1", `for π × ${d} (both ends together)`], ["M1", `for 2 × ${L} + π × ${d}`], ["A1", `for ${r1(per).toFixed(1)}`]], "The two semicircles together make one whole circle.")],
        w: [`Two semicircles ~= π × ${d} = ${(Math.PI * d).toFixed(4)}…~`, `~2 × ${L} + ${(Math.PI * d).toFixed(4)}… = ${per.toFixed(4)}…~`, `**${r1(per).toFixed(1)} m**`] }; }
    const s = ri(6, 20), shaded = s * s - Math.PI * s * s / 4;
    if (!safe(shaded)) return null;
    const svg = `<svg class="dg" viewBox="0 0 260 230" role="img" aria-label="A square with a quarter circle drawn from one corner" style="max-width:260px"><rect x="40" y="20" width="180" height="180" fill="none" stroke="currentColor" stroke-width="2"/><path d="M40 20 A180 180 0 0 0 220 200" fill="none" stroke="currentColor" stroke-width="2"/><path d="M220 20 L220 200 L196 200 A180 180 0 0 1 40 20 Z" fill="currentColor" fill-opacity="0.12" stroke="none"/><text x="130" y="220" text-anchor="middle" font-size="14">${s} cm</text></svg>`;
    return { q: `The diagram shows a square of side ${s} cm. A quarter circle with centre at the bottom left corner and radius ${s} cm is drawn inside the square. ${NOTE}`, svg,
      parts: [part("", "Work out the area of the shaded region. Give your answer correct to 1 decimal place.", num1(r1(shaded), "cm²"), [["M1", `for {1/4} × π × ${s}²`], ["M1", `for ${s}² − {1/4} × π × ${s}²`], ["A1", `for ${r1(shaded).toFixed(1)}`]], "Shaded area = square − quarter circle.")],
      w: [`Quarter circle ~= {1/4} × π × ${s}² = ${(Math.PI * s * s / 4).toFixed(4)}…~`, `~${s * s} − ${(Math.PI * s * s / 4).toFixed(4)}… = ${shaded.toFixed(4)}…~`, `**${r1(shaded).toFixed(1)} cm²**`] };
  });

  /* =================================== Congruence =================================== */
  const CG = {};
  CG.which = () => tryQ(() => {
    const T = pick(["SSS", "SAS", "ASA", "RHS"]);
    let P, o1, o2;
    if (T === "RHS") { const a = ri(4, 9), b = ri(3, 8), h = Math.hypot(a, b); P = { A: [0, 0], B: [a, 0], C: [a, b] }; o1 = { right: ["B"], sides: { AB: `${a} cm`, AC: `${r1(h)} cm` } }; o2 = o1; }
    else { const b = ri(5, 9), c = ri(5, 10), A0 = ri(40, 80); P = { A: [0, 0], B: [c, 0], C: [b * cos(A0), b * sin(A0)] }; const a = Math.hypot(P.C[0] - c, P.C[1]), Bang = Math.round(Math.acos(((c - P.C[0]) * c) / (a * c)) / D);
      if (T === "SSS") o1 = { sides: { AB: `${c} cm`, AC: `${b} cm`, BC: `${r1(a)} cm` } };
      if (T === "SAS") o1 = { sides: { AB: `${c} cm`, AC: `${b} cm` }, angles: { A: `${A0}°` } };
      if (T === "ASA") o1 = { sides: { AB: `${c} cm` }, angles: { A: `${A0}°`, B: `${Bang}°` } };
      o2 = o1; }
    // The second triangle is a reflection of the first, with letters P Q R.
    const Q = { P: [-P.A[0], P.A[1]], Q: [-P.B[0], P.B[1]], R: [-P.C[0], P.C[1]] }, ren = o => JSON.parse(JSON.stringify(o).replace(/"A"|"B"|"C"|"AB"|"AC"|"BC"/g, m => ({ '"A"': '"P"', '"B"': '"Q"', '"C"': '"R"', '"AB"': '"PQ"', '"AC"': '"PR"', '"BC"': '"QR"' })[m]).replace(/"A":/g, '"P":').replace(/"B":/g, '"Q":'));
    const svg = `<div style="display:flex;flex-wrap:wrap;gap:12px">${geo().poly(P, { w: 220, h: 170, ...o1, label: "Triangle ABC" })}${geo().poly(Q, { w: 220, h: 170, ...ren(o2), label: "Triangle PQR" })}</div>`;
    return { q: `The two triangles are congruent. ${NOTE}`, svg,
      parts: [part("", "Which condition shows that the triangles are congruent? Write SSS, SAS, ASA or RHS.", { kind: "word", ans: [T, T.toLowerCase(), ...(T === "ASA" ? ["AAS", "aas"] : [])], t: T, show: T, label: "Condition" }, [["B1", `for ${T}`]], "Look at what is marked: sides (S), angles (A), or a right angle with the hypotenuse (RHS).")],
      w: [{ SSS: "Three pairs of equal sides.", SAS: "Two pairs of equal sides and the angle between them.", ASA: "Two pairs of equal angles and a corresponding side.", RHS: "A right angle, equal hypotenuses and one other pair of equal sides." }[T], `**${T}**`] };
  });
  CG.proof = () => {
    const P = pick([
      { q: "ABCD is a parallelogram. The diagonal BD is drawn.", ask: "Prove that triangle ABD is congruent to triangle CDB.",
        m: [["B1", "for AB = CD and AD = CB (opposite sides of a parallelogram are equal)"], ["B1", "for BD is common to both triangles"], ["C1", "for a full proof ending with SSS"]] },
      { q: "ABC is an isosceles triangle with AB = AC. M is the midpoint of BC.", ask: "Prove that triangle ABM is congruent to triangle ACM.",
        m: [["B1", "for AB = AC (given) and BM = CM (M is the midpoint)"], ["B1", "for AM is common to both triangles"], ["C1", "for a full proof ending with SSS"]] },
      { q: "ABCD is a square. E is a point on BC and F is a point on CD so that BE = CF.", ask: "Prove that triangle ABE is congruent to triangle BCF.",
        m: [["B1", "for AB = BC (sides of a square) and BE = CF (given)"], ["B1", "for angle ABE = angle BCF = 90° (angles of a square)"], ["C1", "for a full proof ending with SAS"]] },
      { q: "AB and CD are straight lines that cross at M. M is the midpoint of AB and of CD.", ask: "Prove that triangle AMC is congruent to triangle BMD.",
        m: [["B1", "for AM = BM and CM = DM (M is the midpoint of both lines)"], ["B1", "for angle AMC = angle BMD (vertically opposite angles)"], ["C1", "for a full proof ending with SAS"]] },
      { q: "ABCD is a kite with AB = AD and CB = CD.", ask: "Prove that triangle ABC is congruent to triangle ADC.",
        m: [["B1", "for AB = AD and CB = CD (given)"], ["B1", "for AC is common to both triangles"], ["C1", "for a full proof ending with SSS"]] },
      { q: "PQRS is a rectangle. The diagonals PR and QS are drawn.", ask: "Prove that triangle PQR is congruent to triangle QPS.",
        m: [["B1", "for PQ is common and QR = PS (opposite sides of a rectangle)"], ["B1", "for angle PQR = angle QPS = 90°"], ["C1", "for a full proof ending with SAS"]] }
    ]);
    return { q: P.q, parts: [showPart("", P.ask, P.m)], w: P.m.map(([, t]) => t.replace(/^for (a full proof ending with )?/, "")).map((t, i, a) => i === a.length - 1 ? `**So the triangles are congruent (${t.slice(-3)}).**` : t) };
  };

  /* =================================== Constructions and loci =================================== */
  const CL = {};
  CL.basic = hard => () => {
    const L = ri(6, 11), T = hard ? pick(["perpFrom", "perpAt", "sixty", "triangle"]) : pick(["bisector", "angle", "triangle"]);
    const a = ri(5, 9), b = ri(5, 9), c = ri(Math.max(a, b) - 2, a + b - 2), angle = ri(40, 120);
    const Q = {
      bisector: [`AB is a line segment of length ${L} cm.`, "Use ruler and compasses to construct the perpendicular bisector of AB. You must show all your construction lines.", [["M1", "for two pairs of intersecting arcs drawn from A and B with the same radius (more than half of AB)"], ["A1", "for the correct line drawn through both intersections"]]],
      angle: [`Draw an angle of ${angle}° and label it ABC.`, "Use ruler and compasses to construct the bisector of angle ABC. You must show all your construction lines.", [["M1", "for an arc centred on B crossing both arms, and two arcs of equal radius from those crossing points"], ["A1", "for the correct bisector drawn"]]],
      triangle: [`Triangle ABC has AB = ${c} cm, BC = ${a} cm and AC = ${b} cm.`, "Use ruler and compasses to construct triangle ABC. AB has been drawn for you on your paper. You must show all your construction lines.", [["M1", `for an arc of radius ${b} cm centred on A or ${a} cm centred on B`], ["A1", "for a correct triangle with both arcs shown"]]],
      perpFrom: ["P is a point above a straight line L.", "Use ruler and compasses to construct the perpendicular from P to the line L. You must show all your construction lines.", [["M1", "for an arc centred on P crossing L twice"], ["M1", "for two arcs of equal radius from those points crossing below (or above) L"], ["A1", "for the correct perpendicular line through P"]]],
      perpAt: ["P is a point on a straight line L.", "Use ruler and compasses to construct the line through P that is perpendicular to L. You must show all your construction lines.", [["M1", "for two points on L equal distances from P"], ["M1", "for arcs of equal radius from those two points crossing"], ["A1", "for the correct perpendicular through P"]]],
      sixty: [`AB is a line segment of length ${L} cm.`, "Use ruler and compasses to construct an angle of 30° at A. You must show all your construction lines.", [["M1", "for constructing a 60° angle at A (equilateral triangle arcs)"], ["M1", "for bisecting the 60° angle"], ["A1", "for a correct 30° angle with all arcs shown"]]]
    }[T];
    return { q: Q[0], parts: [showPart("", Q[1], Q[2])], w: ["Do this on paper with a ruler, a pair of compasses and a sharp pencil.", "**Keep all your arcs: they are your working.**"] };
  };
  CL.region = () => {
    const w = ri(6, 12), h = ri(4, 8), r = ri(2, Math.min(w, h) - 1), who = pick(["A garden", "A park", "A playground"]), the = who.replace("A ", "the ");
    const T = pick(["closerAB", "withinOf", "bisectAngle"]);
    const Q = {
      closerAB: [`${who} is a rectangle ABCD with AB = ${w} m and BC = ${h} m. A tree is to be planted in ${the} so that it is closer to A than to B, and less than ${r} m from C.`, "Show, by shading, the region where the tree can be planted. Use a scale of 1 cm to 1 m.", [["M1", "for the perpendicular bisector of AB constructed"], ["M1", `for an arc of radius ${r} cm centred on C`], ["A1", "for the correct region shaded"]]],
      withinOf: [`${who} is a rectangle ABCD with AB = ${w} m and BC = ${h} m. A lamp is placed at corner A. It lights up everything within ${r} m of A. A bench must be more than 1 m from the side CD.`, "Show, by shading, the region inside the rectangle that is lit by the lamp and where the bench can go. Use a scale of 1 cm to 1 m.", [["M1", `for an arc of radius ${r} cm centred on A`], ["M1", "for a line parallel to CD, 1 cm from it"], ["A1", "for the correct region shaded"]]],
      bisectAngle: [`${who} is a triangle ABC with AB = ${w} m, BC = ${h + 1} m and angle ABC = ${ri(50, 80)}°. A path is to be laid from B, the same distance from AB as from BC. A fountain must be within ${Math.max(2, r)} m of A.`, "Construct the path and show, by shading, the points on the path that are within the right distance of A. Use a scale of 1 cm to 1 m.", [["M1", "for the bisector of angle ABC constructed with arcs"], ["M1", `for an arc of radius ${Math.max(2, r)} cm centred on A`], ["A1", "for the correct part of the bisector marked"]]]
    }[T];
    return { q: Q[0], parts: [showPart("", Q[1], Q[2])], w: ["Draw the shape accurately first, using the scale.", "Construct each locus with ruler and compasses, then shade the points that satisfy all the conditions."] };
  };
  CL.goat = () => tryQ(() => {
    const T = ri(0, 2), r = ri(3, 12), animal = pick(["A goat", "A horse", "A dog"]), inPi = Math.random() < 0.5;
    const k = [0.75, 0.5, 0.25][T], A2 = k * Math.PI * r * r, coef = k * r * r;
    const where = [`is tied to the outside corner of a rectangular shed with a rope ${r} m long. The shed is ${r + ri(1, 4)} m by ${r + ri(1, 4)} m. The animal can move anywhere outside the shed that the rope reaches`,
      `is tied to a point on a long, straight wall with a rope ${r} m long. The animal can move anywhere on one side of the wall that the rope reaches`,
      `is tied to one corner of a rectangular field with a rope ${r} m long. The field is ${r + ri(2, 8)} m by ${r + ri(2, 8)} m. The animal stays inside the field`][T];
    if (!inPi && !safe(A2)) return null;
    return { q: `${animal} ${where}.`, parts: [part("", `Work out the area of ground the animal can reach. ${inPi ? "Give your answer in terms of π." : "Give your answer correct to 1 decimal place."}`, inPi ? { kind: "pi", ans: coef, t: `${coef}π`, show: `${show(coef)}π m²`, unit: "m²" } : num1(r1(A2), "m²"),
      [["M1", `for the region being ${["three quarters", "half", "a quarter"][T]} of a circle of radius ${r} m`], ["A1", `for ${inPi ? show(coef) + "π" : r1(A2).toFixed(1)}`]], "Sketch the locus: all the points within the rope's length that the animal can get to.")],
      w: [`The animal can reach ${["three quarters", "half", "a quarter"][T]} of a circle of radius ${r} m.`, `~${["{3/4}", "{1/2}", "{1/4}"][T]} × π × ${r}² = ${show(coef)}π~${inPi ? "" : ` ~= ${A2.toFixed(4)}…~`}`, `**${inPi ? show(coef) + "π" : r1(A2).toFixed(1)} m²**`] };
  });

  /* =================================== Register =================================== */
  const reg = (id, name, blurb, grades) => { window.IGPRAC[id] = { cat: "geometry", name, blurb, grades }; };
  // Maths Genie: translations, reflections and rotations 4-5, enlargements 5-6, negative scale factors 7,
  // midpoints 5, perpendicular lines 7, sectors 6-7, congruence 6-7 (proof 7-8), constructions and loci 5-6.
  reg("transformations", "Transformations", "Translations, reflections, rotations and enlargements on a grid", { 5: [TR.translate, TR.reflect], 6: [TR.rotate, () => TR.enlarge(false)], 7: [() => TR.enlarge(true), TR.combined] });
  reg("coords", "Coordinate geometry", "Midpoints, areas, dividing a line in a ratio, and perpendicular bisectors", { 5: [CO.midpoint, CO.area], 6: [CO.ratio, CO.midpoint], 7: [CO.perpBis, CO.findK], 8: [CO.findK, CO.perpBis] });
  reg("sectors", "Arcs and sectors", "Arc lengths, sector areas and perimeters, forwards and backwards", { 6: [SE.basic, MS(6, 0), MS(6, 1)], 7: [SE.reverse, SE.compound, MS(7, 2)], 8: [MS(9, 1), SE.compound], 9: [MS(9, 2), SE.reverse] });
  reg("congruence", "Congruent triangles", "Conditions for congruence and congruence proofs", { 6: [CG.which], 7: [CG.which, CG.proof], 8: [CG.proof] });
  reg("constructions", "Constructions and loci", "Ruler and compass constructions, loci and regions", { 5: [CL.basic(false)], 6: [CL.basic(true), CL.region], 7: [CL.region, CL.goat] });
})();
