// Self-marking practice: Year 8 Term-to-term rules and Position-to-term rules. One generator per Sparx learning point.
(() => {
  const { ri, pick, show, shuffle, alg } = window.PR;
  const { svg, t, ln, defs, path } = window.D;
  const SH = "rgba(29,78,216,0.28)", INK = "#17223b";
// A row of terms in boxes, with the change written on arrows between them. terms: strings ("?" allowed).
function seqRow(terms, steps, label, o = {}) {
  const bw = o.bw || 58, gap = 30, x0 = 6; let s = defs;
  terms.forEach((v, i) => {
    const x = x0 + i * (bw + gap);
    s += `<rect x="${x}" y="6" width="${bw}" height="40" rx="6" fill="#fff" stroke="${INK}" stroke-width="2"/>` + t(x + bw / 2, 26, v, { size: 17, b: v !== "?" });
    if (i < terms.length - 1 && steps) {
      s += path(`M${x + bw / 2 + 4},50 Q${x + bw + gap / 2},78 ${x + bw + gap + bw / 2 - 4},50`, { w: 1.6, arrow: true });
      if (steps[i]) s += t(x + bw + gap / 2, 84, steps[i], { size: 14 });
    }
  });
  const W = x0 * 2 + terms.length * (bw + gap) - gap;
  return svg(W, steps ? 96 : 52, s, label, W);
}

// A sequence of patterns, side by side, each labelled "Pattern n". draw(k) returns {s, w, h} drawn at the origin.
function patterns(draw, ks, label, o = {}) {
  const pad = o.pad || 34; let x = 10, s = "", H = 0;
  const parts = ks.map(k => draw(k));
  H = Math.max(...parts.map(p => p.h));
  parts.forEach((p, i) => {
    const slot = Math.max(p.w, 76);
    s += `<g transform="translate(${x + (slot - p.w) / 2},${H - p.h + 6})">${p.s}</g>` + t(x + slot / 2, H + 30, o.names ? o.names[i] : `Pattern ${ks[i]}`, { size: 14 });
    x += slot + pad;
  });
  const W = x - pad + 10;
  return svg(W, H + 44, s, label, Math.min(W, o.max || 520)).replace('class="dg"', 'class="dg big"');
}
const u = 22, r = 8;
const circ = (x, y, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill || "#fff"}" stroke="${INK}" stroke-width="2"/>`;
const sq = (x, y, fill) => `<rect x="${x}" y="${y}" width="${u}" height="${u}" fill="${fill || "#fff"}" stroke="${INK}" stroke-width="1.8"/>`;
// Dots from a list of grid points.
const dots = pts => { const w = Math.max(...pts.map(p => p[0])) + 1, h = Math.max(...pts.map(p => p[1])) + 1; return { s: pts.map(([a, b]) => circ(a * u + u / 2, b * u + u / 2)).join(""), w: w * u, h: h * u }; };
const lShape = k => dots([...Array.from({ length: k + 1 }, (_, i) => [0, i]), ...Array.from({ length: k }, (_, i) => [i + 1, k])]);          // 2k + 1
const tShape = k => dots([...Array.from({ length: 2 * k + 1 }, (_, i) => [i, 0]), ...Array.from({ length: k }, (_, i) => [k, i + 1])]);   // 3k + 1
const cross = k => dots([[k, k], ...[1, 2, 3, 4].flatMap(d => Array.from({ length: k }, (_, i) => d === 1 ? [k, i] : d === 2 ? [k, k + 1 + i] : d === 3 ? [i, k] : [k + 1 + i, k]))]); // 4k + 1
const stick = (x1, y1, x2, y2) => ln(x1, y1, x2, y2, { w: 3 });
const mSquares = n => { const a = 30; let s = ""; for (let i = 0; i <= n; i++) s += stick(i * a + 3, 3, i * a + 3, a + 3); for (let i = 0; i < n; i++) s += stick(i * a + 3, 3, (i + 1) * a + 3, 3) + stick(i * a + 3, a + 3, (i + 1) * a + 3, a + 3); return { s, w: n * a + 6, h: a + 6 }; };
const block = n => { const c = Math.ceil(Math.sqrt(n)); return dots(Array.from({ length: n }, (_, i) => [i % c, Math.floor(i / c)])); };
const tiles = (rows, cols, shade) => { let s = ""; for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) s += sq(j * u, i * u, shade && shade(i, j) ? SH : "#fff"); return { s, w: cols * u, h: rows * u }; };
const ringTiles = n => tiles(3, n + 2, (i, j) => i === 1 && j > 0 && j <= n);                         // grey n, white 2n + 6
  // Pattern families: draw(k) and the number of objects in pattern k.
  const FAM = [
    { d: lShape, f: k => 2 * k + 1, a: 2, b: 1, obj: "dots" },
    { d: tShape, f: k => 3 * k + 1, a: 3, b: 1, obj: "dots" },
    { d: mSquares, f: k => 3 * k + 1, a: 3, b: 1, obj: "matchsticks" },
    { d: k => tiles(2, k + 1), f: k => 2 * k + 2, a: 2, b: 2, obj: "squares" },
    { d: k => tiles(3, k), f: k => 3 * k, a: 3, b: 0, obj: "squares" },
    { d: k => tiles(2, k + 2), f: k => 2 * k + 4, a: 2, b: 4, obj: "squares" }
  ].filter(F => F.f);
  const famPics = (F, ks) => patterns(F.d, ks, `A sequence of patterns made from ${F.obj}.`);
  const nth = (a, b, v = "n") => alg([[a, v], [b, ""]]);
  const seqTxt = a => a.map(v => show(v)).join(", ") + ", …";
  const ar = (a, d, n = 4) => Array.from({ length: n }, (_, i) => a + i * d);
  const terms3 = (f, w) => ({ kind: "multi", parts: [1, 2, 3].map(n => ({ label: `${["1st", "2nd", "3rd"][n - 1]} term`, ans: f(n), neg: f(n) < 0 })), w: w.concat(`**${[1, 2, 3].map(n => show(f(n))).join(", ")}**`) });
  const rules = (good, bad) => shuffle([good, ...bad]);
  const again = (L, k, i) => window.PRACTICE[L][k][i]();

  window.PRACTICE["y8-term-to-term"] = {
    M381: [
      () => { const a = ri(1, 30), d = ri(2, 12), s = ar(a, d); return { q: "Work out the next term of the sequence.", line: seqTxt(s), kind: "num", ans: a + 4 * d, hint: "Find what is added each time.", w: [`The rule is add ${d}.`, `~${s[3]} + ${d} = ${a + 4 * d}~`, `**${a + 4 * d}**`] }; },
      () => { const a = ri(1, 20), d = ri(2, 9), n = ri(7, 12), s = ar(a, d); return { q: `Work out the ${n}th term of the sequence.`, line: seqTxt(s), kind: "num", ans: a + (n - 1) * d, hint: `Keep adding ${d}, or add ${d} lots of times to the first term.`, w: [`The rule is add ${d}.`, `From the 1st term to the ${n}th term you add ${d} a total of ${n - 1} times.`, `~${a} + ${n - 1} × ${d} = ${a + (n - 1) * d}~`, `**${a + (n - 1) * d}**`] }; },
      () => { const d = ri(2, 11), a = ri(5 * d, 100), s = ar(a, -d), x = a - 4 * d, y = a - 5 * d; return { q: "Work out the next two terms of the sequence.", line: seqTxt(s), kind: "multi", parts: [{ label: "Next term", ans: x, neg: x < 0 }, { label: "Term after", ans: y, neg: y < 0 }], hint: "Find what is subtracted each time.", w: [`The rule is subtract ${d}.`, `~${show(s[3])} − ${d} = ${show(x)}~, ~${show(x)} − ${d} = ${show(y)}~`, `**${show(x)}, ${show(y)}**`] }; },
      () => { const [a, r] = pick([[1, 2], [3, 2], [5, 2], [1, 3], [2, 3], [4, 3], [1, 4], [2, 5], [1, 10], [3, 10]]), s = [0, 1, 2, 3].map(i => a * r ** i); return { q: "Work out the next two terms of the sequence.", line: seqTxt(s), kind: "multi", parts: [{ label: "Next term", ans: a * r ** 4 }, { label: "Term after", ans: a * r ** 5 }], hint: "Each term is multiplied by the same number.", w: [`The rule is multiply by ${r}.`, `~${show(s[3])} × ${r} = ${show(a * r ** 4)}~, ~${show(a * r ** 4)} × ${r} = ${show(a * r ** 5)}~`, `**${show(a * r ** 4)}, ${show(a * r ** 5)}**`] }; },
      () => { const a = ri(-5, 20), d = ri(2, 9), s = ar(a, d); return { q: "Work out the first term of the sequence.", line: `□, ${s.slice(1).map(v => show(v)).join(", ")}, …`, kind: "num", neg: a < 0, ans: a, hint: "Work out the rule, then go backwards.", w: [`The rule is add ${d}, so go backwards by subtracting ${d}.`, `~${s[1]} − ${d} = ${show(a)}~`, `**${show(a)}**`] }; },
      () => { const [a, r] = pick([[1, 2], [3, 2], [1, 3], [2, 3], [1, 4], [2, 5], [1, 10], [5, 2]]), s = [0, 1, 2, 3].map(i => a * r ** i), good = `Multiply by ${r}`; return { q: "What is the term-to-term rule?", line: seqTxt(s), kind: "pick", opts: rules(good, [`Add ${s[1] - s[0]}`, `Multiply by ${r + 1}`, `Add ${r}`].filter((x, i, A) => x !== good && A.indexOf(x) === i)), ans: [good], hint: "Is the same number added each time, or are you multiplying?", w: [`~${s[0]} × ${r} = ${s[1]}~, ~${s[1]} × ${r} = ${s[2]}~, ~${s[2]} × ${r} = ${s[3]}~`, `**${good}**`] }; },
      () => { const a = ri(1, 30), d = ri(2, 15), s = ar(a, d), good = `Add ${d}`; return { q: "What is the term-to-term rule?", line: seqTxt(s), kind: "pick", opts: rules(good, [`Add ${d + 1}`, `Multiply by ${d}`, `Subtract ${d}`]), ans: [good], hint: "Work out the difference between neighbouring terms.", w: [`~${s[1]} − ${s[0]} = ${d}~`, `**${good}**`] }; },
      () => { const m = pick([2, 3]), c = pick([1, 2, 3, -1, -2]), a = ri(2, 6), s = [a]; for (let i = 0; i < 3; i++) s.push(s[i] * m + c); const x = s[3], y = x * m + c, z = y * m + c; return { q: `The term-to-term rule is: multiply by ${m}, then ${c > 0 ? "add" : "subtract"} ${Math.abs(c)}. Work out the next two terms.`, line: seqTxt(s.slice(0, 3)), kind: "multi", parts: [{ label: "Next term", ans: x }, { label: "Term after", ans: y }], hint: "Do both steps each time: multiply first, then add or subtract.", w: [`~${s[2]} × ${m} ${c > 0 ? "+" : "−"} ${Math.abs(c)} = ${x}~`, `~${x} × ${m} ${c > 0 ? "+" : "−"} ${Math.abs(c)} = ${y}~`, `**${x}, ${y}**`] }; },
      () => { const d = ri(2, 15), a = ri(3 * d, 120), s = ar(a, -d), good = `Subtract ${d}`; return { q: "What is the term-to-term rule?", line: seqTxt(s), kind: "pick", opts: rules(good, [`Add ${d}`, `Subtract ${d + 1}`, `Divide by ${d}`]), ans: [good], hint: "The terms go down. How much do they go down by?", w: [`~${s[0]} − ${s[1]} = ${d}~, so the terms go down by ${d}.`, `**${good}**`] }; }
    ],
    M241: [
      () => { const F = pick(FAM); return { q: `How many ${F.obj} will Pattern 4 have?`, svg: famPics(F, [1, 2, 3]), kind: "num", ans: F.f(4), hint: `How many ${F.obj} are added each time?`, w: [`${F.f(1)}, ${F.f(2)}, ${F.f(3)}: add ${F.a} each time.`, `~${F.f(3)} + ${F.a} = ${F.f(4)}~`, `**${F.f(4)}**`] }; },
      () => { const k = ri(4, 6); return { q: `The patterns are made from white and shaded squares. How many of each will Pattern ${k} have?`, svg: patterns(ringTiles, [1, 2, 3], "Patterns of shaded squares in a row, surrounded by white squares."), kind: "multi", parts: [{ label: "Shaded", ans: k }, { label: "White", ans: 2 * k + 6 }], hint: "Count each colour separately. How many of each are added every time?", w: [`Shaded: 1, 2, 3, … add 1 each time, so Pattern ${k} has ${k}.`, `White: 8, 10, 12, … add 2 each time, so Pattern ${k} has ${2 * k + 6}.`, `**${k} shaded, ${2 * k + 6} white**`] }; },
      () => { const r = pick([2, 3]), k = r === 2 ? ri(5, 7) : 5, f = j => r ** (j - 1); return { q: `How many dots will Pattern ${k} have?`, svg: patterns(j => block(f(j)), [1, 2, 3], `Patterns of dots: 1, then ${r}, then ${r * r}.`), kind: "num", ans: f(k), hint: `The number of dots is multiplied by ${r} each time.`, w: [`1, ${r}, ${r * r}, …: multiply by ${r} each time.`, `${Array.from({ length: k }, (_, i) => r ** i).join(", ")}`, `**${f(k)}**`] }; }
    ]
  };

  window.PRACTICE["y8-position-to-term"] = {
    M166: [
      () => { const a = ri(2, 12); return { q: `The nth term of a sequence is ${a}n. Work out the first three terms.`, ...terms3(n => a * n, [`Put n = 1, 2 and 3 into ${a}n.`]), hint: `${a}n means ${a} × n.` }; },
      () => { const a = ri(2, 9), b = ri(1, 15); return { q: `The nth term of a sequence is ${a}n + ${b}. Work out the first three terms.`, ...terms3(n => a * n + b, [`~n = 1: ${a} × 1 + ${b} = ${a + b}~`, `~n = 2: ${a} × 2 + ${b} = ${2 * a + b}~`, `~n = 3: ${a} × 3 + ${b} = ${3 * a + b}~`]), hint: "Put n = 1, then n = 2, then n = 3 into the rule." }; },
      () => { const a = ri(2, 9), b = ri(1, 15); return { q: `The nth term of a sequence is ${a}n − ${b}. Work out the first three terms.`, ...terms3(n => a * n - b, [`~n = 1: ${a} × 1 − ${b} = ${show(a - b)}~`, `~n = 2: ${a} × 2 − ${b} = ${show(2 * a - b)}~`, `~n = 3: ${a} × 3 − ${b} = ${show(3 * a - b)}~`]), hint: "Put n = 1, then n = 2, then n = 3 into the rule. Some terms can be negative." }; },
      () => { const a = ri(2, 9), b = ri(1, 20), n = pick([10, 20, 25, 50, 100]); return { q: `The nth term of a sequence is ${a}n − ${b}. Work out the ${n}th term.`, kind: "num", ans: a * n - b, hint: `Put n = ${n} into the rule.`, w: [`~${a} × ${n} − ${b} = ${a * n} − ${b}~`, `**${a * n - b}**`] }; },
      () => { const c = ri(-9, 12), n = ri(4, 12); if (!c) return again("y8-position-to-term", "M166", 4); return { q: `The nth term of a sequence is n² ${c > 0 ? "+" : "−"} ${Math.abs(c)}. Work out the ${n}th term.`, kind: "num", ans: n * n + c, hint: `n² means n × n. Square ${n} first.`, w: [`~${n}² ${c > 0 ? "+" : "−"} ${Math.abs(c)} = ${n * n} ${c > 0 ? "+" : "−"} ${Math.abs(c)}~`, `**${n * n + c}**`] }; },
      () => { const a = ri(2, 9), b = ri(-9, 12), n = ri(8, 40), v = a * n + b; return { q: `The nth term of a sequence is ${nth(a, b)}. Which term in the sequence is equal to ${show(v)}?`, kind: "num", ans: n, hint: `Solve ${nth(a, b)} = ${show(v)}.`, w: [`~${nth(a, b)} = ${show(v)}~`, `~${a}n = ${show(v - b)}~`, `~n = ${n}~`, `It is the ${n}th term. **${n}**`] }; }
    ],
    M991: [
      () => { const a = ri(2, 12), s = ar(a, a); return { q: "Find the nth term rule of the sequence.", line: seqTxt(s), kind: "expr", ans: `${a}n`, show: `${a}n`, label: "nth term", hint: `The terms are the ${a} times table.`, w: [`Add ${a} each time, and the first term is ${a}.`, `**${a}n**`] }; },
      () => { const a = ri(2, 9), b = ri(1, 12), s = ar(a + b, a); return { q: "Find the nth term rule of the sequence.", line: seqTxt(s), kind: "expr", ans: nth(a, b).replace(/−/g, "-"), show: nth(a, b), label: "nth term", hint: `It goes up by ${a}, so start with ${a}n. Then compare with the ${a} times table.`, w: [`Difference ${a}, so start with ~${a}n~: ${ar(a, a).join(", ")}`, `Each term is ${b} more.`, `**${nth(a, b)}**`] }; },
      () => { const a = ri(3, 9), b = ri(1, a - 1), s = ar(a - b, a); return { q: "Find the nth term rule of the sequence.", line: seqTxt(s), kind: "expr", ans: `${a}n-${b}`, show: nth(a, -b), label: "nth term", hint: `It goes up by ${a}, so start with ${a}n. Then compare with the ${a} times table.`, w: [`Difference ${a}, so start with ~${a}n~: ${ar(a, a).join(", ")}`, `Each term is ${b} less.`, `**${nth(a, -b)}**`] }; },
      () => { const a = ri(2, 6), b = ri(2 * a + 1, 2 * a + 9), s = ar(a - b, a); return { q: "Find the nth term rule of the sequence.", line: seqTxt(s), kind: "expr", ans: `${a}n-${b}`, show: nth(a, -b), label: "nth term", hint: `It goes up by ${a}, so start with ${a}n. Then compare with the ${a} times table.`, w: [`Difference ${a}, so start with ~${a}n~: ${ar(a, a).join(", ")}`, `~${a} − ${b} = ${show(a - b)}~, so each term is ${b} less.`, `**${nth(a, -b)}**`] }; },
      () => { const a = ri(2, 9), b = ri(-8, 12), n = pick([20, 30, 50, 100]), s = ar(a + b, a); return { q: `Work out the ${n}th term of the sequence.`, line: seqTxt(s), kind: "num", neg: a * n + b < 0, ans: a * n + b, hint: "Find the nth term rule first, then put n in.", w: [`nth term: ~${nth(a, b)}~`, `~${a} × ${n} ${b < 0 ? "−" : "+"} ${Math.abs(b)} = ${a * n + b}~`.replace(" + 0", ""), `**${a * n + b}**`] }; }
    ],
    M866: [
      () => { const F = pick(FAM), n = pick([10, 15, 20, 25, 50]); return { q: `The number of ${F.obj} in Pattern n is ${nth(F.a, F.b)}. How many ${F.obj} are in Pattern ${n}?`, svg: famPics(F, [1, 2, 3]), kind: "num", ans: F.f(n), hint: `Put n = ${n} into ${nth(F.a, F.b)}.`, w: [`~${F.a} × ${n}${F.b ? " + " + F.b : ""} = ${F.f(n)}~`, `**${F.f(n)}**`] }; },
      () => { const F = pick(FAM); return { q: `Find an expression for the number of ${F.obj} in Pattern n.`, svg: famPics(F, [1, 2, 3]), kind: "expr", ans: nth(F.a, F.b), show: nth(F.a, F.b), label: "Pattern n:", hint: `Count the ${F.obj} in each pattern, then find the nth term of those numbers.`, w: [`${F.f(1)}, ${F.f(2)}, ${F.f(3)}, …: add ${F.a} each time, so start with ${F.a}n.`, F.b ? `Each term is ${F.b} more than ${F.a}n.` : `It is the ${F.a} times table.`, `**${nth(F.a, F.b)}**`] }; },
      () => { const F = pick(FAM), n = pick([12, 20, 30, 40, 100]); return { q: `How many ${F.obj} will be in Pattern ${n}?`, svg: famPics(F, [1, 2, 3]), kind: "num", ans: F.f(n), hint: "Find the nth term rule first, then put n in.", w: [`${F.f(1)}, ${F.f(2)}, ${F.f(3)}, …: nth term ~${nth(F.a, F.b)}~`, `~${F.a} × ${n}${F.b ? " + " + F.b : ""} = ${F.f(n)}~`, `**${F.f(n)}**`] }; }
    ]
  };
})();
