// IGCSE grade practice: Percentages, recurring decimals and bounds. Original questions in the style of Edexcel 4MA1 Higher.
// Format: see content/igcse/practice.js.
(() => {
  const { ri, pick, show, gcd, fr } = window.PR;
  const tryQ = f => { for (let i = 0; i < 500; i++) { const q = f(); if (q) return q; } };
  const X = window.IGX;
  const m2 = v => "£" + (Number.isInteger(v) ? String(v) : v.toFixed(2)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  const pence = v => "£" + v.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  const r2 = v => Math.round(v * 100) / 100;
  const typed = t => { const v = X.num(String(t || "").replace(/[£,%\s]/g, "")); return v ? v.v : null; };
  // Decimal places for 3 significant figures, and whether rounding there is safely away from a half.
  const sfDp = (v, sf = 3) => Math.max(0, sf - 1 - Math.floor(Math.log10(Math.abs(v))));
  const roundTo = (v, dp) => Math.round(v * 10 ** dp) / 10 ** dp;
  const safe = (v, dp) => { const f = Math.abs(v * 10 ** dp) % 1; return Math.abs(f - 0.5) > 0.02; };
  // Recurring decimals: a digit followed by U+0307 gets a dot over it.
  const dot = d => d + "̇";
  const recur = (pre, block) => `0.${pre}${block.length === 1 ? dot(block) : dot(block[0]) + block.slice(1, -1) + dot(block[block.length - 1])}`;
  const frac = (n, d) => { const g = gcd(n, d); return [n / g, d / g]; };
  const fracField = (n, d) => ({ kind: "frac", ans: [n, d], t: `${n}/${d}`, label: "Answer" });

  const G = {};

  /* ---------- Grade 5 ---------- */
  G[5] = [
    // Reverse percentage.
    () => tryQ(() => {
      const up = Math.random() < 0.4, r = up ? pick([5, 12, 15, 20, 35]) : pick([10, 15, 20, 25, 30, 35, 40]);
      const O = ri(20, 900) * pick([1, 0.5]), S = O * (up ? 1 + r / 100 : 1 - r / 100);
      if (Math.abs(S * 100 - Math.round(S * 100)) > 1e-6) return null;
      const mult = up ? 1 + r / 100 : 1 - r / 100;
      const ctx = up ? `The price of a bike increased by ${r}%. After the increase, the price was ${m2(S)}.` : `In a sale, all prices are reduced by ${r}%. The sale price of a coat is ${m2(S)}.`;
      const askQ = up ? "Work out the price of the bike before the increase." : "Work out the price of the coat before the sale.";
      return {
        q: ctx,
        parts: [{ label: "", q: askQ, steps: [{ ask: "", kind: "num", pre: "£", ans: O, show: m2(O),
          marks: [["M1", `for ${S.toFixed(2)} ÷ ${show(mult)} (or ${S.toFixed(2)} ÷ ${up ? 100 + r : 100 - r} × 100)`], ["A1", `for ${m2(O)}`]],
          hint: `The ${up ? "new" : "sale"} price is ${up ? 100 + r : 100 - r}% of the original price.` }] }],
        w: [`${S.toFixed(2)} is ${up ? 100 + r : 100 - r}% of the original price.`, `~${S.toFixed(2)} ÷ ${show(mult)} = ${O.toFixed(2)}~`, `**${m2(O)}**`]
      };
    }),
    // Compound interest or depreciation.
    () => tryQ(() => {
      const dep = Math.random() < 0.4, P = dep ? ri(8, 40) * 500 : ri(10, 80) * 100, r = dep ? pick([8, 10, 12, 15, 18]) : pick([1.5, 2, 2.5, 3, 3.5, 4, 4.5]), n = ri(3, 6);
      const mult = dep ? 1 - r / 100 : 1 + r / 100, V = P * mult ** n;
      if (!safe(V, 2)) return null;
      const ans = r2(V), interest = !dep && Math.random() < 0.5;
      const A = interest ? r2(V - P) : ans, NM = window.IGK.name();
      return {
        q: dep ? `${NM} buys a car for ${m2(P)}. The value of the car depreciates by ${r}% each year.` : `${NM} invests ${m2(P)} in a savings account for ${n} years. The account pays ${r}% per annum compound interest.`,
        parts: [{ label: "", q: dep ? `Work out the value of the car after ${n} years. Give your answer correct to the nearest penny.` : interest ? `Work out the total interest ${NM} earns in the ${n} years. Give your answer correct to the nearest penny.` : `Work out the value of the investment at the end of ${n} years. Give your answer correct to the nearest penny.`,
          steps: [{ ask: "", kind: "num", pre: "£", dp: 2, ans: A, show: pence(A), t: A.toFixed(2),
            marks: [["M1", `for using the multiplier ${show(mult)}`], ["M1", `for ${P} × ${show(mult)}^${n}${interest ? ` − ${P}` : ""}`], ["A1", `for ${pence(A)}`]],
            hint: `Each year the value is multiplied by ${show(mult)}. Do this ${n} times.`,
            award: t => { const v = typed(t[0]); return v != null && interest && Math.abs(v - ans) < 0.01 ? 2 : 0; } }] }],
        w: [`Multiplier: ~${dep ? "1 − " : "1 + "}${show(r / 100)} = ${show(mult)}~`, `~${P} × ${show(mult)}^{${n}} = ${V.toFixed(4)}…~`, interest ? `Interest = ${ans.toFixed(2)} − ${P} = **${pence(A)}**` : `**${pence(A)}**`]
      };
    }),
    // Percentage profit.
    () => tryQ(() => {
      const n = pick([20, 24, 30, 40, 50]), cost = ri(30, 120) * 5, m = ri(Math.floor(n * 0.5), n - 4), p1 = ri(3, 12) * 2.5, p2 = p1 * 0.6;
      const inc = m * p1 + (n - m) * p2, pct = (inc - cost) / cost * 100;
      if (pct < 5 || pct > 90 || !safe(pct, 1)) return null;
      const A = roundTo(pct, 1), who = window.IGK.name(), item = pick(["T-shirts", "mugs", "phone cases", "scarves", "plant pots"]);
      return {
        q: `${who} buys ${n} ${item} for a total of ${m2(cost)}. ${who} sells ${m} of the ${item} for ${m2(p1)} each, and sells the rest at a reduced price of ${m2(p2)} each.`,
        parts: [{ label: "", q: `Work out ${who}'s percentage profit. Give your answer correct to 1 decimal place.`, steps: [{ ask: "", kind: "num", dp: 1, ans: A, t: A.toFixed(1), unit: "%", show: `${A.toFixed(1)}%`,
          marks: [["M1", `for the total money from sales: ${m} × ${p1.toFixed(2)} + ${n - m} × ${p2.toFixed(2)} (= ${inc.toFixed(2)})`], ["M1", `for (${inc.toFixed(2)} − ${cost}) ÷ ${cost} × 100`], ["A1", `for ${A.toFixed(1)}%`]],
          hint: "Find the total money from sales first. Profit as a percentage is profit ÷ cost × 100.",
          award: t => { const v = typed(t[0]); return v != null && Math.abs(v - inc / cost * 100) < 0.06 ? 1 : 0; } }] }],
        w: [`Sales: ~${m} × ${p1.toFixed(2)} + ${n - m} × ${p2.toFixed(2)} = ${inc.toFixed(2)}~`, `Profit: ~${inc.toFixed(2)} − ${cost} = ${(inc - cost).toFixed(2)}~`, `~${(inc - cost).toFixed(2)} ÷ ${cost} × 100 = ${pct.toFixed(3)}…~`, `**${A.toFixed(1)}%**`]
      };
    })
  ];

  /* ---------- Grade 6 ---------- */
  G[6] = [
    // Pure recurring decimal to a fraction.
    () => tryQ(() => {
      const L = pick([2, 2, 3]), N = L === 2 ? ri(1, 98) : ri(1, 998), block = String(N).padStart(L, "0");
      if (new Set(block).size === 1 || (L === 2 && block[0] === block[1])) return null;
      const D = L === 2 ? 99 : 999, [n, d] = frac(N, D);
      if (d === D && Math.random() < 0.6) return null;   // prefer ones that simplify
      const dec = recur("", block);
      return {
        parts: [{ label: "", q: `Write  ~${dec}~  as a fraction in its simplest form.`, steps: [{ ask: "", ...fracField(n, d), show: fr(n, d),
          marks: [["M1", `for a correct method, e.g. x = ${dec}, ${10 ** L}x = ${block}.${block}…, then ${10 ** L}x − x = ${N}`], ["A1", `for ${n}/${d}`]],
          hint: `Let x = ${dec}. Multiply by ${10 ** L} and subtract to get rid of the recurring part.` }] }],
        w: [`~x = 0.${block}${block}${block}…~`, `~${10 ** L}x = ${N}.${block}${block}…~`, `Subtract: ~${D}x = ${N}~`, `~x = {${N}/${D}} = ${fr(n, d)}~`, `**${fr(n, d)}**`]
      };
    }),
    // Increase then decrease: overall percentage change.
    () => tryQ(() => {
      const a = pick([10, 15, 20, 25, 30, 40]), b = pick([10, 15, 20, 25, 30, 40]);
      const f = (1 + a / 100) * (1 - b / 100), ch = Math.round((f - 1) * 10000) / 100;
      if (Math.abs(ch) < 0.5 || a === b && Math.random() < 0.5) return null;
      const dir = ch > 0 ? "increase" : "decrease";
      return {
        q: `The price of a games console was increased by ${a}%. A month later, the new price was decreased by ${b}%.`,
        parts: [{ label: "", q: "Work out the overall percentage change in the price. State whether it is an increase or a decrease.", steps: [{ ask: "",
          fields: [{ label: "Percentage change", kind: "num", ans: Math.abs(ch), unit: "%" }, { label: "Increase or decrease?", kind: "word", ans: [dir, dir + "d"], t: dir }], show: `${show(Math.abs(ch))}% ${dir}`,
          marks: [["M1", `for ${show(1 + a / 100)} × ${show(1 - b / 100)} (= ${show(f)}), or using a starting price such as £100`], ["A1", `for ${show(Math.abs(ch))}% ${dir}`]],
          hint: "Try a starting price of £100 and work out the final price.",
          award: t => { const v = typed(t[0]); return v != null && Math.abs(v - Math.abs(ch)) < 1e-6 ? 1 : 0; } }] }],
        w: [`~${show(1 + a / 100)} × ${show(1 - b / 100)} = ${show(f)}~`, `The final price is ${show(f * 100)}% of the original.`, `**${show(Math.abs(ch))}% ${dir}**`]
      };
    }),
    // Depreciation: least number of whole years.
    () => tryQ(() => {
      const P = ri(12, 40) * 1000, r = pick([10, 12, 15, 18, 20]), frac2 = pick([0.5, 0.4, 0.3]), T = P * frac2;
      const mult = 1 - r / 100; let n = 0, v = P;
      while (v >= T) { v *= mult; n++; }
      const prev = P * mult ** (n - 1);
      if (Math.abs(v - T) < 50 || Math.abs(prev - T) < 50 || n < 3) return null;
      return {
        q: `A machine cost £${P.toLocaleString("en-GB")} when new. Its value depreciates by ${r}% each year.`,
        parts: [{ label: "", q: `Work out the least number of whole years it will take for the value of the machine to be less than £${T.toLocaleString("en-GB")}.`, steps: [{ ask: "", kind: "num", ans: n, unit: "years", show: `${n} years`,
          marks: [["M1", `for using the multiplier ${show(mult)}`], ["M1", `for ${P} × ${show(mult)}^${n - 1} (= ${prev.toFixed(2)}) and ${P} × ${show(mult)}^${n} (= ${v.toFixed(2)})`], ["A1", `for ${n}`]],
          hint: `Multiply by ${show(mult)} again and again until the value is below £${T}.` }] }],
        w: [`After ${n - 1} years: ~${P} × ${show(mult)}^{${n - 1}} = ${prev.toFixed(2)}~, still at least ${T}.`, `After ${n} years: ~${P} × ${show(mult)}^{${n}} = ${v.toFixed(2)}~, less than ${T}.`, `**${n} years**`]
      };
    })
  ];

  /* ---------- Grade 7 ---------- */
  G[7] = [
    // Recurring decimal with a non-recurring part.
    () => tryQ(() => {
      const L = pick([1, 2]), pre = String(ri(1, 9)), N = L === 1 ? ri(1, 9) : ri(10, 98), block = String(N).padStart(L, "0");
      if (L === 2 && block[0] === block[1]) return null;
      if (L === 1 && block === pre) return null;
      const whole = +(pre + block), D = L === 1 ? 90 : 990, top = whole - +pre, [n, d] = frac(top, D);
      const dec = recur(pre, block);
      return {
        parts: [{ label: "", q: `Write  ~${dec}~  as a fraction in its simplest form.`, steps: [{ ask: "", ...fracField(n, d), show: fr(n, d),
          marks: [["M1", `for two recurring decimals that subtract to remove the recurring part, e.g. ${10 ** (L + 1)}x = ${whole}.${block}… and 10x = ${pre}.${block}…`], ["A1", `for ${n}/${d}`]],
          hint: `Let x = ${dec}. Find 10x and ${10 ** (L + 1)}x. Their recurring parts are the same.` }] }],
        w: [`~x = 0.${pre}${block}${block}…~`, `~${10 ** (L + 1)}x = ${whole}.${block}${block}…~ and ~10x = ${pre}.${block}${block}…~`, `Subtract: ~${D}x = ${top}~`, `~x = {${top}/${D}} = ${fr(n, d)}~`, `**${fr(n, d)}**`]
      };
    }),
    // Bounds: area or perimeter of a rectangle.
    () => tryQ(() => {
      const unit = pick([[1, "nearest centimetre"], [0.1, "1 decimal place"], [5, "nearest 5 cm"]]), u = unit[0];
      const L = u === 0.1 ? ri(52, 189) / 10 : u === 1 ? ri(8, 40) : ri(4, 20) * 5, Wd = u === 0.1 ? ri(21, 99) / 10 : u === 1 ? ri(4, L - 2) : ri(2, L / 5 - 1) * 5;
      if (Wd >= L) return null;
      const upper = Math.random() < 0.6, area = Math.random() < 0.6, h = u / 2;
      const a = upper ? L + h : L - h, b = upper ? Wd + h : Wd - h, v = area ? a * b : 2 * (a + b), A = Math.round(v * 10000) / 10000;
      const what = `${upper ? "upper" : "lower"} bound for the ${area ? "area" : "perimeter"} of the rectangle`;
      return {
        q: `A rectangle has length ${show(L)} cm and width ${show(Wd)} cm. Both measurements are correct to ${u === 0.1 ? "" : "the "}${unit[1]}.`,
        parts: [{ label: "", q: `Work out the ${what}.`, steps: [{ ask: "", kind: "num", ans: A, unit: area ? "cm²" : "cm", show: `${show(A)} ${area ? "cm²" : "cm"}`,
          marks: [["B1", `for ${show(a)} or ${show(b)}`], ["M1", area ? `for ${show(a)} × ${show(b)}` : `for 2 × (${show(a)} + ${show(b)})`], ["A1", `for ${show(A)}`]],
          hint: `Each measurement could be up to ${show(h)} cm more or less. Use the ${upper ? "largest" : "smallest"} possible length and width.` }] }],
        w: [`${upper ? "Upper" : "Lower"} bounds: length ${show(a)} cm, width ${show(b)} cm.`, area ? `~${show(a)} × ${show(b)} = ${show(A)}~` : `~2 × (${show(a)} + ${show(b)}) = ${show(A)}~`, `**${show(A)} ${area ? "cm²" : "cm"}**`]
      };
    }),
    // Bounds: speed = distance ÷ time.
    () => tryQ(() => {
      const d = ri(25, 90) * 10, t = ri(301, 899) / 10, upper = Math.random() < 0.5;
      const dd = upper ? d + 5 : d - 5, tt = upper ? t - 0.05 : t + 0.05, v = dd / tt;
      if (!safe(v, 2)) return null;
      const A = roundTo(v, 2);
      return {
        q: `A runner ran ${d} metres, correct to the nearest 10 metres. The time taken was ${t.toFixed(1)} seconds, correct to 1 decimal place.`,
        parts: [{ label: "", q: `Work out the ${upper ? "upper" : "lower"} bound for the runner's average speed. Give your answer correct to 2 decimal places.`, steps: [{ ask: "", kind: "num", dp: 2, ans: A, t: A.toFixed(2), unit: "m/s", show: `${A.toFixed(2)} m/s`,
          marks: [["B1", `for ${dd} or ${show(tt)}`], ["M1", `for ${dd} ÷ ${show(tt)}`], ["A1", `for ${A.toFixed(2)}`]],
          hint: `Speed = distance ÷ time. For the ${upper ? "largest" : "smallest"} speed, use the ${upper ? "largest" : "smallest"} distance and the ${upper ? "smallest" : "largest"} time.`,
          award: t2 => { const g = typed(t2[0]); return g != null && Math.abs(g - (upper ? (d + 5) / (t + 0.05) : (d - 5) / (t - 0.05))) < 0.006 ? 1 : 0; } }] }],
        w: [`${upper ? "Upper" : "Lower"} bound of distance: ${dd} m. ${upper ? "Lower" : "Upper"} bound of time: ${show(tt)} s.`, `~${dd} ÷ ${show(tt)} = ${v.toFixed(4)}…~`, `**${A.toFixed(2)} m/s**`]
      };
    })
  ];

  /* ---------- Grade 8 ---------- */
  G[8] = [
    // Bounds in a calculation with a subtraction.
    () => tryQ(() => {
      const a = ri(150, 400) / 10, b = ri(20, 140) / 10, c = ri(3, 12), upper = Math.random() < 0.5;
      if (a - b < 5) return null;
      const aa = upper ? a + 0.05 : a - 0.05, bb = upper ? b - 0.05 : b + 0.05, cc = upper ? c - 0.5 : c + 0.5, v = (aa - bb) / cc;
      const dp = sfDp(v);
      if (!safe(v, dp)) return null;
      const A = roundTo(v, dp);
      return {
        q: `~p = {a − b/c}~   a = ${a.toFixed(1)} correct to 1 decimal place, b = ${b.toFixed(1)} correct to 1 decimal place, c = ${c} correct to the nearest integer.`,
        parts: [{ label: "", q: `Work out the ${upper ? "upper" : "lower"} bound for p. Give your answer correct to 3 significant figures. Show your working clearly.`, steps: [{ ask: "", kind: "num", dp, ans: A, t: A.toFixed(dp), show: A.toFixed(dp),
          marks: [["B1", `for one correct bound used: ${show(aa)}, ${show(bb)} or ${show(cc)}`], ["M1", `for (${upper ? "UB" : "LB"} of a − ${upper ? "LB" : "UB"} of b) ÷ ${upper ? "LB" : "UB"} of c`], ["M1", `for (${show(aa)} − ${show(bb)}) ÷ ${show(cc)}`], ["A1", `for ${A.toFixed(dp)}`]],
          hint: `To make p as ${upper ? "large" : "small"} as possible, make a − b as ${upper ? "large" : "small"} as possible and c as ${upper ? "small" : "large"} as possible.` }] }],
        w: [`a: ${show(aa)}, b: ${show(bb)}, c: ${show(cc)}`, `~(${show(aa)} − ${show(bb)}) ÷ ${show(cc)} = ${v.toFixed(5)}…~`, `**${A.toFixed(dp)}**`]
      };
    }),
    // Reverse compound percentage.
    () => tryQ(() => {
      const O = ri(8, 60) * 500, r = pick([5, 8, 10, 12, 15, 20]), n = ri(2, 4), dep = Math.random() < 0.6;
      const mult = dep ? 1 - r / 100 : 1 + r / 100, V = r2(O * mult ** n);
      if (Math.abs(V / mult ** n - O) > 0.4) return null;
      return {
        q: dep ? `The value of a boat depreciates by ${r}% each year. After ${n} years, the boat is worth ${m2(V)}.` : `The value of a house increases by ${r}% each year. Today the house is worth ${m2(V)}.`,
        parts: [{ label: "", q: dep ? "Work out the value of the boat when it was new. Give your answer correct to the nearest pound." : `Work out the value of the house ${n} years ago. Give your answer correct to the nearest pound.`, steps: [{ ask: "", kind: "num", pre: "£", ans: O, show: "£" + O.toLocaleString("en-GB"),
          marks: [["M1", `for using ${show(mult)}^${n}`], ["M1", `for ${V.toFixed(2)} ÷ ${show(mult)}^${n}`], ["A1", `for £${O}`]],
          hint: `The value has been multiplied by ${show(mult)} ${n} times. Undo it by dividing.`,
          award: t => { const v = typed(t[0]); return v != null && Math.abs(v - V * (1 + (dep ? 1 : -1) * r / 100) ** n) < 1 ? 1 : 0; } }] }],
        w: [`~${V.toFixed(2)} ÷ ${show(mult)}^{${n}} = ${(V / mult ** n).toFixed(2)}~`, `**£${O.toLocaleString("en-GB")}**`]
      };
    }),
    // Find the rate of compound interest.
    () => tryQ(() => {
      const P = ri(10, 60) * 100, r = ri(4, 18) / 2, n = ri(3, 8), V = r2(P * (1 + r / 100) ** n);
      const back = ((V / P) ** (1 / n) - 1) * 100;
      if (Math.abs(back - r) > 0.004) return null;
      const NM = window.IGK.name();
      return {
        q: `${NM} invested ${m2(P)} for ${n} years in an account paying compound interest. At the end of the ${n} years the investment was worth ${m2(V)}.`,
        parts: [{ label: "", q: "Work out the rate of interest per year.", steps: [{ ask: "", kind: "num", ans: r, unit: "%", show: `${show(r)}%`,
          marks: [["M1", `for ${V.toFixed(2)} ÷ ${P} (= ${show(V / P)}…)`], ["M1", `for the ${n === 2 ? "square" : n === 3 ? "cube" : n + "th"} root: ${show(roundTo((V / P) ** (1 / n), 5))}…`], ["A1", `for ${show(r)}%`]],
          hint: `${P} × m^${n} = ${V.toFixed(2)}. Find m, the multiplier.` }] }],
        w: [`~${P} × m^{${n}} = ${V.toFixed(2)}~`, `~m^{${n}} = ${(V / P).toFixed(6)}…~`, `~m = ${roundTo((V / P) ** (1 / n), 5)}…~`, `**${show(r)}%**`]
      };
    })
  ];

  /* ---------- Grade 9 ---------- */
  G[9] = [
    // Suitable degree of accuracy.
    () => tryQ(() => {
      const a = ri(5001, 9899) / 100, b = ri(101, 499) / 100, op = pick(["/", "×"]);
      const aU = a + 0.005, aL = a - 0.005, bU = b + 0.005, bL = b - 0.005;
      const U = op === "/" ? aU / bL : aU * bU, L = op === "/" ? aL / bU : aL * bL;
      let sf = 0;
      for (let k = 5; k >= 1; k--) { const dp = sfDp(U, k); if (roundTo(U, dp) === roundTo(L, dp) && sfDp(L, k) === dp) { sf = k; break; } }
      if (sf < 2 || sf > 4) return null;
      const dp = sfDp(U, sf), A = roundTo(U, dp);
      return {
        q: `~x = ${op === "/" ? "{a/b}" : "a × b"}~   a = ${a.toFixed(2)} correct to 2 decimal places, b = ${b.toFixed(2)} correct to 2 decimal places.`,
        parts: [{ label: "", q: "By considering bounds, work out the value of x to a suitable degree of accuracy. Give a reason for your answer.", steps: [{ ask: "", kind: "num", ans: A, show: A.toFixed(dp),
          marks: [["B1", `for a correct bound of a or b, e.g. ${show(aU)} or ${show(bL)}`], ["M1", `for the upper bound of x: ${op === "/" ? `${show(aU)} ÷ ${show(bL)}` : `${show(aU)} × ${show(bU)}`} (= ${U.toFixed(5)}…)`], ["M1", `for the lower bound of x: ${op === "/" ? `${show(aL)} ÷ ${show(bU)}` : `${show(aL)} × ${show(bL)}`} (= ${L.toFixed(5)}…)`], ["A1", `for ${A.toFixed(dp)}, with the reason that both bounds round to ${A.toFixed(dp)} (${sf} significant figures)`]] }] }],
        w: [`Upper bound: ~${op === "/" ? `${show(aU)} ÷ ${show(bL)}` : `${show(aU)} × ${show(bU)}`} = ${U.toFixed(5)}…~`, `Lower bound: ~${op === "/" ? `${show(aL)} ÷ ${show(bU)}` : `${show(aL)} × ${show(bL)}`} = ${L.toFixed(5)}…~`, `Both round to ${A.toFixed(dp)} to ${sf} significant figures, but not to ${sf + 1}.`, `**x = ${A.toFixed(dp)}**`]
      };
    }),
    // Bounds: density of a cube.
    () => tryQ(() => {
      const m = ri(120, 950) / 10, l = ri(8, 25), upper = Math.random() < 0.5;
      const mm = upper ? m + 0.05 : m - 0.05, ll = upper ? l - 0.5 : l + 0.5, v = mm * 1000 / ll ** 3;
      const dp = sfDp(v);
      if (!safe(v, dp)) return null;
      const A = roundTo(v, dp);
      return {
        q: `A solid cube has a mass of ${m.toFixed(1)} kg, correct to 1 decimal place. Each edge of the cube has length ${l} cm, correct to the nearest centimetre.`,
        parts: [{ label: "", q: `Work out the ${upper ? "upper" : "lower"} bound for the density of the cube in g/cm³. Give your answer correct to 3 significant figures.`, steps: [{ ask: "", kind: "num", dp, ans: A, t: A.toFixed(dp), unit: "g/cm³", show: `${A.toFixed(dp)} g/cm³`,
          marks: [["B1", `for ${show(mm)} (or ${show(mm * 1000)} g) or ${show(ll)}`], ["M1", `for ${show(ll)}³ (= ${show(ll ** 3)})`], ["M1", `for ${show(mm * 1000)} ÷ ${show(ll ** 3)}`], ["A1", `for ${A.toFixed(dp)}`]] }] }],
        w: [`Mass: ${show(mm)} kg = ${show(mm * 1000)} g. Edge: ${show(ll)} cm.`, `Volume: ~${show(ll)}³ = ${show(ll ** 3)} cm³~`, `~${show(mm * 1000)} ÷ ${show(ll ** 3)} = ${v.toFixed(5)}…~`, `**${A.toFixed(dp)} g/cm³**`]
      };
    }),
    // Two different rates, reverse.
    () => tryQ(() => {
      const O = ri(10, 80) * 500, r1 = pick([20, 25, 30]), r2v = pick([8, 10, 12, 15]), n = ri(3, 5);
      const V = r2(O * (1 - r1 / 100) * (1 - r2v / 100) ** (n - 1));
      if (Math.abs(V / ((1 - r1 / 100) * (1 - r2v / 100) ** (n - 1)) - O) > 0.4) return null;
      const f = (1 - r1 / 100) * (1 - r2v / 100) ** (n - 1);
      return {
        q: `A van loses ${r1}% of its value in the first year. After that, it loses ${r2v}% of its value each year. At the end of ${n} years, the van is worth ${m2(V)}.`,
        parts: [{ label: "", q: "Work out the value of the van when it was new. Give your answer correct to the nearest pound.", steps: [{ ask: "", kind: "num", pre: "£", ans: O, show: "£" + O.toLocaleString("en-GB"),
          marks: [["M1", `for ${show(1 - r1 / 100)} or ${show(1 - r2v / 100)}^${n - 1}`], ["M1", `for ${show(1 - r1 / 100)} × ${show(1 - r2v / 100)}^${n - 1} (= ${f.toFixed(6)}…)`], ["M1", `for ${V.toFixed(2)} ÷ ${f.toFixed(6)}…`], ["A1", `for £${O}`]] }] }],
        w: [`~${show(1 - r1 / 100)} × ${show(1 - r2v / 100)}^{${n - 1}} = ${f.toFixed(6)}…~`, `~${V.toFixed(2)} ÷ ${f.toFixed(6)}… = ${(V / f).toFixed(2)}~`, `**£${O.toLocaleString("en-GB")}**`]
      };
    })
  ];

  /* ---------- Extra question styles (split topics) ---------- */
  const K = window.IGK;
  const NEW = {};
  // Percentage change: profit, loss, rise or fall, in different settings.
  NEW.pchange = () => tryQ(() => {
    const c = pick([
      ["A house was bought for", "and sold for", "Work out the percentage profit.", "profit", 120000, 400000, 1000],
      ["A car was bought for", "and sold two years later for", "Work out the percentage loss.", "loss", 6000, 30000, 100],
      ["The population of a town was", "ten years ago. It is now", "Work out the percentage change in the population.", "change", 8000, 90000, 10],
      ["A phone cost", "last year. It now costs", "Work out the percentage change in the price.", "change", 150, 900, 1]]);
    const a = ri(c[4] / c[6], c[5] / c[6]) * c[6], up = c[3] === "profit" || (c[3] === "change" && Math.random() < 0.5), r = up ? ri(3, 40) : ri(3, 35), b = Math.round(a * (1 + (up ? r : -r) / 100) / c[6]) * c[6];
    const pc = (b - a) / a * 100; if (!safe(pc, 1) || b === a) return null;
    const A = Math.round(Math.abs(pc) * 10) / 10, money = c[0].includes("bought") || c[0].includes("cost");
    const fmt = v => money ? m2(v) : v.toLocaleString("en-GB");
    return { q: `${c[0]} ${fmt(a)} ${c[1]} ${fmt(b)}.`, parts: [K.part("", `${c[2]} Give your answer correct to 1 decimal place.`, K.dp(Math.abs(pc), 1, { unit: "%" }),
      [["M1", `for ${fmt(Math.abs(b - a))} ÷ ${fmt(a)}`], ["A1", `for ${A.toFixed(1)}`]], "Percentage change = change ÷ original × 100.")],
      w: [`Change = ${fmt(Math.abs(b - a))}`, `~${Math.abs(b - a)} ÷ ${a} × 100 = ${show(Math.abs(pc), 4)}…~`, `**${A.toFixed(1)}% ${b > a ? "increase" : "decrease"}**`] };
  });
  // Simple interest against compound interest.
  NEW.simpcomp = () => tryQ(() => {
    const [a, b] = K.names(2), P = ri(20, 150) * 100, r1 = pick([2, 2.5, 3, 3.5, 4]), r2c = pick([1.5, 2, 2.5, 3, 3.5]), n = ri(3, 6);
    const S = P * (1 + r1 * n / 100), C = P * (1 + r2c / 100) ** n, d = Math.abs(S - C); if (!safe(d, 2) || d < 1) return null;
    const who = S > C ? a : b;
    return { q: `${a} invests ${m2(P)} for ${n} years at ${r1}% per year simple interest. ${b} invests ${m2(P)} for ${n} years at ${r2c}% per year compound interest.`,
      parts: [K.part("", `Who has more money at the end of ${n} years, and how much more? Give the amount correct to the nearest penny.`, { kind: "num", pre: "£", dp: 2, ans: r2(d), t: r2(d).toFixed(2), show: `${who}, ${pence(r2(d))}` },
        [["M1", `for ${P} × ${r1 * n / 100} or ${pence(r2(S))}`], ["M1", `for ${P} × ${show(1 + r2c / 100)}^${n}`], ["A1", `for ${who} and ${pence(r2(d))}`]], "Simple interest is the same every year. Compound interest is added on to the total each year.", { autoTick: 2, note: `Then write down who has more money.` })],
      w: [`${a}: ~${P} + ${P} × ${show(r1 / 100)} × ${n} = ${S.toFixed(2)}~`, `${b}: ~${P} × ${show(1 + r2c / 100)}^{${n}} = ${C.toFixed(2)}~`, `**${who}, by ${pence(r2(d))}**`] };
  });
  // Percentage change in area or volume.
  NEW.areachange = () => tryQ(() => {
    const cube = Math.random() < 0.35;
    if (cube) { const p = pick([10, 20, 30]), f = (1 + p / 100) ** 3, pc = (f - 1) * 100; if (!Number.isInteger(Math.round(pc * 1000))) return null;
      return { q: `The length of each edge of a cube is increased by ${p}%.`, parts: [K.part("", "Work out the percentage increase in the volume of the cube.", K.num(pc, { unit: "%" }), [["M1", `for ${show(1 + p / 100)}³`], ["A1", `for ${show(pc)}`]], "Use a multiplier for each edge.")],
        w: [`~${show(1 + p / 100)}³ = ${show(f)}~`, `**${show(pc)}%**`] }; }
    const p = pick([10, 20, 25, 30, 40, 50]), q = pick([10, 20, 25, 30, 40]), f = (1 + p / 100) * (1 - q / 100), pc = (f - 1) * 100; if (Math.abs(pc) < 0.5) return null;
    const shape = pick(["rectangle", "rectangular garden", "photo"]);
    return { q: `The length of a ${shape} is increased by ${p}%. The width of the ${shape} is decreased by ${q}%.`,
      parts: [K.part("", `Work out the percentage ${pc > 0 ? "increase" : "decrease"} in the area of the ${shape}.`, K.num(Math.abs(pc), { unit: "%" }), [["M1", `for ${show(1 + p / 100)} × ${show(1 - q / 100)}`], ["A1", `for ${show(Math.abs(pc))}`]], "Multiply the two multipliers.")],
      w: [`~${show(1 + p / 100)} × ${show(1 - q / 100)} = ${show(f)}~`, `**${show(Math.abs(pc))}% ${pc > 0 ? "increase" : "decrease"}**`] };
  });
  // Overall percentage increase after several years.
  NEW.overall = () => tryQ(() => {
    const r = pick([2, 3, 4, 5, 6, 8]), n = ri(3, 8), pc = ((1 + r / 100) ** n - 1) * 100; if (!safe(pc, 1)) return null;
    const ctx = pick([`The value of a house increases by ${r}% each year`, `The number of members of a gym increases by ${r}% each year`, `The number of bees in a hive increases by ${r}% each week`]);
    const unit = ctx.includes("week") ? "weeks" : "years";
    return { q: `${ctx}.`, parts: [K.part("", `Work out the total percentage increase after ${n} ${unit}. Give your answer correct to 1 decimal place.`, K.dp(pc, 1, { unit: "%" }), [["M1", `for ${show(1 + r / 100)}^${n}`], ["A1", `for ${(Math.round(pc * 10) / 10).toFixed(1)}`]], "You do not need the starting amount. Use the multiplier.")],
      w: [`~${show(1 + r / 100)}^{${n}} = ${((1 + r / 100) ** n).toFixed(5)}…~`, `**${(Math.round(pc * 10) / 10).toFixed(1)}%**`] };
  });
  // Recurring decimal greater than 1, written as a mixed number.
  NEW.recurBig = () => tryQ(() => {
    const W = ri(1, 9), N = ri(10, 98), block = String(N); if (block[0] === block[1]) return null;
    const [n, d] = frac(W * 99 + N, 99); if (d === 99 && Math.random() < 0.5) return null;
    const dec = `${W}.${dot(block[0])}${dot(block[1])}`;
    return { parts: [K.part("", `Write ~${dec}~ as a mixed number in its simplest form.`, K.frac(n, d, { mixed: true }), [["M1", `for 100x − x = ${W * 100 + N - W}`], ["A1", `for ${fr(n, d, true)}`]], "Let x be the number and multiply by 100.")],
      w: [`~x = ${W}.${block}${block}…~, ~100x = ${W}${block}.${block}…~`, `~99x = ${W * 100 + N - W}~`, `~x = ${fr(n, d, true)}~`, `**${fr(n, d, true)}**`] };
  });
  // Prove a recurring decimal is a given fraction.
  NEW.recurProve = () => tryQ(() => {
    const two = Math.random() < 0.5, pre = String(ri(1, 9)), N = ri(1, 9), block = String(N);
    let dec, n, d, wk;
    if (two) { const B = ri(10, 98); if (String(B)[0] === String(B)[1]) return null; [n, d] = frac(B, 99); if (d === 99) return null; dec = recur("", String(B)); wk = `100x − x = ${B}`; }
    else { if (block === pre) return null; const top = +(pre + block) - +pre; [n, d] = frac(top, 90); dec = recur(pre, block); wk = `100x − 10x = ${top}`; }
    return { parts: [K.showPart("", `Prove algebraically that the recurring decimal ~${dec}~ can be written as ~${fr(n, d)}~`, [["M1", `for two recurring decimals that subtract to give a whole number, e.g. ${wk}`], ["A1", `for completing to ${fr(n, d)}`]])],
      w: [`Let ~x = ${dec}~`, wk, `So ~x = ${fr(n, d)}~`] };
  });
  // Sum of two recurring decimals.
  NEW.recurSum = () => tryQ(() => {
    const a = ri(1, 9), B = ri(10, 98); if (String(B)[0] === String(B)[1]) return null;
    const [n, d] = frac(a * 11 + B, 99);
    return { parts: [K.part("", `Work out ~0.${dot(String(a))} + ${recur("", String(B))}~. Give your answer as a fraction in its simplest form.`, K.frac(n, d), [["M1", `for ${fr(a, 9)} or ${fr(B, 99)}`], ["M1", `for ${fr(a * 11, 99)} + ${fr(B, 99)}`], ["A1", `for ${fr(n, d)}`]], "Write each recurring decimal as a fraction first.")],
      w: [`~0.${dot(String(a))} = {${a}/9} = {${a * 11}/99}~`, `~${recur("", String(B))} = {${B}/99}~`, `~{${a * 11 + B}/99} = ${fr(n, d)}~`, `**${fr(n, d)}**`] };
  });
  // Error interval.
  NEW.errInt = () => tryQ(() => {
    const t = pick(["1dp", "10", "2sf", "trunc"]);
    let x, lo, hi, desc, ctx;
    if (t === "1dp") { x = ri(11, 199) / 10; lo = x - 0.05; hi = x + 0.05; desc = "correct to 1 decimal place"; ctx = pick(["the length of a pencil, l cm", "the mass of a bag of flour, m kg"]); }
    else if (t === "10") { x = ri(3, 99) * 10; lo = x - 5; hi = x + 5; desc = "correct to the nearest 10"; ctx = pick(["the height of a building, h metres", "the distance of a race, d metres"]); }
    else if (t === "2sf") { x = ri(10, 99) * 100; lo = x - 50; hi = x + 50; desc = "correct to 2 significant figures"; ctx = pick(["the mass of a lorry, m kg", "the length of a bridge, l metres"]); }
    else { x = ri(111, 999) / 10; lo = x; hi = x + 0.1; desc = "truncated to 1 decimal place"; ctx = pick(["the time a runner takes, t seconds", "the volume of a bottle, v ml"]); }
    const L = ctx.match(/, (\w) /)[1];
    const L1 = show(r2(lo + 0)), H1 = show(r2(hi));
    return { q: `${ctx[0].toUpperCase() + ctx.slice(1)}, is ${show(x)} ${desc}.`,
      parts: [K.part("", `Write down the error interval for ${L}.`, { kind: "ineq", ans: `${L1} <= ${L} < ${H1}`, t: `${L1} <= ${L} < ${H1}`, show: `${L1} ≤ ${L} < ${H1}` }, [["B1", `for ${L1} or ${H1} in the right place`], ["B1", `for ${L1} ≤ ${L} < ${H1}`]], t === "trunc" ? "Truncating chops off the digits, so the value can be up to 0.1 more." : "Halve the unit of rounding, then go that far either side.")],
      w: [`Lower bound ${L1}, upper bound ${H1}`, `**${L1} ≤ ${L} < ${H1}**`] };
  });
  // Upper bound of a total: a lift or a van.
  NEW.liftLoad = () => tryQ(() => {
    const n = ri(4, 12), m = ri(55, 95), cap = n * (m + 0.5) + ri(-20, 20), maxT = n * (m + 0.5), cont = pick([["people", "A lift has a safe load of", "kg. Each of", "people has a mass of", "kg, correct to the nearest kg."], ["boxes", "A van can safely carry", "kg. Each of", "boxes has a mass of", "kg, correct to the nearest kg."]]);
    if (Math.abs(cap - maxT) < 1) return null;
    const C = Math.round(cap);
    return { q: `${cont[1]} ${C} ${cont[2]} ${n} ${cont[3]} ${m} ${cont[4]}`,
      parts: [K.part("(a)", `Work out the upper bound of the total mass of the ${n} ${cont[0]}.`, K.num(maxT, { unit: "kg" }), [["M1", `for ${m + 0.5}`], ["A1", `for ${show(maxT)}`]], "Use the upper bound of each mass."),
        K.part("(b)", `Can the ${cont[0]} always be carried safely? Write yes or no.`, { kind: "word", ans: maxT <= C ? ["yes"] : ["no"], t: maxT <= C ? "yes" : "no", show: maxT <= C ? "Yes" : "No" }, [["B1", `for ${maxT <= C ? "yes" : "no"}, comparing ${show(maxT)} with ${C}`]], "Compare the greatest possible total with the safe load.")],
      w: [`(a) ~${n} × ${m + 0.5} = ${show(maxT)}~`, `**${show(maxT)} kg**`, `(b) ${show(maxT)} ${maxT <= C ? "≤" : ">"} ${C}, so **${maxT <= C ? "yes" : "no"}**`] };
  });
  // Least number of whole pieces.
  NEW.pieces = () => tryQ(() => {
    const L = ri(20, 60) * 10, p = ri(12, 45), lbL = L - 5, ubP = p + 0.5, k = Math.floor(lbL / ubP); if (Math.floor((L + 5) / (p - 0.5)) === k) return null;
    const ctx = pick([["A plank of wood is", "cm long, correct to the nearest 10 cm. Shelves of length", "cm, correct to the nearest cm, are cut from the plank."], ["A roll of fabric is", "cm long, correct to the nearest 10 cm. Strips of length", "cm, correct to the nearest cm, are cut from the roll."]]);
    return { q: `${ctx[0]} ${L} ${ctx[1]} ${p} ${ctx[2]}`,
      parts: [K.part("", "Work out the greatest number of pieces that can definitely be cut.", K.num(k), [["B1", `for ${lbL} or ${ubP}`], ["M1", `for ${lbL} ÷ ${ubP}`], ["A1", `for ${k}`]], "Use the shortest possible length and the longest possible piece.")],
      w: [`Shortest length ${lbL} cm, longest piece ${ubP} cm`, `~${lbL} ÷ ${ubP} = ${show(lbL / ubP, 3)}…~`, `**${k}**`] };
  });

  const pick2 = (g, i) => G[g][i];
  window.IGPRAC.percentages = { cat: "number", name: "Percentages", blurb: "Percentage change, reverse percentages, compound interest and depreciation", grades: {
    5: [pick2(5, 0), pick2(5, 1), pick2(5, 2), NEW.pchange], 6: [pick2(6, 1), NEW.simpcomp, NEW.pchange], 7: [pick2(6, 2), NEW.areachange, NEW.overall], 8: [pick2(8, 1), pick2(8, 2), NEW.overall], 9: [pick2(9, 2), NEW.areachange, pick2(8, 1)] } };
  window.IGPRAC.recurring = { cat: "number", name: "Recurring decimals", blurb: "Changing recurring decimals to fractions, with algebraic proof", grades: {
    6: [pick2(6, 0), NEW.recurBig, NEW.recurProve], 7: [pick2(7, 0), NEW.recurProve, NEW.recurBig], 8: [NEW.recurSum, pick2(7, 0), NEW.recurProve] } };
  window.IGPRAC.bounds = { cat: "number", name: "Rounding and bounds", blurb: "Error intervals, upper and lower bounds in calculations", grades: {
    6: [NEW.errInt, NEW.liftLoad], 7: [pick2(7, 1), pick2(7, 2), NEW.liftLoad], 8: [pick2(8, 0), NEW.pieces, pick2(7, 2)], 9: [pick2(9, 0), pick2(9, 1), NEW.pieces] } };
})();
