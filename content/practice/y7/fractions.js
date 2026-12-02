// Self-marking practice: Year 7 Writing and comparing fractions, and Adding and subtracting fractions. One generator per Sparx learning point.
(() => {
  const { ri, pick, shuffle, fr, show } = window.PR;
  const W = () => window.D;
  const gcd = (a, b) => b ? gcd(b, a % b) : a, lcm = (a, b) => a * b / gcd(a, b);
  const F = (n, d) => `{${n}/${d}}`;
  const simp = (n, d) => { const g = gcd(Math.abs(n), d); return [n / g, d / g]; };
  const FR = (n, d) => { const [a, b] = simp(n, d); return { kind: "frac", ans: [a, b] }; };
  const coprime = d => { let n; do n = ri(1, d - 1); while (gcd(n, d) > 1); return n; };
  const any = { simplest: false };
  const cellSvg = (cells, sh, label) => { const u = 30; let s = "", mx = 0, my = 0; cells.forEach(([x, y], i) => { mx = Math.max(mx, x + 1); my = Math.max(my, y + 1); s += `<rect x="${6 + x * u}" y="${6 + y * u}" width="${u}" height="${u}" fill="${sh.includes(i) ? "rgba(29,78,216,0.28)" : "#fff"}" stroke="#17223b" stroke-width="1.6"/>`; }); return W().svg(mx * u + 12, my * u + 12, s, label, mx * u + 12); };
  const SHAPES = [[[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [0, 2], [1, 2], [2, 2], [3, 2]], [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2], [2, 2], [1, 3]], [[0, 0], [1, 0], [2, 0], [3, 0], [3, 1], [3, 2], [2, 2], [0, 1], [0, 2], [1, 2]], [[0, 0], [0, 1], [1, 1], [2, 1], [2, 2], [3, 2], [4, 2], [4, 1], [4, 0], [3, 0], [2, 0], [1, 0]]];
  const val = f => f[0] / f[1];
  const orderQ = (fs, hint, wl) => { const sorted = fs.slice().sort((a, b) => val(a) - val(b)), o = shuffle(fs.map(f => F(...f))); return { q: "Write these fractions in order, starting with the smallest.", kind: "order", opts: o, ans: sorted.map(f => F(...f)), hint, w: [...wl, `**${sorted.map(f => F(...f)).join(", ")}**`] }; };
  const distinctVals = (n, f) => { let out; do out = Array.from({ length: n }, f); while (new Set(out.map(val)).size < n); return out; };
  const lcdW = (fs) => { const L = fs.reduce((a, f) => lcm(a, f[1]), 1); return [`Write them all over ${L}: ${fs.map(f => `${F(...f)} = ${F(f[0] * L / f[1], L)}`).join(", ")}`]; };

  window.PRACTICE["y7-writing-fractions"] = {
    M158: [
      () => { const n = ri(2, 10); return { q: "What fraction of the rectangle is shaded?", svg: W().bar(n, 1), kind: "frac", ans: [1, n], hint: "Count how many equal parts there are altogether. One part is shaded.", w: [`1 part out of ${n} equal parts`, `**${F(1, n)}**`] }; },
      () => { const g = Math.random() < 0.5, [r, c] = [ri(2, 4), ri(3, 6)], n = g ? r * c : ri(3, 10), k = ri(2, n - 1);
        return { q: "What fraction of the rectangle is shaded?", svg: g ? W().grid(r, c, k, { u: 28 }) : W().bar(n, k), kind: "frac", ...any, ans: [k, n], hint: "Shaded parts on top, total equal parts on the bottom.", w: [`${k} shaded out of ${n}`, `**${F(k, n)}**`] }; },
      () => { const n = pick([3, 4, 5, 6, 8, 10, 12]), k = ri(1, n - 1);
        return { q: "What fraction of the circle is shaded?", svg: W().pie(n, k, { r: 80 }), kind: "frac", ...any, ans: [k, n], hint: "Count the equal parts the circle is split into. How many are shaded?", w: [`${k} shaded out of ${n}`, `**${F(k, n)}**`] }; },
      () => { const d = pick([3, 4, 5, 6]), m = ri(2, 3), n = d * m, k = coprime(d);
        return { q: `How many parts of this rectangle should you shade to show ${F(k, d)} of it?`, svg: W().bar(n, 0), kind: "num", ans: k * m, hint: `There are ${n} parts. Split them into ${d} equal groups.`, w: [`~${n} ÷ ${d} = ${m}~ parts in each ${F(1, d)}`, `~${k} × ${m} = ${k * m}~`, `**${k * m}**`] }; },
      () => { const d = ri(3, 9), k = coprime(d);
        return { q: `You want to shade ${F(k, d)} of a rectangle. How many equal parts should you split it into, and how many should you shade?`, svg: W().bar(1, 0), kind: "multi", parts: [{ label: "Equal parts", ans: d }, { label: "Shade", ans: k }], hint: "The denominator tells you how many equal parts. The numerator tells you how many to shade.", w: [`Split it into ${d} equal parts and shade ${k}.`, `**${d} and ${k}**`] }; },
      () => { const cells = pick(SHAPES), n = cells.length, k = ri(2, n - 2), sh = shuffle(cells.map((_, i) => i)).slice(0, k);
        return { q: "What fraction of the shape is shaded?", svg: cellSvg(cells, sh, `Shape made of ${n} squares with ${k} shaded`), kind: "frac", ...any, ans: [k, n], hint: "Count all the squares in the shape, then count the shaded ones.", w: [`${k} shaded out of ${n} squares`, `**${F(k, n)}**`] }; }
    ],
    M939: [
      () => { const [txt, k, n] = pick([[`There are 7 days in a week. 2 of them are weekend days. What fraction of the days are weekend days?`, 2, 7], ...[[ri(20, 32)]].map(([n]) => { const k = ri(3, n - 3); return [`There are ${n} students in a class. ${k} of them wear glasses. What fraction of the class wear glasses?`, k, n]; }), ...[[ri(9, 15)]].map(([n]) => { const k = ri(2, n - 2); return [`A football team played ${n} matches and won ${k} of them. What fraction of the matches did they win?`, k, n]; })]);
        return { q: txt, kind: "frac", ...any, ans: [k, n], hint: "The part goes on top, the whole goes on the bottom.", w: [`**${F(k, n)}**`] }; },
      () => { const r = ri(2, 9), b = ri(2, 9), red = Math.random() < 0.5;
        return { q: `A bag has ${r} red counters and ${b} blue counters. What fraction of the counters are ${red ? "red" : "blue"}?`, kind: "frac", ...any, ans: [red ? r : b, r + b], hint: "Work out the total number of counters first.", w: [`Total: ~${r} + ${b} = ${r + b}~`, `**${F(red ? r : b, r + b)}**`] }; },
      () => { const [txt, k, n] = pick([...[[5 * ri(1, 11)]].map(([m]) => [`What fraction of 1 hour is ${m} minutes?`, m, 60]), ...[[ri(1, 99)]].map(([c]) => [`What fraction of 1 metre is ${c} cm?`, c, 100]), ...[[50 * ri(1, 19)]].map(([g]) => [`What fraction of 1 kg is ${g} g?`, g, 1000]), ...[[ri(1, 23)]].map(([h]) => [`What fraction of a day is ${h} hours?`, h, 24])]);
        return { q: txt + " Give your answer in its simplest form.", ...FR(k, n), hint: "Change both amounts into the same unit first.", w: [`~${F(k, n)}~ then simplify`, `**${fr(k, n)}**`] }; },
      () => { let a, b; do { a = ri(1, 9); b = ri(2, 8); } while (gcd(a, b) > 1 || a === b); const [thing] = pick([["pizzas"], ["cakes"], ["bars of chocolate"]]);
        return { q: `${a} ${a === 1 ? thing.replace(/s$/, "").replace("bars of", "bar of") : thing} ${a === 1 ? "is" : "are"} shared equally between ${b} people. What fraction of a ${thing.replace(/s$/, "").replace("bars of", "bar of")} does each person get?`, kind: "frac", ans: [a, b], hint: `${a} shared between ${b} is ${a} ÷ ${b}, which you can write as a fraction.`, w: [`~${a} ÷ ${b} = ${F(a, b)}~`, `**${F(a, b)}**`] }; },
      () => { const n = ri(8, 30), k = ri(2, n - 2), [x, y] = pick([["sweets", "ate"], ["stickers", "gave away"], ["pages", "read"]]);
        return { q: `Sam had ${n} ${x} and ${y} ${k} of them. What fraction of the ${x} is left?`, kind: "frac", ...any, ans: [n - k, n], hint: "Work out how many are left first. The total stays on the bottom.", w: [`Left: ~${n} − ${k} = ${n - k}~`, `**${F(n - k, n)}**`] }; },
      () => { const a = ri(2, 9), b = ri(2, 9), c = ri(2, 9), t = a + b + c;
        return { q: `In a box there are ${a} red pens, ${b} green pens and ${c} black pens. What fraction of the pens are green?`, kind: "frac", ...any, ans: [b, t], hint: "Add up all the pens to find the total.", w: [`Total: ~${a} + ${b} + ${c} = ${t}~`, `**${F(b, t)}**`] }; },
      () => { const w = ri(6, 10), h = ri(4, 6), a = ri(1, w - 2), b = ri(1, h - 1), u = 32;
        return { q: `A ${w} cm by ${h} cm rectangle has a ${a} cm by ${b} cm rectangle shaded inside it. What fraction of the large rectangle is shaded?`, svg: W().rectDim({ w: w * u, h: h * u, top: `${w} cm`, side: `${h} cm`, inner: [{ x: u, y: u * (h - b) / 2, w: a * u, h: b * u, lab: `${a} × ${b}` }] }, "Rectangle with a smaller shaded rectangle inside"), kind: "frac", ...any, ans: [a * b, w * h], hint: "Work out both areas. Shaded area on top, total area on the bottom.", w: [`Shaded: ~${a} × ${b} = ${a * b}~`, `Total: ~${w} × ${h} = ${w * h}~`, `**${F(a * b, w * h)}**`] }; }
    ],
    M410: [
      () => { const d = ri(2, 9), n = coprime(d), m = ri(2, 9);
        return { q: "What have the numerator and the denominator been multiplied by?", line: `${F(n, d)} = ${F(n * m, d * m)}`, kind: "num", ans: m, hint: "What do you multiply the bottom number by to get the new bottom number?", w: [`~${d} × ${m} = ${d * m}~`, `**${m}**`] }; },
      () => { const d = ri(2, 10), m = ri(2, 9);
        return { q: "Find the missing number.", line: `${F(1, d)} = ${F("□", d * m)}`, kind: "num", ans: m, hint: "What has the denominator been multiplied by? Do the same to the numerator.", w: [`~${d} × ${m} = ${d * m}~`, `~1 × ${m} = ${m}~`, `**${m}**`] }; },
      () => { const d = ri(3, 10), n = coprime(d), m = ri(2, 9);
        return { q: "Find the missing number.", line: `${F(n, d)} = ${F("□", d * m)}`, kind: "num", ans: n * m, hint: "What has the denominator been multiplied by? Do the same to the numerator.", w: [`~${d} × ${m} = ${d * m}~`, `~${n} × ${m} = ${n * m}~`, `**${n * m}**`] }; },
      () => { const d = ri(3, 10), n = coprime(d), m = ri(2, 9);
        return { q: "Find the missing number.", line: `${F(n, d)} = ${F(n * m, "□")}`, kind: "num", ans: d * m, hint: "What has the numerator been multiplied by? Do the same to the denominator.", w: [`~${n} × ${m} = ${n * m}~`, `~${d} × ${m} = ${d * m}~`, `**${d * m}**`] }; },
      () => { const d = ri(2, 7), n = coprime(d), m1 = ri(2, 4), m2 = ri(5, 9);
        return { q: "Find the missing numbers.", line: `${F(n, d)} = ${F("a", d * m1)} = ${F(n * m2, "b")}`, kind: "multi", parts: [{ label: "a", ans: n * m1 }, { label: "b", ans: d * m2 }], hint: "Each fraction is the first one with the top and bottom multiplied by the same number.", w: [`a: ~${n} × ${m1} = ${n * m1}~`, `b: ~${d} × ${m2} = ${d * m2}~`, `**a = ${n * m1}, b = ${d * m2}**`] }; }
    ],
    M671: [
      () => { const n = ri(2, 9), k = ri(2, 8);
        return { q: "Write this fraction in its simplest form.", line: F(n, n * k), ...FR(n, n * k), hint: `The numerator ${n} goes into the denominator.`, w: [`Divide top and bottom by ${n}.`, `**${F(1, k)}**`] }; },
      () => { const p = pick([3, 5, 7]), d = pick([4, 7, 8, 9, 11].filter(v => gcd(v, p) === 1)), n = coprime(d), N = n * p, Dn = d * p;
        return { q: "Write this fraction in its simplest form.", line: F(N, Dn), ...FR(N, Dn), hint: "Find a number that goes into both the top and the bottom.", w: [`Divide top and bottom by ${p}.`, `**${F(n, d)}**`] }; },
      () => { const g = pick([4, 6, 8, 9, 10, 12]), d = ri(3, 9), n = coprime(d);
        return { q: "Write this fraction in its simplest form.", line: F(n * g, d * g), ...FR(n * g, d * g), hint: "Keep dividing by common factors until you can't any more, or divide by the HCF.", w: [`The HCF of ${n * g} and ${d * g} is ${g}.`, `**${F(n, d)}**`] }; },
      () => { let n; do n = ri(2, 98); while (gcd(n, 100) === 1); const [a, b] = simp(n, 100);
        return { q: "Write this fraction in its simplest form.", line: F(n, 100), ...FR(n, 100), hint: "Try dividing by 2, 5, 10, 20, 25 or 50.", w: [`Divide top and bottom by ${gcd(n, 100)}.`, `**${F(a, b)}**`] }; },
      () => { const d0 = ri(5, 12), right = [coprime(d0), d0], wrong = []; while (wrong.length < 3) { const g = pick([2, 3, 4, 5]), d = ri(3, 8), n = ri(1, d - 1), f = [n * g, d * g]; if (!wrong.some(w => w[0] === f[0] && w[1] === f[1])) wrong.push(f); }
        return { q: "Which fraction cannot be simplified?", kind: "pick", opts: shuffle([right, ...wrong].map(f => F(...f))), ans: [F(...right)], hint: "A fraction can be simplified if a number other than 1 goes into the top and the bottom.", w: wrong.map(f => `${F(...f)}: both divide by ${gcd(...f)}`).concat(`**${F(...right)}**`) }; },
      () => { const g = ri(2, 6), d = ri(3, 8), n = coprime(d), [txt] = pick([[`${n * g} out of ${d * g} students walk to school. What fraction of the students walk to school? Give your answer in its simplest form.`], [`A shop sold ${d * g} cakes. ${n * g} of them were chocolate. What fraction were chocolate? Give your answer in its simplest form.`]]);
        return { q: txt, ...FR(n * g, d * g), hint: "Write the fraction, then simplify it.", w: [`~${F(n * g, d * g)} = ${F(n, d)}~`, `**${F(n, d)}**`] }; }
    ],
    M335: [
      () => { const d = ri(5, 12), ns = shuffle(Array.from({ length: d - 1 }, (_, i) => i + 1)).slice(0, 4);
        return orderQ(ns.map(n => [n, d]), "They all have the same denominator, so compare the numerators.", ["Same denominator: the bigger the numerator, the bigger the fraction."]); },
      () => { let a, b; do { const d1 = ri(2, 6), m = ri(2, 3); a = [ri(1, d1 - 1), d1]; b = [ri(1, d1 * m - 1), d1 * m]; } while (val(a) === val(b)); const big = val(a) > val(b) ? a : b, L = b[1];
        return { q: "Which fraction is bigger?", kind: "pick", opts: shuffle([F(...a), F(...b)]), ans: [F(...big)], big: true, hint: "Write them with the same denominator first.", w: [`~${F(...a)} = ${F(a[0] * L / a[1], L)}~`, `**${F(...big)}**`] }; },
      () => { const d = pick([4, 6, 8, 10]), h = d / 2, fs = distinctVals(3, (_, i) => i === 0 ? [coprime(h), h] : [coprime(d), d]);
        return orderQ(fs, "Write them all with the same denominator.", lcdW(fs)); },
      () => { const [d1, d2, d3] = pick([[2, 4, 8], [3, 6, 12], [2, 5, 10], [4, 6, 12], [3, 4, 12]]), fs = distinctVals(4, (_, i) => { const d = [d1, d2, d3, d3][i]; return [coprime(d), d]; });
        return orderQ(fs, "Write them all with the same denominator.", lcdW(fs)); },
      () => { const ds = pick([[4, 6, 3], [6, 4, 8], [10, 4, 5], [6, 9, 2]]), fs = distinctVals(3, (_, i) => [coprime(ds[i]), ds[i]]);
        return orderQ(fs, "Find a number that all the denominators go into. Write each fraction over it.", lcdW(fs)); },
      () => { const ds = pick([[2, 3, 5], [3, 4, 5], [3, 5, 7], [2, 5, 7], [3, 4, 7]]), fs = distinctVals(3, (_, i) => [coprime(ds[i]), ds[i]]);
        return orderQ(fs, "Multiply the denominators together to get a common denominator.", lcdW(fs)); },
      () => { const d = ri(3, 7), n = ri(1, d - 2), lo = [n, d], hi = [n + 1, d], mid = [2 * n + 1, 2 * d], wr = shuffle([[n * 2 - 1, 2 * d], [2 * n + 3, 2 * d], [n, d + 1], [n + 2, d]]).filter(f => val(f) <= val(lo) || val(f) >= val(hi)).slice(0, 3);
        return { q: `Which fraction lies between ${F(...lo)} and ${F(...hi)}?`, kind: "pick", opts: shuffle([mid, ...wr].map(f => F(...f))), ans: [F(...mid)], big: true, hint: "Double the top and bottom of both fractions. What fits between them?", w: [`~${F(...lo)} = ${F(2 * n, 2 * d)}~ and ~${F(...hi)} = ${F(2 * n + 2, 2 * d)}~`, `**${F(...mid)}**`] }; }
    ],
    M601: [
      () => { const t = ri(0, 2), d = ri(3, 9), f = t === 0 ? F(ri(1, d - 1), d) : t === 1 ? F(d + ri(1, 2 * d), d) : `${ri(1, 5)}${F(ri(1, d - 1), d)}`, ans = ["proper fraction", "improper fraction", "mixed number"][t];
        return { q: `Is ~${f}~ a proper fraction, an improper fraction or a mixed number?`, kind: "pick", opts: ["proper fraction", "improper fraction", "mixed number"], ans: [ans], hint: "Improper: the top is bigger than the bottom. Mixed number: a whole number and a fraction.", w: [`**${ans}**`] }; },
      () => { const d = ri(2, 10);
        return { q: `Write ~1${F(1, d)}~ as an improper fraction.`, kind: "frac", improper: true, ans: [d + 1, d], hint: `One whole is ${F(d, d)}.`, w: [`~1 = ${F(d, d)}~, so ~1${F(1, d)} = ${F(d + 1, d)}~`, `**${F(d + 1, d)}**`] }; },
      () => { const d = ri(2, 9), n = coprime(d), w = ri(1, 6), N = w * d + n;
        return { q: `Write ~${w}${F(n, d)}~ as an improper fraction.`, kind: "frac", improper: true, ans: [N, d], hint: "Multiply the whole number by the denominator, then add the numerator.", w: [`~${w} × ${d} + ${n} = ${N}~`, `**${F(N, d)}**`] }; },
      () => { const d = ri(2, 10);
        return { q: `Write ~${F(d + 1, d)}~ as a mixed number.`, kind: "frac", mixed: true, ans: [d + 1, d], hint: `${F(d, d)} makes one whole.`, w: [`~${F(d + 1, d)} = ${F(d, d)} + ${F(1, d)}~`, `**1${F(1, d)}**`] }; },
      () => { const d = ri(2, 9), n = coprime(d), w = ri(1, 6), N = w * d + n;
        return { q: `Write ~${F(N, d)}~ as a mixed number.`, kind: "frac", mixed: true, ans: [N, d], hint: `How many times does ${d} go into ${N}? The remainder is the new numerator.`, w: [`~${N} ÷ ${d} = ${w}~ remainder ${n}`, `**${w}${F(n, d)}**`] }; },
      () => { const d = pick([3, 4, 5, 6, 8]), vals = new Set(); while (vals.size < 4) vals.add(ri(d + 1, 4 * d)); const ns = [...vals].filter(v => v % d), list = ns.map((N, i) => i % 2 ? `${Math.floor(N / d)}${F(N % d, d)}` : F(N, d));
        if (ns.length < 3) return window.PRACTICE["y7-writing-fractions"].M601[5]();
        const sorted = ns.map((N, i) => [N, list[i]]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
        return { q: "Write these numbers in order, starting with the smallest.", kind: "order", opts: shuffle(list), ans: sorted, hint: "Change them all into improper fractions (or all into mixed numbers) first.", w: [`As improper fractions: ${ns.slice().sort((a, b) => a - b).map(N => F(N, d)).join(", ")}`, `**${sorted.join(", ")}**`] }; }
    ]
  };

  // ---------- Adding and subtracting fractions ----------
  const sum = (a, b, sg = 1) => { const L = lcm(a[1], b[1]); return simp(a[0] * L / a[1] + sg * b[0] * L / b[1], L); };
  const addW = (a, b, sg) => { const L = lcm(a[1], b[1]), r = sum(a, b, sg); return [`~${F(a[0] * L / a[1], L)} ${sg > 0 ? "+" : "−"} ${F(b[0] * L / b[1], L)} = ${F(a[0] * L / a[1] + sg * b[0] * L / b[1], L)}~`, `**${fr(r[0], r[1], r[0] > r[1])}**`]; };
  const addQ = (a, b, sg, hint, extra = {}) => { const r = sum(a, b, sg); return { q: "Work out the answer. Give it in its simplest form.", line: `${F(...a)} ${sg > 0 ? "+" : "−"} ${F(...b)}`, kind: "frac", ans: r, hint, w: addW(a, b, sg), ...extra }; };
  const M = (w, n, d) => `${w}${F(n, d)}`;
  const mixedQ = (A, B, sg, hint) => { const [w1, n1, d1] = A, [w2, n2, d2] = B, a = [w1 * d1 + n1, d1], b = [w2 * d2 + n2, d2], r = sum(a, b, sg), L = lcm(d1, d2);
    return { q: "Work out the answer. Give it as a mixed number in its simplest form.", line: `${M(...A)} ${sg > 0 ? "+" : "−"} ${M(...B)}`, kind: "frac", mixed: true, ans: r, hint, w: [`Change to improper fractions: ~${F(...a)} ${sg > 0 ? "+" : "−"} ${F(...b)}~`, `~${F(a[0] * L / d1, L)} ${sg > 0 ? "+" : "−"} ${F(b[0] * L / d2, L)} = ${F(a[0] * L / d1 + sg * b[0] * L / d2, L)}~`, `**${fr(r[0], r[1], true)}**`] }; };
  window.PRACTICE["y7-adding-fractions"] = {
    M835: [
      () => { let d, a, b, sg; do { d = ri(5, 13); a = ri(1, d - 1); b = ri(1, d - 1); sg = pick([1, -1]); if (sg < 0 && a < b) [a, b] = [b, a]; } while (a === b || gcd(a + sg * b, d) > 1 || a + sg * b >= d);
        return addQ([a, d], [b, d], sg, "Same denominator: just add or subtract the numerators."); },
      () => { let d, a, b, sg; do { d = pick([4, 6, 8, 9, 10, 12, 15]); a = ri(1, d - 1); b = ri(1, d - 1); sg = pick([1, -1]); if (sg < 0 && a < b) [a, b] = [b, a]; } while (a === b || gcd(a + sg * b, d) === 1 || a + sg * b >= d || a + sg * b <= 0);
        return addQ([a, d], [b, d], sg, "Add or subtract the numerators, then simplify."); },
      () => { let d, m, a, b, sg; do { d = ri(2, 5); m = ri(2, 4); a = coprime(d); b = coprime(d * m); sg = pick([1, -1]); } while (sum([a, d], [b, d * m], sg)[0] <= 0 || sum([a, d], [b, d * m], sg)[0] >= sum([a, d], [b, d * m], sg)[1]);
        return addQ([a, d], [b, d * m], sg, `${d} goes into ${d * m}, so change ${F(a, d)} into ${d * m}ths.`); },
      () => { let d1, d2, a, b, sg; do { d1 = ri(2, 7); d2 = ri(3, 8); a = coprime(d1); b = coprime(d2); sg = pick([1, -1]); } while (d1 === d2 || d2 % d1 === 0 || d1 % d2 === 0 || sum([a, d1], [b, d2], sg)[0] <= 0);
        return addQ([a, d1], [b, d2], sg, "Find a common denominator: a number both denominators go into."); },
      () => { let fs, r; do { fs = shuffle([2, 3, 4, 5, 6, 8, 10, 12]).slice(0, 3).map(d => [coprime(d), d]); r = sum(sum(fs[0], fs[1]), fs[2], -1); } while (r[0] <= 0 || lcm(lcm(fs[0][1], fs[1][1]), fs[2][1]) > 60);
        const L = lcm(lcm(fs[0][1], fs[1][1]), fs[2][1]), cv = fs.map(f => f[0] * L / f[1]);
        return { q: "Work out the answer. Give it in its simplest form.", line: `${F(...fs[0])} + ${F(...fs[1])} − ${F(...fs[2])}`, kind: "frac", ans: r, hint: "Find one denominator that all three go into.", w: [`~${F(cv[0], L)} + ${F(cv[1], L)} − ${F(cv[2], L)} = ${F(cv[0] + cv[1] - cv[2], L)}~`, `**${fr(r[0], r[1], r[0] > r[1])}**`] }; },
      () => { let d1, d2, a, b; do { d1 = ri(2, 6); d2 = ri(3, 12); a = coprime(d1); b = coprime(d2); } while (d1 === d2 || sum([b, d2], [a, d1], -1)[0] <= 0); const r = sum([b, d2], [a, d1], -1);
        return { q: "Solve the equation. Give x as a fraction in its simplest form.", line: `x + ${F(a, d1)} = ${F(b, d2)}`, kind: "frac", ans: r, hint: `Take ${F(a, d1)} away from both sides.`, w: [`~x = ${F(b, d2)} − ${F(a, d1)}~`, ...addW([b, d2], [a, d1], -1)] }; },
      () => { let d1, d2, a, b, r; do { d1 = ri(2, 6); d2 = ri(3, 10); a = coprime(d1); b = coprime(d2); r = sum([1, 1], sum([a, d1], [b, d2]), -1); } while (d1 === d2 || r[0] <= 0); const s = sum([a, d1], [b, d2]);
        return { q: `In a class, ${F(a, d1)} of the students walk to school and ${F(b, d2)} come by bus. The rest come by car. What fraction of the students come by car?`, kind: "frac", ans: r, hint: "Add the two fractions, then take the answer away from 1.", w: [`~${F(a, d1)} + ${F(b, d2)} = ${F(...s)}~`, `~1 − ${F(...s)} = ${F(...r)}~`, `**${F(...r)}**`] }; }
    ],
    M931: [
      () => { const d = ri(2, 9), n = coprime(d), w = ri(1, 6), k = ri(2, 9), sg = 1; return { q: "Work out the answer.", line: `${M(w, n, d)} + ${k}`, kind: "frac", mixed: true, ans: [(w + k) * d + n, d], hint: "Add the whole numbers. The fraction stays the same.", w: [`~${w} + ${k} = ${w + k}~`, `**${M(w + k, n, d)}**`] }; },
      () => { const d = ri(2, 9), n = coprime(d), k = ri(2, 9); return { q: "Work out the answer.", line: `${k} − ${F(n, d)}`, kind: "frac", mixed: true, ans: [k * d - n, d], hint: `Split off one whole: ~${k} = ${k - 1} + ${F(d, d)}~`, w: [`~${k - 1} + ${F(d, d)} − ${F(n, d)} = ${k - 1} + ${F(d - n, d)}~`, `**${fr(k * d - n, d, true)}**`] }; },
      () => { let d, n1, n2, sg, A, B; do { d = ri(3, 9); n1 = ri(1, d - 1); n2 = ri(1, d - 1); sg = pick([1, -1]); A = [ri(2, 7), n1, d]; B = [ri(1, A[0] - 1), n2, d]; } while (gcd(n1, d) > 1 || gcd(n2, d) > 1 || (sg > 0 ? n1 + n2 >= d : n1 <= n2));
        return mixedQ(A, B, sg, sg > 0 ? "Add the whole numbers, then add the fractions." : "Subtract the whole numbers, then subtract the fractions."); },
      () => { let A, B; do { const d1 = ri(2, 6), d2 = ri(3, 8); A = [ri(3, 8), coprime(d1), d1]; B = [ri(1, A[0] - 1), coprime(d2), d2]; } while (A[2] === B[2] || A[1] / A[2] <= B[1] / B[2]);
        return mixedQ(A, B, -1, "Subtract the whole numbers. Then subtract the fractions using a common denominator."); },
      () => { let d, n1, n2; do { d = ri(3, 9); n1 = ri(1, d - 1); n2 = ri(1, d - 1); } while (gcd(n1, d) > 1 || gcd(n2, d) > 1 || n1 + n2 <= d); return mixedQ([ri(1, 5), n1, d], [ri(1, 5), n2, d], 1, "Add the whole numbers and the fractions. The fractions make more than 1, so carry 1 whole."); },
      () => { let d, n1, n2; do { d = ri(3, 9); n1 = ri(1, d - 1); n2 = ri(1, d - 1); } while (gcd(n1, d) > 1 || gcd(n2, d) > 1 || n1 >= n2); const w1 = ri(3, 8); return mixedQ([w1, n1, d], [ri(1, w1 - 1), n2, d], -1, "The first fraction is smaller, so change one whole into a fraction first (or use improper fractions)."); },
      () => { let A, B; do { const d1 = ri(2, 6), d2 = ri(3, 8); A = [ri(1, 5), coprime(d1), d1]; B = [ri(1, 5), coprime(d2), d2]; } while (A[2] === B[2] || A[1] / A[2] + B[1] / B[2] >= 1);
        return mixedQ(A, B, 1, "Add the whole numbers. Add the fractions using a common denominator."); },
      () => { let A, B; do { const d1 = ri(2, 6), d2 = ri(3, 8); A = [ri(3, 8), coprime(d1), d1]; B = [ri(1, A[0] - 1), coprime(d2), d2]; } while (A[2] === B[2] || A[1] / A[2] >= B[1] / B[2]);
        return mixedQ(A, B, -1, "The first fraction is smaller, so using improper fractions is easiest."); },
      () => { let A, B; do { const d1 = ri(2, 6), d2 = ri(3, 8); A = [ri(1, 5), coprime(d1), d1]; B = [ri(1, 5), coprime(d2), d2]; } while (A[2] === B[2] || A[1] / A[2] + B[1] / B[2] <= 1);
        return mixedQ(A, B, 1, "Add the whole numbers and the fractions (common denominator). The fractions make more than 1, so carry 1 whole."); }
    ]
  };
})();
