// IGCSE grade practice: averages, grouped data, cumulative frequency, box plots, histograms, tree diagrams and
// conditional probability. Original questions in the style of Edexcel 4MA1 Higher.
// Some question types come from statistics.js and probability.js (they load first).
(() => {
  const { ri, pick, show, shuffle } = window.PR;
  const { tryQ, part, showPart, plot, name, names } = window.IGK;
  const ST = window.IGPRAC.statistics.grades, PB = window.IGPRAC.probability.grades;
  const r6 = v => Math.round(v * 1e6) / 1e6, r1 = v => Math.round(v * 10) / 10, sum = a => a.reduce((x, y) => x + y, 0);
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const F = (n, d) => { const g = gcd(n, d), a = n / g, b = d / g; return b === 1 ? String(a) : `{${a}/${b}}`; };
  const pfrac = (n, d) => { const g = gcd(n, d), a = n / g, b = d / g; return { kind: "frac", ans: [a, b], simplest: false, dec: true, t: b === 1 ? String(a) : `${a}/${b}`, show: F(a, b) }; };
  const dec = v => { const s = show(r6(v)); return { kind: "num", ans: r6(v), t: String(r6(v)), show: s }; };
  const num = (v, extra = {}) => ({ kind: "num", ans: r6(v), t: String(r6(v)), show: show(r6(v)) + (extra.unit ? " " + extra.unit : ""), ...extra });
  const vtable = (head, rows) => `<div class="igx-tablewrap"><table class="igx-table"><tr>${head.map(h => `<th>${h}</th>`).join("")}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</table></div>`;
  const clsForms = (a, b, v) => [`${a} < ${v} ≤ ${b}`, `${a}<${v}≤${b}`, `${a} < ${v} <= ${b}`, `${a}<${v}<=${b}`, `${a}-${b}`, `${a} - ${b}`, `${a} to ${b}`, `${a}–${b}`];
  // Quartiles of a sorted list (the (n+1)/4 rule).
  const qAt = (s, p) => { const k = p * (s.length + 1) - 1, lo = Math.floor(k), f = k - lo; return lo + 1 >= s.length ? s[s.length - 1] : s[lo] + f * (s[lo + 1] - s[lo]); };
  const G = {};

  /* =================================== Averages =================================== */
  const AV = {};
  AV.stem = () => tryQ(() => {
    const n = ri(11, 17), base = pick([1, 2, 3, 4]), data = Array.from({ length: n }, () => ri(base * 10, base * 10 + 39)).sort((a, b) => a - b);
    const stems = [...new Set(data.map(v => Math.floor(v / 10)))], rows = stems.map(s => [s, data.filter(v => Math.floor(v / 10) === s).map(v => v % 10).join("  ")]);
    const med = qAt(data, 0.5), rng = data[n - 1] - data[0], ctx = pick(["The stem and leaf diagram shows the ages, in years, of the people at a party.", "The stem and leaf diagram shows the marks scored by students in a test.", "The stem and leaf diagram shows the times, in seconds, taken by runners to complete a race."]);
    const svg = `<div class="igx-tablewrap"><table class="igx-table">${rows.map(r => `<tr><th>${r[0]}</th><td style="text-align:left;letter-spacing:2px">${r[1]}</td></tr>`).join("")}</table></div><p style="margin:4px 0 0">Key: ${stems[0]} | ${data[0] % 10} means ${data[0]}</p>`;
    const askMed = Math.random() < 0.6;
    return { q: ctx, svg, parts: [part("(a)", "Work out the range.", num(rng), [["B1", `for ${rng}`]], "Largest − smallest."),
      part("(b)", askMed ? "Find the median." : "What fraction of the values are more than " + (med) + "?", askMed ? num(med) : pfrac(data.filter(v => v > med).length, n), askMed ? [["M1", `for the ${show((n + 1) / 2)}th value`], ["A1", `for ${show(med)}`]] : [["B1", `for ${F(data.filter(v => v > med).length, n)}`]], askMed ? "There are " + n + " values. The median is the middle one." : "Count the values bigger than this.")],
      w: [`(a) ~${data[n - 1]} − ${data[0]} = ${rng}~`, askMed ? `(b) The ${show((n + 1) / 2)}th value is **${show(med)}**` : `(b) ${data.filter(v => v > med).length} out of ${n}: **${F(data.filter(v => v > med).length, n)}**`] };
  });
  AV.compare = () => tryQ(() => {
    const ctx = pick([["two netball teams", "goals scored per match", "team"], ["two shops", "number of customers per hour", "shop"], ["two machines", "masses, in grams, of the bags they fill", "machine"]]);
    const [m1, m2] = [ri(20, 60), ri(20, 60)], [rA, rB] = [ri(4, 20), ri(4, 20)];
    if (Math.abs(rA - rB) < 3 || m1 === m2) return null;
    const more = rA < rB ? "A" : "B";
    return { q: `Information about the ${ctx[1]} for ${ctx[0]}, A and B, is shown in the table.`, svg: vtable(["", "Mean", "Range"], [["A", m1, rA], ["B", m2, rB]]),
      parts: [{ label: "", q: `Which ${ctx[2]} is more consistent? Give a reason for your answer.`, steps: [{ ask: "", kind: "word", ans: [more, more.toLowerCase(), `${ctx[2]} ${more}`.toLowerCase()], t: more, show: more, label: ctx[2][0].toUpperCase() + ctx[2].slice(1),
        note: "Then write your reason on paper.", tickMsg: "Your answer is right and ticked below. Now tick the reason mark if you wrote a correct reason.", autoTick: 1,
        marks: [["B1", `for ${more}`], ["B1", `for a reason: ${more} has the smaller range (${Math.min(rA, rB)} compared with ${Math.max(rA, rB)})`]], hint: "Consistency is about how spread out the values are." }] }],
      w: [`The range measures spread. ${more} has the smaller range.`, `**${more}**, because its range is smaller, so its values are less spread out.`] };
  });

  /* =================================== Grouped data =================================== */
  const GD = {};
  GD.classes = () => tryQ(() => {
    const w = pick([5, 10, 20]), a0 = pick([0, 10, 20, 40]), k = ri(4, 6), cl = Array.from({ length: k }, (_, i) => [a0 + i * w, a0 + (i + 1) * w]), f = cl.map(() => ri(2, 18));
    const N = sum(f), v = pick(["t", "m", "h"]), unit = { t: "Time (t minutes)", m: "Mass (m kg)", h: "Height (h cm)" }[v], mode = f.indexOf(Math.max(...f));
    if (f.filter(x => x === f[mode]).length > 1) return null;
    let c = 0, med = 0; for (let i = 0; i < k; i++) { c += f[i]; if (c >= (N + 1) / 2) { med = i; break; } }
    const askMode = Math.random() < 0.5, i = askMode ? mode : med, [a, b] = cl[i];
    return { q: "The table gives information about some data.", svg: vtable([unit, "Frequency"], cl.map(([p, q], j) => [`${p} < ${v} ≤ ${q}`, f[j]])),
      parts: [part("", `Write down the ${askMode ? "modal class" : "class interval that contains the median"}.`, { kind: "word", ans: clsForms(a, b, v), t: `${a} < ${v} ≤ ${b}`, show: `${a} < ${v} ≤ ${b}`, label: "Class" }, askMode ? [["B1", `for ${a} < ${v} ≤ ${b}`]] : [["M1", `for finding the position of the median, the ${show((N + 1) / 2)}th value`], ["A1", `for ${a} < ${v} ≤ ${b}`]], askMode ? "The modal class has the highest frequency." : `There are ${N} values. Add up the frequencies until you reach the middle one.`)],
      w: askMode ? [`The highest frequency is ${f[mode]}.`, `**${a} < ${v} ≤ ${b}**`] : [`~(${N} + 1) ÷ 2 = ${show((N + 1) / 2)}~, so the median is the ${show((N + 1) / 2)}th value.`, `Running totals: ${f.map((_, j) => sum(f.slice(0, j + 1))).join(", ")}`, `**${a} < ${v} ≤ ${b}**`] };
  });

  /* =================================== Cumulative frequency =================================== */
  // Monotone cubic through the points (Fritsch-Carlson).
  const mono = (xs, ys) => { const n = xs.length, d = [], m = []; for (let i = 0; i < n - 1; i++) d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
    m[0] = d[0]; m[n - 1] = d[n - 2]; for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
    for (let i = 0; i < n - 1; i++) { if (d[i] === 0) { m[i] = m[i + 1] = 0; continue; } const a = m[i] / d[i], b = m[i + 1] / d[i], s = a * a + b * b; if (s > 9) { const t = 3 / Math.sqrt(s); m[i] = t * a * d[i]; m[i + 1] = t * b * d[i]; } }
    return x => { let i = xs.findIndex((v, j) => j < n - 1 && x <= xs[j + 1]); if (i < 0) i = n - 2; const h = xs[i + 1] - xs[i], t = (x - xs[i]) / h, t2 = t * t, t3 = t2 * t;
      return (2 * t3 - 3 * t2 + 1) * ys[i] + (t3 - 2 * t2 + t) * h * m[i] + (-2 * t3 + 3 * t2) * ys[i + 1] + (t3 - t2) * h * m[i + 1]; }; };
  const inv = (f, y, a, b) => { for (let k = 0; k < 60; k++) { const c = (a + b) / 2; if (f(c) < y) a = c; else b = c; } return (a + b) / 2; };
  const cfData = () => {
    const w = pick([10, 20]), a0 = pick([0, 20, 40]), k = 6, N = pick([40, 60, 80, 100, 120]);
    const peak = ri(2, 3), wts = Array.from({ length: k }, (_, i) => Math.max(1, 10 - 3 * Math.abs(i - peak) + ri(-1, 2))), tot = sum(wts);
    let f = wts.map(v => Math.round(v / tot * N)); f[peak] += N - sum(f);
    if (f.some(v => v <= 0)) return null;
    const xs = [a0, ...f.map((_, i) => a0 + (i + 1) * w)], cf = [0, ...f.map((_, i) => sum(f.slice(0, i + 1)))];
    return { w, a0, k, N, f, xs, cf, fn: mono(xs, cf) };
  };
  const ctxCF = () => pick([{ v: "m", lab: "Mark (m)", who: "students", what: "marks", d: N => `the marks of ${N} students in a test`, one: "mark", u: "" }, { v: "t", lab: "Time (t minutes)", who: "people", what: "times", d: N => `the times that ${N} people took to finish a puzzle`, one: "time", u: " minutes" }, { v: "w", lab: "Weight (w kg)", who: "parcels", what: "weights", d: N => `the weights of ${N} parcels at a post office`, one: "weight", u: " kg" }]);
  const CF = {};
  CF.table = () => tryQ(() => {
    const d = cfData(); if (!d) return null; const C = ctxCF(), blanks = [1, 2, 3, 4, 5].filter(() => Math.random() < 0.6).slice(0, 3);
    if (blanks.length < 2) return null;
    return { q: `The table shows information about ${C.d(d.N)}.`, svg: vtable([C.lab, "Frequency", "Cumulative frequency"], d.f.map((fr, i) => [`${d.xs[i]} < ${C.v} ≤ ${d.xs[i + 1]}`, fr, blanks.includes(i) ? "" : d.cf[i + 1]])),
      parts: [{ label: "", q: "Complete the cumulative frequency table.", steps: [{ ask: "", fields: blanks.map(i => ({ label: `${d.xs[i]} < ${C.v} ≤ ${d.xs[i + 1]}`, kind: "num", ans: d.cf[i + 1], t: String(d.cf[i + 1]) })), show: blanks.map(i => `${d.cf[i + 1]}`).join(", "),
        marks: [["B1", "for all the missing values correct"]], hint: "Each cumulative frequency is the running total of the frequencies." }] }],
      w: [`Running totals: ${d.cf.slice(1).join(", ")}`, `**${blanks.map(i => d.cf[i + 1]).join(", ")}**`] };
  });
  const cfGraph = (d, C) => plot({ x: [d.a0, d.xs[d.xs.length - 1], d.w / 5, 5], y: [0, Math.ceil(d.N / 20) * 20, d.N > 60 ? 4 : 2, 5], xl: C.lab, yl: "Cumulative frequency", w: 420, h: 340, curves: [{ f: d.fn, from: d.a0, to: d.xs[d.xs.length - 1] }], dots: d.xs.map((x, i) => [x, d.cf[i]]), label: "Cumulative frequency graph" });
  CF.read = () => tryQ(() => {
    const d = cfData(); if (!d) return null; const C = ctxCF(), T = ri(0, 2), tol = d.w / 5;
    const q2 = inv(d.fn, d.N / 2, d.a0, d.xs[d.k]), q1 = inv(d.fn, d.N / 4, d.a0, d.xs[d.k]), q3 = inv(d.fn, 3 * d.N / 4, d.a0, d.xs[d.k]);
    const X = d.a0 + d.w * ri(2, d.k - 2) + d.w / 2, above = d.N - d.fn(X);
    const P = [
      () => part("", "Use the graph to find an estimate for the median.", { kind: "num", ans: r1(q2), tol, t: String(r1(q2)), show: `${show(r1(q2))}${C.u} (accept ± ${show(tol)})` }, [["M1", `for reading at cumulative frequency ${show(d.N / 2)}`], ["A1", `for ${show(r1(q2))} ± ${show(tol)}`]], `Go across from ${show(d.N / 2)} on the cumulative frequency axis.`),
      () => part("", "Use the graph to find an estimate for the interquartile range.", { kind: "num", ans: r1(q3 - q1), tol: 2 * tol, t: String(r1(q3 - q1)), show: `${show(r1(q3 - q1))}${C.u} (accept ± ${show(2 * tol)})` }, [["M1", `for reading at ${show(d.N / 4)} and ${show(3 * d.N / 4)}`], ["A1", `for ${show(r1(q3 - q1))} ± ${show(2 * tol)}`]], `Read the upper quartile at ${show(3 * d.N / 4)} and the lower quartile at ${show(d.N / 4)}.`),
      () => part("", `Use the graph to find an estimate for the number of ${C.who} with a ${C.one} of more than ${X}${C.u}.`, { kind: "num", ans: Math.round(above), tol: Math.max(2, d.N / 30), t: String(Math.round(above)), show: `${Math.round(above)} (accept ± ${Math.round(Math.max(2, d.N / 30))})` }, [["M1", `for reading at ${X}: about ${Math.round(d.fn(X))}`], ["A1", `for ${d.N} − their reading, about ${Math.round(above)}`]], `Read the cumulative frequency at ${X}, then take it away from ${d.N}.`)
    ];
    return { q: `The cumulative frequency graph shows information about ${C.d(d.N)}.`, svg: cfGraph(d, C), parts: [P[T]()],
      w: [[`Median: read across at ${show(d.N / 2)}: **about ${show(r1(q2))}${C.u}**`, `~Q₃ ≈ ${show(r1(q3))}~, ~Q₁ ≈ ${show(r1(q1))}~`, `Reading at ${X}: about ${Math.round(d.fn(X))}`][T], [`**`, `**IQR ≈ ${show(r1(q3 - q1))}${C.u}**`, `~${d.N} − ${Math.round(d.fn(X))} ≈ ${Math.round(above)}~ **about ${Math.round(above)}**`][T]].filter(x => x !== "**") };
  });
  CF.percent = () => tryQ(() => {
    const d = cfData(); if (!d) return null; const C = ctxCF(), p = pick([10, 20, 25, 30, 40]), tol = d.w / 5;
    const top = inv(d.fn, d.N * (1 - p / 100), d.a0, d.xs[d.k]);
    if (C.v !== "m") return null;
    return { q: `The cumulative frequency graph shows the marks of ${d.N} students in a test. The top ${p}% of students get a grade A.`, svg: cfGraph(d, C),
      parts: [part("", "Use the graph to estimate the lowest mark needed for a grade A.", { kind: "num", ans: r1(top), tol, t: String(r1(top)), show: `${show(r1(top))} (accept ± ${show(tol)})` }, [["M1", `for ${p}% of ${d.N} = ${d.N * p / 100}, so reading at ${d.N - d.N * p / 100}`], ["A1", `for ${show(r1(top))} ± ${show(tol)}`]], `${p}% of ${d.N} students get an A. How many do not?`)],
      w: [`~${p}%~ of ${d.N} is ${d.N * p / 100}, so read across at ~${d.N} − ${d.N * p / 100} = ${d.N - d.N * p / 100}~`, `**About ${show(r1(top))} marks**`] };
  });

  /* =================================== Box plots =================================== */
  const boxSvg = (rows, lo, hi, step, lab) => {
    const W = 420, L = 70, R = 20, H = 60 + rows.length * 60, X = v => L + (v - lo) / (hi - lo) * (W - L - R), ax = H - 30;
    let s = "";
    for (let v = lo; v <= hi + 1e-9; v += step) s += `<line x1="${X(v).toFixed(1)}" y1="20" x2="${X(v).toFixed(1)}" y2="${ax}" stroke="currentColor" stroke-opacity="${Math.round((v - lo) / step) % 2 ? 0.1 : 0.25}"/><text x="${X(v).toFixed(1)}" y="${ax + 16}" font-size="12" text-anchor="middle">${Math.round((v - lo) / step) % 2 ? "" : show(v)}</text>`;
    s += `<line x1="${L}" y1="${ax}" x2="${W - R}" y2="${ax}" stroke="currentColor" stroke-width="1.6"/><text x="${(L + W - R) / 2}" y="${H - 2}" font-size="13" text-anchor="middle">${lab}</text>`;
    rows.forEach(([nm, b], i) => { const y = 40 + i * 60;
      s += `<line x1="${X(b[0])}" y1="${y}" x2="${X(b[1])}" y2="${y}" stroke="currentColor" stroke-width="2"/><line x1="${X(b[3])}" y1="${y}" x2="${X(b[4])}" y2="${y}" stroke="currentColor" stroke-width="2"/>`;
      s += `<rect x="${X(b[1])}" y="${y - 16}" width="${X(b[3]) - X(b[1])}" height="32" fill="none" stroke="currentColor" stroke-width="2"/><line x1="${X(b[2])}" y1="${y - 16}" x2="${X(b[2])}" y2="${y + 16}" stroke="currentColor" stroke-width="2"/>`;
      s += `<line x1="${X(b[0])}" y1="${y - 8}" x2="${X(b[0])}" y2="${y + 8}" stroke="currentColor" stroke-width="2"/><line x1="${X(b[4])}" y1="${y - 8}" x2="${X(b[4])}" y2="${y + 8}" stroke="currentColor" stroke-width="2"/>`;
      if (nm) s += `<text x="${L - 10}" y="${y + 5}" font-size="14" text-anchor="end">${nm}</text>`; });
    return `<svg class="dg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Box plot" style="max-width:${W}px">${s}</svg>`;
  };
  const five = (lo, hi, step) => { const v = Array.from({ length: 5 }, () => lo + step * ri(1, Math.round((hi - lo) / step) - 1)).sort((a, b) => a - b); return new Set(v).size === 5 ? v : null; };
  const BP = {};
  BP.read = () => tryQ(() => {
    const step = pick([1, 2, 5]), lo = pick([0, 10, 20]), hi = lo + step * 20, b = five(lo, hi, step); if (!b) return null;
    const ctx = pick([["the ages, in years, of people in a choir", "Age (years)"], ["the marks scored in a test", "Mark"], ["the heights, in cm, of some plants", "Height (cm)"]]), T = ri(0, 2);
    const P = [
      () => part("", "Work out the interquartile range.", num(b[3] - b[1]), [["M1", `for ${b[3]} − ${b[1]}`], ["A1", `for ${b[3] - b[1]}`]], "IQR = upper quartile − lower quartile."),
      () => part("", "Work out the range.", num(b[4] - b[0]), [["M1", `for ${b[4]} − ${b[0]}`], ["A1", `for ${b[4] - b[0]}`]], "Range = largest − smallest."),
      () => part("", `What percentage of the values are more than ${b[2]}?`, num(50, { unit: "%" }), [["B1", "for 50%"]], "Half the values are on each side of the median.")
    ];
    return { q: `The box plot shows information about ${ctx[0]}.`, svg: boxSvg([["", b]], lo, hi, step, ctx[1]), parts: [P[T]()],
      w: [[`~${b[3]} − ${b[1]} = ${b[3] - b[1]}~`, `~${b[4]} − ${b[0]} = ${b[4] - b[0]}~`, `${b[2]} is the median.`][T], `**${[b[3] - b[1], b[4] - b[0], "50%"][T]}**`] };
  });
  BP.draw = () => tryQ(() => {
    const b = five(10, 60, 1); if (!b) return null;
    const ctx = pick(["The youngest person at a club is", "The shortest time is", "The lowest score is"]);
    return { q: `Here is some information about a set of data. ${ctx} ${b[0]}. The lower quartile is ${b[1]}. The median is ${b[2]}. The interquartile range is ${b[3] - b[1]}. The range is ${b[4] - b[0]}.`,
      parts: [showPart("", "Draw a box plot to show this information.", [["B1", `for the box from ${b[1]} to ${b[3]} with the median at ${b[2]}`], ["B1", `for whiskers to ${b[0]} and ${b[4]}`]])],
      w: [`Upper quartile ~= ${b[1]} + ${b[3] - b[1]} = ${b[3]}~, largest ~= ${b[0]} + ${b[4] - b[0]} = ${b[4]}~`, "**Draw the box from " + b[1] + " to " + b[3] + ", the median line at " + b[2] + ", and whiskers to " + b[0] + " and " + b[4] + ".**"] };
  });
  BP.compare = () => tryQ(() => {
    const b1 = five(0, 60, 2), b2 = five(0, 60, 2); if (!b1 || !b2 || b1[2] === b2[2] || (b1[3] - b1[1]) === (b2[3] - b2[1])) return null;
    const [g1, g2] = pick([["Boys", "Girls"], ["Year 10", "Year 11"], ["Class A", "Class B"]]), ctx = pick(["the times, in seconds, to solve a puzzle", "the marks in a test"]);
    const hiMed = b1[2] > b2[2] ? g1 : g2, cons = (b1[3] - b1[1]) < (b2[3] - b2[1]) ? g1 : g2;
    return { q: `The box plots show information about ${ctx} for two groups.`, svg: boxSvg([[g1, b1], [g2, b2]], 0, 60, 2, ctx.includes("time") ? "Time (s)" : "Mark"),
      parts: [part("(a)", `Work out the difference between the interquartile ranges.`, num(Math.abs((b1[3] - b1[1]) - (b2[3] - b2[1]))), [["M1", `for ${b1[3] - b1[1]} or ${b2[3] - b2[1]}`], ["A1", `for ${Math.abs((b1[3] - b1[1]) - (b2[3] - b2[1]))}`]], "Find each interquartile range first."),
        showPart("(b)", "Compare the distributions. Make two comparisons.", [["B1", `for comparing medians: ${hiMed} have the higher median, so ${ctx.includes("time") ? "they took longer on average" : "they did better on average"}`], ["B1", `for comparing IQRs (or ranges): ${cons} have the smaller IQR, so their results are more consistent`]])],
      w: [`(a) IQRs: ${g1} ${b1[3] - b1[1]}, ${g2} ${b2[3] - b2[1]}. Difference **${Math.abs((b1[3] - b1[1]) - (b2[3] - b2[1]))}**`, `(b) Median: ${hiMed} higher. IQR: ${cons} smaller, so more consistent. **Always say what it means in context.**`] };
  });

  /* =================================== Tree diagrams =================================== */
  const tree = (l1, l2, p1, p2) => { // p1 = [a, b]; p2 = [[c, d], [e, f]] as strings ("" for blank)
    const s = [];
    const L = (x1, y1, x2, y2) => s.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="2"/>`);
    const T = (x, y, t, a = "middle") => s.push(`<text x="${x}" y="${y}" font-size="14" text-anchor="${a}">${t}</text>`);
    const B = (x, y) => s.push(`<rect x="${x - 22}" y="${y - 15}" width="44" height="22" fill="none" stroke="currentColor" stroke-dasharray="3 3"/>`);
    L(20, 130, 128, 60); L(20, 130, 128, 200); [[60, 0], [200, 1]].forEach(([y, i]) => { L(224, y, 344, y - 35); L(224, y, 344, y + 35);
      T(176, y + 5, l1[i]); T(352, y - 30, l2[0], "start"); T(352, y + 40, l2[1], "start");
      [[y - 35, 0], [y + 35, 1]].forEach(([yy, j]) => { const v = p2[i][j], tx = 274, ty = (y + yy) / 2 + (j ? 18 : -11); v ? T(tx, ty, v) : B(tx, ty); }); });
    p1.forEach((v, i) => { const tx = 62, ty = i ? 182 : 86; v ? T(tx, ty, v) : B(tx, ty); });
    return `<svg class="dg" viewBox="0 0 450 260" role="img" aria-label="Probability tree diagram" style="max-width:450px">${s.join("")}</svg>`;
  };
  const TD = {};
  TD.complete = () => tryQ(() => {
    const C = pick([["bus", "late", "not late", "Monday", "Tuesday"], ["train", "on time", "not on time", "Day 1", "Day 2"], ["weather", "rain", "no rain", "Saturday", "Sunday"]]);
    const p = ri(1, 9) / 10, q = r6(1 - p);
    const ask = pick(["both", "one", "neither"]), v = ask === "both" ? p * p : ask === "neither" ? q * q : 2 * p * q;
    const p1 = [show(p), ""], p2 = [[show(p), ""], ["", show(q)]];
    return { q: C[0] === "weather" ? `The probability that it will ${C[1]} on any day is ${show(p)}. The weather on one day does not affect the weather on the next.` : `The probability that a ${C[0]} is ${C[1]} on any day is ${show(p)}. Each day is independent.`,
      svg: tree([C[1], C[2]], [C[1], C[2]], p1, p2).replace("</svg>", `<text x="85" y="250" font-size="13" text-anchor="middle">${C[3]}</text><text x="284" y="250" font-size="13" text-anchor="middle">${C[4]}</text></svg>`),
      parts: [{ label: "(a)", q: "Complete the probability tree diagram.", steps: [{ ask: "", fields: [{ label: `${C[3]}, ${C[2]}`, ...dec(q) }, { label: `${C[4]} after ${C[1]}, ${C[2]}`, ...dec(q) }, { label: `${C[4]} after ${C[2]}, ${C[1]}`, ...dec(p) }], show: `${show(q)}, ${show(q)}, ${show(p)}`,
          marks: [["B1", `for ${show(q)} on each "${C[2]}" branch and ${show(p)} on each "${C[1]}" branch`]], hint: "The two branches from each point add up to 1." }] },
        part("(b)", `Work out the probability that ${C[0] === "weather" ? (ask === "both" ? "it rains on both days" : ask === "neither" ? "it rains on neither day" : "it rains on exactly one of the days") : ask === "both" ? `the ${C[0]} is ${C[1]} on both days` : ask === "neither" ? `the ${C[0]} is ${C[1]} on neither day` : `the ${C[0]} is ${C[1]} on exactly one of the days`}.`, dec(v), [["M1", ask === "one" ? `for ${show(p)} × ${show(q)} + ${show(q)} × ${show(p)}` : `for ${ask === "both" ? show(p) + " × " + show(p) : show(q) + " × " + show(q)}`], ["A1", `for ${show(r6(v))}`]], "Multiply along the branches. Add the routes you want.")],
      w: [`(a) Each pair of branches adds to 1: ${C[2]} = ~1 − ${show(p)} = ${show(q)}~`, `(b) ${ask === "one" ? `~${show(p)} × ${show(q)} + ${show(q)} × ${show(p)}~` : `~${ask === "both" ? show(p) + " × " + show(p) : show(q) + " × " + show(q)}~`} **= ${show(r6(v))}**`] };
  });
  TD.dependent = () => tryQ(() => {
    const C = pick([{ a: "passes the theory test at the first attempt", b: "If not, the probability of passing at the second attempt is", w: "passes at the second attempt" }, { a: "it rains on Saturday", b: "If it rains on Saturday, the probability that it rains on Sunday is", w: "it rains on exactly one of the two days", rain: true }]);
    const p = ri(2, 8) / 10, q = ri(2, 8) / 10, s = ri(1, 4) / 10;
    let v, work;
    if (C.rain) { v = p * (1 - q) + (1 - p) * s; work = `~${show(p)} × ${show(r6(1 - q))} + ${show(r6(1 - p))} × ${show(s)}~`; }
    else { v = (1 - p) * q; work = `~${show(r6(1 - p))} × ${show(q)}~`; }
    const who = name();
    return { q: C.rain ? `The probability that it rains on Saturday is ${show(p)}. If it rains on Saturday, the probability that it rains on Sunday is ${show(q)}. If it does not rain on Saturday, the probability that it rains on Sunday is ${show(s)}.` : `The probability that ${who} passes a driving theory test at the first attempt is ${show(p)}. If ${who} fails, the probability of passing at the second attempt is ${show(q)}.`,
      parts: [part("", `Work out the probability that ${C.rain ? C.w : `${who} ${C.w}`}.`, dec(v), [["M1", C.rain ? `for ${show(p)} × ${show(r6(1 - q))} or ${show(r6(1 - p))} × ${show(s)}` : `for 1 − ${show(p)} = ${show(r6(1 - p))}`], ["M1", `for ${work.replace(/~/g, "")}`], ["A1", `for ${show(r6(v))}`]], "Draw a tree diagram. The second set of branches depends on what happened first.")],
      w: [work, `**${show(r6(v))}**`] };
  });

  /* =================================== Conditional probability =================================== */
  const CP = {};
  CP.twoWay = () => tryQ(() => {
    const R = pick([[["Boys", "boys", "a boy"], ["Girls", "girls", "a girl"]], [["Year 10", "Year 10 students", "a Year 10 student"], ["Year 11", "Year 11 students", "a Year 11 student"]], [["Adults", "adults", "an adult"], ["Children", "children", "a child"]]]);
    const K = pick([{ about: "how some people travel to school", cols: ["Walk", "Bus", "Car"], does: ["walks", "travels by bus", "travels by car"], who: ["walk", "travel by bus", "travel by car"] },
      { about: "the favourite sport of some people", cols: ["Football", "Tennis", "Swimming"], does: ["chose football", "chose tennis", "chose swimming"], who: ["chose football", "chose tennis", "chose swimming"] },
      { about: "the pets owned by some people", cols: ["Cat", "Dog", "No pet"], does: ["owns a cat", "owns a dog", "has no pet"], who: ["own a cat", "own a dog", "have no pet"] }]);
    const t = [[ri(3, 25), ri(3, 25), ri(3, 25)], [ri(3, 25), ri(3, 25), ri(3, 25)]], rs = t.map(sum), cs = [0, 1, 2].map(j => t[0][j] + t[1][j]), N = sum(rs);
    const T = ri(0, 1), i = ri(0, 1), j = ri(0, 2);
    const svg = vtable(["", ...K.cols, "Total"], [[R[0][0], ...t[0], rs[0]], [R[1][0], ...t[1], rs[1]], ["Total", ...cs, N]]);
    const q = `The two-way table shows information about ${K.about}.`;
    if (T === 0) return { q, svg,
      parts: [part("", `One of the ${R[i][1]} is chosen at random. Work out the probability that this person ${K.does[j]}.`, pfrac(t[i][j], rs[i]), [["M1", `for a denominator of ${rs[i]}`], ["A1", `for ${F(t[i][j], rs[i])}`]], `Only look at the ${R[i][0]} row.`)],
      w: [`There are ${rs[i]} ${R[i][1]}, and ${t[i][j]} of them ${K.who[j]}.`, `**${F(t[i][j], rs[i])}**`] };
    return { q, svg,
      parts: [part("", `One of the people who ${K.who[j]} is chosen at random. Work out the probability that this person is ${R[i][2]}.`, pfrac(t[i][j], cs[j]), [["M1", `for a denominator of ${cs[j]}`], ["A1", `for ${F(t[i][j], cs[j])}`]], `Only look at the ${K.cols[j]} column.`)],
      w: [`${cs[j]} people ${K.who[j]}, and ${t[i][j]} of them are ${R[i][1]}.`, `**${F(t[i][j], cs[j])}**`] };
  });
  CP.given = () => tryQ(() => {
    // P(A), P(B|A), P(B|A'): find P(A|B).
    const a = ri(2, 8) / 10, b1 = ri(2, 9) / 10, b2 = ri(1, 8) / 10;
    if (b1 <= b2) return null;
    const C = pick([
      { q: `On any day, the probability that it rains is ${show(a)}. If it rains, the probability that a student is late for school is ${show(b1)}. If it does not rain, the probability that the student is late is ${show(b2)}.`,
        ask: "Given that the student is late on a day, work out the probability that it rained that day.", A: "rain", B: "late" },
      { q: `A factory has two machines, A and B. A fraction ${show(a)} of the items are made by machine A and the rest by machine B. The probability that an item made by machine A is faulty is ${show(b1 / 10)}. The probability that an item made by machine B is faulty is ${show(b2 / 10)}.`,
        ask: "An item is chosen at random and is faulty. Work out the probability that it was made by machine A.", A: "A", B: "faulty", s: 10 },
      { q: `Before a tennis match, a coin is thrown. The probability that Jordan wins the toss is 0.5. If Jordan wins the toss, the probability that Jordan wins the match is ${show(b1)}. If Jordan loses the toss, the probability that Jordan wins the match is ${show(b2)}.`,
        ask: "Given that Jordan wins the match, work out the probability that Jordan won the toss.", A: "won toss", B: "wins match", half: true }]);
    let pa = a, x1 = b1, x2 = b2;
    if (C.s) { x1 = r6(b1 / 10); x2 = r6(b2 / 10); }
    if (C.half) pa = 0.5;
    const PB = pa * x1 + (1 - pa) * x2, AN = pa * x1 / PB, V = +AN.toPrecision(3);
    return { q: C.q,
      parts: [part("", C.ask + " Give your answer correct to 3 significant figures.", { kind: "num", ans: V, t: String(V), show: String(V) }, [["M1", `for P(${C.B}) = ${show(pa)} × ${show(x1)} + ${show(r6(1 - pa))} × ${show(x2)} (= ${show(r6(PB))})`], ["M1", `for ${show(r6(pa * x1))} ÷ ${show(r6(PB))}`], ["A1", `for ${V}`]])],
      w: [`~P(${C.B}) = ${show(pa)} × ${show(x1)} + ${show(r6(1 - pa))} × ${show(x2)} = ${show(r6(PB))}~`, `~P(${C.A} and ${C.B}) = ${show(r6(pa * x1))}~`, `~${show(r6(pa * x1))} ÷ ${show(r6(PB))} = ${AN.toFixed(5)}…~`, `**${V}**`] };
  });

  /* =================================== Register =================================== */
  const reg = (id, name, blurb, grades) => { window.IGPRAC[id] = { cat: "stats", name, blurb, grades }; };
  // Maths Genie: averages from tables 4-5, stem and leaf 4, comparing distributions 5, grouped mean 5-6,
  // cumulative frequency 6-7, box plots 6-7, histograms 7-8, tree diagrams 5-7, conditional probability 8-9.
  reg("averages", "Averages and range", "Mean, median, mode and range, from lists, tables and stem and leaf diagrams", { 5: [ST[5][0], ST[5][1], ST[5][2], AV.stem], 6: [ST[6][1], ST[6][2], AV.compare], 7: [ST[7][2], AV.compare], 9: [ST[9][2]] });
  reg("grouped", "Grouped data", "Modal class, the class containing the median, and estimating the mean", { 5: [GD.classes], 6: [ST[6][0], GD.classes], 8: [ST[8][1]], 9: [ST[9][0]] });
  reg("cumfreq", "Cumulative frequency", "Cumulative frequency tables and graphs: medians, quartiles and estimates", { 6: [CF.table], 7: [CF.read, CF.table], 8: [CF.read, CF.percent] });
  reg("boxplots", "Box plots", "Reading, drawing and comparing box plots, and quartiles from lists", { 6: [BP.read, BP.draw], 7: [BP.compare, BP.read], 8: [ST[8][2], BP.compare] });
  reg("histograms", "Histograms", "Frequency density, missing frequencies and estimates from histograms", { 7: [ST[7][0], ST[7][1]], 8: [ST[8][0], ST[8][1]], 9: [ST[9][1]] });
  reg("trees", "Tree diagrams", "Independent and dependent events, with and without replacement", { 5: [PB[5][2], TD.complete], 6: [PB[6][0], PB[6][2], TD.complete], 7: [PB[7][0], PB[7][1], TD.dependent], 8: [PB[8][1], TD.dependent], 9: [PB[9][0], PB[9][1]] });
  reg("conditional", "Conditional probability", "Two-way tables, Venn diagrams and trees: probability given that something happened", { 7: [CP.twoWay], 8: [PB[8][0], PB[8][2], CP.twoWay], 9: [PB[9][2], CP.given] });
  reg("probability", "Probability", "Probability tables, relative frequency, expected outcomes and Venn diagrams", { 5: [PB[5][0], PB[5][1], PB[6][1]], 6: [PB[6][1], PB[7][2], PB[5][0]] });
  delete window.IGPRAC.statistics;
})();
