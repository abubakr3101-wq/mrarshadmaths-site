// Self-marking practice: Year 7 Expressions. One generator per Sparx learning point.
(() => {
  const { ri, pick, show, shuffle, alg, distinct } = window.PR;
  const V = () => pick(["a", "b", "c", "m", "n", "p", "t", "x", "y"]);
  const nz = (a, b) => { let v; do { v = ri(a, b); } while (!v); return v; };
  const collect = "Collect the like terms: add or subtract the numbers in front of the same letter.";

  window.PRACTICE["y7-expressions"] = {
    M813: [
      () => { const [a, b] = distinct(2, V), div = Math.random() < 0.5, k = ri(2, 9);
        if (div) return { q: `Which of these means ~${a} ÷ ${k}~?`, kind: "pick", opts: shuffle([`{${a}/${k}}`, `{${k}/${a}}`, `${k}${a}`, `${a} − ${k}`]), ans: [`{${a}/${k}}`], hint: "In algebra, division is written as a fraction.", w: [`~${a} ÷ ${k}~ is written ~{${a}/${k}}~`, `**{${a}/${k}}**`] };
        return { q: `Which of these means ~${a} × ${b}~?`, kind: "pick", opts: shuffle([`${a}${b}`, `${a} + ${b}`, `{${a}/${b}}`, `${a}²`]), ans: [`${a}${b}`], hint: "In algebra we leave out the × sign.", w: [`~${a} × ${b}~ is written ~${a}${b}~`, `**${a}${b}**`] }; },
      () => { const n = V(), k = ri(2, 12), sub = Math.random() < 0.5;
        const [txt, right] = sub ? [`${k} less than ${n}`, `${n} − ${k}`] : [`${k} more than ${n}`, `${n} + ${k}`];
        return { q: `Which expression means "${txt}"?`, kind: "pick", opts: shuffle([`${n} − ${k}`, `${k} − ${n}`, `${n} + ${k}`, `${k}${n}`]), ans: [right], hint: sub ? `Start with ${n}, then take ${k} away.` : `Start with ${n}, then add ${k}.`, w: [sub ? `${k} less than ${n}: start at ${n} and subtract ${k}` : `${k} more than ${n}: start at ${n} and add ${k}`, `**${right}**`] }; },
      () => { const [a, b] = distinct(2, V).sort(), p = ri(2, 9), q = ri(2, 9);
        return { q: `Simplify ~${p}${a} × ${q}${b}~`, kind: "expr", ans: `${p * q}${a}${b}`, hint: "Multiply the numbers, then write the letters next to each other.", w: [`~${p} × ${q} = ${p * q}~ and ~${a} × ${b} = ${a}${b}~`, `**${p * q}${a}${b}**`] }; },
      () => { const [a, b, c] = distinct(3, V).sort(), p = ri(2, 5), q = ri(2, 5), r = ri(2, 5);
        return { q: `Simplify ~${p}${a} × ${q}${b} × ${r}${c}~`, kind: "expr", ans: `${p * q * r}${a}${b}${c}`, hint: "Multiply all the numbers, then write all the letters together.", w: [`~${p} × ${q} × ${r} = ${p * q * r}~`, `**${p * q * r}${a}${b}${c}**`] }; },
      () => { const t = ri(0, 2);
        if (t === 0) { const n = ri(3, 9), c = 10 * ri(2, 9); return { q: `A pen costs p pence. A ruler costs ${c}p. Write an expression for the cost of ${n} pens and 1 ruler.`, kind: "expr", ans: `${n}p + ${c}`, show: `${n}p + ${c}`, hint: `${n} pens cost ${n} lots of p.`, w: [`${n} pens: ${n}p`, `Add the ruler: **${n}p + ${c}**`] }; }
        if (t === 1) { const k = ri(2, 9); return { q: `Amir is x years old. His mum is ${k} times as old as Amir. Write an expression for his mum's age.`, kind: "expr", ans: `${k}x`, hint: `${k} times as old means × ${k}.`, w: [`~${k} × x = ${k}x~`, `**${k}x**`] }; }
        const k = ri(2, 9); return { q: `There are n sweets in a bag. ${k} are eaten. Write an expression for the number of sweets left.`, kind: "expr", ans: `n − ${k}`, hint: `Start with n and take away ${k}.`, w: [`**n − ${k}**`] }; }
    ],
    M830: [
      () => { const v = V(), a = ri(2, 9), b = ri(1, 9) === a ? 1 : ri(1, 9), e = `${a}${v} + ${b}`; if (a === b) return window.PRACTICE["y7-expressions"].M830[0]();
        return { q: `What is the variable in ~${e}~?`, kind: "pick", opts: shuffle([v, String(a), String(b), `${a}${v}`]), ans: [v], hint: "A variable is a letter that stands for a number that can change.", w: [`The letter is ${v}.`, `**${v}**`] }; },
      () => { const [x, y] = distinct(2, V), a = ri(2, 9), b = ri(2, 9), c = ri(1, 9), e = `${a}${x} + ${b}${y} − ${c}`;
        return { q: `Which of these is a term in ~${e}~?`, kind: "pick", opts: shuffle([`${b}${y}`, `${a}${x} + ${b}${y}`, `${a}`, `+`]), ans: [`${b}${y}`], hint: "Terms are the parts separated by + and − signs.", w: [`The terms are ${a}${x}, ${b}${y} and −${c}.`, `**${b}${y}**`] }; },
      () => { const [x, y] = distinct(2, V), a = nz(-9, 9), b = ri(2, 9), c = ri(1, 9), ask = Math.random() < 0.5 ? x : y, e = alg([[b, y], [a, x], [c, ""]]);
        const ans = ask === x ? a : b;
        return { q: `What is the coefficient of ${ask} in ~${e}~?`, kind: "num", neg: true, ans, hint: `The coefficient is the number in front of ${ask}, including its sign.`, w: [`Look at the ${ask} term: ${alg([[ans, ask]])}`, `**${show(ans)}**`] }; },
      () => { const v = V(), a = ri(2, 9), b = ri(1, 9), c = ri(10, 40), kind = ri(0, 2);
        const items = [[`${a}${v} + ${b}`, "Expression"], [`${a}${v} + ${b} = ${c}`, "Equation"], [`${a}${v} + ${b} > ${c}`, "Inequality"]][kind];
        return { q: `Is ~${items[0]}~ an expression, an equation or an inequality?`, kind: "pick", opts: ["Expression", "Equation", "Inequality"], ans: [items[1]], hint: "An equation has an = sign. An inequality has <, >, ≤ or ≥. An expression has neither.", w: [kind === 0 ? "There is no = or inequality sign." : kind === 1 ? "It has an = sign." : "It has an inequality sign.", `**${items[1]}**`] }; }
    ],
    M795: [
      () => { const v = V(), a = ri(2, 9), b = ri(2, 9);
        return { q: `Simplify ~${a}${v} + ${b}${v}~`, kind: "expr", ans: `${a + b}${v}`, hint: collect, w: [`~${a} + ${b} = ${a + b}~`, `**${a + b}${v}**`] }; },
      () => { const v = V(), b = ri(2, 8), a = ri(b + 1, 15);
        return { q: `Simplify ~${a}${v} − ${b}${v}~`, kind: "expr", ans: alg([[a - b, v]]), hint: collect, w: [`~${a} − ${b} = ${a - b}~`, `**${alg([[a - b, v]])}**`] }; },
      () => { const v = V(), a = ri(2, 9), b = ri(2, 9), c = ri(1, 9), d = ri(1, 9), sc = pick([1, -1]), sd = pick([1, -1]);
        const e = `${a}${v} ${sc > 0 ? "+" : "−"} ${c} + ${b}${v} ${sd > 0 ? "+" : "−"} ${d}`, ans = alg([[a + b, v], [sc * c + sd * d, ""]]);
        return { q: `Simplify ~${e}~`, kind: "expr", ans, hint: "Collect the letter terms, then collect the number terms.", w: [`${v} terms: ~${a}${v} + ${b}${v} = ${a + b}${v}~`, `Numbers: ~${show(sc * c)} ${sd > 0 ? "+" : "−"} ${d} = ${show(sc * c + sd * d)}~`, `**${ans}**`] }; },
      () => { const v = V(), a = ri(2, 6), b = ri(a + 2, 12), c = ri(1, 9), ans = alg([[a - b, v], [c, ""]]);
        return { q: `Simplify ~${a}${v} + ${c} − ${b}${v}~`, kind: "expr", ans, hint: `${a} − ${b} is negative.`, w: [`~${a}${v} − ${b}${v} = ${alg([[a - b, v]])}~`, `**${ans}**`] }; }
    ],
    M531: [
      () => { const [x, y] = distinct(2, V).sort(), a = ri(2, 9), b = ri(2, 9), c = ri(2, 9), d = ri(2, 9), ans = alg([[a + c, x], [b + d, y]]);
        return { q: `Simplify ~${a}${x} + ${b}${y} + ${c}${x} + ${d}${y}~`, kind: "expr", ans, hint: collect, w: [`~${a}${x} + ${c}${x} = ${a + c}${x}~`, `~${b}${y} + ${d}${y} = ${b + d}${y}~`, `**${ans}**`] }; },
      () => { const [x, y] = distinct(2, V).sort(), a = ri(2, 9), b = ri(2, 9), c = ri(2, 9), k = ri(1, 9), ans = alg([[a + c, x], [b, y], [k, ""]]);
        return { q: `Simplify ~${a}${x} + ${b}${y} + ${k} + ${c}${x}~`, kind: "expr", ans, hint: collect, w: [`~${a}${x} + ${c}${x} = ${a + c}${x}~`, `**${ans}**`] }; },
      () => { const [x, y] = distinct(2, V).sort(), a = ri(5, 12), b = ri(2, 9), c = ri(1, 4), d = ri(1, 9), ans = alg([[a - c, x], [b + d, y]]);
        return { q: `Simplify ~${alg([[a, x], [b, y], [-c, x], [d, y]])}~`, kind: "expr", ans, hint: collect, w: [`~${a}${x} − ${c}${x} = ${alg([[a - c, x]])}~`, `~${b}${y} + ${d}${y} = ${b + d}${y}~`, `**${ans}**`] }; },
      () => { const [x, y] = distinct(2, V).sort(), a = ri(2, 9), b = ri(5, 12), c = ri(2, 9), d = ri(1, 4), k = ri(1, 9), e = ri(1, 9), ans = alg([[a + c, x], [b - d, y], [k - e, ""]]);
        return { q: `Simplify ~${alg([[a, x], [b, y], [k, ""], [c, x], [-d, y], [-e, ""]])}~`, kind: "expr", ans, hint: "Collect each letter, then the numbers.", w: [`${x}: ~${a} + ${c} = ${a + c}~, ${y}: ~${b} − ${d} = ${b - d}~, numbers: ~${k} − ${e} = ${k - e}~`, `**${ans}**`] }; },
      () => { const [x, y, z] = distinct(3, V).sort(), a = ri(2, 9), b = ri(2, 9), c = ri(2, 9), d = ri(2, 9), ans = alg([[a + c, x], [b, y]]);
        return { q: `Simplify ~${a}${x} + ${b}${y} + ${d}${z} + ${c}${x} − ${d}${z}~`, kind: "expr", ans, hint: `What happens to the ${z} terms?`, w: [`~${d}${z} − ${d}${z} = 0~, so the ${z} terms cancel.`, `~${a}${x} + ${c}${x} = ${a + c}${x}~`, `**${ans}**`] }; }
    ],
    M949: [
      () => { const v = V(), a = ri(2, 9), b = ri(2, 9);
        return { q: `Simplify ~${a}${v}² + ${b}${v}²~`, kind: "expr", ans: `${a + b}${v}²`, hint: `${v}² terms are like terms with each other.`, w: [`~${a} + ${b} = ${a + b}~`, `**${a + b}${v}²**`] }; },
      () => { const v = V(), a = ri(4, 12), b = ri(1, a - 2), c = ri(2, 9), ans = alg([[a - b, v + "²"], [c, v]]);
        return { q: `Simplify ~${a}${v}² + ${c}${v} − ${b}${v}²~`, kind: "expr", ans, hint: `${v}² and ${v} are different terms. Only collect ${v}² with ${v}².`, w: [`~${a}${v}² − ${b}${v}² = ${alg([[a - b, v + "²"]])}~`, `${c}${v} stays as it is.`, `**${ans}**`] }; },
      () => { const v = V(), a = ri(2, 9), b = ri(2, 9), c = ri(2, 9), d = ri(1, 9), k = ri(1, 9), e = ri(1, 9), ans = alg([[a + b, v + "²"], [c - d, v], [k - e, ""]]);
        return { q: `Simplify ~${alg([[a, v + "²"], [c, v], [k, ""], [b, v + "²"], [-d, v], [-e, ""]])}~`, kind: "expr", ans, hint: `Collect the ${v}² terms, then the ${v} terms, then the numbers.`, w: [`${v}²: ${a + b}, ${v}: ${c - d}, numbers: ${k - e}`, `**${ans}**`] }; },
      () => { const [x, y] = distinct(2, V).sort(), a = ri(2, 9), b = ri(2, 9), c = ri(2, 9), ans = alg([[a + c, x + "²"], [b, y + "²"]]);
        return { q: `Simplify ~${a}${x}² + ${b}${y}² + ${c}${x}²~`, kind: "expr", ans, hint: `${x}² and ${y}² are not like terms.`, w: [`~${a}${x}² + ${c}${x}² = ${a + c}${x}²~`, `**${ans}**`] }; },
      () => { const [x, y] = distinct(2, V).sort(), a = ri(2, 9), b = ri(2, 9);
        return { q: `Simplify ~${a}${x}${y} + ${b}${y}${x}~`, kind: "expr", ans: `${a + b}${x}${y}`, hint: `${y}${x} is the same as ${x}${y}.`, w: [`~${y}${x} = ${x}${y}~, so these are like terms.`, `**${a + b}${x}${y}**`] }; }
    ]
  };
})();
