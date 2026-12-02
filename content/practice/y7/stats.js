// Self-marking practice: Year 7 Averages and range, Tables and charts, Collecting and presenting data. One generator per Sparx learning point.
(() => {
  const { ri, pick, shuffle, show } = window.PR;
  const C = () => window.Y7C;
  const r6 = v => Math.round(v * 1e6) / 1e6;
  const sum = a => r6(a.reduce((x, y) => x + y, 0));
  const srt = a => a.slice().sort((x, y) => x - y);
  const list = a => a.map(v => show(v)).join(", ");
  const med = a => { const s = srt(a), n = s.length; return n % 2 ? s[(n - 1) / 2] : r6((s[n / 2 - 1] + s[n / 2]) / 2); };
  const medW = a => { const s = srt(a), n = s.length; return n % 2 ? [`In order: ${list(s)}`, `The middle value is number ${(n + 1) / 2}.`] : [`In order: ${list(s)}`, `The middle two are ${show(s[n / 2 - 1])} and ${show(s[n / 2])}.`, `~(${show(s[n / 2 - 1])} + ${show(s[n / 2])}) ÷ 2 = ${show(med(a))}~`]; };
  const COL = ["red", "blue", "green", "yellow", "purple"], PETS = ["dog", "cat", "fish", "rabbit", "hamster"], SPORT = ["football", "netball", "tennis", "cricket", "swimming"], DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"], FD = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  const cats = () => pick([["Colour", COL], ["Pet", PETS], ["Sport", SPORT]]);
  const freqs = n => { let f; do f = Array.from({ length: n }, () => ri(1, 12)); while (new Set(f).size < n); return f; };
  const ftab = (head, labels, f, label) => C().tab([[head, "Frequency"], ...labels.map((l, i) => [l, String(f[i])])], label || "Frequency table", [120, 110]);
  const htab = (head, labels, f, label) => C().tab([[head, ...labels], ["Frequency", ...f.map(String)]], label || "Frequency table", 62);
  const tally = (head, labels, f, label) => C().tab([[head, "Tally"], ...labels.map((l, i) => [l, "T:" + f[i]])], label || "Tally chart", [120, 150]);

  // ---------- Averages and range ----------
  window.PRACTICE["y7-averages-range"] = {
    M328: [
      () => { const a = Array.from({ length: 7 }, () => ri(3, 60)), mx = Math.max(...a), mn = Math.min(...a);
        return { q: `Here are some numbers: ${list(a)}. Write down the largest, the smallest and the range.`, kind: "multi", parts: [{ label: "Largest", ans: mx }, { label: "Smallest", ans: mn }, { label: "Range", ans: mx - mn }], hint: "Range = largest − smallest.", w: [`~${mx} − ${mn} = ${mx - mn}~`, `**${mx}, ${mn}, ${mx - mn}**`] }; },
      () => { const a = Array.from({ length: ri(6, 9) }, () => ri(2, 99)), mx = Math.max(...a), mn = Math.min(...a);
        return { q: `Work out the range of these numbers: ${list(a)}`, kind: "num", ans: mx - mn, hint: "Range = largest − smallest.", w: [`~${mx} − ${mn} = ${mx - mn}~`, `**${mx - mn}**`] }; },
      () => { const a = Array.from({ length: 6 }, () => r6(ri(105, 199) / 10)), mx = Math.max(...a), mn = Math.min(...a), R = r6(mx - mn);
        return { q: `The lengths of some leaves, in cm, are ${list(a)}. Work out the range.`, kind: "num", ans: R, unit: "cm", hint: "Range = largest − smallest. Line up the decimal points.", w: [`~${show(mx)} − ${show(mn)} = ${show(R)}~`, `**${show(R)} cm**`] }; },
      () => { const a = shuffle([-ri(1, 9), -ri(1, 5), ri(0, 6), ri(2, 12), ri(-3, 8)]), mx = Math.max(...a), mn = Math.min(...a);
        return { q: `The temperatures in five towns were ${a.map(v => show(v) + " °C").join(", ")}. Work out the range.`, kind: "num", ans: mx - mn, unit: "°C", hint: "Range = highest − lowest. Subtracting a negative is the same as adding.", w: [`~${show(mx)} − (${show(mn)}) = ${mx - mn}~`, `**${mx - mn} °C**`] }; },
      () => { const mn = ri(5, 40), R = ri(8, 50);
        return { q: `The smallest value in a set of data is ${mn}. The range is ${R}. What is the largest value?`, kind: "num", ans: mn + R, hint: "Range = largest − smallest, so largest = smallest + range.", w: [`~${mn} + ${R} = ${mn + R}~`, `**${mn + R}**`] }; }
    ],
    M934: [
      () => { const a = srt(Array.from({ length: 5 }, () => ri(1, 40))); return { q: `Find the median: ${list(a)}`, kind: "num", ans: med(a), hint: "The numbers are in order. The median is the middle one.", w: [...medW(a), `**${med(a)}**`] }; },
      () => { const b = Array.from({ length: 6 }, () => ri(1, 30)); b.push(pick(b)); const a = shuffle(b); return { q: `Find the median: ${list(a)}`, kind: "num", ans: med(a), hint: "Put them in order first. Keep both copies of a repeated number.", w: [...medW(a), `**${med(a)}**`] }; },
      () => { const a = shuffle([-ri(1, 8), -ri(1, 4), ri(0, 5), ri(1, 9), ri(-6, 6)]); return { q: `The temperatures one week were ${a.map(v => show(v) + " °C").join(", ")}. Find the median temperature.`, kind: "num", neg: true, ans: med(a), unit: "°C", hint: "Put them in order from coldest to warmest. Negatives come first.", w: [...medW(a), `**${show(med(a))} °C**`] }; },
      () => { const m = ri(8, 30), a = shuffle([m, m, ri(1, m - 1), ri(1, m - 1), ri(m + 1, 40), ri(m + 1, 40)]); return { q: `Find the median: ${list(a)}`, kind: "num", ans: med(a), hint: "Six values: the median is halfway between the 3rd and 4th.", w: [...medW(a), `**${med(a)}**`] }; },
      () => { const m = ri(8, 30), lo = Array.from({ length: 3 }, () => ri(1, m - 1)), hi = Array.from({ length: 3 }, () => ri(m + 2, 45)), a = shuffle([...lo, m, m + 1, ...hi]); return { q: `Find the median: ${list(a)}`, kind: "num", ans: med(a), hint: "Eight values: the median is halfway between the 4th and 5th.", w: [...medW(a), `**${show(med(a))}**`] }; },
      () => { let a; do a = Array.from({ length: 6 }, () => ri(120, 180)); while (srt(a)[3] - srt(a)[2] < 2); return { q: `The heights of six plants, in mm, are ${list(a)}. Find the median height.`, kind: "num", ans: med(a), unit: "mm", hint: "Put them in order. Find the number halfway between the 3rd and 4th.", w: [...medW(a), `**${show(med(a))} mm**`] }; },
      () => { const a = Array.from({ length: 4 }, () => r6(ri(11, 99) / 10)); return { q: `Find the median: ${list(a)}`, kind: "num", ans: med(a), hint: "Put them in order. Find the number halfway between the 2nd and 3rd.", w: [...medW(a), `**${show(med(a))}**`] }; }
    ],
    M841: [
      () => { const [h, L] = cats(), m = pick(L), a = shuffle([m, m, m, ...shuffle(L.filter(x => x !== m)).slice(0, 4), ...shuffle(L.filter(x => x !== m)).slice(0, 2)]);
        const cnt = x => a.filter(y => y === x).length; if (L.some(x => x !== m && cnt(x) >= 3)) return window.PRACTICE["y7-averages-range"].M841[0]();
        return { q: `Some students said their favourite ${h.toLowerCase()}: ${a.join(", ")}. What is the mode?`, kind: "word", ans: [m, m + "s"], show: m, hint: "The mode is the one that appears most often.", w: [`${m} appears ${cnt(m)} times.`, `**${m}**`] }; },
      () => { const m = ri(1, 20); let a; do a = shuffle([m, m, ...Array.from({ length: 5 }, () => ri(1, 20))]); while (a.filter(v => v === m).length !== 2 || new Set(a).size !== 6); return { q: `Find the mode: ${list(a)}`, kind: "num", ans: m, hint: "The mode is the value that appears most often.", w: [`${m} appears twice.`, `**${m}**`] }; },
      () => { const m = ri(20, 40); let a; do a = shuffle([m, m, m, ...Array.from({ length: 6 }, () => ri(20, 40))]); while (Object.values(a.reduce((o, v) => (o[v] = (o[v] || 0) + 1, o), {})).filter(c => c >= 3).length !== 1 || a.filter(v => v === m).length !== 3 || new Set(a).size > 7); return { q: `The shoe lengths, in cm, of some people are ${list(a)}. Find the mode.`, kind: "num", ans: m, unit: "cm", hint: "Some values repeat. Find the one that appears the most times.", w: [`${m} appears 3 times.`, `**${m} cm**`] }; },
      () => { let m1, m2; do { m1 = ri(1, 15); m2 = ri(1, 15); } while (m1 === m2); const others = shuffle(Array.from({ length: 15 }, (_, i) => i + 1).filter(v => v !== m1 && v !== m2)).slice(0, 4), a = shuffle([m1, m1, m2, m2, ...others]), opts = srt([...new Set(a)]).map(String);
        return { q: `These numbers have two modes. Choose both: ${list(a)}`, kind: "pick", opts, ans: [String(m1), String(m2)], pickN: 2, hint: "Two values appear the same number of times, more than any other.", w: [`${m1} and ${m2} both appear twice.`, `**${srt([m1, m2]).join(" and ")}**`] }; }
    ],
    M940: [
      () => { let a; do a = Array.from({ length: ri(4, 6) }, () => ri(1, 9)); while (sum(a) % a.length); return { q: `Work out the mean: ${list(a)}`, kind: "num", ans: sum(a) / a.length, hint: "Add them all up, then divide by how many there are.", w: [`~${a.join(" + ")} = ${sum(a)}~`, `~${sum(a)} ÷ ${a.length} = ${sum(a) / a.length}~`, `**${sum(a) / a.length}**`] }; },
      () => { let a; do a = shuffle([0, ...Array.from({ length: ri(3, 5) }, () => ri(1, 12))]); while (sum(a) % a.length); return { q: `Work out the mean: ${list(a)}`, kind: "num", ans: sum(a) / a.length, hint: "Add them up, then divide by how many numbers there are. The 0 still counts as a number.", w: [`~${a.join(" + ")} = ${sum(a)}~`, `There are ${a.length} numbers (including the 0).`, `~${sum(a)} ÷ ${a.length} = ${sum(a) / a.length}~`, `**${sum(a) / a.length}**`] }; },
      () => { let a; do { const r = ri(2, 9); a = shuffle([r, r, ...Array.from({ length: ri(2, 4) }, () => ri(1, 9))]); } while (sum(a) % a.length); return { q: `The numbers of goals a team scored in its matches were ${list(a)}. Work out the mean number of goals.`, kind: "num", ans: sum(a) / a.length, hint: "Add up all the goals, including both repeated values, then divide by the number of matches.", w: [`~${a.join(" + ")} = ${sum(a)}~`, `~${sum(a)} ÷ ${a.length} = ${sum(a) / a.length}~`, `**${sum(a) / a.length}**`] }; },
      () => { let a; do a = Array.from({ length: 4 }, () => r6(ri(11, 59) / 10)); while (Math.round(sum(a) * 10) % 4); const m = r6(sum(a) / 4); return { q: `Work out the mean: ${list(a)}`, kind: "num", ans: m, hint: "Add them up, then divide by 4.", w: [`~${a.map(v => show(v)).join(" + ")} = ${show(sum(a))}~`, `~${show(sum(a))} ÷ 4 = ${show(m)}~`, `**${show(m)}**`] }; },
      () => { const n = ri(4, 12), m = ri(3, 25), [t, u] = pick([["The mean number of books read by %n students is %m. How many books did they read altogether?", ""], ["The mean mass of %n parcels is %m kg. What is the total mass?", "kg"]]);
        return { q: t.replace("%n", n).replace("%m", m), kind: "num", ans: n * m, unit: u || undefined, hint: "Total = mean × how many.", w: [`~${m} × ${n} = ${n * m}~`, `**${n * m}${u ? " " + u : ""}**`] }; },
      () => { const n = ri(4, 6), m = ri(5, 15); let a; do a = Array.from({ length: n - 1 }, () => ri(1, 2 * m)); while (n * m - sum(a) < 1); const x = n * m - sum(a);
        return { q: `The mean of ${n} numbers is ${m}. ${n - 1} of the numbers are ${list(a)}. What is the missing number?`, kind: "num", ans: x, hint: "Find the total from the mean first. Then take away the numbers you know.", w: [`Total: ~${m} × ${n} = ${n * m}~`, `~${n * m} − ${sum(a)} = ${x}~`, `**${x}**`] }; }
    ]
  };

  // ---------- Tables and charts ----------
  window.PRACTICE["y7-tables-charts"] = {
    M899: [
      () => { const [h, L] = cats(), f = freqs(5), k = ri(0, 4); return { q: `How many students chose ${L[k]}?`, svg: ftab(h, L, f), kind: "num", ans: f[k], hint: "Find the row, then read across to the frequency.", w: [`**${f[k]}**`] }; },
      () => { const s = [1, 2, 3, 4, 5, 6], f = freqs(6), k = ri(0, 5); return { q: `Some children played a game. The table shows their scores. How many children scored ${s[k]}?`, svg: htab("Score", s, f), kind: "num", ans: f[k], hint: "Frequency means how many.", w: [`**${f[k]}**`] }; },
      () => { const [h, L] = cats(), f = freqs(5), hi = Math.random() < 0.5, v = hi ? Math.max(...f) : Math.min(...f), ans = L[f.indexOf(v)];
        return { q: `Which ${h.toLowerCase()} was ${hi ? "the most" : "the least"} popular?`, svg: ftab(h, L, f), kind: "pick", opts: L, ans: [ans], hint: `Look for the ${hi ? "highest" : "lowest"} frequency.`, w: [`${ans} has frequency ${v}.`, `**${ans}**`] }; },
      () => { const [h, L] = cats(), f = freqs(5); return { q: "How many people were asked altogether?", svg: ftab(h, L, f), kind: "num", ans: sum(f), hint: "Add up all the frequencies.", w: [`~${f.join(" + ")} = ${sum(f)}~`, `**${sum(f)}**`] }; },
      () => { const g = [[ri(3, 15), ri(3, 15), ri(3, 15)], [ri(3, 15), ri(3, 15), ri(3, 15)]], cs = ["Walk", "Bus", "Car"], tot = g.map(sum), col = [0, 1, 2].map(j => g[0][j] + g[1][j]), all = sum(tot), t = ri(0, 2), j = ri(0, 2), r = ri(0, 1), who = ["boys", "girls"][r];
        const svg = C().tab([["", ...cs, "Total"], ["Boys", ...g[0].map(String), String(tot[0])], ["Girls", ...g[1].map(String), String(tot[1])], ["Total", ...col.map(String), String(all)]], "Two-way table of how students travel to school", [90, 72, 72, 72, 72]);
        const [q, ans] = t === 0 ? [`How many ${who} travel by ${cs[j].toLowerCase()}?`, g[r][j]] : t === 1 ? [`How many students travel by ${cs[j].toLowerCase()} altogether?`, col[j]] : ["How many students are there altogether?", all];
        return { q, svg, kind: "num", ans, hint: "Find the right row and column, and read where they meet.", w: [`**${ans}**`] }; },
      () => { const g = [[ri(3, 15), ri(3, 15), ri(3, 15)], [ri(3, 15), ri(3, 15), ri(3, 15)]], cs = ["Walk", "Bus", "Car"], tot = g.map(sum), col = [0, 1, 2].map(j => g[0][j] + g[1][j]), all = sum(tot), r = ri(0, 1), j = ri(0, 2);
        const cell = (i, k) => i === r && k === j ? "?" : String(g[i][k]);
        const svg = C().tab([["", ...cs, "Total"], ["Boys", cell(0, 0), cell(0, 1), cell(0, 2), String(tot[0])], ["Girls", cell(1, 0), cell(1, 1), cell(1, 2), String(tot[1])], ["Total", ...col.map(String), String(all)]], "Two-way table with a missing value", [90, 72, 72, 72, 72]);
        return { q: "Work out the missing value in the two-way table.", svg, kind: "num", ans: g[r][j], hint: "Use the total of that row (or column) and take away the numbers you know.", w: [`~${tot[r]} − ${g[r].filter((_, k) => k !== j).join(" − ")} = ${g[r][j]}~`, `**${g[r][j]}**`] }; }
    ],
    M597: [
      () => { const L = COL.slice(0, 3), a = Array.from({ length: ri(14, 20) }, () => pick(L)), k = pick(L), n = a.filter(x => x === k).length;
        return { q: `Here are the colours of some cars: ${a.join(", ")}. In a tally chart, how many tally marks go next to ${k}?`, kind: "num", ans: n, hint: "Cross each one off as you count it.", w: [`${k} appears ${n} times.`, `**${n}**`] }; },
      () => { const [h, L] = cats(), f = freqs(4), k = ri(0, 3); return { q: `What is the frequency for ${L[k]}?`, svg: tally(h, L.slice(0, 4), f), kind: "num", ans: f[k], hint: "Each gate (four lines with one across) is 5.", w: [`**${f[k]}**`] }; },
      () => { const [h, L] = cats(), f = freqs(4), k = ri(0, 3), tot = sum(f);
        const svg = C().tab([[h, "Tally", "Frequency"], ...L.slice(0, 4).map((l, i) => [l, i === k ? "" : "T:" + f[i], i === k ? "?" : String(f[i])]), ["Total", "", String(tot)]], "Tally and frequency table with one row missing", [110, 150, 100]);
        return { q: `The table shows the results of a survey. Work out the missing frequency.`, svg, kind: "num", ans: f[k], hint: "Take the other frequencies away from the total.", w: [`~${tot} − ${f.filter((_, i) => i !== k).join(" − ")} = ${f[k]}~`, `**${f[k]}**`] }; }
    ],
    M644: [
      () => { const key = pick([2, 4, 10]), v = key * ri(1, 6) + (key === 2 ? 1 : key / 2) * ri(0, 1), n = v / key;
        return { q: `In a pictogram, one circle stands for ${key} people. How many circles do you draw for ${v} people?`, kind: "num", ans: n, hint: `Divide by ${key}. A half circle is allowed.`, w: [`~${v} ÷ ${key} = ${show(n)}~`, `**${show(n)}**`] }; },
      () => { const key = pick([2, 4, 10]), L = DAYS, vals = L.map(() => key * ri(1, 5) + (Math.random() < 0.3 ? key / 2 : 0)), k = ri(0, 4);
        return { q: `The pictogram shows how many books a library lent each day. How many books were lent on ${L[k]}?`, svg: C().picto(L.map((l, i) => [l, vals[i]]), key, "books", null, 6), kind: "num", ans: vals[k], hint: `Each full circle is ${key} books. Half a circle is ${key / 2}.`, w: [`~${show(vals[k] / key)} × ${key} = ${vals[k]}~`, `**${vals[k]}**`] }; }
    ],
    M460: [
      () => { const f = DAYS.map(() => ri(2, 12)), k = ri(0, 4), tot = sum(f); return { q: `The bar chart shows how many cakes were sold. ${tot} cakes were sold altogether. The bar for ${FD[k]} is missing. How tall should it be?`, svg: C().bars({ cats: DAYS, series: [f.map((v, i) => i === k ? null : v)], ymax: 14, ystep: 2, yt: "Cakes sold" }), kind: "num", ans: f[k], hint: "Add up the bars you can see, then take that from the total.", w: [`~${tot} − ${sum(f) - f[k]} = ${f[k]}~`, `**${f[k]}**`] }; },
      () => { const b = DAYS.slice(0, 4).map(() => ri(2, 12)), g = DAYS.slice(0, 4).map(() => ri(2, 12)), k = ri(0, 3), gm = Math.random() < 0.5, tot = sum(gm ? g : b), miss = gm ? g[k] : b[k];
        return { q: `The dual bar chart shows how many boys and girls went to a club. ${tot} ${gm ? "girls" : "boys"} went altogether. The ${gm ? "girls'" : "boys'"} bar for ${FD[k]} is missing. How tall should it be?`, svg: C().bars({ cats: DAYS.slice(0, 4), series: [b.map((v, i) => !gm && i === k ? null : v), g.map((v, i) => gm && i === k ? null : v)], names: ["Boys", "Girls"], ymax: 14, ystep: 2 }), kind: "num", ans: miss, hint: "Only add the bars for the same group.", w: [`~${tot} − ${tot - miss} = ${miss}~`, `**${miss}**`] }; },
      () => { const rows = ["0–9", "10–19", "20–29", "30–39"], Lv = rows.map(() => ri(1, 9)), Rv = rows.map(() => ri(1, 9)), k = ri(0, 3), right = Math.random() < 0.5, tot = sum(right ? Rv : Lv), miss = right ? Rv[k] : Lv[k];
        return { q: `The back-to-back bar chart shows the ages of people at two parties. ${tot} people went to ${right ? "Party B" : "Party A"}. The bar for ages ${rows[k]} is missing on that side. How long should it be?`, svg: C().backBars({ rows, L: Lv.map((v, i) => !right && i === k ? null : v), R: Rv.map((v, i) => right && i === k ? null : v), names: ["Party A", "Party B"], max: 10, step: 2 }), kind: "num", ans: miss, hint: "Add up the bars on that side, then take the answer from the total.", w: [`~${tot} − ${tot - miss} = ${miss}~`, `**${miss}**`] }; },
      () => { const b = DAYS.slice(0, 4).map(() => ri(2, 8)), g = DAYS.slice(0, 4).map(() => ri(2, 8)), k = ri(0, 3), tot = b[k] + g[k];
        return { q: `The stacked bar chart shows boys and girls at a club. ${tot} children went on ${FD[k]}. The girls' part of that bar is missing. How many girls went on ${FD[k]}?`, svg: C().bars({ cats: DAYS.slice(0, 4), series: [b, g.map((v, i) => i === k ? null : v)], names: ["Boys", "Girls"], stacked: true, ymax: 16, ystep: 2 }), kind: "num", ans: g[k], hint: "The whole bar is the total. Take away the boys' part.", w: [`~${tot} − ${b[k]} = ${g[k]}~`, `**${g[k]}**`] }; }
    ],
    M738: [
      () => { const f = DAYS.map(() => ri(2, 12)); let a, b; do { a = ri(0, 4); b = ri(0, 4); } while (f[a] <= f[b]);
        return { q: `The bar chart shows how many cakes were sold. How many more cakes were sold on ${FD[a]} than on ${FD[b]}?`, svg: C().bars({ cats: DAYS, series: [f], ymax: 14, ystep: 2, yt: "Cakes sold" }), kind: "num", ans: f[a] - f[b], hint: "Read both bars, then subtract.", w: [`~${f[a]} − ${f[b]} = ${f[a] - f[b]}~`, `**${f[a] - f[b]}**`] }; },
      () => { const b = DAYS.slice(0, 4).map(() => ri(2, 12)), g = DAYS.slice(0, 4).map(() => ri(2, 12)), k = ri(0, 3);
        return { q: `The dual bar chart shows boys and girls at a club. How many children went on ${FD[k]} altogether?`, svg: C().bars({ cats: DAYS.slice(0, 4), series: [b, g], names: ["Boys", "Girls"], ymax: 14, ystep: 2 }), kind: "num", ans: b[k] + g[k], hint: "Read the two bars for that day and add.", w: [`~${b[k]} + ${g[k]} = ${b[k] + g[k]}~`, `**${b[k] + g[k]}**`] }; },
      () => { const rows = ["0–9", "10–19", "20–29", "30–39"], Lv = rows.map(() => ri(1, 9)), Rv = rows.map(() => ri(1, 9)), right = Math.random() < 0.5;
        return { q: `The back-to-back bar chart shows the ages of people at two parties. How many people went to ${right ? "Party B" : "Party A"}?`, svg: C().backBars({ rows, L: Lv, R: Rv, names: ["Party A", "Party B"], max: 10, step: 2 }), kind: "num", ans: sum(right ? Rv : Lv), hint: "Add up all the bars on that side.", w: [`~${(right ? Rv : Lv).join(" + ")} = ${sum(right ? Rv : Lv)}~`, `**${sum(right ? Rv : Lv)}**`] }; },
      () => { const b = DAYS.slice(0, 4).map(() => ri(2, 8)), g = DAYS.slice(0, 4).map(() => ri(2, 8)), k = ri(0, 3);
        return { q: `The stacked bar chart shows boys and girls at a club. How many girls went on ${FD[k]}?`, svg: C().bars({ cats: DAYS.slice(0, 4), series: [b, g], names: ["Boys", "Girls"], stacked: true, ymax: 16, ystep: 2 }), kind: "num", ans: g[k], hint: "The girls' part starts where the boys' part ends. Subtract.", w: [`Top of bar ${b[k] + g[k]}, boys ${b[k]}`, `~${b[k] + g[k]} − ${b[k]} = ${g[k]}~`, `**${g[k]}**`] }; }
    ]
  };

  // ---------- Collecting data ----------
  const fq = (vals, f) => { const svg = htab("Value", vals, f); const N = sum(f), all = vals.flatMap((v, i) => Array(f[i]).fill(v)); return { svg, N, all }; };
  window.PRACTICE["y7-collecting-data-y7"] = {
    M945: [
      () => { const L = PETS.slice(0, 4), a = Array.from({ length: ri(15, 22) }, () => pick(L)), k = pick(L), n = a.filter(x => x === k).length;
        return { q: `Some students named their favourite pet: ${a.join(", ")}. Complete a tally chart. What is the frequency for ${k}?`, kind: "num", ans: n, hint: "Go through the list once, making a tally mark for each one.", w: [`${k} appears ${n} times.`, `**${n}**`] }; },
      () => { const a = Array.from({ length: ri(15, 22) }, () => ri(0, 5)), k = ri(0, 5), n = a.filter(x => x === k).length;
        return { q: `The numbers of pets owned by some students are: ${list(a)}. In a tally chart, what is the frequency for ${k} pets?`, kind: "num", ans: n, hint: "Count how many times the number appears.", w: [`${k} appears ${n} times.`, `**${n}**`] }; },
      () => { const a = Array.from({ length: ri(16, 22) }, () => ri(1, 49)), gs = ["1–9", "10–19", "20–29", "30–39", "40–49"], k = ri(0, 4), lo = k ? 10 * k : 1, hi = 10 * k + 9, n = a.filter(x => x >= lo && x <= hi).length;
        return { q: `Some test scores are: ${list(a)}. They are put in a grouped tally chart with groups 1–9, 10–19, 20–29, 30–39 and 40–49. What is the frequency for ${gs[k]}?`, kind: "num", ans: n, hint: `Count the scores from ${lo} to ${hi}, including both.`, w: [`Scores ${lo} to ${hi}: ${list(a.filter(x => x >= lo && x <= hi)) || "none"}`, `**${n}**`] }; }
    ],
    M127: [
      () => { const [h, L] = cats(), f = freqs(5), m = L[f.indexOf(Math.max(...f))]; return { q: `What is the modal ${h.toLowerCase()}?`, svg: ftab(h, L, f), kind: "pick", opts: L, ans: [m], hint: "The mode has the highest frequency.", w: [`**${m}**`] }; },
      () => { const v = [0, 1, 2, 3, 4], f = freqs(5), m = v[f.indexOf(Math.max(...f))]; return { q: "The table shows the number of brothers and sisters some students have. What is the mode?", svg: htab("Number", v, f), kind: "num", ans: m, hint: "The mode is the value with the highest frequency, not the frequency itself.", w: [`The highest frequency is ${Math.max(...f)}, for ${m}.`, `**${m}**`] }; },
      () => { const v = [1, 2, 3, 4, 5]; let f; do f = v.map(() => ri(1, 8)); while (sum(f) % 2 === 0); const { svg, N, all } = fq(v, f), m = med(all);
        return { q: "Find the median from the frequency table.", svg, kind: "num", ans: m, hint: `There are ${N} values. The median is value number ${(N + 1) / 2}. Count along the frequencies.`, w: [`${N} values, so the median is the ${(N + 1) / 2}th.`, `**${m}**`] }; },
      () => { const v = [1, 2, 3, 4, 5]; let f; do f = v.map(() => ri(1, 8)); while (sum(f) % 2); const { svg, N, all } = fq(v, f), m = med(all);
        return { q: "Find the median from the frequency table.", svg, kind: "num", ans: m, hint: `There are ${N} values. The median is halfway between values ${N / 2} and ${N / 2 + 1}.`, w: [`Values ${N / 2} and ${N / 2 + 1} are ${show(srt(all)[N / 2 - 1])} and ${show(srt(all)[N / 2])}.`, `**${show(m)}**`] }; },
      () => { const v = [1, 2, 3, 4, 5]; let f; do f = v.map(() => ri(1, 8)); while ((sum(v.map((x, i) => x * f[i])) * 10) % sum(f)); const t = sum(v.map((x, i) => x * f[i])), N = sum(f), m = r6(t / N);
        return { q: "Work out the mean from the frequency table.", svg: htab("Value", v, f), kind: "num", ans: m, hint: "Multiply each value by its frequency and add them up. Then divide by the total frequency.", w: [`Total: ~${v.map((x, i) => `${x} × ${f[i]}`).join(" + ")} = ${t}~`, `~${t} ÷ ${N} = ${show(m)}~`, `**${show(m)}**`] }; },
      () => { const v = [0, 1, 2, 3, 4]; let f; do { f = v.map(() => ri(1, 8)); f[ri(1, 4)] = 0; } while ((sum(v.map((x, i) => x * f[i])) * 10) % sum(f)); const t = sum(v.map((x, i) => x * f[i])), N = sum(f), m = r6(t / N);
        return { q: "Work out the mean number of goals per match from the frequency table.", svg: htab("Goals", v, f), kind: "num", ans: m, hint: "A frequency of 0 adds nothing. Divide by the total frequency.", w: [`Total goals: ~${v.map((x, i) => `${x} × ${f[i]}`).join(" + ")} = ${t}~`, `Matches: ${N}`, `~${t} ÷ ${N} = ${show(m)}~`, `**${show(m)}**`] }; },
      () => { const v = [1, 2, 3, 4, 5, 6], f = v.map(() => ri(0, 6)); f[ri(0, 1)] ||= 2; f[ri(4, 5)] ||= 3; const used = v.filter((_, i) => f[i] > 0), R = Math.max(...used) - Math.min(...used);
        return { q: "Work out the range of the data in the frequency table.", svg: htab("Value", v, f), kind: "num", ans: R, hint: "Range = largest value − smallest value. Ignore any value with frequency 0.", w: [`Largest ${Math.max(...used)}, smallest ${Math.min(...used)}`, `**${R}**`] }; }
    ],
    M440: [
      () => { const [d, avg, ok] = pick([["favourite colours", "mean", "No"], ["favourite colours", "mode", "Yes"], ["shoe sizes", "mean", "Yes"], ["types of pet", "mean", "No"], ["heights", "mode", "Yes"], ["months of birthdays", "mean", "No"]]);
        return { q: `Can you work out the ${avg} of some students' ${d}?`, kind: "pick", opts: ["Yes", "No"], ans: [ok], hint: "The mean needs numbers. The mode works for numbers and for words.", w: [ok === "Yes" ? `Yes, the ${avg} can be found.` : "No. You can't add up words, so there is no mean.", `**${ok}**`] }; },
      () => { const m = ri(10, 20), a = Array.from({ length: 5 }, () => m + ri(-2, 2)), b = Array.from({ length: 5 }, () => m + ri(-8, 8)), Ra = Math.max(...a) - Math.min(...a), Rb = Math.max(...b) - Math.min(...b); if (Ra === Rb) return window.PRACTICE["y7-collecting-data-y7"].M440[1]();
        const ans = Ra < Rb ? "Amy" : "Ben";
        return { q: `Amy's scores: ${list(a)}. Ben's scores: ${list(b)}. Use the range to decide who is more consistent.`, kind: "pick", opts: ["Amy", "Ben"], ans: [ans], hint: "A smaller range means the scores are closer together, so more consistent.", w: [`Amy's range: ${Ra}. Ben's range: ${Rb}.`, `**${ans}**`] }; },
      () => { let a; do a = Array.from({ length: 5 }, () => ri(10, 20)); while (sum(a) % 5); const o = pick([ri(60, 90), ri(1, 3)]), all = shuffle([...a, o]), m1 = sum(a) / 5, m2 = r6(sum(all) / 6);
        return { q: `Here are some numbers: ${list(all)}. One value is an outlier. Which one?`, kind: "pick", opts: srt([...new Set(all)]).map(String), ans: [String(o)], hint: "An outlier is a value a long way from all the others.", w: [`${o} is far away from the rest.`, `**${o}**`] }; }
    ]
  };
})();
