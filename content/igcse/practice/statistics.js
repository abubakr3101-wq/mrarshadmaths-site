// IGCSE grade practice: Statistics. Original questions in the style of Edexcel 4MA1 Higher.
// Format: see content/igcse/practice.js. Histograms are drawn as inline SVG on a light grid.
(() => {
  const { ri, pick, show } = window.PR;
  const tryQ = f => { for (let i = 0; i < 500; i++) { const q = f(); if (q) return q; } };
  const r6 = v => Math.round(v * 1e6) / 1e6;
  const sum = a => a.reduce((x, y) => x + y, 0);
  const num = (v, extra = {}) => ({ kind: "num", ans: r6(v), t: String(r6(v)), show: show(r6(v)), ...extra });
  const num1 = (v, extra = {}) => { const A = Math.round(v * 10) / 10; return { kind: "num", ans: A, t: String(A), show: show(A), ...extra }; };
  // Table with a header column.
  const table = (rows) => `<div class="igx-tablewrap"><table class="igx-table">${rows.map(r => `<tr><th>${r[0]}</th>${r.slice(1).map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</table></div>`;
  // Vertical table: header row then data rows.
  const vtable = (head, rows) => `<div class="igx-tablewrap"><table class="igx-table"><tr>${head.map(h => `<th>${h}</th>`).join("")}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</table></div>`;
  const cls = (a, b, v = "t") => `${a} < ${v} ≤ ${b}`;
  // Histogram. classes: [[a, b], ...], fd: frequency densities. o.scale false hides the y numbers. o.xlab, o.ylab.
  function hist(classes, fd, o = {}) {
    const W = 340, H = 250, L = 52, R = 14, T = 14, Bm = 42;
    const x0 = classes[0][0], x1 = classes[classes.length - 1][1], ymax = o.ymax || Math.max(...fd) * 1.15;
    const step = o.step || niceStep(ymax), top = Math.ceil(ymax / step) * step;
    const X = v => L + (v - x0) / (x1 - x0) * (W - L - R), Y = v => H - Bm - v / top * (H - T - Bm);
    let s = "";
    // Grid: small squares.
    const gx = x1 - x0 > 40 ? 2.5 : 1, major = gx === 1 ? 5 : 10, gy = step / 5;
    for (let v = x0; v <= x1 + 1e-9; v += gx) s += `<line x1="${X(v).toFixed(1)}" y1="${Y(0)}" x2="${X(v).toFixed(1)}" y2="${Y(top).toFixed(1)}" stroke="#bcd7f0" stroke-width="${Math.abs((v - x0) % major) < 1e-6 ? 1 : 0.5}"/>`;
    for (let v = 0; v <= top + 1e-9; v += gy) s += `<line x1="${X(x0)}" y1="${Y(v).toFixed(1)}" x2="${X(x1)}" y2="${Y(v).toFixed(1)}" stroke="#bcd7f0" stroke-width="${Math.abs((v / gy) % 5) < 1e-6 ? 1 : 0.5}"/>`;
    classes.forEach(([a, b], i) => { if (fd[i] != null) s += `<rect x="${X(a).toFixed(1)}" y="${Y(fd[i]).toFixed(1)}" width="${(X(b) - X(a)).toFixed(1)}" height="${(Y(0) - Y(fd[i])).toFixed(1)}" fill="none" stroke="currentColor" stroke-width="2"/>`; });
    s += `<line x1="${X(x0)}" y1="${Y(0)}" x2="${X(x1)}" y2="${Y(0)}" stroke="currentColor" stroke-width="2"/><line x1="${X(x0)}" y1="${Y(0)}" x2="${X(x0)}" y2="${Y(top)}" stroke="currentColor" stroke-width="2"/>`;
    const ticks = o.xticks || [...new Set(classes.flat())];
    ticks.forEach(v => s += `<text x="${X(v).toFixed(1)}" y="${Y(0) + 17}" font-size="12" text-anchor="middle">${v}</text>`);
    if (o.scale !== false) for (let v = 0; v <= top + 1e-9; v += step) s += `<text x="${X(x0) - 6}" y="${(Y(v) + 4).toFixed(1)}" font-size="12" text-anchor="end">${show(r6(v))}</text>`;
    s += `<text x="${(X(x0) + X(x1)) / 2}" y="${H - 6}" font-size="13" text-anchor="middle">${o.xlab || "Time (t minutes)"}</text>`;
    s += `<text x="14" y="${(Y(0) + Y(top)) / 2}" font-size="13" text-anchor="middle" transform="rotate(-90 14 ${(Y(0) + Y(top)) / 2})">Frequency density</text>`;
    return `<svg class="dg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Histogram" style="max-width:${W}px">${s}</svg>`;
  }
  function niceStep(m) { const c = [0.1, 0.2, 0.4, 0.5, 1, 2, 4, 5, 10, 20]; return c.find(v => m / v <= 6) || 20; }
  // Random class boundaries with mixed widths (all multiples of 5).
  function makeClasses() {
    const widths = []; let n = ri(4, 5);
    while (widths.length < n) widths.push(pick([5, 10, 10, 20, 15]));
    const start = pick([0, 10, 20]); let a = start; return widths.map(w => { const c = [a, a + w]; a += w; return c; });
  }

  const G = {};

  /* ---------- Grade 5 ---------- */
  G[5] = [
    // Mean from a frequency table.
    () => tryQ(() => {
      const xs = [0, 1, 2, 3, 4, 5].slice(0, ri(5, 6)), fs = xs.map(() => ri(1, 12)), N = sum(fs), fx = sum(xs.map((x, i) => x * fs[i])), m = fx / N;
      const exact = Math.abs(m * 100 - Math.round(m * 100)) < 1e-9;
      const ctx = pick([["Number of goals", "matches"], ["Number of pets", "students"], ["Number of siblings", "students"]]);
      return {
        q: `The table shows information about the ${ctx[0].toLowerCase()} for some ${ctx[1]}.`,
        svg: vtable([ctx[0], "Frequency"], xs.map((x, i) => [x, fs[i]])),
        parts: [{ label: "", q: `Work out the mean ${ctx[0].toLowerCase()}.${exact ? "" : " Give your answer correct to 1 decimal place."}`, steps: [{ ask: "", ...(exact ? num(m) : { ...num1(m), dp: 1, t: (Math.round(m * 10) / 10).toFixed(1), show: (Math.round(m * 10) / 10).toFixed(1) }),
          marks: [["M1", `for finding Σfx = ${fx}`], ["M1", `for ${fx} ÷ ${N}`], ["A1", `for ${exact ? show(r6(m)) : (Math.round(m * 10) / 10).toFixed(1)}`]],
          hint: "Multiply each value by its frequency and add. Then divide by the total frequency." }] }],
        w: [`~Σfx = ${xs.map((x, i) => `${x} × ${fs[i]}`).join(" + ")} = ${fx}~`, `~Σf = ${N}~`, `~${fx} ÷ ${N} = ${show(m, 4)}${exact ? "" : "…"}~`, `**${exact ? show(r6(m)) : (Math.round(m * 10) / 10).toFixed(1)}**`]
      };
    }),
    // Missing value from a mean.
    () => tryQ(() => {
      const n = ri(5, 7), vals = Array.from({ length: n - 1 }, () => ri(2, 30)), x = ri(2, 30), m = (sum(vals) + x) / n;
      if (!Number.isInteger(m * 2)) return null;
      return {
        q: `Here are ${n} numbers: ~${vals.join(", ")}, x~. The mean of the ${n} numbers is ${show(m)}.`,
        parts: [{ label: "", q: "Work out the value of x.", steps: [{ ask: "", ...num(x), show: `x = ${x}`,
          marks: [["M1", `for ${n} × ${show(m)} = ${show(n * m)}`], ["A1", `for ${x}`]], hint: "Find the total of all the numbers first." }] }],
        w: [`Total = ~${n} × ${show(m)} = ${show(n * m)}~`, `~x = ${show(n * m)} − ${sum(vals)} = ${x}~`, `**x = ${x}**`]
      };
    }),
    // Range and median from a list.
    () => tryQ(() => {
      const n = pick([7, 8, 9, 10]), v = Array.from({ length: n }, () => ri(10, 60)), s = [...v].sort((a, b) => a - b);
      const med = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
      return {
        q: `Here are the ages, in years, of ${n} people: ~${v.join(", ")}~`,
        parts: [
          { label: "(a)", q: "Find the median age.", steps: [{ ask: "", ...num(med), unit: "years", marks: [["M1", "for putting the ages in order"], ["A1", `for ${show(med)}`]], hint: "Put the ages in order first." }] },
          { label: "(b)", q: "Work out the range of the ages.", steps: [{ ask: "", ...num(s[n - 1] - s[0]), unit: "years", marks: [["B1", `for ${s[n - 1] - s[0]}`]], hint: "Range = largest − smallest." }] }
        ],
        w: [`In order: ~${s.join(", ")}~`, `(a) **${show(med)} years**`, `(b) ~${s[n - 1]} − ${s[0]} = ${s[n - 1] - s[0]}~`, `**${s[n - 1] - s[0]} years**`]
      };
    })
  ];

  /* ---------- Grade 6 ---------- */
  G[6] = [
    // Estimate of the mean from grouped data.
    () => tryQ(() => {
      const w = pick([10, 20]), start = pick([0, 10, 20]), k = ri(4, 5), C = Array.from({ length: k }, (_, i) => [start + i * w, start + (i + 1) * w]);
      const fs = C.map(() => ri(2, 18)), N = sum(fs), mids = C.map(([a, b]) => (a + b) / 2), fx = sum(mids.map((m, i) => m * fs[i])), m = fx / N, A = Math.round(m * 10) / 10;
      if (Math.abs((m * 10) % 1 - 0.5) < 0.02) return null;
      return {
        q: `The table shows information about the times, t minutes, that ${N} people took to travel to work.`,
        svg: vtable(["Time (t minutes)", "Frequency"], C.map(([a, b], i) => [cls(a, b), fs[i]])),
        parts: [{ label: "", q: "Work out an estimate for the mean time. Give your answer correct to 1 decimal place.", steps: [{ ask: "", kind: "num", dp: 1, ans: A, t: A.toFixed(1), show: A.toFixed(1), unit: "minutes",
          marks: [["M1", "for using the midpoints"], ["M1", `for Σfx ÷ ${N} with Σfx = ${fx}`], ["A1", `for ${A.toFixed(1)}`]],
          hint: "Use the midpoint of each class as the time for everyone in that class." }] }],
        w: [`Midpoints: ~${mids.join(", ")}~`, `~Σfx = ${mids.map((m, i) => `${m} × ${fs[i]}`).join(" + ")} = ${fx}~`, `~${fx} ÷ ${N} = ${show(m, 4)}…~`, `**${A.toFixed(1)} minutes**`]
      };
    }),
    // Combined mean.
    () => tryQ(() => {
      const n1 = ri(8, 30), n2 = ri(8, 30), m1 = ri(40, 80), m2 = ri(40, 80), m = (n1 * m1 + n2 * m2) / (n1 + n2);
      if (!Number.isInteger(m * 10)) return null;
      return {
        q: `${n1} boys took a test. Their mean score was ${m1}. ${n2} girls took the same test. Their mean score was ${m2}.`,
        parts: [{ label: "", q: `Work out the mean score of all ${n1 + n2} students.`, steps: [{ ask: "", ...num(m),
          marks: [["M1", `for ${n1} × ${m1} = ${n1 * m1} or ${n2} × ${m2} = ${n2 * m2}`], ["M1", `for (${n1 * m1} + ${n2 * m2}) ÷ ${n1 + n2}`], ["A1", `for ${show(m)}`]],
          hint: "Find the total score of each group first." }] }],
        w: [`Boys' total: ~${n1} × ${m1} = ${n1 * m1}~. Girls' total: ~${n2} × ${m2} = ${n2 * m2}~`, `~(${n1 * m1} + ${n2 * m2}) ÷ ${n1 + n2} = ${show(m)}~`, `**${show(m)}**`]
      };
    }),
    // Median from a frequency table.
    () => tryQ(() => {
      const xs = [1, 2, 3, 4, 5, 6], fs = xs.map(() => ri(1, 10)), N = sum(fs);
      if (N % 2 === 0) return null;
      let c = 0, med; for (let i = 0; i < xs.length; i++) { c += fs[i]; if (c >= (N + 1) / 2) { med = xs[i]; break; } }
      return {
        q: `The table shows the number of people living in each house in a street.`,
        svg: vtable(["Number of people", "Frequency"], xs.map((x, i) => [x, fs[i]])),
        parts: [{ label: "", q: "Find the median number of people.", steps: [{ ask: "", ...num(med), marks: [["M1", `for the ${(N + 1) / 2}th value`], ["A1", `for ${med}`]], hint: `There are ${N} houses. Find the position of the middle one.` }] }],
        w: [`~Σf = ${N}~, so the median is the ~${(N + 1) / 2}~th value`, `Running totals: ~${fs.map((_, i) => sum(fs.slice(0, i + 1))).join(", ")}~`, `**${med}**`]
      };
    })
  ];

  /* ---------- Grade 7 ---------- */
  G[7] = [
    // Frequency density from a table, then a missing frequency from the histogram.
    () => tryQ(() => {
      const C = makeClasses(), fd = C.map(() => pick([0.4, 0.6, 0.8, 1, 1.2, 1.4, 1.6, 2, 2.4, 3])), fs = C.map(([a, b], i) => r6((b - a) * fd[i]));
      if (fs.some(f => !Number.isInteger(f))) return null;
      const i = ri(0, C.length - 1), j = (i + ri(1, C.length - 1)) % C.length;
      const shown = fd.map((v, k) => k === i ? null : v);
      return {
        q: `The table and the histogram show information about the times, t minutes, that some people spent in a shop. The bar for ${cls(...C[i])} has not been drawn.`,
        svg: vtable(["Time (t minutes)", "Frequency"], C.map(([a, b], k) => [cls(a, b), k === j ? "" : fs[k]])) + hist(C, shown),
        parts: [
          { label: "(a)", q: `Work out the frequency density for the class ${cls(...C[i])}.`, steps: [{ ask: "", ...num(fd[i]), marks: [["M1", `for ${fs[i]} ÷ ${C[i][1] - C[i][0]}`], ["A1", `for ${show(fd[i])}`]], hint: "Frequency density = frequency ÷ class width." }] },
          { label: "(b)", q: `Use the histogram to find the missing frequency for ${cls(...C[j])}.`, steps: [{ ask: "", ...num(fs[j]), marks: [["M1", `for ${show(fd[j])} × ${C[j][1] - C[j][0]}`], ["A1", `for ${fs[j]}`]], hint: "Frequency = frequency density × class width." }] }
        ],
        w: [`(a) ~${fs[i]} ÷ ${C[i][1] - C[i][0]} = ${show(fd[i])}~`, `**${show(fd[i])}**`, `(b) ~${show(fd[j])} × ${C[j][1] - C[j][0]} = ${fs[j]}~`, `**${fs[j]}**`]
      };
    }),
    // Total from a histogram.
    () => tryQ(() => {
      const C = makeClasses(), fd = C.map(() => pick([0.4, 0.8, 1, 1.2, 1.6, 2, 2.4, 3, 3.2])), fs = C.map(([a, b], i) => r6((b - a) * fd[i]));
      if (fs.some(f => !Number.isInteger(f))) return null;
      const N = sum(fs), k = ri(1, C.length - 1), more = sum(fs.slice(k));
      return {
        q: `The histogram shows information about the times, t minutes, that some students took to finish a puzzle.`,
        svg: hist(C, fd),
        parts: [
          { label: "(a)", q: "Work out the number of students.", steps: [{ ask: "", ...num(N), marks: [["M1", "for frequency = frequency density × class width for at least 2 classes"], ["A1", `for ${N}`]], hint: "Find the frequency of each bar, then add." }] },
          { label: "(b)", q: `Work out the number of students who took more than ${C[k][0]} minutes.`, steps: [{ ask: "", ...num(more), marks: [["M1", `for ${fs.slice(k).join(" + ")}`], ["A1", `for ${more}`]], hint: `Add the frequencies of the bars to the right of ${C[k][0]}.` }] }
        ],
        w: [`Frequencies: ~${C.map(([a, b], i) => `${show(fd[i])} × ${b - a} = ${fs[i]}`).join(", ")}~`, `(a) **${N}**`, `(b) ~${fs.slice(k).join(" + ")} = ${more}~`, `**${more}**`]
      };
    }),
    // A new value changes the mean.
    () => tryQ(() => {
      const n = ri(5, 12), m = ri(10, 40), m2 = m + pick([-2, -1, 1, 2, 3]), x = (n + 1) * m2 - n * m;
      if (x <= 0) return null;
      return {
        q: `The mean weight of ${n} parcels is ${m} kg. Another parcel is added. The mean weight of the ${n + 1} parcels is ${m2} kg.`,
        parts: [{ label: "", q: "Work out the weight of the extra parcel.", steps: [{ ask: "", ...num(x), unit: "kg",
          marks: [["M1", `for ${n} × ${m} = ${n * m} or ${n + 1} × ${m2} = ${(n + 1) * m2}`], ["A1", `for ${x}`]], hint: "Work out the total weight before and after." }] }],
        w: [`Before: ~${n} × ${m} = ${n * m}~. After: ~${n + 1} × ${m2} = ${(n + 1) * m2}~`, `~${(n + 1) * m2} − ${n * m} = ${x}~`, `**${x} kg**`]
      };
    })
  ];

  /* ---------- Grade 8 ---------- */
  G[8] = [
    // Histogram with no scale: one frequency given.
    () => tryQ(() => {
      const C = makeClasses(), fd = C.map(() => pick([0.4, 0.8, 1, 1.2, 1.6, 2, 2.4, 3, 3.2])), fs = C.map(([a, b], i) => r6((b - a) * fd[i]));
      if (fs.some(f => !Number.isInteger(f))) return null;
      const i = ri(0, C.length - 1), N = sum(fs);
      return {
        q: `The histogram shows information about the times, t minutes, that some people waited at a doctor's surgery. ${fs[i]} people waited for ${cls(...C[i])}.`,
        svg: hist(C, fd, { scale: false }),
        parts: [{ label: "", q: "Work out the total number of people.", steps: [{ ask: "", ...num(N),
          marks: [["M1", `for frequency density ${show(fd[i])} for ${cls(...C[i])}, or using area: ${fs[i]} people for its area`], ["M1", "for the frequency of at least 2 other classes"], ["A1", `for ${N}`]],
          hint: "Use the bar you know to work out what each small square is worth." }] }],
        w: [`${cls(...C[i])}: width ${C[i][1] - C[i][0]}, so frequency density = ~${fs[i]} ÷ ${C[i][1] - C[i][0]} = ${show(fd[i])}~`, `Frequencies: ~${fs.join(" + ")} = ${N}~`, `**${N}**`]
      };
    }),
    // Estimate within part of a class.
    () => tryQ(() => {
      const C = makeClasses(), fd = C.map(() => pick([0.4, 0.8, 1, 1.2, 1.6, 2, 2.4, 3, 3.2])), fs = C.map(([a, b], i) => r6((b - a) * fd[i]));
      if (fs.some(f => !Number.isInteger(f))) return null;
      const ok = C.map((c, i) => i).filter(i => C[i][1] - C[i][0] >= 10 && i > 0); if (!ok.length) return null; const k = pick(ok);
      const [a, b] = C[k], cut = a + 5 * ri(1, (b - a) / 5 - 1);
      if (cut <= a || cut >= b) return null;
      const part = r6(fd[k] * (b - cut)), rest = sum(fs.slice(k + 1)), est = r6(part + rest);
      if (!Number.isInteger(part)) return null;
      return {
        q: `The histogram shows information about the times, t minutes, that some people spent exercising one day.`,
        svg: hist(C, fd),
        parts: [{ label: "", q: `Work out an estimate for the number of people who spent more than ${cut} minutes exercising.`, steps: [{ ask: "", ...num(est),
          marks: [["M1", `for ${show(fd[k])} × ${b - cut} = ${part}`], ["M1", `for ${part}${rest ? ` + ${rest}` : ""}`], ["A1", `for ${est}`]],
          hint: `Only part of the ${cls(a, b)} bar is more than ${cut}.` }] }],
        w: [`From ${cut} to ${b}: ~${show(fd[k])} × ${b - cut} = ${part}~`, rest ? `Later bars: ~${fs.slice(k + 1).join(" + ")} = ${rest}~` : "There are no later bars", `**${est}**`]
      };
    }),
    // Interquartile range from a list.
    () => tryQ(() => {
      const n = pick([11, 15, 19]), v = Array.from({ length: n }, () => ri(10, 70)), s = [...v].sort((a, b) => a - b);
      const lq = s[(n + 1) / 4 - 1], uq = s[3 * (n + 1) / 4 - 1];
      return {
        q: `Here are the marks of ${n} students in a test: ~${v.join(", ")}~`,
        parts: [{ label: "", q: "Work out the interquartile range.", steps: [{ ask: "", ...num(uq - lq),
          marks: [["M1", "for putting the marks in order"], ["M1", `for the lower quartile ${lq} or the upper quartile ${uq}`], ["A1", `for ${uq - lq}`]],
          hint: `With ${n} values, the quartiles are the ${(n + 1) / 4}th and ${3 * (n + 1) / 4}th values.` }] }],
        w: [`In order: ~${s.join(", ")}~`, `Lower quartile = ${(n + 1) / 4}th value = ${lq}. Upper quartile = ${3 * (n + 1) / 4}th value = ${uq}`, `~${uq} − ${lq} = ${uq - lq}~`, `**${uq - lq}**`]
      };
    })
  ];

  /* ---------- Grade 9 ---------- */
  G[9] = [
    // Unknown frequency from the estimated mean.
    () => tryQ(() => {
      const w = 10, start = pick([0, 10, 20]), C = Array.from({ length: 4 }, (_, i) => [start + i * w, start + (i + 1) * w]), mids = C.map(([a, b]) => (a + b) / 2);
      const fs = C.map(() => ri(3, 15)), j = ri(0, 3), x = fs[j], N = sum(fs), fx = sum(mids.map((m, i) => m * fs[i])), m = fx / N;
      if (!Number.isInteger(m * 10)) return null;
      // x must be unique: (fx_other + mid_j x) / (N_other + x) = m.
      const fo = fx - mids[j] * x, No = N - x; if (Math.abs(mids[j] - m) < 1e-9) return null;
      return {
        q: `The table shows information about the times, t minutes, that some people spent queueing. An estimate for the mean time is ${show(m)} minutes.`,
        svg: vtable(["Time (t minutes)", "Frequency"], C.map(([a, b], i) => [cls(a, b), i === j ? "x" : fs[i]])),
        parts: [{ label: "", q: "Work out the value of x.", steps: [{ ask: "", ...num(x), show: `x = ${x}`,
          marks: [["M1", `for ${fo} + ${mids[j]}x`], ["M1", `for (${fo} + ${mids[j]}x) ÷ (${No} + x) = ${show(m)}`], ["A1", `for x = ${x}`]] }] }],
        w: [`Midpoints: ~${mids.join(", ")}~`, `~(${fo} + ${mids[j]}x) ÷ (${No} + x) = ${show(m)}~`, `~${fo} + ${mids[j]}x = ${show(r6(m * No))} + ${show(m)}x~`, `**x = ${x}**`]
      };
    }),
    // Estimate of the median from a histogram.
    () => tryQ(() => {
      const C = makeClasses(), fd = C.map(() => pick([0.4, 0.8, 1, 1.2, 1.6, 2, 2.4, 3, 3.2])), fs = C.map(([a, b], i) => r6((b - a) * fd[i]));
      if (fs.some(f => !Number.isInteger(f))) return null;
      const N = sum(fs); if (N % 2) return null;
      const half = N / 2; let c = 0, k = 0; while (c + fs[k] < half) c += fs[k++];
      const med = r6(C[k][0] + (half - c) / fd[k]), A = Math.round(med * 10) / 10;
      return {
        q: `The histogram shows information about the times, t minutes, that some customers spent in a café.`,
        svg: hist(C, fd),
        parts: [{ label: "", q: "Work out an estimate for the median time. Give your answer correct to 1 decimal place.", steps: [{ ask: "", kind: "num", ans: A, dp: 1, t: A.toFixed(1), show: A.toFixed(1), unit: "minutes",
          marks: [["M1", `for the total frequency ${N}`], ["M1", `for the ${half}th value in the class ${cls(...C[k])}`], ["A1", `for ${A.toFixed(1)}`]] }] }],
        w: [`Frequencies: ~${fs.join(", ")}~, total ~${N}~`, `The median is the ~${half}~th value. ${c} values come before the class ${cls(...C[k])}`, `~${C[k][0]} + (${half} − ${c}) ÷ ${show(fd[k])} = ${show(med)}~`, `**${A.toFixed(1)} minutes**`]
      };
    }),
    // A value removed: find it.
    () => tryQ(() => {
      const n = ri(8, 20), m = ri(20, 60) / 2, m2 = m + pick([-1.5, -1, -0.5, 0.5, 1, 1.5]), x = r6(n * m - (n - 1) * m2);
      if (x < 12 || x > 80 || !Number.isInteger(x)) return null;
      return {
        q: `The mean age of the ${n} members of a club is ${show(m)} years. One member leaves the club. The mean age of the other members is now ${show(m2)} years.`,
        parts: [{ label: "", q: "Work out the age of the member who left.", steps: [{ ask: "", ...num(x), unit: "years",
          marks: [["M1", `for ${n} × ${show(m)} = ${show(n * m)}`], ["M1", `for ${n - 1} × ${show(m2)} = ${show(r6((n - 1) * m2))}`], ["A1", `for ${x}`]] }] }],
        w: [`Total before: ~${n} × ${show(m)} = ${show(n * m)}~`, `Total after: ~${n - 1} × ${show(m2)} = ${show(r6((n - 1) * m2))}~`, `~${show(n * m)} − ${show(r6((n - 1) * m2))} = ${x}~`, `**${x} years**`]
      };
    })
  ];

  window.IGPRAC.statistics = { cat: "stats", name: "Statistics", blurb: "Averages, grouped data, quartiles and histograms", grades: G };
})();
