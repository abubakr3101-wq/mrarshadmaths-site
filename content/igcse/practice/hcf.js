// IGCSE grade practice: HCF, LCM and prime factors. Original questions in the style of Edexcel 4MA1 Higher.
(() => {
  const { ri, pick, show, gcd } = window.PR;
  const { tryQ, num, part, name } = window.IGK;
  const lcm = (a, b) => a / gcd(a, b) * b;
  const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
  const sup = n => [...String(n)].map(c => SUP[c]).join("");
  // { 2: 3, 5: 1 } -> "2³ × 5"
  const pf = F => Object.keys(F).map(Number).sort((a, b) => a - b).filter(p => F[p]).map(p => p + (F[p] > 1 ? sup(F[p]) : "")).join(" × ");
  const pfT = F => Object.keys(F).map(Number).sort((a, b) => a - b).filter(p => F[p]).map(p => p + (F[p] > 1 ? "^" + F[p] : "")).join(" × ");
  const val = F => Object.entries(F).reduce((v, [p, e]) => v * p ** e, 1);
  const factor = n => { const F = {}; for (let p = 2; n > 1; p++) while (n % p === 0) { F[p] = (F[p] || 0) + 1; n /= p; } return F; };
  const randF = (ps = [2, 3, 5, 7], maxE = 3) => { const F = {}; ps.forEach(p => { if (Math.random() < 0.75) F[p] = ri(1, maxE); }); return F; };
  const primes = (n, extra = {}) => ({ kind: "primes", ans: n, index: true, t: pfT(factor(n)), show: pf(factor(n)), ...extra });
  const G = {};

  G[5] = [
    // Prime factor form.
    () => tryQ(() => {
      const F = randF([2, 3, 5, 7], 3), n = val(F);
      if (Object.keys(F).length < 2 || n < 60 || n > 2000) return null;
      return { parts: [part("", `Write ${n} as a product of its prime factors. Give your answer in index form.`, primes(n),
        [["M1", "for at least two correct steps of repeated division or a factor tree"], ["A1", `for ${pf(F)}`]], "Keep dividing by prime numbers: 2, 3, 5, 7, …")],
        w: [`Divide by primes until you reach 1`, `~${n} = ${pf(F)}~`, `**${pf(F)}**`] };
    }),
    // HCF or LCM in context.
    () => tryQ(() => {
      const t = pick(["bus", "lights", "packs", "ribbon", "bags"]);
      if (t === "bus") {
        const a = pick([8, 10, 12, 15, 18, 20, 24]), b = pick([6, 9, 14, 16, 25, 30, 36]), L = lcm(a, b);
        if (a === b || L > 180 || L === a * b && Math.random() < 0.5) return null;
        const h = ri(7, 9), mins = h * 60 + L; if (mins >= 720) return null;
        const time = `${Math.floor(mins / 60)}:${String(mins % 60).padStart(2, "0")}`;
        return { q: `A bus to the airport leaves a bus station every ${a} minutes. A bus to the city centre leaves the same bus station every ${b} minutes. Both buses leave the bus station at ${h}:00 am.`,
          parts: [part("", "When will both buses next leave the bus station at the same time?", { kind: "time", ans: time, clock: true, t: time, show: `${time} am` }, [["M1", `for multiples of ${a} and ${b}, or prime factors`], ["M1", `for LCM = ${L}`], ["A1", `for ${time} am`]], "Find the lowest common multiple.")],
          w: [`LCM of ${a} and ${b} is ${L}`, `${h}:00 + ${L} minutes`, `**${time} am**`] };
      }
      if (t === "lights") {
        const a = ri(4, 12), b = ri(5, 15), L = lcm(a, b); if (a === b || L > 120 || L === Math.max(a, b)) return null;
        return { q: `Two lights flash at the same time. The red light then flashes every ${a} seconds. The green light flashes every ${b} seconds.`,
          parts: [part("", "After how many seconds will they next flash at the same time?", num(L, { unit: "seconds" }), [["M1", `for multiples of ${a} and ${b}`], ["A1", `for ${L}`]], "Find the lowest common multiple.")],
          w: [`Multiples of ${a}: ~${[1, 2, 3, 4, 5].map(k => k * a).join(", ")}, …~`, `LCM = ${L}`, `**${L} seconds**`] };
      }
      if (t === "packs") {
        const a = pick([6, 8, 10, 12]), b = pick([9, 10, 15, 16, 20]), L = lcm(a, b); if (a === b || L === a * b && L > 150) return null;
        const it = pick([["bread rolls", "burgers"], ["cups", "lids"], ["pencils", "erasers"]]);
        return { q: `${it[0][0].toUpperCase() + it[0].slice(1)} are sold in packs of ${a}. ${it[1][0].toUpperCase() + it[1].slice(1)} are sold in packs of ${b}. ${name()} wants to buy exactly the same number of ${it[0]} and ${it[1]}.`,
          parts: [part("", `What is the smallest number of packs of ${it[0]} that need to be bought?`, num(L / a), [["M1", `for the LCM of ${a} and ${b}`], ["M1", `for LCM = ${L}`], ["A1", `for ${L / a}`]], "Find the smallest number that is a multiple of both pack sizes.")],
          w: [`LCM of ${a} and ${b} = ${L}`, `~${L} ÷ ${a} = ${L / a}~ packs`, `**${L / a}**`] };
      }
      if (t === "ribbon") {
        const g = ri(4, 15), a = g * ri(2, 9), b = g * ri(2, 9); if (a === b || gcd(a, b) !== g) return null;
        return { q: `${name()} has a red ribbon ${a} cm long and a blue ribbon ${b} cm long. Both ribbons are cut into pieces that are all the same length, with nothing left over.`,
          parts: [part("", "What is the greatest possible length of each piece?", num(g, { unit: "cm" }), [["M1", `for factors of ${a} and ${b}, or prime factors`], ["A1", `for ${g}`]], "Find the highest common factor.")],
          w: [`HCF of ${a} and ${b} = ${g}`, `**${g} cm**`] };
      }
      const g = ri(4, 12), a = g * ri(2, 8), b = g * ri(2, 8); if (a === b || gcd(a, b) !== g) return null;
      return { q: `${name()} has ${a} chocolates and ${b} mints. All of them are shared out into party bags. Each bag has the same number of chocolates and the same number of mints, with none left over.`,
        parts: [part("", "What is the greatest number of party bags that can be made?", num(g), [["M1", `for factors of ${a} and ${b}`], ["A1", `for ${g}`]], "Find the highest common factor.")],
        w: [`HCF of ${a} and ${b} = ${g}`, `**${g}**`] };
    }),
    // HCF and LCM from prime factor form.
    () => tryQ(() => {
      const A = randF([2, 3, 5, 7], 3), B = randF([2, 3, 5, 7], 3), a = val(A), b = val(B);
      if (Object.keys(A).length < 2 || Object.keys(B).length < 2 || a === b || a > 5000 || b > 5000) return null;
      const H = gcd(a, b), L = lcm(a, b); if (H === 1) return null;
      return { q: `~A = ${pf(A)}~ and ~B = ${pf(B)}~`,
        parts: [part("(a)", "Find the highest common factor (HCF) of A and B.", num(H), [["B1", `for ${H} or ${pf(factor(H))}`]], "Take each prime the lowest number of times it appears in both."),
          part("(b)", "Find the lowest common multiple (LCM) of A and B.", num(L), [["B1", `for ${L} or ${pf(factor(L))}`]], "Take each prime the highest number of times it appears.")],
        w: [`(a) ~HCF = ${pf(factor(H))} = ${H}~`, `**${H}**`, `(b) ~LCM = ${pf(factor(L))} = ${L}~`, `**${L}**`] };
    })
  ];

  G[6] = [
    // Find the other number from HCF and LCM.
    () => tryQ(() => {
      const g = ri(2, 12), m = ri(2, 9), n = ri(2, 9); if (gcd(m, n) !== 1 || m === n) return null;
      const a = g * m, b = g * n, L = g * m * n; if (L > 400) return null;
      return { q: `The highest common factor of two numbers is ${g}. The lowest common multiple of the two numbers is ${L}. One of the numbers is ${a}.`,
        parts: [part("", "Find the other number.", num(b), [["M1", `for ${g} × ${L} ÷ ${a} or using prime factors`], ["A1", `for ${b}`]], "The other number must be a multiple of the HCF and a factor of the LCM.")],
        w: [`For two numbers, HCF × LCM = product of the numbers`, `~${g} × ${L} ÷ ${a} = ${b}~`, `**${b}**`] };
    }),
    // Product or power written in prime factors.
    () => tryQ(() => {
      const A = randF([2, 3, 5], 3), B = randF([2, 3, 5, 7], 2); if (Object.keys(A).length < 2 || !Object.keys(B).length) return null;
      const style = pick(["prod", "sq", "cube"]);
      const R = {}; const add = (F, k) => Object.entries(F).forEach(([p, e]) => R[p] = (R[p] || 0) + e * k);
      if (style === "prod") { add(A, 1); add(B, 1); } else add(A, style === "sq" ? 2 : 3);
      const n = val(R); if (n > 1e9) return null;
      const q = style === "prod" ? `~x = ${pf(A)}~ and ~y = ${pf(B)}~. Write xy as a product of prime factors in index form.` : `~n = ${pf(A)}~. Write ${style === "sq" ? "n²" : "n³"} as a product of prime factors in index form.`;
      return { parts: [part("", q, primes(n), [["M1", style === "prod" ? "for adding the powers of the same prime" : `for multiplying every power by ${style === "sq" ? 2 : 3}`], ["A1", `for ${pf(R)}`]], style === "prod" ? "Add the powers of each prime." : "Multiply each power.")],
        w: [`~${pf(R)}~`, `**${pf(R)}**`] };
    }),
    // Next time three things happen together, or tiles in a square.
    () => tryQ(() => {
      if (Math.random() < 0.5) {
        const a = pick([4, 6, 8, 9, 10, 12]), b = pick([5, 6, 15, 16, 18]), c = pick([3, 10, 20, 24]); if (new Set([a, b, c]).size < 3) return null;
        const L = lcm(lcm(a, b), c); if (L > 360 || L === Math.max(a, b, c)) return null;
        return { q: `Three runners start a race at the same time from the start line of a circular track. They take ${a} minutes, ${b} minutes and ${c} minutes to run one lap.`,
          parts: [part("", "After how many minutes will all three runners next be at the start line together?", num(L, { unit: "minutes" }), [["M1", "for prime factors or multiples of the three numbers"], ["A1", `for ${L}`]], "Find the LCM of all three numbers.")],
          w: [`~${a} = ${pf(factor(a))}, ${b} = ${pf(factor(b))}, ${c} = ${pf(factor(c))}~`, `LCM = ${pf(factor(L))} = ${L}`, `**${L} minutes**`] };
      }
      const a = pick([12, 15, 18, 20, 24, 30]), b = pick([8, 10, 16, 25, 36, 40]); if (a === b) return null;
      const L = lcm(a, b), tiles = (L / a) * (L / b); if (L > 200) return null;
      return { q: `Rectangular tiles are ${a} cm long and ${b} cm wide. Tiles are placed, all the same way round, to make a square with no gaps.`,
        parts: [part("", "What is the smallest number of tiles needed?", num(tiles), [["M1", `for the LCM of ${a} and ${b}`], ["M1", `for a square of side ${L} cm`], ["A1", `for ${tiles}`]], "The side of the square must be a multiple of both lengths.")],
        w: [`LCM of ${a} and ${b} = ${L}, so the square has side ${L} cm`, `~(${L} ÷ ${a}) × (${L} ÷ ${b}) = ${L / a} × ${L / b} = ${tiles}~`, `**${tiles}**`] };
    })
  ];

  G[7] = [
    // Smallest k so that nk is a square or cube.
    () => tryQ(() => {
      const F = randF([2, 3, 5, 7], 4), n = val(F), cube = Math.random() < 0.4; if (n > 3000 || Object.keys(F).length < 2) return null;
      const m = cube ? 3 : 2, K = {}; Object.entries(F).forEach(([p, e]) => { const r = (m - e % m) % m; if (r) K[p] = r; });
      const k = val(K); if (k === 1) return null;
      return { parts: [part("", `Find the smallest positive whole number k such that ${n}k is a ${cube ? "cube" : "square"} number.`, num(k),
        [["M1", `for ${n} = ${pf(F)}`], ["M1", `for making every power a multiple of ${m}`], ["A1", `for ${k}`]], "Write the number as a product of primes first.")],
        w: [`~${n} = ${pf(F)}~`, `Every power must be a multiple of ${m}, so multiply by ~${pf(K)}~`, `**k = ${k}**`] };
    }),
    // HCF or LCM of algebraic terms.
    () => tryQ(() => {
      const c1 = ri(2, 9) * pick([2, 3, 4]), c2 = ri(2, 9) * pick([2, 3, 5]), a1 = ri(1, 5), a2 = ri(1, 5), b1 = ri(1, 4), b2 = ri(1, 4);
      if (c1 === c2 || (a1 === a2 && b1 === b2)) return null;
      const hcf = Math.random() < 0.6, C = hcf ? gcd(c1, c2) : lcm(c1, c2), A = hcf ? Math.min(a1, a2) : Math.max(a1, a2), B = hcf ? Math.min(b1, b2) : Math.max(b1, b2);
      if (C === 1 || C > 300) return null;
      const tm = (c, a, b) => `${c}x${a > 1 ? sup(a) : ""}y${b > 1 ? sup(b) : ""}`, tt = (c, a, b) => `${c}x^${a}y^${b}`;
      return { parts: [part("", `Find the ${hcf ? "highest common factor" : "lowest common multiple"} of ~${tm(c1, a1, b1)}~ and ~${tm(c2, a2, b2)}~.`, { kind: "expr", ans: tt(C, A, B), t: tt(C, A, B), show: tm(C, A, B) },
        [["B1", `for ${C} or for x${A > 1 ? sup(A) : ""}y${B > 1 ? sup(B) : ""}`], ["B1", `for ${tm(C, A, B)}`]], hcf ? "Use the HCF of the numbers and the lowest power of each letter." : "Use the LCM of the numbers and the highest power of each letter.")],
        w: [`${hcf ? "HCF" : "LCM"} of ${c1} and ${c2} is ${C}`, `${hcf ? "Lowest" : "Highest"} powers: x${A > 1 ? sup(A) : ""}, y${B > 1 ? sup(B) : ""}`, `**${tm(C, A, B)}**`] };
    })
  ];

  window.IGPRAC.hcf = { cat: "number", name: "HCF, LCM and prime factors", blurb: "Products of primes, HCF and LCM in context", grades: G };
})();
