// IGCSE grade practice: Sets and Venn diagrams. Original questions in the style of Edexcel 4MA1 Higher.
(() => {
  const { ri, pick, show, fr } = window.PR;
  const { tryQ, num, frac, part } = window.IGK;
  const set = (arr, extra = {}) => ({ kind: "set", ans: arr, t: arr.join(", "), show: `{${arr.join(", ")}}`, ...extra });
  // Two-set Venn diagram. vals = [only A, both, only B, neither] (numbers or lists of numbers as text).
  function venn2(vals, names = ["A", "B"], W = 320, H = 200) {
    const t = (x, y, v) => `<text x="${x}" y="${y}" font-size="${String(v).length > 8 ? 12 : 15}" text-anchor="middle">${v}</text>`;
    const multi = (x, y, v) => Array.isArray(v) ? v.map((s, i) => t(x, y - (v.length - 1) * 9 + i * 18, s)).join("") : t(x, y, v);
    return `<svg class="dg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Venn diagram" style="max-width:${W}px">
      <rect x="6" y="6" width="${W - 12}" height="${H - 12}" fill="none" stroke="currentColor" stroke-width="2"/><text x="20" y="30" font-size="16">ξ</text>
      <circle cx="${W / 2 - 38}" cy="${H / 2 + 4}" r="70" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="${W / 2 + 38}" cy="${H / 2 + 4}" r="70" fill="none" stroke="currentColor" stroke-width="2"/>
      ${t(W / 2 - 100, 36, names[0])}${t(W / 2 + 100, 36, names[1])}
      ${multi(W / 2 - 68, H / 2 + 8, vals[0])}${multi(W / 2, H / 2 + 8, vals[1])}${multi(W / 2 + 68, H / 2 + 8, vals[2])}${multi(W - 34, H - 22, vals[3])}</svg>`;
  }
  // Three-set Venn diagram. vals = [A only, B only, C only, AB only, AC only, BC only, ABC, none].
  function venn3(vals, names = ["A", "B", "C"]) {
    const W = 320, H = 270, t = (x, y, v) => `<text x="${x}" y="${y}" font-size="14" text-anchor="middle">${v}</text>`;
    const ca = [125, 105], cb = [195, 105], cc = [160, 165], r = 68;
    const c = p => `<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="none" stroke="currentColor" stroke-width="2"/>`;
    return `<svg class="dg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Venn diagram with three sets" style="max-width:${W}px">
      <rect x="6" y="6" width="${W - 12}" height="${H - 12}" fill="none" stroke="currentColor" stroke-width="2"/><text x="20" y="30" font-size="16">ξ</text>
      ${c(ca)}${c(cb)}${c(cc)}${t(60, 50, names[0])}${t(262, 50, names[1])}${t(160, 255, names[2])}
      ${t(98, 92, vals[0])}${t(222, 92, vals[1])}${t(160, 205, vals[2])}${t(160, 78, vals[3])}${t(122, 152, vals[4])}${t(198, 152, vals[5])}${t(160, 128, vals[6])}${t(W - 30, H - 18, vals[7])}</svg>`;
  }
  const RULES = [
    ["even numbers", n => n % 2 === 0], ["odd numbers", n => n % 2 === 1], ["multiples of 3", n => n % 3 === 0], ["multiples of 4", n => n % 4 === 0],
    ["multiples of 5", n => n % 5 === 0], ["prime numbers", n => n > 1 && [2, 3, 5, 7, 11, 13].every(p => p === n || n % p !== 0)], ["square numbers", n => Number.isInteger(Math.sqrt(n))],
    ["factors of 24", n => 24 % n === 0], ["factors of 30", n => 30 % n === 0], ["factors of 36", n => 36 % n === 0]
  ];
  const G = {};

  G[5] = [
    // List the members of a set.
    () => tryQ(() => {
      const N = pick([12, 15, 16, 18, 20]), U = [...Array(N).keys()].map(i => i + 1);
      const [ra, rb] = window.PR.shuffle([...RULES]).slice(0, 2), A = U.filter(ra[1]), B = U.filter(rb[1]);
      const op = pick(["∩", "∪", "A′∩B", "A∩B′"]);
      const res = op === "∩" ? A.filter(x => B.includes(x)) : op === "∪" ? U.filter(x => A.includes(x) || B.includes(x)) : op === "A′∩B" ? B.filter(x => !A.includes(x)) : A.filter(x => !B.includes(x));
      if (!res.length || res.length > 10 || A.length < 2 || B.length < 2) return null;
      const sym = op === "∩" ? "A ∩ B" : op === "∪" ? "A ∪ B" : op === "A′∩B" ? "A′ ∩ B" : "A ∩ B′";
      return { q: `ξ = {whole numbers from 1 to ${N}}. A = {${ra[0]}}. B = {${rb[0]}}.`,
        parts: [part("", `List the members of the set ${sym}.`, set(res), [["B1", "for at least two correct members with no more than one wrong"], ["B1", `for ${res.join(", ")} only`]],
          "∩ means in both sets. ∪ means in either set. ′ means not in the set.")],
        w: [`A = {${A.join(", ")}}`, `B = {${B.join(", ")}}`, `**${sym} = {${res.join(", ")}}**`] };
    }),
    // Read a Venn diagram of numbers.
    () => tryQ(() => {
      const v = [ri(2, 20), ri(1, 12), ri(2, 20), ri(1, 15)], N = v.reduce((a, b) => a + b, 0);
      const ctx = pick([["Football", "Tennis", "students who play"], ["Cat", "Dog", "people who own a"], ["French", "Spanish", "students who study"]]);
      const q = pick([["A ∪ B", v[0] + v[1] + v[2]], ["A′", v[2] + v[3]], ["A ∩ B′", v[0]], ["(A ∩ B)′", N - v[1]], ["B′", v[0] + v[3]], ["(A ∪ B)′", v[3]]]);
      return { q: `The Venn diagram shows information about ${N} people. A = {${ctx[2]} ${ctx[0].toLowerCase()}}. B = {${ctx[2]} ${ctx[1].toLowerCase()}}.`,
        svg: venn2(v),
        parts: [part("(a)", "How many people are in set B?", num(v[1] + v[2]), [["B1", `for ${v[1] + v[2]}`]], "Add both parts of circle B."),
          part("(b)", `Find n(${q[0]}).`, num(q[1]), [["B1", `for ${q[1]}`]], "n( ) means the number of members in the set.")],
        w: [`(a) ~${v[1]} + ${v[2]} = ${v[1] + v[2]}~`, `**${v[1] + v[2]}**`, `(b) **${q[1]}**`] };
    })
  ];

  G[6] = [
    // Two sets from a word problem.
    () => tryQ(() => {
      const c = pick([["students", "study French", "study Spanish", "study neither language"], ["people", "own a car", "own a bike", "own neither"], ["guests", "had tea", "had coffee", "had neither drink"]]);
      const a = ri(5, 30), b = ri(5, 30), both = ri(2, Math.min(a, b) - 1), none = ri(0, 20), T = a + b - both + none;
      const ask = pick(["none", "both"]);
      if (ask === "none") return { q: `There are ${T} ${c[0]} in a group. ${a} of them ${c[1]}. ${b} of them ${c[2]}. ${both} of them do both.`.replace("do both", c[0] === "guests" ? "had both" : "do both"),
        parts: [part("", `How many of the ${c[0]} ${c[3]}?`, num(none), [["M1", `for a Venn diagram with ${both} in the overlap, or ${a} + ${b} − ${both}`], ["A1", `for ${none}`]], "Draw a Venn diagram. Start with the overlap.")],
        w: [`Only the first: ~${a} − ${both} = ${a - both}~. Only the second: ~${b} − ${both} = ${b - both}~`, `~${T} − ${a - both} − ${both} − ${b - both} = ${none}~`, `**${none}**`] };
      return { q: `There are ${T} ${c[0]} in a group. ${a} of them ${c[1]}. ${b} of them ${c[2]}. ${none} of them ${c[3]}.`,
        parts: [part("", `How many of the ${c[0]} do both?`.replace("do both", c[0] === "guests" ? "had both" : "do both"), num(both), [["M1", `for ${a} + ${b} + ${none} − ${T}`], ["A1", `for ${both}`]], "Adding the two groups counts the overlap twice.")],
        w: [`~${a} + ${b} = ${a + b}~, but only ~${T} − ${none} = ${T - none}~ are in at least one group`, `~${a + b} − ${T - none} = ${both}~`, `**${both}**`] };
    }),
    // Probability from a Venn diagram with set notation.
    () => tryQ(() => {
      const v = [ri(2, 15), ri(1, 10), ri(2, 15), ri(1, 12)], N = v.reduce((a, b) => a + b, 0);
      const q = pick([["A ∩ B", v[1]], ["A ∪ B", v[0] + v[1] + v[2]], ["A′ ∩ B", v[2]], ["(A ∪ B)′", v[3]]]);
      return { q: `The Venn diagram shows the number of members of a club in sets A and B. One member is chosen at random.`, svg: venn2(v),
        parts: [part("", `Find P(${q[0]}).`, frac(q[1], N), [["M1", `for ${q[1]} or a denominator of ${N}`], ["A1", `for ${fr(q[1], N)} oe`]], "Count the members in the set, then divide by the total.")],
        w: [`Total = ${N}`, `n(${q[0]}) = ${q[1]}`, `**${fr(q[1], N)}**`] };
    })
  ];

  G[7] = [
    // Three sets: read and reason.
    () => tryQ(() => {
      const v = Array.from({ length: 8 }, () => ri(1, 12)), N = v.reduce((a, b) => a + b, 0);
      const c = pick([["Maths", "Physics", "Chemistry", "students who study"], ["Bus", "Train", "Car", "people who used a"]]);
      const q = pick([["exactly one of the three", v[0] + v[1] + v[2]], ["exactly two of the three", v[3] + v[4] + v[5]], ["at least two of the three", v[3] + v[4] + v[5] + v[6]], ["none of the three", v[7]]]);
      return { q: `The Venn diagram shows information about ${N} ${c[3].split(" ")[0]}. A = {${c[3]} ${c[0]}}, B = {${c[3]} ${c[1]}}, C = {${c[3]} ${c[2]}}.`,
        svg: venn3(v),
        parts: [part("(a)", `How many ${c[3].split(" ")[0]} are in ${q[0]} sets?`, num(q[1]), [["B1", `for ${q[1]}`]], "Look carefully at which regions count."),
          part("(b)", "Find n(A ∩ (B ∪ C)).", num(v[3] + v[4] + v[6]), [["B1", `for ${v[3] + v[4] + v[6]}`]], "In A, and also in B or C.")],
        w: [`(a) **${q[1]}**`, `(b) ~${v[3]} + ${v[4]} + ${v[6]} = ${v[3] + v[4] + v[6]}~`, `**${v[3] + v[4] + v[6]}**`] };
    }),
    // Two sets with algebra.
    () => tryQ(() => {
      const x = ri(2, 12), p = ri(2, 4), a = ri(1, 9), b = ri(0, 9), none = ri(1, 9), T = p * x + x + (x + a) + none + b;
      const reg = [`${p}x`, "x", `x + ${a}`, String(none + b)];
      const askP = Math.random() < 0.5, inA = p * x + x;
      return { q: `The Venn diagram shows the number of members in each region. n(ξ) = ${T}.`, svg: venn2(reg),
        parts: [part("(a)", "Find the value of x.", num(x), [["M1", `for ${p + 2}x + ${a + none + b} = ${T}`], ["A1", `for ${x}`]], "Add all the regions and set them equal to the total."),
          askP ? part("(b)", "A member is chosen at random. Find P(A).", frac(inA, T), [["B1", `for ${fr(inA, T)} oe`]], "Use your value of x.") : part("(b)", "Find n((A ∪ B)′).", num(none + b), [["B1", `for ${none + b}`]], "Outside both circles.")],
        w: [`(a) ~${p}x + x + x + ${a} + ${none + b} = ${T}~`, `~${p + 2}x = ${T - a - none - b}~, so **x = ${x}**`, askP ? `(b) n(A) = ~${p * x} + ${x} = ${inA}~, so **${fr(inA, T)}**` : `(b) **${none + b}**`] };
    })
  ];

  G[8] = [
    // Three sets from information, with x.
    () => tryQ(() => {
      // All three = x. Pairs only given; totals for each set given; neither given; total given -> find x.
      const x = ri(1, 8), ab = ri(1, 9), ac = ri(1, 9), bc = ri(1, 9), ao = ri(2, 15), bo = ri(2, 15), co = ri(2, 15), none = ri(0, 10);
      const nA = ao + ab + ac + x, nB = bo + ab + bc + x, nC = co + ac + bc + x, T = ao + bo + co + ab + ac + bc + x + none;
      const c = pick([["tea", "coffee", "juice", "guests at a party", "drank"], ["swimming", "running", "cycling", "members of a sports club", "do"]]);
      return { q: `There are ${T} ${c[3]}. ${nA} ${c[4]} ${c[0]}, ${nB} ${c[4]} ${c[1]} and ${nC} ${c[4]} ${c[2]}. ${ab} ${c[4]} ${c[0]} and ${c[1]} only. ${ac} ${c[4]} ${c[0]} and ${c[2]} only. ${bc} ${c[4]} ${c[1]} and ${c[2]} only. ${none} ${c[4]} none of them.`,
        parts: [part("", `How many ${c[3].split(" ")[0]} ${c[4]} all three?`, num(x), [["M1", "for a three-set Venn diagram with x in the centre"], ["M1", `for regions like ${nA - ab - ac} − x`], ["M1", `for an equation in x with total ${T}`], ["A1", `for ${x}`]], "Put x in the centre of a three-set Venn diagram and work outwards.")],
        w: [`${c[0]} only: ~${nA - ab - ac} − x~, ${c[1]} only: ~${nB - ab - bc} − x~, ${c[2]} only: ~${nC - ac - bc} − x~`, `~(${nA - ab - ac} − x) + (${nB - ab - bc} − x) + (${nC - ac - bc} − x) + ${ab} + ${ac} + ${bc} + x + ${none} = ${T}~`, `~${nA + nB + nC - ab - ac - bc + none} − 2x = ${T}~`, `**x = ${x}**`] };
    }),
    // Conditional probability from a three-set Venn.
    () => tryQ(() => {
      const v = Array.from({ length: 8 }, () => ri(1, 12)), inB = v[1] + v[3] + v[5] + v[6], inBandC = v[5] + v[6];
      return { q: "The Venn diagram shows the numbers of people in sets A, B and C.", svg: venn3(v),
        parts: [part("", "A person in set B is chosen at random. Find the probability that this person is also in set C.", frac(inBandC, inB), [["M1", `for ${inB} as the denominator`], ["A1", `for ${fr(inBandC, inB)} oe`]], "Only look at the people in circle B.")],
        w: [`n(B) = ~${v[1]} + ${v[3]} + ${v[5]} + ${v[6]} = ${inB}~`, `n(B ∩ C) = ~${v[5]} + ${v[6]} = ${inBandC}~`, `**${fr(inBandC, inB)}**`] };
    })
  ];

  window.IGPRAC.sets = { cat: "number", name: "Sets and Venn diagrams", blurb: "Set notation, Venn diagrams with two and three sets", grades: G };
})();
