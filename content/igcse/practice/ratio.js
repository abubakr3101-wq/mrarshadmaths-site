// IGCSE grade practice: Ratio. Original questions in the style of Edexcel 4MA1 Higher.
(() => {
  const { ri, pick, show, gcd, fr } = window.PR;
  const { tryQ, num, money, frac, part, name, names } = window.IGK;
  const rat = (a, b, extra = {}) => { const g = gcd(a, b); return { kind: "ratio", ans: [a / g, b / g], t: `${a / g}:${b / g}`, show: `${a / g} : ${b / g}`, ...extra }; };
  const G = {};

  G[5] = [
    // Sharing in a ratio: forward, from one share, or from a difference.
    () => tryQ(() => {
      const [P, Q, R] = names(3), three = Math.random() < 0.5;
      const r = three ? [ri(1, 5), ri(1, 6), ri(1, 7)] : [ri(1, 7), ri(2, 9)]; if (new Set(r).size < r.length || r.reduce((x, y) => gcd(x, y)) > 1) return null;
      const k = pick([3, 4, 5, 6, 8, 10, 12, 15, 20, 25]), S = r.reduce((a, b) => a + b, 0), sh = r.map(x => x * k), tot = S * k;
      const who = three ? [P, Q, R] : [P, Q], rs = r.join(" : "), ctx = pick([["share", "£", "money"], ["share", "", "sweets"], ["share", "", "stickers"]]);
      const amt = v => ctx[1] ? `£${v}` : `${v} ${ctx[2]}`;
      const mode = pick(["fwd", "one", "diff"]);
      if (mode === "fwd") { const i = ri(0, r.length - 1);
        return { q: `${who.join(three ? ", " : " and ").replace(/, ([^,]*)$/, " and $1")} share ${amt(tot)} in the ratio ${rs}.`,
          parts: [part("", `How much does ${who[i]} get?`, ctx[1] ? money(sh[i]) : num(sh[i]), [["M1", `for ${tot} ÷ ${S} = ${k}`], ["A1", `for ${amt(sh[i])}`]], "Add the parts of the ratio to find what one part is worth.")],
          w: [`~${r.join(" + ")} = ${S}~ parts`, `One part = ~${tot} ÷ ${S} = ${k}~`, `~${r[i]} × ${k} = ${sh[i]}~`, `**${amt(sh[i])}**`] }; }
      if (mode === "one") { const i = ri(0, r.length - 1);
        return { q: `${who.join(three ? ", " : " and ").replace(/, ([^,]*)$/, " and $1")} share some ${ctx[2]} in the ratio ${rs}. ${who[i]} gets ${amt(sh[i])}.`,
          parts: [part("", `How much is shared altogether?`, ctx[1] ? money(tot) : num(tot), [["M1", `for ${sh[i]} ÷ ${r[i]} = ${k}`], ["A1", `for ${amt(tot)}`]], `${who[i]}'s share is ${r[i]} parts.`)],
          w: [`One part = ~${sh[i]} ÷ ${r[i]} = ${k}~`, `~${S} × ${k} = ${tot}~`, `**${amt(tot)}**`] }; }
      const [i, j] = r[0] > r[1] ? [0, 1] : [1, 0]; if (r[i] === r[j]) return null;
      return { q: `${who.join(three ? ", " : " and ").replace(/, ([^,]*)$/, " and $1")} share some ${ctx[2]} in the ratio ${rs}. ${who[i]} gets ${amt(sh[i] - sh[j])} more than ${who[j]}.`,
        parts: [part("", `How much is shared altogether?`, ctx[1] ? money(tot) : num(tot), [["M1", `for ${sh[i] - sh[j]} ÷ ${r[i] - r[j]} = ${k}`], ["A1", `for ${amt(tot)}`]], `The difference is ${r[i] - r[j]} parts.`)],
        w: [`Difference = ~${r[i]} − ${r[j]} = ${r[i] - r[j]}~ parts`, `One part = ~${sh[i] - sh[j]} ÷ ${r[i] - r[j]} = ${k}~`, `Total = ~${S} × ${k} = ${tot}~`, `**${amt(tot)}**`] };
    }),
    // Recipe: scale up, or the most that can be made.
    () => tryQ(() => {
      const R = pick([
        { what: "pancakes", n: 8, ing: [["flour", "g", 100, 200], ["milk", "ml", 200, 400], ["eggs", "", 1, 3]] },
        { what: "biscuits", n: 12, ing: [["butter", "g", 50, 150], ["sugar", "g", 40, 120], ["flour", "g", 100, 250]] },
        { what: "glasses of fruit punch", n: 6, ing: [["orange juice", "ml", 300, 800], ["lemonade", "ml", 200, 600], ["cranberry juice", "ml", 100, 300]] }
      ]);
      const amts = R.ing.map(([n, u, lo, hi]) => u ? ri(lo / 10, hi / 10) * 10 : ri(lo, hi));
      const lbl = (i, a) => `${a}${R.ing[i][1] ? " " + R.ing[i][1] : ""} ${R.ing[i][0]}`;
      const recipe = `Here are the ingredients needed to make ${R.n} ${R.what}: ${R.ing.map((_, i) => lbl(i, amts[i])).join(", ")}.`;
      if (Math.random() < 0.5) {
        const m = pick([1.5, 2.5, 0.5, 3, 1.25]), N = R.n * m, i = ri(0, 2), v = amts[i] * m; if (!Number.isInteger(N) || !Number.isInteger(v)) return null;
        return { q: recipe, parts: [part("", `How much ${R.ing[i][0]} is needed to make ${N} ${R.what}?`, num(v, { unit: R.ing[i][1] || undefined }), [["M1", `for ${N} ÷ ${R.n} = ${m} or ${amts[i]} ÷ ${R.n}`], ["A1", `for ${v}`]], "Work out the scale factor first.")],
          w: [`~${N} ÷ ${R.n} = ${m}~`, `~${amts[i]} × ${m} = ${v}~`, `**${lbl(i, v)}**`] };
      }
      const have = amts.map((a, i) => a * ri(2, 6) + (R.ing[i][1] ? ri(0, 3) * 10 : 0)), batches = Math.min(...have.map((h, i) => Math.floor(h / amts[i])));
      return { q: `${recipe} ${name()} has ${have.map((h, i) => lbl(i, h)).join(", ")}.`,
        parts: [part("", `What is the greatest number of ${R.what} that can be made?`, num(batches * R.n), [["M1", "for comparing each ingredient with the recipe"], ["M1", `for ${batches} lots of the recipe`], ["A1", `for ${batches * R.n}`]], "Find which ingredient runs out first.")],
        w: [`Lots of the recipe: ${have.map((h, i) => `${R.ing[i][0]} ~${h} ÷ ${amts[i]} = ${show(Math.floor(h / amts[i] * 100) / 100)}~`).join(", ")}`, `Smallest whole number of lots: ${batches}`, `~${batches} × ${R.n} = ${batches * R.n}~`, `**${batches * R.n}**`] };
    }),
    // Combining ratios, or map scale.
    () => tryQ(() => {
      if (Math.random() < 0.5) {
        const a = ri(1, 6), b = ri(2, 7), c = ri(1, 6), d = ri(2, 7); if (a === b || c === d) return null;
        const t = pick([["a", "b", "c"], ["cats", "dogs", "rabbits"], ["red pens", "blue pens", "black pens"]]);
        // a:b and c:d where the second ratio is b:c
        const A = a * c, B = b * c, C = b * d, g = gcd(gcd(A, B), C);
        const isLetters = t[0] === "a";
        return { q: isLetters ? `~a : b = ${a} : ${b}~ and ~b : c = ${c} : ${d}~` : `In a pet shop, the ratio of ${t[0]} to ${t[1]} is ${a} : ${b}. The ratio of ${t[1]} to ${t[2]} is ${c} : ${d}.`.replace("pet shop", t[0] === "cats" ? "pet shop" : "box"),
          parts: [part("", isLetters ? "Find a : c in its simplest form." : `Find the ratio of ${t[0]} to ${t[2]}. Give your answer in its simplest form.`, rat(A, C), [["M1", `for making the ${t[1]} parts the same: ${A} : ${B} : ${C}`], ["A1", `for ${rat(A, C).show}`]], `Make the number of parts for ${isLetters ? "b" : t[1]} the same in both ratios.`)],
          w: [`~${a} : ${b} = ${A} : ${B}~ and ~${c} : ${d} = ${B} : ${C}~`, `So ~${A / g} : ${B / g} : ${C / g}~`, `**${rat(A, C).show}**`] };
      }
      const sc = pick([10000, 20000, 25000, 50000, 100000]), cm = ri(3, 30) / (sc >= 50000 ? 1 : 2), km = cm * sc / 100000;
      if (!Number.isInteger(cm * 10) || !Number.isInteger(km * 100)) return null;
      const rev = Math.random() < 0.5;
      return { q: `The scale of a map is 1 : ${sc.toLocaleString("en-GB")}.`,
        parts: [rev ? part("", `The real distance between two towns is ${show(km)} km. Work out the distance between the towns on the map.`, num(cm, { unit: "cm" }), [["M1", `for ${show(km)} × 100 000 ÷ ${sc.toLocaleString("en-GB")}`], ["A1", `for ${show(cm)}`]], "Change km to cm, then divide by the scale.")
          : part("", `On the map, the distance between two towns is ${show(cm)} cm. Work out the real distance between the towns in kilometres.`, num(km, { unit: "km" }), [["M1", `for ${show(cm)} × ${sc.toLocaleString("en-GB")}`], ["M1", "for dividing by 100 000"], ["A1", `for ${show(km)}`]], "1 cm on the map is the scale number of cm in real life.")],
        w: rev ? [`~${show(km)} km = ${show(km * 100000)} cm~`, `~${show(km * 100000)} ÷ ${sc} = ${show(cm)}~`, `**${show(cm)} cm**`] : [`~${show(cm)} × ${sc} = ${show(cm * sc)} cm~`, `~${show(cm * sc)} ÷ 100 000 = ${show(km)} km~`, `**${show(km)} km**`] };
    })
  ];

  G[6] = [
    // Ratio to fraction or percentage.
    () => tryQ(() => {
      const r = [ri(1, 7), ri(1, 7), ri(1, 7)], S = r[0] + r[1] + r[2]; if (new Set(r).size < 3) return null;
      const t = pick([["red", "blue", "green", "counters in a bag"], ["fiction", "non-fiction", "poetry", "books on a shelf"], ["cars", "vans", "lorries", "vehicles in a car park"]]);
      const i = ri(0, 2), pc = Math.random() < 0.4 && Number.isInteger(r[i] * 100 / S * 10);
      return { q: `The ${t[3]} are ${t[0]}, ${t[1]} or ${t[2]}. The ratio ${t[0]} : ${t[1]} : ${t[2]} is ${r.join(" : ")}.`,
        parts: [pc ? part("", `What percentage of the ${t[3].split(" ")[0]} are ${t[i]}?`, num(r[i] * 100 / S, { unit: "%" }), [["M1", `for ${r[i]}/${S}`], ["A1", `for ${show(r[i] * 100 / S)}`]], "Write it as a fraction of the total first.")
          : part("", `What fraction of the ${t[3].split(" ")[0]} are ${t[i]}?`, frac(r[i], S), [["B1", `for ${fr(r[i], S)} oe`]], "Add the parts to find the total.")],
        w: [`Total parts: ~${S}~`, pc ? `~${r[i]} ÷ ${S} × 100 = ${show(r[i] * 100 / S)}%~` : `~${fr(r[i], S)}~`, `**${pc ? show(r[i] * 100 / S) + "%" : fr(r[i], S)}**`] };
    }),
    // Ratio changes after a transfer or after adding.
    () => tryQ(() => {
      const [P, Q] = names(2), a = ri(1, 5), b = ri(2, 7), k = ri(3, 15), c = ri(1, 5), d = ri(1, 5); if (a === b || c === d || gcd(a, b) > 1 || gcd(c, d) > 1) return null;
      const x0 = a * k, y0 = b * k, add = Math.random() < 0.5;
      if (add) {
        // y0 + t : ... add t to Q so that x0 : y0 + t = c : d
        const t = x0 * d / c - y0; if (!Number.isInteger(t) || t <= 0) return null;
        return { q: `In a box, the ratio of red counters to blue counters is ${a} : ${b}. ${t} blue counters are added. The ratio is now ${c} : ${d}.`,
          parts: [part("", "How many red counters are in the box?", num(x0), [["M1", `for ${a}k and ${b}k, or a correct equation`], ["M1", `for (${b}k + ${t}) : ${a}k = ${d} : ${c} oe`], ["A1", `for ${x0}`]], "Let the numbers be multiples of k.")],
          w: [`Red = ${a}k, blue = ${b}k`, `~${a}k : (${b}k + ${t}) = ${c} : ${d}~`, `~${d * a}k = ${c * b}k + ${c * t}~, so ~k = ${k}~`, `Red = ~${a} × ${k} = ${x0}~`, `**${x0}**`] };
      }
      const t = ri(1, Math.max(1, y0 - 1)); if ((x0 + t) * d !== (y0 - t) * c) return null;
      return { q: `${P} and ${Q} have some marbles in the ratio ${a} : ${b}. ${Q} gives ${P} ${t} marbles. The ratio is now ${c} : ${d}.`,
        parts: [part("", `How many marbles did ${P} have at the start?`, num(x0), [["M1", `for (${a}k + ${t}) : (${b}k − ${t}) = ${c} : ${d}`], ["M1", "for solving to find k"], ["A1", `for ${x0}`]], "Let the numbers be multiples of k.")],
        w: [`${P}: ${a}k, ${Q}: ${b}k`, `~${d}(${a}k + ${t}) = ${c}(${b}k − ${t})~, so ~k = ${k}~`, `~${a} × ${k} = ${x0}~`, `**${x0}**`] };
    }),
    // Ratio and percentages together.
    () => tryQ(() => {
      const b = ri(2, 6), g = ri(2, 6); if (b === g || gcd(b, g) > 1) return null;
      const k = ri(4, 30), B = b * k, Gl = g * k, pb = pick([20, 25, 40, 50, 60, 75]), pg = pick([10, 20, 30, 40, 50, 80]);
      const yb = B * pb / 100, yg = Gl * pg / 100; if (pb === pg || !Number.isInteger(yb) || !Number.isInteger(yg)) return null;
      const T = B + Gl, pct = (yb + yg) / T * 100; if (!Number.isInteger(pct * 10)) return null;
      const act = pick(["play a musical instrument", "walk to school", "have a pet"]);
      return { q: `There are ${T} students in a year group. The ratio of boys to girls is ${b} : ${g}. ${pb}% of the boys ${act}. ${pg}% of the girls ${act}.`,
        parts: [part("", `What percentage of all the students ${act}?`, num(pct, { unit: "%" }), [["M1", `for ${B} boys or ${Gl} girls`], ["M1", `for ${yb} + ${yg}`], ["A1", `for ${show(pct)}`]], "Find how many boys and girls there are first.")],
        w: [`Boys ~${B}~, girls ~${Gl}~`, `~${pb}% × ${B} = ${yb}~ and ~${pg}% × ${Gl} = ${yg}~`, `~${yb + yg} ÷ ${T} × 100 = ${show(pct)}%~`, `**${show(pct)}%**`] };
    })
  ];

  G[7] = [
    // Ratio with algebra.
    () => tryQ(() => {
      const p = ri(1, 4), q = ri(1, 4), x = ri(2, 12), a = ri(1, 6), b = ri(-6, 6); const L = p * x + a, R = q * x + b;
      const g = gcd(L, R); if (L <= 0 || R <= 0 || g === 0) return null; const c = L / g, d = R / g; if (c === d || c > 12 || d > 12) return null;
      // check unique solution: d(px + a) = c(qx + b) -> (dp - cq)x = cb - da
      if (d * p - c * q === 0) return null;
      const e1 = `${p === 1 ? "" : p}x + ${a}`, e2 = `${q === 1 ? "" : q}x ${b < 0 ? "−" : "+"} ${Math.abs(b)}`.replace(" + 0", "").replace(" − 0", "");
      return { q: `~(${e1}) : (${e2}) = ${c} : ${d}~`,
        parts: [part("", "Find the value of x.", num(x), [["M1", `for ${d}(${e1}) = ${c}(${e2})`], ["M1", "for collecting x terms on one side"], ["A1", `for x = ${x}`]], "Write the ratios as equal fractions, then cross-multiply.")],
        w: [`~${d}(${e1}) = ${c}(${e2})~`, `~${d * p}x + ${d * a} = ${c * q}x ${c * b < 0 ? "−" : "+"} ${Math.abs(c * b)}~`, `**x = ${x}**`] };
    }),
    // Shape with sides in a ratio.
    () => tryQ(() => {
      const a = ri(1, 5), b = ri(2, 7); if (a >= b || gcd(a, b) > 1) return null;
      const k = ri(2, 9), per = 2 * (a + b) * k, area = a * b * k * k, rev = Math.random() < 0.5;
      return { q: rev ? `The width and length of a rectangle are in the ratio ${a} : ${b}. The area of the rectangle is ${area} cm².` : `The width and length of a rectangle are in the ratio ${a} : ${b}. The perimeter of the rectangle is ${per} cm.`,
        parts: [rev ? part("", "Work out the perimeter of the rectangle.", num(per, { unit: "cm" }), [["M1", `for ${a}x × ${b}x = ${area}`], ["M1", `for x = ${k}`], ["A1", `for ${per}`]], `Call the sides ${a}x and ${b}x.`)
          : part("", "Work out the area of the rectangle.", num(area, { unit: "cm²" }), [["M1", `for ${per} ÷ ${2 * (a + b)} = ${k}`], ["M1", `for ${a * k} × ${b * k}`], ["A1", `for ${area}`]], `Call the sides ${a}x and ${b}x.`)],
        w: rev ? [`~${a}x × ${b}x = ${a * b}x² = ${area}~, so ~x = ${k}~`, `Sides ${a * k} cm and ${b * k} cm`, `~2(${a * k} + ${b * k}) = ${per}~`, `**${per} cm**`] : [`~2(${a}x + ${b}x) = ${per}~, so ~x = ${k}~`, `~${a * k} × ${b * k} = ${area}~`, `**${area} cm²**`] };
    })
  ];

  G[8] = [
    // Two changes to a ratio.
    () => tryQ(() => {
      const a = ri(2, 7), b = ri(2, 7); if (a === b || gcd(a, b) > 1) return null;
      const k = ri(3, 20), B = a * k, Gl = b * k, out = ri(1, 9), inn = ri(1, 9); if (B - out <= 0) return null;
      const g = gcd(B - out, Gl + inn), c = (B - out) / g, d = (Gl + inn) / g; if (c > 15 || d > 15 || (c === a && d === b)) return null;
      return { q: `In a club, the ratio of boys to girls is ${a} : ${b}. ${out} boys leave the club and ${inn} girls join the club. The ratio of boys to girls is now ${c} : ${d}.`,
        parts: [part("", "How many people were in the club at the start?", num(B + Gl), [["M1", `for ${a}k and ${b}k`], ["M1", `for ${d}(${a}k − ${out}) = ${c}(${b}k + ${inn})`], ["A1", `for ${B + Gl}`]], "Let the numbers be multiples of k.")],
        w: [`Boys ${a}k, girls ${b}k`, `~${d}(${a}k − ${out}) = ${c}(${b}k + ${inn})~`, `~k = ${k}~`, `~${a + b} × ${k} = ${B + Gl}~`, `**${B + Gl}**`] };
    }),
    // Mixing two mixtures.
    () => tryQ(() => {
      const [a, b] = [ri(1, 5), ri(1, 5)], [c, d] = [ri(1, 5), ri(1, 5)]; if (a === c && b === d) return null;
      const t = pick([["Paint A", "Paint B", "yellow paint", "blue paint"], ["Drink A", "Drink B", "juice", "water"], ["Mix A", "Mix B", "sand", "cement"]]);
      const va = (a + b) * (c + d) * ri(1, 4), vb = va * pick([1, 2, 0.5]); // amounts of each mixture
      const ya = va * a / (a + b), yb = vb * c / (c + d), ba = va - ya, bb = vb - yb;
      if (![ya, yb, ba, bb].every(Number.isInteger)) return null;
      return { q: `${t[0]} is made from ${t[2]} and ${t[3]} in the ratio ${a} : ${b}. ${t[1]} is made from ${t[2]} and ${t[3]} in the ratio ${c} : ${d}. ${va} litres of ${t[0]} are mixed with ${vb} litres of ${t[1]}.`,
        parts: [part("", `Work out the ratio of ${t[2]} to ${t[3]} in the mixture. Give your answer in its simplest form.`, rat(ya + yb, ba + bb), [["M1", `for ${ya} and ${ba}, or ${yb} and ${bb}`], ["M1", `for ${ya + yb} : ${ba + bb}`], ["A1", `for ${rat(ya + yb, ba + bb).show}`]], "Work out the amount of each part in each mixture.")],
        w: [`${t[0]}: ~${ya}~ litres of ${t[2]}, ~${ba}~ litres of ${t[3]}`, `${t[1]}: ~${yb}~ litres of ${t[2]}, ~${bb}~ litres of ${t[3]}`, `~${ya + yb} : ${ba + bb}~`, `**${rat(ya + yb, ba + bb).show}**`] };
    })
  ];

  window.IGPRAC.ratio = { cat: "number", name: "Ratio", blurb: "Sharing, recipes, changing ratios and ratio with algebra", grades: G };
})();
