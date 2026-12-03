// IGCSE grade practice: Graphs of functions. Original questions in the style of Edexcel 4MA1 Higher.
(() => {
  const { ri, pick, show, alg, shuffle } = window.PR;
  const { tryQ, part, num, plot } = window.IGK;
  const nz = (lo, hi) => { let v; do v = ri(lo, hi); while (!v); return v; };
  const sgn = p => (p < 0 ? "− " : "+ ") + Math.abs(p);
  const quad = (b, c) => alg([[1, "x²"], [b, "x"], [c, ""]]);
  const r1 = v => Math.round(v * 10) / 10, r2 = v => Math.round(v * 100) / 100;
  const roots2 = (b, c) => { const D = b * b - 4 * c; return D < 0 ? [] : [(-b - Math.sqrt(D)) / 2, (-b + Math.sqrt(D)) / 2]; };
  // A reading from a graph: accepted within tol.
  const read = (v, tol, extra = {}) => ({ kind: "num", neg: true, ans: r2(v), tol, t: String(r1(v)), show: `${show(r1(v))} (accept ${show(r2(v - tol))} to ${show(r2(v + tol))})`, ...extra });
  const line = (m, c) => ({ kind: "line", ans: `y-(${m}/1)x-(${c}/1)`, t: `y=${m}x+${c}`.replace("+-", "-"), show: `y = ${alg([[m, "x"], [c, ""]])}`, label: "Equation" });
  // Small sketch graphs, labelled A, B, C, ...
  const sketch = (f, L) => {
    const W = 150, H = 130, X = x => 75 + x * 15, Y = y => 65 - y * 11; let d = "", pen = false;
    for (let i = 0; i <= 200; i++) { const x = -4.6 + 9.2 * i / 200, y = f(x); if (!isFinite(y) || Math.abs(y) > 5.4) { pen = false; continue; } d += `${pen ? "L" : "M"}${X(x).toFixed(1)} ${Y(y).toFixed(1)} `; pen = true; }
    return `<svg class="dg" viewBox="0 0 ${W} ${H + 20}" role="img" aria-label="Sketch graph ${L}" style="max-width:${W}px"><line x1="6" y1="65" x2="144" y2="65" stroke="currentColor" stroke-width="1.4"/><line x1="75" y1="4" x2="75" y2="126" stroke="currentColor" stroke-width="1.4"/>
      <text x="140" y="80" font-size="12">x</text><text x="80" y="14" font-size="12">y</text>${[-4, -3, -2, -1, 1, 2, 3, 4].map(i => `<line x1="${X(i)}" y1="62" x2="${X(i)}" y2="68" stroke="currentColor" stroke-width="1.2"/>`).join("")}${[-5, -4, -3, -2, -1, 1, 2, 3, 4, 5].map(i => `<line x1="72" y1="${Y(i)}" x2="78" y2="${Y(i)}" stroke="currentColor" stroke-width="1.2"/>`).join("")}<path d="${d}" fill="none" stroke="currentColor" stroke-width="2.2"/><text x="75" y="${H + 16}" text-anchor="middle" font-size="15" font-weight="700">${L}</text></svg>`;
  };
  const G = {};

  /* ---------- Grade 5 ---------- */
  G[5] = [
    // Real-life conversion graph.
    () => tryQ(() => {
      const C = pick([
        { xl: "Kilometres", yl: "Miles", k: 5 / 8, x: [0, 80, 5, 2], y: [0, 50, 5, 2], a: [40, 64, 24, 56], unit: ["km", "miles"], big: [200, 300, 250] },
        { xl: "Pounds (£)", yl: "Euros (€)", k: 1.2, x: [0, 50, 5, 2], y: [0, 60, 5, 2], a: [20, 30, 40, 15], unit: ["pounds", "euros"], big: [150, 250, 400] },
        { xl: "Gallons", yl: "Litres", k: 4.5, x: [0, 10, 1, 2], y: [0, 45, 5, 1], a: [4, 6, 8, 2], unit: ["gallons", "litres"], big: [30, 25, 40] },
        { xl: "Kilograms", yl: "Pounds (lb)", k: 2.2, x: [0, 20, 2, 1], y: [0, 44, 4, 1], a: [10, 5, 15, 20], unit: ["kilograms", "pounds"], big: [60, 50, 100] }
      ]);
      const a = pick(C.a), big = pick(C.big), y = C.k * a, back = Math.random() < 0.5;
      const svg = plot({ x: C.x, y: C.y, xl: C.xl, yl: C.yl, curves: [{ f: x => C.k * x }], label: `Conversion graph between ${C.unit[0]} and ${C.unit[1]}` });
      const tol = (C.y[1] - C.y[0]) / 60;
      const p1 = back ? part("(a)", `Use the graph to change ${show(r1(y))} ${C.unit[1]} to ${C.unit[0]}.`, read(a, (C.x[1] - C.x[0]) / 60, { unit: C.unit[0] }), [["B1", `for ${show(a)} (accept a reading close to this)`]], "Go across from the vertical axis to the line, then down.")
        : part("(a)", `Use the graph to change ${a} ${C.unit[0]} to ${C.unit[1]}.`, read(y, tol, { unit: C.unit[1] }), [["B1", `for ${show(r1(y))} (accept a reading close to this)`]], "Go up from the horizontal axis to the line, then across.");
      const B2 = C.k * big, dv = [2, 4, 5, 8, 10, 20, 25].find(d => big % d === 0 && big / d <= C.x[1] && big / d >= C.x[1] / 4);
      if (!dv) return null;
      const p2 = part("(b)", `Change ${big} ${C.unit[0]} to ${C.unit[1]}.`, read(B2, B2 / 40, { unit: C.unit[1] }),
        [["M1", `for a correct method using a reading from the graph, e.g. the reading for ${big / dv} ${C.unit[0]} × ${dv}`], ["A1", `for an answer close to ${show(r1(B2))}`]], "The graph does not go this far. Use a value you can read, then multiply.");
      return { q: `You can use this graph to change between ${C.unit[0]} and ${C.unit[1]}.`, svg, parts: [p1, p2],
        w: [back ? `(a) ${show(r1(y))} ${C.unit[1]} is about **${show(a)} ${C.unit[0]}**` : `(a) ${a} ${C.unit[0]} is about **${show(r1(y))} ${C.unit[1]}**`, `(b) ${big / dv} ${C.unit[0]} is about ${show(r1(C.k * big / dv))} ${C.unit[1]}, and ${big} = ${big / dv} × ${dv}, so about **${show(r1(B2))} ${C.unit[1]}**`] };
    }),
    // Complete a table of values.
    () => tryQ(() => {
      const T = ri(0, 2);
      let f, eq, xs;
      if (T === 0) { const b = nz(-4, 4), c = nz(-6, 6); f = x => x * x + b * x + c; eq = quad(b, c); xs = [-3, -2, -1, 0, 1, 2, 3]; }
      else if (T === 1) { const k = pick([2, 3, 4]), c = nz(-3, 3); f = x => x * x * x - k * x + c; eq = alg([[1, "x³"], [-k, "x"], [c, ""]]); xs = [-3, -2, -1, 0, 1, 2, 3]; }
      else { const k = pick([4, 6, 12]); f = x => k / x; eq = `{${k}/x}`; xs = [0.5, 1, 2, 3, 4, 6, 12].filter(x => Number.isInteger(k / x) || x === 0.5); }
      const ys = xs.map(f), miss = shuffle(xs.map((_, i) => i)).slice(0, 3).sort((a, b) => a - b);
      if (ys.some(y => Math.abs(y) > 40)) return null;
      const table = `<div class="igx-tablewrap"><table class="igx-table"><tr><th>x</th>${xs.map(x => `<td>${show(x)}</td>`).join("")}</tr><tr><th>y</th>${ys.map((y, i) => `<td>${miss.includes(i) ? "" : show(y)}</td>`).join("")}</tr></table></div>`;
      return { q: `Here is a table of values for ~y = ${eq}~`, svg: table,
        parts: [{ label: "", q: "Complete the table of values.", steps: [{ ask: "", fields: miss.map(i => ({ label: `x = ${show(xs[i])}:  y =`, kind: "num", neg: true, ans: ys[i] })), show: miss.map(i => `x = ${show(xs[i])}: y = ${show(ys[i])}`).join(", "),
          marks: [["B2", "for all 3 values correct (B1 for 2 correct)"]], hint: "Substitute each x value into the equation. Use brackets for negative numbers.",
          award: t => miss.filter((i, k) => { const v = window.IGX.num(t[k] || ""); return v && Math.abs(v.v - ys[i]) < 1e-9; }).length >= 2 ? 1 : 0 }] }],
        w: [...miss.map(i => `~x = ${show(xs[i])}~: ~y = ${show(ys[i])}~`), "**See the values above.**"] };
    }),
    // Recognise the shape of a graph.
    () => tryQ(() => {
      const TY = shuffle([
        { f: x => 0.8 * x + 1, e: () => `y = ${pick(["2x + 1", "3 − x", "x − 4"])}`, name: "straight line" },
        { f: x => 0.5 * x * x - 3, e: () => `y = ${pick(["x² − 4", "x² + 2x", "2x² − 1"])}`, name: "quadratic" },
        { f: x => 0.18 * x * x * x - 1.2 * x, e: () => `y = ${pick(["x³ − 3x", "x³ + 2", "x³ − 4x"])}`, name: "cubic" },
        { f: x => 2 / x, e: () => `y = ${pick(["{2/x}", "{5/x}", "{1/x}"])}`, name: "reciprocal" },
        { f: x => Math.pow(2, x) * 0.5, e: () => `y = ${pick(["2ˣ", "3ˣ"])}`, name: "exponential" },
        { f: x => -0.5 * x * x + 3, e: () => `y = ${pick(["4 − x²", "1 − x²"])}`, name: "quadratic with a negative x² term" }
      ]).slice(0, 4);
      const k = ri(0, 3), L = ["A", "B", "C", "D"], eq = TY[k].e();
      return { q: "Here are four graphs.", svg: `<div style="display:flex;flex-wrap:wrap;gap:6px">${TY.map((t, i) => sketch(t.f, L[i])).join("")}</div>`,
        parts: [part("", `Which graph could have the equation ~${eq}~?`, { kind: "word", ans: [L[k], L[k].toLowerCase()], t: L[k], show: L[k], label: "Graph" },
          [["B1", `for ${L[k]} (a ${TY[k].name} graph)`]], "Think about the shape: straight line, U shape, S shape or two separate curves.")],
        w: [`~${eq}~ is a ${TY[k].name} graph.`, `**${L[k]}**`] };
    })
  ];

  /* ---------- Grade 6 ---------- */
  G[6] = [
    // Read roots or the turning point from a quadratic graph.
    () => tryQ(() => {
      const b = nz(-4, 4), c = ri(-6, 2), k = pick([0, 0, nz(-3, 4)]), R = roots2(b, c - k);
      if (R.length < 2 || R[0] < -4.5 || R[1] > 4.5 || Math.abs(R[0] - R[1]) < 1.5) return null;
      const vx = -b / 2, vy = c - b * b / 4;
      if (vy < -10) return null;
      const svg = plot({ x: [-5, 5, 0.5, 2], y: [Math.floor(vy) - 1, 10, 1, 2], curves: [{ f: x => x * x + b * x + c }], label: `Graph of y = ${quad(b, c)}` });
      if (Math.random() < 0.3) return { q: `Here is the graph of ~y = ${quad(b, c)}~`, svg,
        parts: [{ label: "", q: "Write down the coordinates of the turning point of the graph.", steps: [{ ask: "", fields: [{ label: "x =", kind: "num", neg: true, ans: vx, tol: 0.1 }, { label: "y =", kind: "num", neg: true, ans: vy, tol: 0.15 }], show: `(${show(vx)}, ${show(vy)})`,
          marks: [["B1", `for (${show(vx)}, ${show(vy)})`]], hint: "The turning point is the lowest point of the curve." }] }], w: [`The lowest point is at **(${show(vx)}, ${show(vy)})**`] };
      const eq = `${quad(b, c)} = ${show(k)}`;
      return { q: `Here is the graph of ~y = ${quad(b, c)}~`, svg,
        parts: [{ label: "", q: `Use the graph to find estimates of the solutions of ~${eq}~`, steps: [{ ask: "", fields: [{ label: "Smaller x =", ...read(R[0], 0.15) }, { label: "Larger x =", ...read(R[1], 0.15) }], show: `x = ${show(r1(R[0]))} and x = ${show(r1(R[1]))}`,
          marks: [["M1", k ? `for drawing the line y = ${show(k)}` : "for reading where the curve crosses the x-axis"], ["A1", `for x = ${show(r1(R[0]))} and x = ${show(r1(R[1]))} (± 0.1)`]], hint: k ? `Find where the curve meets the line y = ${show(k)}.` : "Find where the curve crosses the x-axis.",
          award: t => [R[0], R[1]].some((r, i) => { const v = window.IGX.num(t[i] || ""); return v && Math.abs(v.v - r) <= 0.15; }) ? 1 : 0 }] }],
        w: [k ? `Draw the line ~y = ${show(k)}~ and read where it meets the curve.` : "Read where the curve crosses the x-axis.", `**x ≈ ${show(r1(R[0]))} and x ≈ ${show(r1(R[1]))}**`] };
    }),
    // Roots of a cubic from its graph.
    () => tryQ(() => {
      const k = pick([3, 4, 5]), c = nz(-2, 2), f = x => x * x * x - k * x + c;
      const rs = []; for (let x = -4; x < 4; x += 0.001) if (f(x) * f(x + 0.001) <= 0) rs.push(x + 0.0005);
      const R = rs.filter((r, i) => i === 0 || r - rs[i - 1] > 0.01);
      if (R.length !== 3 || R.some((r, i) => i && r - R[i - 1] < 0.8)) return null;
      const svg = plot({ x: [-3, 3, 0.5, 2], y: [-10, 10, 1, 2], curves: [{ f }], label: `Graph of y = x³ − ${k}x ${sgn(c)}` });
      const eq = alg([[1, "x³"], [-k, "x"], [c, ""]]);
      return { q: `Here is the graph of ~y = ${eq}~ for values of x from −3 to 3.`, svg,
        parts: [{ label: "", q: `Use the graph to find estimates of the solutions of ~${eq} = 0~`, steps: [{ ask: "", fields: R.map((r, i) => ({ label: ["Smallest", "Middle", "Largest"][i] + " x =", ...read(r, 0.15) })), show: R.map(r => `x = ${show(r1(r))}`).join(", "),
          marks: [["B2", `for all three solutions (± 0.1): ${R.map(r => show(r1(r))).join(", ")} (B1 for two)`]], hint: "The solutions are where the curve crosses the x-axis.",
          award: t => R.filter((r, i) => { const v = window.IGX.num(t[i] || ""); return v && Math.abs(v.v - r) <= 0.15; }).length >= 2 ? 1 : 0 }] }],
        w: ["Read where the curve crosses the x-axis.", `**${R.map(r => `x ≈ ${show(r1(r))}`).join(", ")}**`] };
    })
  ];

  /* ---------- Grade 7 and 8: a suitable straight line ---------- */
  const suitable = cubic => tryQ(() => {
    let f, eq, m = nz(-2, 2), c = nz(-3, 3), b, k, target, x;
    if (!cubic) { b = nz(-3, 3); k = ri(-5, 1); f = x => x * x + b * x + k; eq = quad(b, k); target = quad(b - m, k - c); x = [-4, 4]; }
    else { b = pick([3, 4]); k = nz(-2, 2); f = x => x * x * x - b * x + k; eq = alg([[1, "x³"], [-b, "x"], [k, ""]]); target = alg([[1, "x³"], [-b - m, "x"], [k - c, ""]]); x = [-3, 3]; }
    // f(x) = m x + c  ⇔  target = 0
    const g = t => f(t) - (m * t + c), rs = []; for (let t = x[0]; t < x[1]; t += 0.001) if (g(t) * g(t + 0.001) <= 0) rs.push(t + 0.0005);
    const R = rs.filter((r, i) => i === 0 || r - rs[i - 1] > 0.01);
    if (R.length !== (cubic ? 3 : 2) || R.some((r, i) => i && r - R[i - 1] < 0.8) || R.some(r => Math.abs(m * r + c) > 9.5)) return null;
    if ((!cubic && (b === m)) || (cubic && -b - m === 0)) return null;
    const svg = plot({ x: [x[0], x[1], 0.5, 2], y: [-10, 10, 1, 2], curves: [{ f }], label: `Graph of y = ${eq}` });
    return { q: `Here is the graph of ~y = ${eq}~`, svg,
      parts: [part("(a)", `By drawing a suitable straight line on the graph, you can find estimates of the solutions of ~${target} = 0~. Write down the equation of this line.`, line(m, c),
        [["M1", `for rearranging: ${eq} = ${alg([[m, "x"], [c, ""]])}`], ["A1", `for y = ${alg([[m, "x"], [c, ""]])}`]], `Rearrange ${target} = 0 so that one side is ${eq}.`),
        { label: "(b)", q: "Use the graph to find estimates of the solutions.", steps: [{ ask: "", fields: R.map((r, i) => ({ label: (cubic ? ["Smallest", "Middle", "Largest"] : ["Smaller", "Larger"])[i] + " x =", ...read(r, 0.2) })), show: R.map(r => `x = ${show(r1(r))}`).join(", "),
          marks: [["M1", `for drawing y = ${alg([[m, "x"], [c, ""]])}`], ["A1", `for ${R.map(r => show(r1(r))).join(", ")} (± 0.2)`]], hint: "Draw the line from part (a). Read the x values where it crosses the curve.",
          award: t => R.some((r, i) => { const v = window.IGX.num(t[i] || ""); return v && Math.abs(v.v - r) <= 0.2; }) ? 1 : 0 }] }],
      w: [`(a) ~${target} = 0~ is the same as ~${eq} = ${alg([[m, "x"], [c, ""]])}~`, `**y = ${alg([[m, "x"], [c, ""]])}**`, `(b) The line meets the curve at **${R.map(r => `x ≈ ${show(r1(r))}`).join(", ")}**`] };
  });

  G[7] = [
    () => suitable(false),
    // Estimate a gradient by drawing a tangent.
    () => tryQ(() => {
      const ctx = pick([
        { q: "The graph shows the depth of water, d cm, in a tank t minutes after a tap is opened.", xl: "t (minutes)", yl: "d (cm)", what: "the rate at which the depth of water is increasing", u: "cm per minute" },
        { q: "The graph shows the height, h metres, of a ball t seconds after it is thrown.", xl: "t (seconds)", yl: "h (m)", what: "the speed of the ball", u: "m/s", ball: true },
        { q: "The graph shows the temperature, T °C, of a drink t minutes after it is put in a fridge.", xl: "t (minutes)", yl: "T (°C)", what: "the rate at which the temperature is falling", u: "°C per minute", cool: true }
      ]);
      let f, df, x, X, Y;
      if (ctx.ball) { const a = pick([4, 5]), u = pick([16, 20, 24]), h0 = ri(1, 3); f = t => h0 + u * t - a * t * t; df = t => u - 2 * a * t; X = [0, Math.ceil(u / a), 0.5, 2]; Y = [0, 40, 2, 5]; x = pick([0.5, 1, 1.5]); if (f(u / (2 * a)) > 38) return null; }
      else if (ctx.cool) { const T0 = pick([20, 24, 28]), k = pick([0.15, 0.2, 0.25]); f = t => 4 + (T0 - 4) * Math.exp(-k * t); df = t => -k * (T0 - 4) * Math.exp(-k * t); X = [0, 20, 1, 5]; Y = [0, 30, 2, 5]; x = pick([2, 4, 5, 6]); }
      else { const a = pick([0.1, 0.2, 0.25]); f = t => a * t * t; df = t => 2 * a * t; X = [0, 10, 0.5, 4]; Y = [0, 25, 1, 5]; x = pick([3, 4, 5, 6]); if (f(10) > 25) return null; }
      const g = df(x), tol = Math.max(0.4, Math.abs(g) * 0.2), sh = ctx.cool ? -g : g;
      const svg = plot({ x: X, y: Y, xl: ctx.xl, yl: ctx.yl, curves: [{ f }], label: ctx.q });
      return { q: ctx.q, svg,
        parts: [part("", `Find an estimate of ${ctx.what} when t = ${show(x)}`, { kind: "num", ans: r2(sh), tol, t: String(r1(sh)), show: `${show(r1(sh))} ${ctx.u} (accept ${show(r2(sh - tol))} to ${show(r2(sh + tol))})`, unit: ctx.u },
          [["M1", `for drawing a tangent to the curve at t = ${show(x)}`], ["M1", "for vertical change ÷ horizontal change for the tangent"], ["A1", `for an answer in the range ${show(r2(sh - tol))} to ${show(r2(sh + tol))}`]], "Draw a tangent at that point and find its gradient.")],
        w: [`Draw the tangent at ~t = ${show(x)}~.`, `Its gradient is about ~${show(r1(g))}~.`, `**About ${show(r1(sh))} ${ctx.u}**`] };
    })
  ];

  G[8] = [
    () => suitable(true),
    // Exponential: find the constants.
    () => tryQ(() => {
      const T = ri(0, 2);
      if (T === 0) {   // From a graph through (0, a) and (1, ab).
        const a = pick([1, 2, 3, 4, 5]), b = pick([2, 3]);
        if (a * b * b > 40) return null;
        const svg = plot({ x: [-1, 3, 0.5, 2], y: [0, Math.ceil(a * b * b / 5) * 5 + 5, 1, 5], curves: [{ f: x => a * Math.pow(b, x) }], dots: [[0, a], [1, a * b], [2, a * b * b]], label: "Exponential graph" });
        return { q: `The graph of ~y = pqˣ~ passes through the points ~(0, ${a})~, ~(1, ${a * b})~ and ~(2, ${a * b * b})~.`, svg,
          parts: [{ label: "", q: "Find the value of p and the value of q.", steps: [{ ask: "", fields: [{ label: "p =", kind: "num", ans: a }, { label: "q =", kind: "num", ans: b }], show: `p = ${a}, q = ${b}`,
            marks: [["M1", `for p = ${a} (from x = 0)`], ["A1", `for q = ${b}`]], hint: "Substitute x = 0 first. Any number to the power 0 is 1." }] }],
          w: [`At ~x = 0~: ~p × q⁰ = p = ${a}~`, `At ~x = 1~: ~${a}q = ${a * b}~, so ~q = ${b}~`, `**p = ${a}, q = ${b}**`] };
      }
      const C = pick([
        { s: "The number of bacteria, N, in a dish t hours after the start of an experiment is given by", v: "N", g: [2, 3, 4] },
        { s: "The value, V dollars, of a painting t years after it was bought is given by", v: "V", g: [1.2, 1.5] },
        { s: "The value, V dollars, of a car t years after it was bought is given by", v: "V", g: [0.8, 0.9, 0.5] },
        { s: "The number of fish, F, in a lake t years after they were first counted is given by", v: "F", g: [2, 3] }
      ]);
      const k = pick(C.g), A = pick([100, 200, 250, 400, 500, 1000]), t1 = ri(1, 2), t2 = t1 + ri(1, 2), N1 = A * k ** t1, N2 = A * k ** t2;
      if (!Number.isInteger(N1) || !Number.isInteger(N2)) return null;
      return { q: `${C.s} ~${C.v} = ak^t~ where a and k are positive constants. When t = ${t1}, ${C.v} = ${N1}. When t = ${t2}, ${C.v} = ${N2}.`,
        parts: [{ label: "", q: "Work out the value of a and the value of k.", steps: [{ ask: "", fields: [{ label: "a =", kind: "num", ans: A }, { label: "k =", kind: "num", ans: k }], show: `a = ${A}, k = ${show(k)}`,
          marks: [["M1", `for ${N1} = ak${t1 === 1 ? "" : "^" + t1} and ${N2} = ak^${t2}`], ["M1", `for dividing: k${t2 - t1 === 1 ? "" : "^" + (t2 - t1)} = ${show(N2 / N1)}`], ["A1", `for a = ${A} and k = ${show(k)}`]], hint: "Divide one equation by the other to get rid of a." }] }],
        w: [`~${N1} = ak${t1 === 1 ? "" : `^${t1}`}~ and ~${N2} = ak^${t2}~`, `Divide: ~k${t2 - t1 === 1 ? "" : `^${t2 - t1}`} = ${show(N2 / N1)}~, so ~k = ${show(k)}~`, `~a = ${N1} ÷ ${show(k ** t1)} = ${A}~`, `**a = ${A}, k = ${show(k)}**`] };
    })
  ];

  // Maths Genie: real-life and conversion graphs 4-5, plotting and recognising graphs 5-6,
  // solving equations with graphs 7, gradients of curves 7-8, exponential graphs 8.
  window.IGPRAC.graphs = { cat: "algebra", name: "Graphs of functions", blurb: "Real-life graphs, plotting and reading curves, and solving equations with graphs", grades: G };
})();
