// IGCSE grade practice: Probability. Original questions in the style of Edexcel 4MA1 Higher.
// Format: see content/igcse/practice.js. Fraction answers accept any equivalent fraction or exact decimal (as in "oe").
(() => {
  const { ri, pick, show } = window.PR;
  const tryQ = f => { for (let i = 0; i < 500; i++) { const q = f(); if (q) return q; } };
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const red = (n, d) => { const g = gcd(n, d); return [n / g, d / g]; };
  const F = (n, d) => { const [a, b] = red(n, d); return b === 1 ? String(a) : `{${a}/${b}}`; };
  const frac = (n, d, extra = {}) => { const [a, b] = red(n, d); return { kind: "frac", ans: [a, b], simplest: false, dec: true, t: b === 1 ? String(a) : `${a}/${b}`, show: F(a, b), ...extra }; };
  const dec = (v, extra = {}) => { const s = show(Math.round(v * 1e6) / 1e6); return { kind: "num", ans: +s.replace("−", "-"), t: s.replace("−", "-"), show: s, ...extra }; };
  const r6 = v => Math.round(v * 1e6) / 1e6;
  // Venn diagram: two sets with the numbers in each region (onlyA, both, onlyB, neither).
  function venn(nums, names = ["A", "B"]) {
    const [a, ab, b, n] = nums.map(String), W = 300, H = 190;
    return `<svg class="dg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Venn diagram" style="max-width:${W}px">
      <rect x="6" y="6" width="${W - 12}" height="${H - 12}" fill="none" stroke="currentColor" stroke-width="2"/>
      <text x="20" y="30" font-size="16">ξ</text>
      <circle cx="115" cy="98" r="62" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="185" cy="98" r="62" fill="none" stroke="currentColor" stroke-width="2"/>
      <text x="62" y="40" font-size="16" text-anchor="middle">${names[0]}</text><text x="238" y="40" font-size="16" text-anchor="middle">${names[1]}</text>
      <text x="88" y="104" font-size="16" text-anchor="middle">${a}</text><text x="150" y="104" font-size="16" text-anchor="middle">${ab}</text>
      <text x="212" y="104" font-size="16" text-anchor="middle">${b}</text><text x="${W - 30}" y="${H - 20}" font-size="16" text-anchor="middle">${n}</text></svg>`;
  }
  // Probability table.
  const table = (heads, vals) => `<table class="igx-table"><tr><th>Outcome</th>${heads.map(h => `<th>${h}</th>`).join("")}</tr><tr><th>Probability</th>${vals.map(v => `<td>${v}</td>`).join("")}</tr></table>`;
  const COL = [["red", "blue"], ["green", "yellow"], ["red", "white"], ["black", "white"], ["orange", "purple"]];

  const G = {};

  /* ---------- Grade 5 ---------- */
  G[5] = [
    // Probability table with x and 2x, then expected frequency.
    () => tryQ(() => {
      const p1 = ri(5, 40) / 100, p2 = ri(5, 40) / 100, k = pick([2, 3]), rest = r6(1 - p1 - p2), x = r6(rest / (k + 1));
      if (x < 0.04 || Math.round(x * 100) !== x * 100) return null;
      const n = pick([50, 100, 200, 300, 400, 500]), e = r6(n * k * x);
      if (!Number.isInteger(e)) return null;
      return {
        q: `A biased spinner can land on A, B, C or D. The table shows the probability that it lands on A and on B. The probability that it lands on D is ${k} times the probability that it lands on C.`,
        svg: table(["A", "B", "C", "D"], [show(p1), show(p2), "", ""]),
        parts: [
          { label: "(a)", q: "Work out the probability that the spinner lands on C.", steps: [{ ask: "", ...dec(x), marks: [["M1", `for 1 − ${show(p1)} − ${show(p2)} = ${show(rest)}`], ["A1", `for ${show(x)}`]], hint: "The probabilities add up to 1. C and D share what is left in the ratio 1 : " + k + "." }] },
          { label: "(b)", q: `The spinner is spun ${n} times. Work out an estimate for the number of times it lands on D.`, steps: [{ ask: "", ...dec(e), marks: [["M1", `for ${n} × ${show(r6(k * x))}`], ["A1", `for ${show(e)}`]], hint: "Multiply the number of spins by the probability of D." }] }
        ],
        w: [`(a) ~1 − ${show(p1)} − ${show(p2)} = ${show(rest)}~`, `~${k + 1}x = ${show(rest)}~, so ~x = ${show(x)}~`, `**${show(x)}**`, `(b) P(D) = ~${k} × ${show(x)} = ${show(r6(k * x))}~`, `~${n} × ${show(r6(k * x))} = ${show(e)}~`, `**${show(e)}**`]
      };
    }),
    // Relative frequency.
    () => tryQ(() => {
      const n = pick([40, 50, 80, 120, 150, 200]), k = ri(Math.round(n * 0.15), Math.round(n * 0.6)), m = pick([300, 400, 500, 600, 1000]);
      const e = m * k / n; if (!Number.isInteger(e)) return null;
      const thing = pick([["A drawing pin is dropped", "lands point up"], ["A biased coin is thrown", "lands on heads"], ["A biased dice is rolled", "lands on 6"]]);
      return {
        q: `${thing[0]} ${n} times. It ${thing[1]} ${k} times.`,
        parts: [
          { label: "(a)", q: `Work out the relative frequency that it ${thing[1]}.`, steps: [{ ask: "", ...frac(k, n), marks: [["B1", `for ${F(k, n)} oe`]], hint: "Relative frequency = number of times it happened ÷ number of trials." }] },
          { label: "(b)", q: `It is now done ${m} times. Work out an estimate for the number of times it ${thing[1]}.`, steps: [{ ask: "", ...dec(e), marks: [["M1", `for ${m} × ${F(k, n)}`], ["A1", `for ${e}`]], hint: "Multiply by the relative frequency from part (a)." }] }
        ],
        w: [`(a) ~${k} ÷ ${n}~`, `**${F(k, n)}**`, `(b) ~${m} × ${F(k, n)} = ${e}~`, `**${e}**`]
      };
    }),
    // Two independent events.
    () => tryQ(() => {
      const p = ri(2, 9) / 10, q = ri(2, 9) / 10, both = r6(p * q), neither = r6((1 - p) * (1 - q));
      const who = pick([["Amir", "Beth"], ["Sara", "Tom"], ["Leila", "Omar"]]);
      return {
        q: `The probability that ${who[0]} passes a driving test is ${show(p)}. The probability that ${who[1]} passes a driving test is ${show(q)}. These events are independent.`,
        parts: [
          { label: "(a)", q: "Work out the probability that both of them pass.", steps: [{ ask: "", ...dec(both), marks: [["M1", `for ${show(p)} × ${show(q)}`], ["A1", `for ${show(both)}`]], hint: "For independent events, multiply the probabilities." }] },
          { label: "(b)", q: "Work out the probability that neither of them passes.", steps: [{ ask: "", ...dec(neither), marks: [["M1", `for ${show(r6(1 - p))} × ${show(r6(1 - q))}`], ["A1", `for ${show(neither)}`]], hint: "First find the probability that each one fails." }] }
        ],
        w: [`(a) ~${show(p)} × ${show(q)} = ${show(both)}~`, `**${show(both)}**`, `(b) ~${show(r6(1 - p))} × ${show(r6(1 - q))} = ${show(neither)}~`, `**${show(neither)}**`]
      };
    })
  ];

  /* ---------- Grade 6 ---------- */
  G[6] = [
    // With replacement: same colour.
    () => tryQ(() => {
      const [c1, c2] = pick(COL), r = ri(2, 9), b = ri(2, 9), n = r + b;
      const NM = window.IGK.name();
      return {
        q: `There are ${r} ${c1} counters and ${b} ${c2} counters in a bag. ${NM} takes a counter at random from the bag and puts it back. ${NM} then takes another counter at random from the bag.`,
        parts: [{ label: "", q: "Work out the probability that both counters are the same colour.", steps: [{ ask: "", ...frac(r * r + b * b, n * n),
          marks: [["M1", `for ${F(r, n)} × ${F(r, n)} or ${F(b, n)} × ${F(b, n)}`], ["M1", `for ${F(r * r, n * n)} + ${F(b * b, n * n)}`], ["A1", `for ${F(r * r + b * b, n * n)} oe`]],
          hint: "Both " + c1 + " OR both " + c2 + ". Work out each, then add." }] }],
        w: [`P(both ${c1}) = ~{${r}/${n}} × {${r}/${n}} = {${r * r}/${n * n}}~`, `P(both ${c2}) = ~{${b}/${n}} × {${b}/${n}} = {${b * b}/${n * n}}~`, `~{${r * r}/${n * n}} + {${b * b}/${n * n}} = {${r * r + b * b}/${n * n}}~`, `**${F(r * r + b * b, n * n)}**`]
      };
    }),
    // Venn diagram probabilities with set notation.
    () => tryQ(() => {
      const v = [ri(3, 15), ri(2, 10), ri(3, 15), ri(2, 12)], N = v[0] + v[1] + v[2] + v[3];
      const ask = pick(["union", "AnotB", "compUnion"]);
      const num = ask === "union" ? v[0] + v[1] + v[2] : ask === "AnotB" ? v[0] : v[3];
      const sym = ask === "union" ? "A ∪ B" : ask === "AnotB" ? "A ∩ B′" : "(A ∪ B)′";
      return {
        q: `The Venn diagram shows information about a group of ${N} people. A = people who like apples, B = people who like bananas. One person is chosen at random.`,
        svg: venn(v),
        parts: [
          { label: "(a)", q: "Find P(A ∩ B).", steps: [{ ask: "", ...frac(v[1], N), marks: [["B1", `for ${F(v[1], N)} oe`]], hint: "A ∩ B is the overlap of the two circles." }] },
          { label: "(b)", q: `Find P(${sym}).`, steps: [{ ask: "", ...frac(num, N), marks: [["M1", `for ${num} people`], ["A1", `for ${F(num, N)} oe`]], hint: "∪ means in A or B or both. ′ means not in." }] }
        ],
        w: [`(a) ~{${v[1]}/${N}}~`, `**${F(v[1], N)}**`, `(b) ${sym}: ${num} people, so ~{${num}/${N}}~`, `**${F(num, N)}**`]
      };
    }),
    // Biased coin: exactly one.
    () => tryQ(() => {
      const p = ri(2, 8) / 10, q = r6(1 - p), ans = r6(2 * p * q);
      return {
        q: `A biased coin is thrown twice. The probability that it lands on heads each time is ${show(p)}.`,
        parts: [{ label: "", q: "Work out the probability that it lands on heads exactly once.", steps: [{ ask: "", ...dec(ans),
          marks: [["M1", `for ${show(p)} × ${show(q)}`], ["M1", `for 2 × ${show(p)} × ${show(q)} or ${show(p)} × ${show(q)} + ${show(q)} × ${show(p)}`], ["A1", `for ${show(ans)}`]],
          hint: "Heads then tails, or tails then heads." }] }],
        w: [`P(tails) = ~1 − ${show(p)} = ${show(q)}~`, `~${show(p)} × ${show(q)} + ${show(q)} × ${show(p)} = ${show(ans)}~`, `**${show(ans)}**`]
      };
    })
  ];

  /* ---------- Grade 7 ---------- */
  G[7] = [
    // Without replacement: same colour (or different).
    () => tryQ(() => {
      const [c1, c2] = pick(COL), r = ri(3, 9), b = ri(3, 9), n = r + b, same = Math.random() < 0.5;
      const num = same ? r * (r - 1) + b * (b - 1) : 2 * r * b, den = n * (n - 1);
      const NM = window.IGK.name();
      return {
        q: `There are ${r} ${c1} sweets and ${b} ${c2} sweets in a bag. ${NM} takes a sweet at random from the bag and eats it. ${NM} then takes another sweet at random from the bag.`,
        parts: [{ label: "", q: `Work out the probability that the two sweets are ${same ? "the same colour" : "different colours"}.`, steps: [{ ask: "", ...frac(num, den),
          marks: same ? [["M1", `for ${F(r, n)} × {${r - 1}/${n - 1}} or ${F(b, n)} × {${b - 1}/${n - 1}}`], ["M1", `for {${r * (r - 1)}/${den}} + {${b * (b - 1)}/${den}}`], ["A1", `for ${F(num, den)} oe`]]
            : [["M1", `for {${r}/${n}} × {${b}/${n - 1}} or {${b}/${n}} × {${r}/${n - 1}}`], ["M1", `for {${r * b}/${den}} + {${r * b}/${den}}`], ["A1", `for ${F(num, den)} oe`]],
          hint: "The sweet is not put back, so the second fraction has one fewer sweet in total." }] }],
        w: same ? [`~{${r}/${n}} × {${r - 1}/${n - 1}} + {${b}/${n}} × {${b - 1}/${n - 1}}~`, `~= {${r * (r - 1)}/${den}} + {${b * (b - 1)}/${den}} = {${num}/${den}}~`, `**${F(num, den)}**`]
          : [`~{${r}/${n}} × {${b}/${n - 1}} + {${b}/${n}} × {${r}/${n - 1}}~`, `~= {${num}/${den}}~`, `**${F(num, den)}**`]
      };
    }),
    // At least one.
    () => tryQ(() => {
      const p = ri(1, 4) / 10, k = pick([2, 3]), none = r6((1 - p) ** k), ans = r6(1 - none);
      const ctx = pick([["it rains", "day", "days", "on"], ["the bus is late", "day", "days", "on"], ["Jo scores a goal", "match", "matches", "in"]]);
      return {
        q: `The probability that ${ctx[0]} ${ctx[3]} any ${ctx[1]} is ${show(p)}. This is independent for each ${ctx[1]}.`,
        parts: [{ label: "", q: `Work out the probability that ${ctx[0]} ${ctx[3]} at least one of the next ${k} ${ctx[2]}.`, steps: [{ ask: "", ...dec(ans),
          marks: [["M1", `for ${show(r6(1 - p))}${k === 2 ? "²" : "³"} = ${show(none)}`], ["M1", `for 1 − ${show(none)}`], ["A1", `for ${show(ans)}`]],
          hint: "At least one = 1 − P(none)." }] }],
        w: [`P(none) = ~${show(r6(1 - p))}${k === 2 ? "²" : "³"} = ${show(none)}~`, `~1 − ${show(none)} = ${show(ans)}~`, `**${show(ans)}**`]
      };
    }),
    // Venn with x: solve, then probability.
    () => tryQ(() => {
      const x = ri(2, 9), d = ri(1, 9);
      const k1 = pick([2, 3]), k2 = pick([1, 2]), nb = ri(3, 10), N2 = k1 * x + (x + d) + k2 * x + nb;
      if (N2 > 90) return null;
      const lab = [`${k1}x`, `x + ${d}`, `${k2 === 1 ? "" : k2}x`, String(nb)];
      const ask = pick(["A", "B"]), num = ask === "A" ? k1 * x + x + d : k2 * x + x + d;
      return {
        q: `The Venn diagram shows the number of students in each set. There are ${N2} students altogether. ${ask === "A" ? "A = students who study art" : "B = students who study biology"}. One student is chosen at random.`,
        svg: venn(lab),
        parts: [{ label: "", q: `Find the probability that the student is in set ${ask}.`, steps: [{ ask: "", ...frac(num, N2),
          marks: [["M1", `for ${k1 + 1 + k2}x + ${d + nb} = ${N2}`], ["A1", `for x = ${x}`], ["A1", `for ${F(num, N2)} oe`]],
          hint: "Add the expressions in the diagram and set them equal to the total." }] }],
        w: [`~${k1}x + x + ${d} + ${k2 === 1 ? "" : k2}x + ${nb} = ${N2}~`, `~${k1 + 1 + k2}x = ${N2 - d - nb}~, so ~x = ${x}~`, `Set ${ask}: ~${num}~ students`, `**${F(num, N2)}**`]
      };
    })
  ];

  /* ---------- Grade 8 ---------- */
  G[8] = [
    // Conditional probability from a Venn diagram.
    () => tryQ(() => {
      const v = [ri(3, 18), ri(2, 12), ri(3, 18), ri(2, 12)], N = v[0] + v[1] + v[2] + v[3];
      const given = pick(["A", "B"]), gTot = given === "A" ? v[0] + v[1] : v[1] + v[2], other = given === "A" ? "B" : "A";
      return {
        q: `The Venn diagram shows information about ${N} people. A = people who own a cat, B = people who own a dog.`,
        svg: venn(v),
        parts: [{ label: "", q: `One of the people who own a ${given === "A" ? "cat" : "dog"} is chosen at random. Find the probability that this person also owns a ${given === "A" ? "dog" : "cat"}.`, steps: [{ ask: "", ...frac(v[1], gTot),
          marks: [["M1", `for ${gTot} in the denominator`], ["A1", `for ${F(v[1], gTot)} oe`]], hint: `Only look at the people in set ${given}.` }] }],
        w: [`People in ${given}: ~${given === "A" ? v[0] : v[2]} + ${v[1]} = ${gTot}~`, `Of these, ${v[1]} are also in ${other}`, `**${F(v[1], gTot)}**`]
      };
    }),
    // Three picks without replacement: exactly two of one colour.
    () => tryQ(() => {
      const [c1, c2] = pick(COL), r = ri(3, 7), b = ri(3, 7), n = r + b;
      const num = 3 * r * (r - 1) * b, den = n * (n - 1) * (n - 2);
      return {
        q: `A box contains ${r} ${c1} pens and ${b} ${c2} pens. Three pens are taken at random from the box without replacement.`,
        parts: [{ label: "", q: `Work out the probability that exactly two of the pens are ${c1}.`, steps: [{ ask: "", ...frac(num, den),
          marks: [["M1", `for {${r}/${n}} × {${r - 1}/${n - 1}} × {${b}/${n - 2}}`], ["M1", "for 3 × this, or all three orders added"], ["A1", `for ${F(num, den)} oe`]],
          hint: `The ${c2} pen could be first, second or third.` }] }],
        w: [`One order: ~{${r}/${n}} × {${r - 1}/${n - 1}} × {${b}/${n - 2}} = {${r * (r - 1) * b}/${den}}~`, `There are 3 orders, so ~3 × {${r * (r - 1) * b}/${den}} = {${num}/${den}}~`, `**${F(num, den)}**`]
      };
    }),
    // Given that both are the same colour.
    () => tryQ(() => {
      const [c1, c2] = pick(COL), r = ri(3, 9), b = ri(3, 9), n = r + b, rr = r * (r - 1), bb = b * (b - 1);
      return {
        q: `A bag contains ${r} ${c1} beads and ${b} ${c2} beads. Two beads are taken at random from the bag without replacement.`,
        parts: [{ label: "", q: `Given that the two beads are the same colour, work out the probability that they are both ${c1}.`, steps: [{ ask: "", ...frac(rr, rr + bb),
          marks: [["M1", `for P(both ${c1}) = {${rr}/${n * (n - 1)}}`], ["M1", `for P(same colour) = {${rr + bb}/${n * (n - 1)}}`], ["A1", `for ${F(rr, rr + bb)} oe`]],
          hint: "Divide P(both " + c1 + ") by P(same colour)." }] }],
        w: [`P(both ${c1}) = ~{${rr}/${n * (n - 1)}}~, P(both ${c2}) = ~{${bb}/${n * (n - 1)}}~`, `~{${rr}/${n * (n - 1)}} ÷ {${rr + bb}/${n * (n - 1)}} = {${rr}/${rr + bb}}~`, `**${F(rr, rr + bb)}**`]
      };
    })
  ];

  /* ---------- Grade 9 ---------- */
  G[9] = [
    // Find n from P(both).
    () => tryQ(() => {
      const n = ri(6, 16), k = ri(3, n - 2), [pn, pd] = red(k * (k - 1), n * (n - 1));
      // n must be the only whole-number solution.
      for (let m = k + 1; m < 60; m++) if (m !== n && pn * m * (m - 1) === pd * k * (k - 1)) return null;
      const col = pick(["orange", "lemon", "strawberry"]);
      const NM = window.IGK.name();
      return {
        q: `There are n sweets in a bag. ${k} of the sweets are ${col}. ${NM} takes a sweet at random and eats it. ${NM} then takes another sweet at random and eats it. The probability that ${NM} eats two ${col} sweets is ${F(pn, pd)}.`,
        parts: [{ label: "", q: "Work out the value of n.", steps: [{ ask: "", kind: "num", ans: n, t: String(n), show: `n = ${n}`,
          marks: [["M1", `for {${k}/n} × {${k - 1}/(n − 1)}`], ["M1", `for ${k * (k - 1)}/(n(n − 1)) = ${F(pn, pd)}`], ["M1", `for n² − n − ${n * (n - 1)} = 0`], ["A1", `for n = ${n}`]] }] }],
        w: [`~{${k}/n} × {${k - 1}/(n − 1)} = ${F(pn, pd)}~`, `~${pn}n(n − 1) = ${pd * k * (k - 1)}~, so ~n² − n − ${n * (n - 1)} = 0~`, `~(n − ${n})(n + ${n - 1}) = 0~, and n > 0`, `**n = ${n}**`]
      };
    }),
    // x red and x + d blue: P(different colours) given, find x.
    () => tryQ(() => {
      const x = ri(3, 10), d = ri(1, 4), n = 2 * x + d, dm = d === 1 ? "2x" : `2x + ${d - 1}`, num = 2 * x * (x + d), den = n * (n - 1), [pn, pd] = red(num, den);
      // Check x is the only whole solution.
      for (let y = 1; y < 40; y++) { const m = 2 * y + d; if (y !== x && pn * m * (m - 1) === pd * 2 * y * (y + d)) return null; }
      return {
        q: `A bag contains x red counters and x + ${d} blue counters. Two counters are taken at random from the bag without replacement. The probability that the two counters are different colours is ${F(pn, pd)}.`,
        parts: [{ label: "", q: "Work out the number of counters in the bag.", steps: [{ ask: "", kind: "num", ans: n, t: String(n), show: String(n),
          marks: [["M1", `for 2 × {x/(2x + ${d})} × {(x + ${d})/(${dm})}`], ["M1", "for a correct quadratic equation in x"], ["M1", "for solving the quadratic"], ["A1", `for ${n}`]] }] }],
        w: [`~{x/(2x + ${d})} × {(x + ${d})/(${dm})} × 2 = ${F(pn, pd)}~`, "Clear the fractions and solve the quadratic in x", `~x = ${x}~, so there are ~2 × ${x} + ${d} = ${n}~ counters`, `**${n}**`]
      };
    }),
    // Conditional probability with a tree: given the second is red.
    () => tryQ(() => {
      const p = ri(2, 8) / 10, q1 = ri(2, 8) / 10, q2 = ri(2, 8) / 10;
      if (q1 === q2) return null;
      const late = r6(p * q1 + (1 - p) * q2), [an, ad] = red(Math.round(p * q1 * 100), Math.round(late * 100));
      const NM = window.IGK.name();
      return {
        q: `The probability that it rains on a given day is ${show(p)}. If it rains, the probability that ${NM} is late for school is ${show(q1)}. If it does not rain, the probability that ${NM} is late for school is ${show(q2)}.`,
        parts: [{ label: "", q: `Given that ${NM} is late for school, work out the probability that it rained.`, steps: [{ ask: "", ...frac(an, ad),
          marks: [["M1", `for ${show(p)} × ${show(q1)} = ${show(r6(p * q1))}`], ["M1", `for P(late) = ${show(r6(p * q1))} + ${show(r6(1 - p))} × ${show(q2)} = ${show(late)}`], ["A1", `for ${F(an, ad)} oe`]] }] }],
        w: [`P(rain and late) = ~${show(p)} × ${show(q1)} = ${show(r6(p * q1))}~`, `P(late) = ~${show(r6(p * q1))} + ${show(r6(1 - p))} × ${show(q2)} = ${show(late)}~`, `~${show(r6(p * q1))} ÷ ${show(late)} = ${F(an, ad)}~`, `**${F(an, ad)}**`]
      };
    })
  ];

  window.IGPRAC.probability = { cat: "stats", name: "Probability", blurb: "Tree diagrams, Venn diagrams and conditional probability", grades: G };
})();
