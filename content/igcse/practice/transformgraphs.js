// IGCSE grade practice: Transforming graphs. Original questions in the style of Edexcel 4MA1 Higher.
(() => {
  const { ri, pick, show, alg, shuffle } = window.PR;
  const { tryQ, part, plot } = window.IGK;
  const nz = (lo, hi) => { let v; do v = ri(lo, hi); while (!v); return v; };
  const pt = (x, y) => `(${show(x)}, ${show(y)})`;
  const pair = (x, y) => ({ kind: "pair", ans: [x, y], t: `(${x}, ${y})`, show: pt(x, y) });
  const vec = (x, y) => `{{${show(x)},${show(y)}}}`;
  const colAns = (x, y) => ({ col: true, fields: [{ kind: "num", neg: true, ans: x, t: String(x) }, { kind: "num", neg: true, ans: y, t: String(y) }], show: vec(x, y) });
  const inB = k => (k < 0 ? `x − ${-k}` : `x + ${k}`);
  const plusK = k => (k < 0 ? ` − ${-k}` : ` + ${k}`);
  // Transformations: name in y = … form, the point map, and a sentence.
  const TR = {
    up: k => ({ eq: `f(x)${plusK(k)}`, map: ([x, y]) => [x, y + k], say: `translation by ${vec(0, k)}` }),
    left: k => ({ eq: `f(${inB(k)})`, map: ([x, y]) => [x - k, y], say: `translation by ${vec(-k, 0)}` }),
    refx: () => ({ eq: "−f(x)", map: ([x, y]) => [x, -y], say: "reflection in the x-axis" }),
    refy: () => ({ eq: "f(−x)", map: ([x, y]) => [-x, y], say: "reflection in the y-axis" }),
    sy: k => ({ eq: `${k}f(x)`, map: ([x, y]) => [x, k * y], say: `stretch parallel to the y-axis, scale factor ${k}` }),
    sx: k => ({ eq: `f(${k}x)`, map: ([x, y]) => [x / k, y], say: `stretch parallel to the x-axis, scale factor {1/${k}}` })
  };
  // Small sketch graphs, labelled.
  const sketch = (f, L) => {
    const W = 150, H = 130, X = x => 75 + x * 15, Y = y => 65 - y * 11; let d = "", pen = false;
    for (let i = 0; i <= 200; i++) { const x = -4.6 + 9.2 * i / 200, y = f(x); if (!isFinite(y) || Math.abs(y) > 5.4) { pen = false; continue; } d += `${pen ? "L" : "M"}${X(x).toFixed(1)} ${Y(y).toFixed(1)} `; pen = true; }
    return `<svg class="dg" viewBox="0 0 ${W} ${H + 20}" role="img" aria-label="Sketch graph ${L}" style="max-width:${W}px"><line x1="6" y1="65" x2="144" y2="65" stroke="currentColor" stroke-width="1.4"/><line x1="75" y1="4" x2="75" y2="126" stroke="currentColor" stroke-width="1.4"/>
      <text x="140" y="80" font-size="12">x</text><text x="80" y="14" font-size="12">y</text>${[-4, -3, -2, -1, 1, 2, 3, 4].map(i => `<line x1="${X(i)}" y1="62" x2="${X(i)}" y2="68" stroke="currentColor" stroke-width="1.2"/>`).join("")}${[-5, -4, -3, -2, -1, 1, 2, 3, 4, 5].map(i => `<line x1="72" y1="${Y(i)}" x2="78" y2="${Y(i)}" stroke="currentColor" stroke-width="1.2"/>`).join("")}<path d="${d}" fill="none" stroke="currentColor" stroke-width="2.2"/><text x="75" y="${H + 16}" text-anchor="middle" font-size="15" font-weight="700">${L}</text></svg>`;
  };
  const G = {};

  // Image of a point: one or two transformations, forwards or backwards.
  const mapQ = (two, stretch) => tryQ(() => {
    const P = [nz(-6, 7), nz(-6, 7)];
    let t;
    if (stretch) t = pick([TR.sy(pick([2, 3])), TR.sx(pick([2, 3]))]);
    else t = pick([TR.up(nz(-6, 6)), TR.left(nz(-5, 5)), TR.refx(), TR.refy()]);
    let eq = t.eq, Q = t.map(P), say = [t.say];
    if (stretch && t.eq.startsWith("f(") && P[0] % (t.eq.includes("2x") ? 2 : 3)) return null;
    if (two) {
      if (stretch) { const k = nz(-5, 5); eq = `${eq}${plusK(k)}`; Q = [Q[0], Q[1] + k]; say.push(`translation by ${vec(0, k)}`); }
      else { const a = nz(-5, 5), b = nz(-5, 5), T2 = pick(["tr", "ref"]);
        if (T2 === "tr") { eq = `f(${inB(a)})${plusK(b)}`; Q = [P[0] - a, P[1] + b]; say = [`translation by ${vec(-a, b)}`]; }
        else { eq = `−f(x)${plusK(b)}`; Q = [P[0], -P[1] + b]; say = ["reflection in the x-axis", `translation by ${vec(0, b)}`]; } }
    }
    const back = Math.random() < 0.35;
    if (back) return { q: `The curve with equation ~y = f(x)~ is transformed to the curve with equation ~y = ${eq}~. The point A on ~y = f(x)~ is mapped to the point ~${pt(...Q)}~.`,
      parts: [part("", "Find the coordinates of A.", pair(...P), [["B2", `for ${pt(...P)} (B1 for one coordinate correct)`]], "Undo the transformation.")],
      w: [`~y = ${eq}~ is a ${say.join(" then a ")}.`, `Undo it: **${pt(...P)}**`] };
    return { q: `The point ~${pt(...P)}~ lies on the curve with equation ~y = f(x)~.`,
      parts: [part("", `Find the coordinates of the image of this point on the curve with equation ~y = ${eq}~`, pair(...Q), [["B2", `for ${pt(...Q)} (B1 for one coordinate correct)`]], "Work out what the transformation does to x and to y.")],
      w: [`~y = ${eq}~ is a ${say.join(" then a ")}.`, `**${pt(...Q)}**`] };
  });

  G[7] = [() => mapQ(false, false)];

  G[8] = [
    () => mapQ(true, false),
    // Translating a quadratic.
    () => tryQ(() => {
      const p = nz(-5, 5), q = nz(-6, 8), T = ri(0, 1);
      const eq = alg([[1, "x²"], [-2 * p, "x"], [p * p + q, ""]]);
      if (T === 0) return { q: `The curve ~y = x²~ is translated to give the curve ~y = ${eq}~.`,
        parts: [{ label: "", q: "Write down the translation as a column vector.", steps: [{ ask: "", ...colAns(p, q),
          marks: [["M1", `for writing ${eq} as (x ${p < 0 ? "+ " + -p : "− " + p})² ${q < 0 ? "− " + -q : "+ " + q}`], ["A1", `for ${vec(p, q)}`]], hint: "Complete the square first." }] }],
        w: [`~${eq} = (x ${p < 0 ? "+ " + -p : "− " + p})² ${q < 0 ? "− " + -q : "+ " + q}~`, `The turning point moves from ~(0, 0)~ to ~${pt(p, q)}~`, `**${vec(p, q)}**`] };
      const a = nz(-4, 4), b = nz(-5, 5), B = -2 * (p + a), C = (p + a) ** 2 + q + b, ans = alg([[1, "x²"], [B, "x"], [C, ""]]);
      return { q: `The curve with equation ~y = ${eq}~ is translated by the vector ~${vec(a, b)}~.`,
        parts: [part("", "Find the equation of the new curve. Give your answer in the form ~y = x² + px + q~", { kind: "expr", ans: `x^2+${B}x+${C}`.replace(/\+-/g, "-"), t: `x^2+${B}x+${C}`.replace(/\+-/g, "-"), show: `y = ${ans}`, label: "y =" },
          [["M1", `for (x ${a < 0 ? "+ " + -a : "− " + a})² ${-2 * p < 0 ? "− " + 2 * p : "+ " + -2 * p}(x ${a < 0 ? "+ " + -a : "− " + a}) + ${p * p + q} ${b < 0 ? "− " + -b : "+ " + b}, or the turning point ${pt(p + a, q + b)}`], ["A1", `for y = ${ans}`]], "Find where the turning point goes, or replace x with (x − a) and add b.")],
        w: [`~y = ${eq} = (x ${p < 0 ? "+ " + -p : "− " + p})² ${q < 0 ? "− " + -q : "+ " + q}~, turning point ~${pt(p, q)}~`, `New turning point: ~${pt(p + a, q + b)}~`, `~y = (x ${p + a < 0 ? "+ " + -(p + a) : "− " + (p + a)})² ${q + b < 0 ? "− " + -(q + b) : "+ " + (q + b)}~`, `**y = ${ans}**`] };
    }),
    // Pick the right sketch.
    () => tryQ(() => {
      const f = x => 0.12 * (x + 3) * (x - 1) * (x - 3);
      const O = shuffle([
        { eq: "f(x) + 2", g: x => f(x) + 2 }, { eq: "f(x) − 2", g: x => f(x) - 2 }, { eq: "f(x + 2)", g: x => f(x + 2) },
        { eq: "f(x − 2)", g: x => f(x - 2) }, { eq: "−f(x)", g: x => -f(x) }, { eq: "f(−x)", g: x => f(-x) }
      ]).slice(0, 4);
      const k = ri(0, 3), L = ["A", "B", "C", "D"];
      return { q: "The graph of y = f(x) is shown below, followed by four more graphs.", svg: `<div style="display:flex;flex-wrap:wrap;gap:6px">${sketch(f, "y = f(x)")}</div><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">${O.map((o, i) => sketch(o.g, L[i])).join("")}</div>`,
        parts: [part("", `Which graph shows ~y = ${O[k].eq}~?`, { kind: "word", ans: [L[k], L[k].toLowerCase()], t: L[k], show: L[k], label: "Graph" }, [["B1", `for ${L[k]}`]], "Think about which way the graph moves or flips.")],
        w: [`~y = ${O[k].eq}~ is a ${O[k].eq.includes("−f") ? "reflection in the x-axis" : O[k].eq.includes("(−x)") ? "reflection in the y-axis" : O[k].eq.includes("+ 2)") ? "translation 2 to the left" : O[k].eq.includes("− 2)") ? "translation 2 to the right" : O[k].eq.endsWith("+ 2") ? "translation 2 up" : "translation 2 down"}.`, `**${L[k]}**`] };
    })
  ];

  G[9] = [
    () => mapQ(Math.random() < 0.5, true),
    // Trigonometric graphs.
    () => tryQ(() => {
      const T = ri(0, 2);
      if (T === 0) {   // y = a sin x + b or a cos x + b from the graph.
        const a = ri(2, 4), b = nz(-2, 3), cos = Math.random() < 0.5, fn = cos ? "cos" : "sin";
        const f = x => a * Math.sin((cos ? x + 90 : x) * Math.PI / 180) + b;
        const svg = plot({ x: [0, 360, 30, 3], y: [Math.min(-1, b - a - 1), b + a + 1, 1, 1], xl: "x°", curves: [{ f }], label: `Graph of y = a ${fn} x + b` });
        return { q: `Here is the graph of ~y = a ${fn} x° + b~ for ~0 ≤ x ≤ 360~.`, svg,
          parts: [{ label: "", q: "Find the value of a and the value of b.", steps: [{ ask: "", fields: [{ label: "a =", kind: "num", neg: true, ans: a }, { label: "b =", kind: "num", neg: true, ans: b }], show: `a = ${a}, b = ${show(b)}`,
            marks: [["B1", `for a = ${a}`], ["B1", `for b = ${show(b)}`]] }] }],
          w: [`Maximum ~${a + b}~, minimum ~${show(b - a)}~`, `~a = (${a + b} − ${br(b - a)}) ÷ 2 = ${a}~, ~b = (${a + b} + ${br(b - a)}) ÷ 2 = ${show(b)}~`, `**a = ${a}, b = ${show(b)}**`] };
      }
      if (T === 1) {   // Maximum after a translation.
        const c = pick([30, 45, 60, 90]), s = pick([1, -1]), cos = Math.random() < 0.5, fn = cos ? "cos" : "sin";
        const mx = ((cos ? 0 : 90) + s * c + 360) % 360, k = nz(-3, 3), eqn = `y = ${fn}(x ${s > 0 ? "−" : "+"} ${c})°${plusK(k)}`;
        if (mx === 0) return null;
        return { q: `The graph of ~y = ${fn} x°~ is transformed to the graph of ~${eqn}~.`,
          parts: [part("", "Find the coordinates of the maximum point of the new graph for ~0 < x < 360~.", pair(mx, 1 + k), [["B1", `for x = ${mx}`], ["B1", `for y = ${show(1 + k)}`]])],
          w: [`~y = ${fn} x~ has a maximum at ~${pt(cos ? 360 : 90, 1)}~`, `Translate by ~${vec(s * c, k)}~`, `**${pt(mx, 1 + k)}**`] };
      }
      // A point on y = a sin x: find a.
      const ang = pick([30, 150, 90]), a = pick([2, 4, 6, 8]), k = nz(-3, 3), y = a * Math.sin(ang * Math.PI / 180) + k;
      return { q: `The curve ~y = a sin x° ${k < 0 ? "− " + -k : "+ " + k}~ passes through the point ~${pt(ang, Math.round(y * 100) / 100)}~.`,
        parts: [part("", "Find the value of a.", { kind: "num", neg: true, ans: a, t: String(a), show: String(a), label: "a =" }, [["M1", `for ${show(Math.round(y * 100) / 100)} = a sin ${ang}° ${k < 0 ? "− " + -k : "+ " + k}`], ["A1", `for a = ${a}`]])],
        w: [`~${show(Math.round(y * 100) / 100)} = a × ${show(Math.round(Math.sin(ang * Math.PI / 180) * 100) / 100)} ${k < 0 ? "− " + -k : "+ " + k}~`, `**a = ${a}**`] };
    })
  ];

  // Maths Genie: transformations of graphs 8-9 (single translations and reflections 7).
  const br = v => v < 0 ? `(${show(v)})` : show(v);
  window.IGPRAC.transformgraphs = { cat: "algebra", name: "Transforming graphs", blurb: "Translations, reflections and stretches of y = f(x), including trig graphs", grades: G };
})();
