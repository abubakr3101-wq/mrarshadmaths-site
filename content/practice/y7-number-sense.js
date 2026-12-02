// Self-marking practice for Year 7 Number sense. One generator per Sparx learning point, in the Sparx order.
(() => {
  const { ri, pick, shuffle, distinct, fromInt, show, roundInt, words, ONES } = window.PR;
  const nl = (o, label) => window.Y7D.nline(o, label);
  const asc = a => a.slice().sort((x, y) => x - y);
  const order = (vals, f = show) => ({ kind: "order", opts: shuffle(vals.map(v => f(v))), ans: asc(vals).map(v => f(v)) });

  window.PRACTICE["y7-number-sense"] = {
    /* ---------- M763 Using number lines ---------- */
    M763: [
      // Identifying a missing integer on a number line
      () => {
        const step = pick([1, 2, 5, 10, 20, 25, 50, 100]), start = step * ri(0, 12);
        if (Math.random() < 0.5) {
          const n = ri(5, 8), k = ri(3, n), ans = start + k * step;
          const count = Array.from({ length: k - 1 }, (_, j) => show(start + (j + 2) * step));
          return {
            q: "What number goes in the box?", kind: "num", ans,
            svg: nl({ min: start, max: start + n * step, step, labels: [start, start + step], box: ans }, `Number line with ${n} equal gaps. ${show(start)} and ${show(start + step)} are labelled. There is a box on one of the marks.`),
            w: [`Each gap: ${show(start + step)} − ${show(start)} = ${show(step)}`, `Count on from ${show(start + step)}: ${count.join(", ")}`, `**${show(ans)}**`]
          };
        }
        const n = pick([4, 5]), end = start + n * step, k = ri(1, n - 1), ans = start + k * step;
        return {
          q: "What number goes in the box?", kind: "num", ans,
          svg: nl({ min: start, max: end, step, labels: [start, end], box: ans }, `Number line from ${show(start)} to ${show(end)} with ${n} equal gaps and a box on one of the marks.`),
          hint: `From ${show(start)} to ${show(end)} is ${show(end - start)}. Count the gaps, then share ${show(end - start)} between them.`,
          w: [`From ${show(start)} to ${show(end)} is ${show(end - start)}`, `There are ${n} gaps, so each gap is ~${show(end - start)} ÷ ${n} = ${show(step)}~`, `Count ${k} gap${k > 1 ? "s" : ""} on from ${show(start)}`, `**${show(ans)}**`]
        };
      },
      // Identifying a missing decimal on a number line
      () => {
        const m = ri(0, 12), g = pick([10, 10, 5, 4, 2]), step = 1 / g, k = ri(1, g - 1), ans = m + k * step;
        return {
          q: "What number goes in the box?", kind: "num", ans,
          svg: nl({ min: m, max: m + 1, step, labels: [m, m + 1], box: Math.round(ans * 1000) / 1000, u: g <= 5 ? 90 : 46 }, `Number line from ${m} to ${m + 1} with ${g} equal gaps and a box on one of the marks.`),
          w: [`From ${m} to ${m + 1} there are ${g} gaps`, `Each gap: 1 ÷ ${g} = ${show(step)}`, `Count ${k} gap${k > 1 ? "s" : ""} on from ${m}: ${show(k * step)} more than ${m}`, `**${show(ans)}**`]
        };
      },
      // Adding two decimals using a number line
      () => {
        const m = ri(0, 8), aT = ri(5, 9), bT = ri(11 - aT, 9);
        const A = 10 * m + aT, S = A + bT;
        if (S % 10 === 0) return window.PRACTICE["y7-number-sense"].M763[2]();
        const a = A / 10, b = bT / 10, up = Math.ceil(a), first = Math.round((up - a) * 10) / 10, rest = Math.round((b - first) * 10) / 10;
        const line = { min: (A - 1) / 10, max: (S + 1) / 10, step: 0.1, labels: "all" };
        return {
          q: `Work out ~${show(a)} + ${show(b)}~ using the number line.`, kind: "num", ans: S / 10,
          svg: nl(line, `Number line from ${show(line.min)} to ${show(line.max)} going up in 0.1s.`),
          w: [`Jump to the next whole number: ~${show(a)} + ${show(first)} = ${up}~`, `${show(b)} − ${show(first)} = ${show(rest)} still to add`, `~${up} + ${show(rest)} = ${show(S / 10)}~`, `**${show(S / 10)}**`],
          wsvg: nl({ ...line, jumps: [[a, up, "+" + show(first)], [up, S / 10, "+" + show(rest)]] }, `Jumps of ${show(first)} and ${show(rest)} on the number line.`)
        };
      },
      // Identifying the midpoint between two integers on a number line
      () => {
        const tens = Math.random() < 0.3, a = tens ? 10 * ri(1, 9) : ri(1, 40), b = tens ? a + 10 : a + 1, mid = (a + b) / 2;
        return {
          q: `The arrow is pointing to the number halfway between ${a} and ${b}. What number is the arrow pointing to?`, kind: "num", ans: mid,
          svg: nl({ min: a, max: b, step: (b - a) / 2, u: 150, arrow: mid, labels: [a, b] }, `Number line from ${a} to ${b} with an arrow halfway between them.`),
          hint: tens ? `How far is it from ${a} to ${b}? Halve it.` : "Halfway between two whole numbers next to each other is a .5 number.",
          w: tens ? [`From ${a} to ${b} is 10`, `Half of 10 is 5, so halfway is ${a} + 5`, `**${mid}**`] : [`Halfway between two whole numbers next to each other is .5`, `**${show(mid)}**`]
        };
      }
    ],

    /* ---------- M704 Integer place value ---------- */
    M704: [
      // Ordering 3-digit integers
      () => {
        const [h1, h2] = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 2);
        const vals = [...distinct(2, () => 100 * h1 + ri(0, 99)), ...distinct(2, () => 100 * h2 + ri(0, 99))];
        return { q: "Put these numbers in order of size, starting with the smallest.", ...order(vals),
          w: ["Compare the hundreds digits first.", "If they match, compare the tens, then the ones.", `**${asc(vals).join(", ")}**`] };
      },
      // Partitioning a 3-digit integer
      () => {
        const h = ri(1, 9), t = ri(1, 9), o = ri(1, 9), n = 100 * h + 10 * t + o, parts = [100 * h, 10 * t, o], gap = ri(0, 2);
        return {
          q: "Write down the number that should go in the box.", kind: "num", ans: parts[gap],
          line: `${n} = ${parts.map((p, i) => i === gap ? "□" : p).join(" + ")}`,
          hint: "Split the number into hundreds, tens and ones.",
          w: [`${n} is ${h} hundreds, ${t} tens and ${o} ones`, `~${n} = ${parts.join(" + ")}~`, `**${parts[gap]}**`]
        };
      },
      // Writing a 3-digit integer in figures, including a zero
      () => {
        const h = ri(1, 9), zeroTens = Math.random() < 0.6, t = zeroTens ? 0 : ri(1, 9), o = zeroTens ? ri(1, 9) : 0, n = 100 * h + 10 * t + o;
        return {
          q: `Write ${words(n)} in figures.`, kind: "num", ans: n,
          hint: "Write the hundreds, tens and ones digits. If there are none of one of them, write a 0 in that column.",
          w: [`${h} hundreds, ${t} tens and ${o} ones`, zeroTens ? "There are no tens, so put a 0 in the tens column." : "There are no ones, so put a 0 in the ones column.", `**${n}**`]
        };
      },
      // Writing a large integer in figures, including multiple zeros
      () => {
        const m = ri(1, 9), th = pick([ri(1, 9), ri(10, 99), 100 * ri(1, 9)]), r = pick([ri(1, 9), ri(10, 99), 100 * ri(1, 9) + ri(1, 9)]);
        const n = m * 1e6 + th * 1000 + r, s = show(n);
        return {
          q: `Write down the number ${words(n)} in figures.`, kind: "num", ans: n,
          hint: "After the millions, the thousands and the last part each need three digits. Fill any gaps with zeros.",
          w: [`Millions: ${m}`, `Thousands: ${th}, written as ${String(th).padStart(3, "0")}`, `Then: ${r}, written as ${String(r).padStart(3, "0")}`, "Every group after the millions needs three digits, so fill the gaps with zeros.", `**${s}**`]
        };
      }
    ],

    /* ---------- M522 Decimal place value ---------- */
    M522: [
      // Writing a decimal in figures when given the number of ones and tenths
      () => {
        const o = ri(1, 9), t = ri(1, 9), ans = o + t / 10;
        const said = Math.random() < 0.7 ? `${ONES[o]} ones and ${ONES[t]} tenths` : `${ONES[t]} tenths and ${ONES[o]} ones`;
        return { q: `Write, in figures, the number that has only ${said}.`, kind: "num", ans,
          hint: "The ones go before the decimal point. The tenths go straight after it.",
          w: [`${o} ones is ${o}`, `${t} tenths is 0.${t}`, `**${show(ans)}**`] };
      },
      // Ordering decimals with 1 d.p.
      () => {
        const w = ri(0, 15), vals = distinct(4, () => ri(1, 9)).map(t => w + t / 10);
        return { q: "Write these numbers in order, starting with the smallest.", ...order(vals),
          w: [`They all start with ${w}, so compare the tenths.`, `**${asc(vals).map(v => show(v)).join(", ")}**`] };
      },
      // Ordering decimals with up to 2 d.p.
      () => {
        const w = ri(1, 15), t = ri(2, 8);
        const hs = [10 * t, 10 * (t - 1) + ri(5, 9), 10 * t + ri(1, 9), ...distinct(4, () => 10 * ri(1, 9) + ri(1, 9))];
        const uniq = [...new Set(hs)].slice(0, 5), vals = uniq.map(h => w + h / 100);
        return { q: "Write these decimals in ascending order.", ...order(vals),
          w: ["Ascending means smallest first.", "Compare the tenths first, then the hundredths.", `${show(w + t / 10)} is the same as ${show(w + t / 10, 2)}`, `**${asc(vals).map(v => show(v)).join(", ")}**`] };
      },
      // Writing a decimal from words when given the number of hundreds, ones and tenths
      () => {
        const h = ri(1, 9), o = ri(1, 9), t = ri(1, 9), ans = 100 * h + o + t / 10;
        const bits = shuffle([`${t} tenths`, `${o} ones`, `${h} hundreds`]);
        return { q: `Write, in figures, the decimal which has ${bits[0]}, ${bits[1]} and ${bits[2]}.`, kind: "num", ans,
          hint: "Put each digit in its column: hundreds, tens, ones, then tenths after the decimal point. An empty column needs a 0.",
          w: [`Hundreds: ${h}, tens: 0, ones: ${o}, tenths: ${t}`, "There are no tens, so put a 0 in the tens column.", `**${show(ans)}**`] };
      }
    ],

    /* ---------- M527 Ordering negative numbers ---------- */
    M527: [
      // Comparing temperatures using a thermometer
      () => {
        const both = Math.random() < 0.6, a = -ri(1, 12), b = both ? -ri(1, 12) : ri(1, 12);
        if (a === b) return window.PRACTICE["y7-number-sense"].M527[0]();
        const low = Math.random() < 0.75, ansV = low ? Math.min(a, b) : Math.max(a, b);
        const opts = shuffle([a, b]).map(v => show(v) + " °C"), lo = Math.min(a, b, 0) - 1, hi = Math.max(a, b, 0) + 1;
        return {
          q: `Which temperature is ${low ? "lower" : "higher"}?`, kind: "pick", opts, ans: [show(ansV) + " °C"],
          hint: "Picture a thermometer. The further below 0, the colder (lower) the temperature.",
          w: [`On a thermometer, ${show(Math.min(a, b))} °C is further down than ${show(Math.max(a, b))} °C.`, `**${show(ansV)} °C** is ${low ? "lower" : "higher"}`],
          wsvg: nl({ min: lo, max: hi, step: 1, labels: [lo, 0, hi], marks: [[a, show(a)], [b, show(b)]], u: Math.min(40, 480 / (hi - lo)) }, `Number line with ${show(a)} and ${show(b)} marked.`)
        };
      },
      // Ordering positive and negative integers using a number line
      () => {
        const vals = [...distinct(3, () => -ri(1, 9)), ...distinct(2, () => ri(0, 9))];
        return { q: "Put these numbers in order, starting with the lowest.", ...order(vals),
          w: ["Negative numbers are to the left of 0 on a number line.", "The bigger the number after the minus sign, the lower it is.", `**${asc(vals).map(v => show(v)).join(", ")}**`],
          wsvg: nl({ min: -10, max: 10, step: 1, labels: [-10, -5, 0, 5, 10], marks: vals.map(v => [v, ""]), u: 24 }, "Number line from −10 to 10 with the numbers marked.") };
      },
      // Labelling a negative integer marked on a number line
      () => {
        const wide = Math.random() < 0.5, min = wide ? -10 : -5, max = wide ? 10 : 5, step = wide ? 1 : 1;
        let a; do { a = -ri(1, -min - 1); } while (wide && a % 5 === 0);
        const labels = wide ? [-10, -5, 0, 5, 10] : [0, 5];
        return {
          q: "What number is the arrow pointing to?", kind: "num", neg: true, ans: a,
          svg: nl({ min, max, step, labels, arrow: a, u: wide ? 26 : 46 }, `Number line from ${show(min)} to ${max} with an arrow pointing to a mark left of 0.`),
          w: ["Each mark is 1.", `Count back from 0: ${Array.from({ length: -a }, (_, j) => show(-(j + 1))).join(", ")}`, `**${show(a)}**`]
        };
      },
      // Using inequality symbols to complete statements involving negative numbers
      () => {
        const kind = ri(0, 2);
        let a, b;
        if (kind === 0) { [a, b] = distinct(2, () => -ri(1, 15)); }
        else if (kind === 1) { a = -ri(1, 12); b = ri(1, 12); }
        else { a = -ri(1, 12); b = 0; }
        if (Math.random() < 0.5) [a, b] = [b, a];
        const sym = a < b ? "<" : ">";
        return {
          q: "Write < or > in the box to make the statement correct.", kind: "pick", line: `${show(a)} □ ${show(b)}`,
          opts: ["<", ">"], ans: [sym], big: true,
          hint: "< means \"is less than\". On a number line, the number further to the left is smaller.",
          w: [`${show(Math.min(a, b))} is further left on the number line, so it is smaller.`, `< means "is less than". > means "is greater than".`, `**${show(a)} ${sym} ${show(b)}**`]
        };
      },
      // Ordering positive and negative integers with up to three digits
      () => {
        const d = ri(2, 9);
        const cand = [-d, -(10 * ri(1, 9) + d), -100 * ri(1, 9), 10 * ri(1, 9) + ri(0, 9), 10 * ri(2, 9), 100 * ri(1, 9) + 10 * ri(0, 9)];
        const vals = [...new Set(cand)];
        if (vals.length < 6) return window.PRACTICE["y7-number-sense"].M527[4]();
        return { q: "Write these numbers in ascending order.", ...order(vals),
          w: ["Ascending means smallest first.", "The negative numbers come first. The bigger the number after the minus sign, the smaller it is.", `**${asc(vals).map(v => show(v)).join(", ")}**`] };
      },
      // Ordering positive and negative integers and decimals
      () => {
        const [a, b] = shuffle([2, 3, 4, 5, 6, 7, 8]).slice(0, 2), [x, y] = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 2);
        const vals = [-(a + x / 10), -(a + y / 10), -b, -(b + ri(1, 9) / 10), ri(1, 9) + ri(1, 9) / 10, ri(1, 9) + ri(1, 9) / 10];
        const u = [...new Set(vals.map(v => Math.round(v * 10)))].map(v => v / 10);
        if (u.length < 6) return window.PRACTICE["y7-number-sense"].M527[5]();
        return { q: "Write these numbers in ascending order.", ...order(u),
          w: ["Negatives first, then positives.", `For negatives, the bigger the number after the minus sign, the smaller it is: ~${show(-(a + Math.max(x, y) / 10))} < ${show(-(a + Math.min(x, y) / 10))}~`, `**${asc(u).map(v => show(v)).join(", ")}**`] };
      }
    ],

    /* ---------- M111 Rounding integers ---------- */
    M111: [
      // Rounding to the nearest 10
      () => {
        let n; do { n = Math.random() < 0.25 ? 10 * ri(2, 99) + 5 : ri(11, 999); } while (n % 10 === 0);
        const ans = roundInt(n, 0, -1), lo = n - n % 10, o = n % 10;
        return { q: `Round ${n} to the nearest 10.`, kind: "num", ans,
          w: [`${n} is between ${lo} and ${lo + 10}`, `The ones digit is ${o}, so round ${o >= 5 ? "up" : "down"}`, `**${ans}**`] };
      },
      // Rounding to the nearest 100
      () => {
        let n; do { n = Math.random() < 0.3 ? 100 * ri(1, 39) + 50 : ri(101, 4999); } while (n % 100 === 0);
        const ans = roundInt(n, 0, -2), lo = n - n % 100, t = Math.floor(n / 10) % 10;
        return { q: `Round ${show(n)} to the nearest 100.`, kind: "num", ans,
          w: [`${show(n)} is between ${show(lo)} and ${show(lo + 100)}`, `The tens digit is ${t}, so round ${t >= 5 ? "up" : "down"}`, `**${show(ans)}**`] };
      },
      // Identifying values which round to a given number
      () => {
        const T = 1000 * ri(4, 30), good = [T - ri(1, 499), T + ri(1, 499)];
        const bad = shuffle([T + ri(501, 999), T - ri(501, 999), T + 1000 + ri(1, 499)]).slice(0, 2);
        const all = good.concat(bad);
        return {
          q: `When rounded to the nearest 1000, which two of these numbers round to ${show(T)}?`, kind: "pick", pickN: 2,
          opts: shuffle(all.map(v => show(v))), ans: good.map(v => show(v)),
          w: [`Numbers from ${show(T - 500)} up to ${show(T + 499)} round to ${show(T)}.`, ...all.map(v => `${show(v)} rounds to ${show(roundInt(v, 0, -3))}`), `**${good.map(v => show(v)).join(" and ")}**`]
        };
      },
      // Rounding up to the nearest 100 when the hundreds digit is a 9
      () => {
        const v = ri(0, 2), d = ri(1, 9);
        const n = v === 0 ? 900 + ri(50, 99) : v === 1 ? 1000 * d + 900 + ri(50, 99) : 10000 * d + 9900 + ri(50, 99);
        const ans = roundInt(n, 0, -2), t = Math.floor(n / 10) % 10;
        return { q: `Round ${show(n)} to the nearest 100.`, kind: "num", ans,
          w: [`The tens digit is ${t}, so round up.`, "The hundreds digit is 9, so rounding up makes it 10. Carry 1 into the next column.", `**${show(ans)}**`] };
      }
    ],

    /* ---------- M431 Rounding decimals ---------- */
    M431: [
      // Rounding decimals to the nearest integer
      () => {
        const two = Math.random() < 0.5;
        let N; do { N = two ? ri(100, 4999) : ri(10, 499); } while (N % 10 === 0);
        const dp = two ? 2 : 1, ans = roundInt(N, dp, 0), tenth = Math.floor(N / (two ? 10 : 1)) % 10;
        return { q: `Round ${fromInt(N, dp)} to the nearest integer.`, kind: "num", ans, dp: 0,
          w: [`Look at the tenths digit: ${tenth}`, tenth >= 5 ? "It is 5 or more, so round up." : "It is 4 or less, so round down.", `**${ans}**`] };
      },
      // Rounding to 1 d.p.
      () => {
        const dp = pick([2, 3]);
        let N, R; do { N = ri(10 ** dp, 100 * 10 ** dp); R = roundInt(N, dp, 1); } while (N % 10 === 0 || R % 10 === 0);
        const next = Math.floor(N / 10 ** (dp - 2)) % 10;
        return { q: `What is ${fromInt(N, dp)} rounded to 1 decimal place?`, kind: "num", ans: R / 10, dp: 1,
          w: [`Look at the second decimal place: ${next}`, next >= 5 ? "It is 5 or more, so round up." : "It is 4 or less, so round down.", `**${fromInt(R, 1)}**`] };
      },
      // Rounding to 2 d.p.
      () => {
        const dp = pick([3, 4]);
        let N, R; do { N = ri(10 ** dp, 30 * 10 ** dp); R = roundInt(N, dp, 2); } while (N % 10 === 0 || R % 10 === 0);
        const next = Math.floor(N / 10 ** (dp - 3)) % 10;
        return { q: `Round ${fromInt(N, dp)} to 2 decimal places.`, kind: "num", ans: R / 100, dp: 2,
          w: [`Look at the third decimal place: ${next}`, next >= 5 ? "It is 5 or more, so round up." : "It is 4 or less, so round down.", `**${fromInt(R, 2)}**`] };
      },
      // Rounding a decimal to two different accuracies, rounding the original number each time
      () => {
        const w = ri(1, 30), a = ri(0, 8), N = w * 1000 + a * 100 + 40 + ri(5, 9);
        const r2 = roundInt(N, 3, 2), r1 = roundInt(N, 3, 1);
        return {
          q: `Round ${fromInt(N, 3)} to`, kind: "multi",
          hint: "Round the original number each time. Don't round your answer to (a).",
          parts: [{ label: "(a) 2 decimal places", ans: r2 / 100, dp: 2 }, { label: "(b) 1 decimal place", ans: r1 / 10, dp: 1 }],
          w: [`(a) The third decimal place is ${N % 10}, so round up: **${fromInt(r2, 2)}**`, `(b) Go back to the original number ${fromInt(N, 3)}. Don't round your answer to (a).`, `The second decimal place is 4, so round down: **${fromInt(r1, 1)}**`]
        };
      },
      // Rounding up when the digit is a 9
      () => {
        const v = ri(0, 2), w = ri(1, 99);
        let N, dp, to;
        if (v === 0) { N = w * 100 + ri(95, 99); dp = 2; to = 1; }
        else if (v === 1) { N = (w % 20 + 1) * 1000 + 990 + ri(5, 9); dp = 3; to = 2; }
        else { N = (w % 20 + 1) * 1000 + ri(0, 8) * 100 + 90 + ri(5, 9); dp = 3; to = 2; }
        const R = roundInt(N, dp, to);
        return {
          q: `What is ${fromInt(N, dp)} rounded to ${to} decimal place${to > 1 ? "s" : ""}?`, kind: "num", ans: R / 10 ** to, dp: to,
          w: [`The next digit is ${N % 10}, so round up.`, "The 9 becomes 10, so carry 1 into the column on its left.", `Keep ${to} decimal place${to > 1 ? "s" : ""}, even if ${to > 1 ? "they are zeros" : "it is a zero"}.`, `**${fromInt(R, to)}**`]
        };
      }
    ]
  };
})();
