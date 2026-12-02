// Self-marking practice: Year 8 Standard form, Venn diagrams, and HCF and LCM with primes. One generator per Sparx learning point.
(() => {
  const { ri, pick, show, shuffle, gcd, group, distinct } = window.PR;
  const sp = n => [...String(n)].map(c => c === "-" ? "⁻" : "⁰¹²³⁴⁵⁶⁷⁸⁹"[c]).join("");

  /* ---------- Standard form ---------- */
  // Significant digits D (string, no leading zero) and power n: the number D[0].D[1..] × 10^n.
  const mant = D => D.length > 1 ? D[0] + "." + D.slice(1) : D;
  const SFt = (D, n) => `${mant(D)} × 10${sp(n)}`;
  function ord(D, n) {
    const p = n + 1;
    if (p >= D.length) return group(D + "0".repeat(p - D.length));
    if (p <= 0) return "0." + "0".repeat(-p) + D;
    return group(D.slice(0, p)) + "." + D.slice(p);
  }
  const val = (D, n) => parseFloat(ord(D, n).replace(/\s/g, ""));
  const digs = (k, zero) => { let d = String(ri(1, 9)); for (let i = 1; i < k; i++) d += zero && i === 1 ? "0" : String(ri(0, 9)); return d.replace(/0+$/, "") || "1"; };
  const Q = (D, n) => ({ kind: "stdf", ans: [+mant(D), n], label: "Answer" });
  const ON = (D, n) => ({ kind: "num", ans: val(D, n), show: ord(D, n), label: "Answer" });
  const again = (L, k, i) => window.PRACTICE[L][k][i]();
  const move = n => `Move the digits ${Math.abs(n)} place${Math.abs(n) > 1 ? "s" : ""} ${n > 0 ? "to the left (the number gets bigger)" : "to the right (the number gets smaller)"}.`;
  // An ordering question: mix of ordinary, standard and incorrect standard form.
  function ordering(neg) {
    const base = neg ? -ri(2, 5) : ri(3, 6), items = [];
    const vals = distinct(4, () => ri(11, 99) * 10 ** (base + ri(-1, 1) - 1));
    vals.forEach((v, i) => { const s = String(Math.round(v / 10 ** Math.floor(Math.log10(v)) * 10)), e = Math.floor(Math.log10(v)), D = s.replace(/0+$/, ""); const style = [0, 1, 2, 1][i]; items.push([v, style === 0 ? ord(D, e) : style === 1 ? SFt(D, e) : `${show(+mant(D) * 10)} × 10${sp(e - 1)}`]); });
    if (new Set(items.map(x => x[1])).size < 4) return null;
    return { q: "Put these numbers in order, smallest first.", kind: "order", opts: shuffle(items.map(x => x[1])), ans: items.slice().sort((a, b) => a[0] - b[0]).map(x => x[1]), hint: "Write them all as ordinary numbers (or all in standard form), then compare.", w: [...items.slice().sort((a, b) => a[0] - b[0]).map(x => `~${x[1]} = ${ord(String(Math.round(x[0] / 10 ** Math.floor(Math.log10(x[0])) * 10)).replace(/0+$/, ""), Math.floor(Math.log10(x[0])))}~`), `**${items.slice().sort((a, b) => a[0] - b[0]).map(x => x[1]).join(", ")}**`] };
  }

  window.PRACTICE["y8-standard-form-y8"] = {
    M719: [
      () => { const D = digs(ri(1, 3)), n = ri(2, 7); return { q: "Write this as an ordinary number.", line: SFt(D, n), ...ON(D, n), hint: `× 10${sp(n)} moves the digits ${n} places to the left.`, w: [move(n), `**${ord(D, n)}**`] }; },
      () => { const D = digs(ri(1, 3)), n = ri(2, 7); return { q: "Write this number in standard form.", line: ord(D, n), ...Q(D, n), hint: "Put the decimal point after the first digit, then count how many places it moved.", w: [`~${ord(D, n)} = ${mant(D)} × 10${sp(n)}~`, `**${SFt(D, n)}**`] }; },
      () => { const D = digs(3, true), n = ri(4, 8); return { q: "Write this number in standard form.", line: ord(D, n), ...Q(D, n), hint: "Keep the zero between the other digits. It is a placeholder that matters.", w: [`~${ord(D, n)} = ${mant(D)} × 10${sp(n)}~`, `**${SFt(D, n)}**`] }; },
      () => { const [txt, D, n, u] = pick([["The distance from the Earth to the Sun is about", "1496", 8, "km"], ["The population of a country is", "605", 7, "people"], ["A star is", "403", 13, "km away"], ["A computer can do", "302", 9, "calculations a second"], ["The mass of a ship is", "107", 5, "kg"]]); return { q: `${txt} ${SFt(D, n)} ${u}. Write this number as an ordinary number.`, ...ON(D, n), hint: `× 10${sp(n)} moves the digits ${n} places to the left.`, w: [move(n), `**${ord(D, n)}**`] }; },
      () => { const D = digs(ri(1, 3)), n = ri(3, 8), big = Math.random() < 0.5, shown = big ? `${show(+mant(D) * 10)} × 10${sp(n - 1)}` : `${show(+mant(D) / 10)} × 10${sp(n + 1)}`; return { q: "This number is not in standard form. Write it correctly in standard form.", line: shown, ...Q(D, n), hint: "The first number must be at least 1 and less than 10.", w: [big ? `~${show(+mant(D) * 10)} = ${mant(D)} × 10~, so add 1 to the power.` : `~${show(+mant(D) / 10)} = ${mant(D)} × 10⁻¹~, so take 1 from the power.`, `**${SFt(D, n)}**`] }; },
      () => ordering(false) || again("y8-standard-form-y8", "M719", 5)
    ],
    M678: [
      () => { const D = digs(ri(1, 3)), n = -ri(2, 6); return { q: "Write this number in standard form.", line: ord(D, n), ...Q(D, n), hint: "Move the decimal point to just after the first non-zero digit. Moving right gives a negative power.", w: [`~${ord(D, n)} = ${mant(D)} × 10${sp(n)}~`, `**${SFt(D, n)}**`] }; },
      () => { const D = digs(ri(1, 3)), n = -ri(1, 6); return { q: "Write this as an ordinary number.", line: SFt(D, n), ...ON(D, n), hint: `× 10${sp(n)} moves the digits ${-n} places to the right.`, w: [move(n), `**${ord(D, n)}**`] }; },
      () => { const [txt, D, n, u] = pick([["A bacterium is", "205", -6, "m long"], ["A grain of pollen weighs", "107", -9, "kg"], ["The thickness of a hair is", "8", -5, "m"], ["A raindrop has a mass of", "305", -5, "kg"], ["A cell is", "1004", -5, "m wide"]]); return { q: `${txt} ${ord(D, n)} ${u}. Write this number in standard form.`, ...Q(D, n), hint: "Move the decimal point to just after the first non-zero digit. Keep any zeros between digits.", w: [`~${ord(D, n)} = ${SFt(D, n)}~`, `**${SFt(D, n)}**`] }; },
      () => { const [txt, D, n, u] = pick([["A grain of sand is", "603", -4, "m wide"], ["A virus is", "102", -7, "m long"], ["A feather weighs", "405", -3, "kg"], ["A sheet of paper is", "1", -4, "m thick"]]); return { q: `${txt} ${SFt(D, n)} ${u}. Write this number as an ordinary number.`, ...ON(D, n), hint: `× 10${sp(n)} moves the digits ${-n} places to the right.`, w: [move(n), `**${ord(D, n)}**`] }; },
      () => ordering(true) || again("y8-standard-form-y8", "M678", 4)
    ]
  };

  /* ---------- Venn diagrams ---------- */
  const { svg, t } = window.D, INK = "#17223b";
  const cell = (x, y, items, sz = 15) => { const a = [].concat(items), per = a.length > 4 ? 3 : 2, rows = Math.ceil(a.length / per); return a.map((v, i) => t(x + ((i % per) - (Math.min(per, a.length - Math.floor(i / per) * per) - 1) / 2) * 24, y + (Math.floor(i / per) - (rows - 1) / 2) * 20, String(v), { size: sz, b: true })).join(""); };
  function venn2(r, labs = ["A", "B"], label) {
    let s = `<rect x="4" y="4" width="352" height="212" fill="#fff" stroke="${INK}" stroke-width="2"/>` + t(18, 20, "ξ", { size: 16 });
    s += `<circle cx="138" cy="112" r="78" fill="rgba(29,78,216,0.08)" stroke="${INK}" stroke-width="2"/><circle cx="222" cy="112" r="78" fill="rgba(29,78,216,0.08)" stroke="${INK}" stroke-width="2"/>`;
    s += t(80, 34, labs[0], { size: 15, b: true }) + t(280, 34, labs[1], { size: 15, b: true });
    s += cell(98, 112, r.a) + cell(180, 112, r.ab) + cell(262, 112, r.b) + cell(322, 196, r.out);
    return window.Y7D.big(svg(360, 220, s, label || "A Venn diagram with two overlapping circles inside a rectangle.", 360));
  }
  function venn3(r, labs, label) {
    let s = `<rect x="4" y="4" width="352" height="262" fill="#fff" stroke="${INK}" stroke-width="2"/>` + t(18, 20, "ξ", { size: 16 });
    [[145, 105], [215, 105], [180, 165]].forEach(([x, y]) => { s += `<circle cx="${x}" cy="${y}" r="68" fill="rgba(29,78,216,0.08)" stroke="${INK}" stroke-width="2"/>`; });
    s += t(84, 40, labs[0], { size: 15, b: true }) + t(276, 40, labs[1], { size: 15, b: true }) + t(180, 252, labs[2], { size: 15, b: true, a: "middle" }).replace(/y="252"/, 'y="250"');
    const pos = { a: [118, 88], b: [242, 88], c: [180, 198], ab: [180, 78], ac: [140, 148], bc: [220, 148], abc: [180, 124], out: [325, 245] };
    for (const k in pos) if (r[k] != null) s += cell(pos[k][0], pos[k][1], r[k]);
    return window.Y7D.big(svg(360, 270, s, label || "A Venn diagram with three overlapping circles.", 360));
  }
  const SETS = [
    ["even numbers", n => n % 2 === 0], ["odd numbers", n => n % 2 === 1], ["multiples of 3", n => n % 3 === 0], ["multiples of 4", n => n % 4 === 0],
    ["multiples of 5", n => n % 5 === 0], ["factors of 24", n => 24 % n === 0], ["factors of 30", n => 30 % n === 0], ["prime numbers", n => n > 1 && [2, 3, 5, 7, 11, 13, 17, 19].includes(n)], ["square numbers", n => [1, 4, 9, 16].includes(n)]
  ];
  // Two sets on ξ = {1..N}. Returns regions as lists.
  function sets2() {
    for (;;) {
      const [A, B] = shuffle(SETS).slice(0, 2), N = ri(12, 16), xs = Array.from({ length: N }, (_, i) => i + 1);
      const r = { a: xs.filter(n => A[1](n) && !B[1](n)), b: xs.filter(n => B[1](n) && !A[1](n)), ab: xs.filter(n => A[1](n) && B[1](n)), out: xs.filter(n => !A[1](n) && !B[1](n)) };
      if (r.ab.length && r.a.length && r.b.length && r.out.length && Math.max(r.a.length, r.b.length, r.out.length) <= 6 && r.ab.length <= 4) return { A, B, N, r };
    }
  }
  const REG = ["In A only", "In B only", "In A and B", "In neither A nor B"];
  const regionOf = (S, n) => S.r.a.includes(n) ? 0 : S.r.b.includes(n) ? 1 : S.r.ab.includes(n) ? 2 : 3;
  const setLine = S => `ξ = {whole numbers from 1 to ${S.N}}, A = {${S.A[0]}}, B = {${S.B[0]}}`;
  const freq = () => { const r = { a: ri(3, 15), ab: ri(2, 10), b: ri(3, 15), out: ri(1, 9) }; return r; };
  const F = (a, b) => ({ kind: "frac", ans: [a / gcd(a, b), b / gcd(a, b)], simplest: false, label: "Probability" });
  const PAIRS = [["Tea", "Coffee", "people", "drink tea", "drink coffee", "tea"], ["Cats", "Dogs", "people", "own a cat", "own a dog", "a cat"], ["Football", "Tennis", "students", "play football", "play tennis", "football"], ["French", "Spanish", "students", "study French", "study Spanish", "French"]].map(([X, Y, who, x, y, xo]) => ({ X, Y, who, x, y, both: `${x.split(" ")[0]} ${x.split(" ").slice(1).join(" ")} and ${y.split(" ").slice(1).join(" ")}`, onlyX: `${x} but not ${y.split(" ").slice(1).join(" ")}`, onlyY: `${y} but not ${x.split(" ").slice(1).join(" ")}`, notX: `do not ${x}`, neither: `${x.split(" ")[0]} neither ${x.split(" ").slice(1).join(" ")} nor ${y.split(" ").slice(1).join(" ")}`, one: `${x.split(" ")[0]} exactly one of ${x.split(" ").slice(1).join(" ")} and ${y.split(" ").slice(1).join(" ")}` }));

  window.PRACTICE["y8-venn-diagrams"] = {
    M829: [
      () => { const S = sets2(), all = [...S.r.a, ...S.r.b, ...S.r.ab, ...S.r.out], n = pick(all), k = regionOf(S, n); return { q: `${setLine(S)}. Where does the number ${n} go in the Venn diagram?`, svg: venn2({ a: [], ab: [], b: [], out: [] }, ["A", "B"], "An empty Venn diagram for sets A and B."), kind: "pick", opts: REG, ans: [REG[k]], hint: `Is ${n} one of the ${S.A[0]}? Is it one of the ${S.B[0]}?`, w: [`${n} ${S.A[1](n) ? "is" : "is not"} in A, and ${S.B[1](n) ? "is" : "is not"} in B.`, `**${REG[k]}**`] }; },
      () => { const S = sets2(), all = [...S.r.a, ...S.r.b, ...S.r.ab, ...S.r.out], n = pick(all), k = regionOf(S, n); return { q: `Look at the Venn diagram. Which statement is true about the number ${n}?`, svg: venn2(S.r), kind: "pick", opts: REG, ans: [REG[k]], hint: `Find ${n} in the diagram. Which circles is it inside?`, w: [`**${REG[k]}**`] }; },
      () => { const S = sets2(), which = pick(["A", "B"]), c = (which === "A" ? S.r.a : S.r.b).length + S.r.ab.length; return { q: `How many numbers are in set ${which}?`, svg: venn2(S.r), kind: "num", ans: c, hint: `Count everything inside circle ${which}, including the overlap.`, w: [`${which} only: ${(which === "A" ? S.r.a : S.r.b).length}, overlap: ${S.r.ab.length}`, `**${c}**`] }; },
      () => { const P = pick(PAIRS), r = freq(), k = ri(0, 2), ask = [P.onlyX, P.onlyY, P.both][k], ans = [r.a, r.b, r.ab][k]; return { q: `The Venn diagram shows how many ${P.who} ${P.x} and how many ${P.y}. How many ${P.who} ${ask}?`, svg: venn2(r, [P.X, P.Y]), kind: "num", ans, hint: "Each number tells you how many are in that region.", w: [`**${ans}**`] }; },
      () => { const P = pick(PAIRS), r = freq(), T = r.a + r.b + r.ab + r.out; return { q: `The Venn diagram shows how many ${P.who} ${P.x} and how many ${P.y}. How many ${P.who} ${P.notX}? How many ${P.who} are there altogether?`, svg: venn2(r, [P.X, P.Y]), kind: "multi", parts: [{ label: `Do not ${P.x}`, ans: r.b + r.out }, { label: "Altogether", ans: T }], hint: `Add up everything outside the ${P.X} circle, including outside both circles.`, w: [`~${r.b} + ${r.out} = ${r.b + r.out}~`, `Altogether: ~${r.a} + ${r.ab} + ${r.b} + ${r.out} = ${T}~`, `**${r.b + r.out} and ${T}**`] }; },
      () => { const r = { a: ri(2, 9), b: ri(2, 9), c: ri(2, 9), ab: ri(1, 6), ac: ri(1, 6), bc: ri(1, 6), abc: ri(1, 5), out: ri(1, 8) }, L = ["Art", "Music", "Drama"], k = ri(0, 2), q = [[`Art and Music but not Drama`, r.ab], [`Music only`, r.b], [`all three`, r.abc]][k]; return { q: `The Venn diagram shows the clubs some students go to. How many students go to ${q[0]}?`, svg: venn3(r, L), kind: "num", ans: q[1], hint: "Find the region that is inside exactly the circles you need.", w: [`**${q[1]}**`] }; },
      () => { const T = ri(25, 40), both = ri(2, 8), a = both + ri(4, 12), b = both + ri(3, 10), out = T - (a + b - both); if (out < 1) return again("y8-venn-diagrams", "M829", 6); return { q: `There are ${T} students in a class. ${a} play football, ${b} play tennis and ${both} play both. Draw a Venn diagram. How many students play neither?`, kind: "num", ans: out, hint: "Put the 'both' number in the overlap first. Then work out football only and tennis only.", w: [`Football only: ~${a} − ${both} = ${a - both}~, tennis only: ~${b} − ${both} = ${b - both}~`, `Neither: ~${T} − ${a - both} − ${both} − ${b - both} = ${out}~`, `**${out}**`] }; }
    ],
    M419: [
      () => { const S = sets2(), T = S.N, which = pick(["A", "B"]), c = (which === "A" ? S.r.a : S.r.b).length + S.r.ab.length; return { q: `A number is picked at random from the Venn diagram. What is the probability that it is in set ${which}?`, svg: venn2(S.r), ...F(c, T), hint: `Count the numbers in ${which}, then count all the numbers.`, w: [`In ${which}: ${c}. Total: ${T}.`, `**{${c / gcd(c, T)}/${T / gcd(c, T)}}**`] }; },
      () => { const P = pick(PAIRS), r = freq(), T = r.a + r.b + r.ab + r.out; return { q: `The Venn diagram shows how many ${P.who} ${P.x} and how many ${P.y}. One is picked at random. What is the probability that they ${P.both}?`, svg: venn2(r, [P.X, P.Y]), ...F(r.ab, T), hint: "Use the number in the overlap, out of the total.", w: [`Total: ~${r.a} + ${r.ab} + ${r.b} + ${r.out} = ${T}~`, `**{${r.ab / gcd(r.ab, T)}/${T / gcd(r.ab, T)}}**`] }; },
      () => { const P = pick(PAIRS), r = freq(), T = r.a + r.b + r.ab + r.out, k = Math.random() < 0.5, n = k ? r.b + r.out : r.out; return { q: `The Venn diagram shows how many ${P.who} ${P.x} and how many ${P.y}. One is picked at random. What is the probability that they ${k ? P.notX : P.neither}?`, svg: venn2(r, [P.X, P.Y]), ...F(n, T), hint: k ? `Add up everything outside the ${P.X} circle.` : "Use the number outside both circles.", w: [`Total: ${T}`, k ? `~${r.b} + ${r.out} = ${n}~` : `Outside both circles: ${n}`, `**{${n / gcd(n, T)}/${T / gcd(n, T)}}**`] }; },
      () => { const P = pick(PAIRS), r = freq(), T = r.a + r.b + r.ab + r.out; return { q: `The Venn diagram shows how many ${P.who} ${P.x} and how many ${P.y}. One is picked at random. What is the probability that they ${P.x}?`, svg: venn2(r, [P.X, P.Y]), ...F(r.a + r.ab, T), hint: "Add up all four numbers to get the total first.", w: [`Total: ~${r.a} + ${r.ab} + ${r.b} + ${r.out} = ${T}~`, `~${r.a} + ${r.ab} = ${r.a + r.ab}~`, `**{${(r.a + r.ab) / gcd(r.a + r.ab, T)}/${T / gcd(r.a + r.ab, T)}}**`] }; },
      () => { const P = pick(PAIRS), r = freq(), T = r.a + r.b + r.ab + r.out, n = r.a + r.b; return { q: `The Venn diagram shows how many ${P.who} ${P.x} and how many ${P.y}. One is picked at random. What is the probability that they ${P.one}?`, svg: venn2(r, [P.X, P.Y]), ...F(n, T), hint: "Exactly one means in one circle but not the overlap.", w: [`~${r.a} + ${r.b} = ${n}~`, `Total: ${T}`, `**{${n / gcd(n, T)}/${T / gcd(n, T)}}**`] }; },
      () => { const r = { a: ri(2, 9), b: ri(2, 9), c: ri(2, 9), ab: ri(1, 6), ac: ri(1, 6), bc: ri(1, 6), abc: ri(1, 5), out: ri(1, 8) }, T = Object.values(r).reduce((x, y) => x + y), k = Math.random() < 0.5, n = k ? r.abc : r.c; return { q: `The Venn diagram shows the clubs some students go to. A student is picked at random. What is the probability that they go to ${k ? "all three clubs" : "Drama only"}?`, svg: venn3(r, ["Art", "Music", "Drama"]), ...F(n, T), hint: "Add every number to find the total.", w: [`Total: ${T}`, `**{${n / gcd(n, T)}/${T / gcd(n, T)}}**`] }; }
    ]
  };

  /* ---------- HCF and LCM using prime factors ---------- */
  const pf = (m) => Object.keys(m).map(Number).sort((a, b) => a - b).filter(p => m[p]).map(p => m[p] > 1 ? p + sp(m[p]) : String(p)).join(" × ");
  const num = m => Object.keys(m).reduce((v, p) => v * p ** m[p], 1);
  const hcfM = (a, b) => { const r = {}; for (const p in a) if (b[p]) r[p] = Math.min(a[p], b[p]); return r; };
  const lcmM = (a, b) => { const r = { ...a }; for (const p in b) r[p] = Math.max(r[p] || 0, b[p]); return r; };
  const HL = (a, b, show2, hint) => { const H = hcfM(a, b), L = lcmM(a, b), h = num(H), l = num(L); return { kind: "multi", parts: [{ label: "HCF", ans: h }, { label: "LCM", ans: l }], hint: hint || "HCF: multiply the prime factors they share. LCM: multiply the highest power of every prime factor.", w: [...show2, `HCF: ~${pf(H) || "1"} = ${h}~`, `LCM: ~${pf(L)} = ${show(l)}~`, `**HCF ${h}, LCM ${show(l)}**`] }; };
  const PR3 = [2, 3, 5, 7, 11];
  const two = () => { const [p, q, r] = shuffle(PR3).slice(0, 3); return [{ [p]: 1, [q]: 1 }, { [p]: 1, [r]: 1 }]; };

  window.PRACTICE["y8-hcf-lcm-primes"] = {
    M365: [
      () => { const [a, b] = two(), A = num(a), B = num(b), H = num(hcfM(a, b)); return { q: `Write ${A} and ${B} as products of prime factors. Use them to find the HCF of ${A} and ${B}.`, kind: "num", ans: H, hint: "The HCF is the prime factor they have in common.", w: [`~${A} = ${pf(a)}~, ~${B} = ${pf(b)}~`, `Shared: ${pf(hcfM(a, b))}`, `**${H}**`] }; },
      () => { const [a, b] = two(), A = num(a), B = num(b), L = num(lcmM(a, b)); return { q: `Write ${A} and ${B} as products of prime factors. Use them to find the LCM of ${A} and ${B}.`, kind: "num", ans: L, hint: "Multiply every prime factor, but the shared one only once.", w: [`~${A} = ${pf(a)}~, ~${B} = ${pf(b)}~`, `LCM: ~${pf(lcmM(a, b))} = ${L}~`, `**${L}**`] }; },
      () => { const [p, q, r, s] = shuffle(PR3).slice(0, 4), a = { [p]: 1, [q]: 1, [r]: 1 }, b = { [p]: 1, [s]: 1 }; return { q: `A = ${pf(a)} and B = ${pf(b)}. Work out the HCF and the LCM of A and B.`, ...HL(a, b, []) }; },
      () => { const [p, q, r, s] = shuffle([2, 3, 5, 7]), a = { [p]: 1, [q]: 1, [r]: 1 }, b = { [p]: 1, [q]: 1, [s]: 1 }, A = num(a), B = num(b); return { q: `Find the HCF and the LCM of ${A} and ${B}.`, ...HL(a, b, [`~${A} = ${pf(a)}~`, `~${B} = ${pf(b)}~`]) }; },
      () => { const [p, q] = shuffle([2, 3, 5]).slice(0, 2), a = { [p]: 2, [q]: 1 }, b = { [p]: 1, [q]: 2 }, A = num(a), B = num(b); return { q: `Find the HCF and the LCM of ${A} and ${B}.`, ...HL(a, b, [`~${A} = ${pf(a)}~`, `~${B} = ${pf(b)}~`]) }; },
      () => { const [p, q, r] = shuffle([2, 3, 5, 7]).slice(0, 3), a = { [p]: ri(2, 3), [q]: 1 }, b = { [p]: 1, [r]: 2 }, A = num(a), B = num(b); if (A > 400 || B > 400) return again("y8-hcf-lcm-primes", "M365", 5); return { q: `Find the HCF and the LCM of ${A} and ${B}.`, ...HL(a, b, [`~${A} = ${pf(a)}~`, `~${B} = ${pf(b)}~`]) }; },
      () => { const a = { 2: ri(1, 4), 3: ri(1, 3), 5: ri(0, 1) }, b = { 2: ri(1, 4), 3: ri(0, 2), 7: ri(0, 1) }; for (const m of [a, b]) for (const k in m) if (!m[k]) delete m[k]; return { q: `A = ${pf(a)} and B = ${pf(b)}. Work out the HCF and the LCM of A and B.`, ...HL(a, b, [], "HCF: the lowest power of each shared prime. LCM: the highest power of every prime.") }; }
    ]
  };
})();
