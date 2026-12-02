// Self-marking practice: Year 7 Order of operations. One generator per Sparx learning point.
(() => {
  const { ri, pick, show, shuffle } = window.PR;
  const SUP = { 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶" };
  const bidmas = "Brackets first, then indices (powers and roots), then × and ÷ from left to right, then + and − from left to right.";

  window.PRACTICE["y7-order-of-operations"] = {
    M135: [
      () => { const b = ri(2, 9), n = ri(3, 6);
        return { q: `Write ~${Array(n).fill(b).join(" × ")}~ in index form.`, kind: "word", ans: [`${b}^${n}`, `${b}${SUP[n]}`], show: `${b}${SUP[n]}`, label: "Answer (type ^ for the power, e.g. 3^4)", hint: "Count how many times the number is multiplied by itself. That is the power.", w: [`${b} is multiplied by itself ${n} times.`, `**${b}${SUP[n]}**`] }; },
      () => { const a = ri(2, 20), b = ri(2, 5), n = b <= 3 ? ri(2, 3) : 2, ans = a + b ** n;
        return { q: `Work out ~${a}¹ + ${b}${SUP[n]}~`, kind: "num", ans, hint: "Any number to the power 1 is just the number itself.", w: [`~${a}¹ = ${a}~`, `~${b}${SUP[n]} = ${Array(n).fill(b).join(" × ")} = ${b ** n}~`, `~${a} + ${b ** n} = ${ans}~`, `**${ans}**`] }; },
      () => { const a = ri(2, 15);
        return { q: `Work out ~(−${a})²~`, kind: "num", ans: a * a, hint: "A negative times a negative is positive.", w: [`~(−${a}) × (−${a}) = ${a * a}~`, `**${a * a}**`] }; },
      () => { const cube = Math.random() < 0.4, r = cube ? ri(1, 6) : ri(2, 15), n = cube ? r ** 3 : r * r;
        return { q: `Work out ~${cube ? "∛" : "√"}${n}~`, kind: "num", ans: r, hint: cube ? `Which number × itself × itself makes ${n}?` : `Which number × itself makes ${n}?`, w: [cube ? `~${r} × ${r} × ${r} = ${n}~` : `~${r} × ${r} = ${n}~`, `**${r}**`] }; }
    ],
    M521: [
      () => { const a = ri(10, 30), b = ri(2, 9), c = ri(2, 9), ans = a - b + c;
        return { q: `Work out ~${a} − ${b} + ${c}~`, kind: "num", ans, hint: "+ and − are equally important, so work from left to right.", w: [`Left to right: ~${a} − ${b} = ${a - b}~`, `~${a - b} + ${c} = ${ans}~`, `**${ans}**`] }; },
      () => { const b = ri(2, 6), q = ri(2, 8), c = ri(2, 5), a = b * q, ans = q * c;
        return { q: `Work out ~${a} ÷ ${b} × ${c}~`, kind: "num", ans, hint: "× and ÷ are equally important, so work from left to right.", w: [`Left to right: ~${a} ÷ ${b} = ${q}~`, `~${q} × ${c} = ${ans}~`, `**${ans}**`] }; },
      () => { const a = ri(2, 9), b = ri(2, 9), c = ri(2, 9), ans = a * (b + c);
        return { q: `Work out ~${a} × (${b} + ${c})~`, kind: "num", ans, hint: "Brackets first.", w: [`Brackets: ~${b} + ${c} = ${b + c}~`, `~${a} × ${b + c} = ${ans}~`, `**${ans}**`] }; },
      () => { const a = ri(2, 9), b = ri(2, 6), c = ri(2, 6), d = ri(2, 5), ans = (a + b * c) * d;
        return { q: `Work out ~(${a} + ${b} × ${c}) × ${d}~`, kind: "num", ans, hint: "Inside the brackets, multiply before you add.", w: [`Inside the brackets: ~${b} × ${c} = ${b * c}~, then ~${a} + ${b * c} = ${a + b * c}~`, `~${a + b * c} × ${d} = ${ans}~`, `**${ans}**`] }; },
      () => { const a = ri(2, 9), b = ri(2, 6), ans = a * b * b;
        return { q: `Work out ~${a} × ${b}²~`, kind: "num", ans, hint: "Indices (powers) come before multiplication.", w: [`~${b}² = ${b * b}~`, `~${a} × ${b * b} = ${ans}~`, `**${ans}**`] }; },
      () => { const b = ri(2, 9), c = ri(2, 9), a = b * c + ri(1, 20), ans = a - b * c;
        return { q: `Work out ~${a} − ${b} × ${c}~`, kind: "num", ans, hint: "Multiply before you subtract.", w: [`~${b} × ${c} = ${b * c}~`, `~${a} − ${b * c} = ${ans}~`, `**${ans}**`] }; },
      () => { const c = ri(2, 6), q = ri(2, 6), d = ri(2, 4), b = c * q, a = q * d + ri(5, 30), ans = a - q * d;
        return { q: `Work out ~${a} − ${b} ÷ ${c} × ${d}~`, kind: "num", ans, hint: "Do the ÷ and × first (left to right), then the subtraction.", w: [`~${b} ÷ ${c} = ${q}~, then ~${q} × ${d} = ${q * d}~`, `~${a} − ${q * d} = ${ans}~`, `**${ans}**`] }; },
      () => { const a = ri(2, 6), b = ri(1, 5), ans = (a + b) ** 2;
        return { q: `Work out ~(${a} + ${b})²~`, kind: "num", ans, hint: "Brackets before indices.", w: [`Brackets: ~${a} + ${b} = ${a + b}~`, `~${a + b}² = ${ans}~`, `**${ans}**`] }; },
      () => { const a = ri(5, 9), b = ri(1, a - 2), c = ri(2, 3), ans = (a - b) ** 2 + c ** 3;
        return { q: `Work out ~(${a} − ${b})² + ${c}³~`, kind: "num", ans, hint: "Brackets, then each power, then add.", w: [`Brackets: ~${a} − ${b} = ${a - b}~`, `~${a - b}² = ${(a - b) ** 2}~ and ~${c}³ = ${c ** 3}~`, `~${(a - b) ** 2} + ${c ** 3} = ${ans}~`, `**${ans}**`] }; },
      () => { const b = ri(2, 5), q = ri(2, 9), a = b * q, c = ri(2, 6), d = ri(2, 6), e = ri(1, q + c * d - 1), ans = q + c * d - e;
        return { q: `Work out ~${a} ÷ ${b} + ${c} × ${d} − ${e}~`, kind: "num", ans, hint: bidmas, w: [`~${a} ÷ ${b} = ${q}~ and ~${c} × ${d} = ${c * d}~`, `~${q} + ${c * d} − ${e} = ${ans}~`, `**${ans}**`] }; }
    ],
    M952: [
      () => { const a = ri(120, 899), b = ri(120, 899);
        return { q: `~${a} + ${b} = ${a + b}~. Use this to complete:`, line: `${b} + ${a} = □`, kind: "num", ans: a + b, hint: "You can add numbers in any order and get the same answer.", w: ["Addition is commutative: the order doesn't matter.", `**${a + b}**`] }; },
      () => { const a = ri(3, 12), b = ri(13, 25);
        const tbl = `<div class="tbl"><table><thead><tr><th>×</th><th>${a}</th><th>${b}</th></tr></thead><tbody><tr><th>${a}</th><td>${a * a}</td><td>${a * b}</td></tr><tr><th>${b}</th><td>□</td><td>${b * b}</td></tr></tbody></table></div>`;
        return { q: "Complete the multiplication grid. What goes in the box?", svg: tbl.replace("□", '<span class="bx"></span>'), kind: "num", ans: a * b, hint: `The box is ${b} × ${a}. Is that already somewhere in the grid?`, w: [`The box is ~${b} × ${a}~, which is the same as ~${a} × ${b} = ${a * b}~`, `**${a * b}**`] }; },
      () => { const a = ri(10, 30), b = ri(2, 9), opts = shuffle([`${a} − ${b} = ${b} − ${a}`, `${a} + ${b} = ${b} + ${a}`]);
        return { q: "Which statement is true?", kind: "pick", opts, ans: [`${a} + ${b} = ${b} + ${a}`], hint: `Work out ${a} − ${b} and ${b} − ${a}. Are they the same?`, w: [`~${a} − ${b} = ${a - b}~ but ~${b} − ${a} = −${a - b}~`, "Subtraction is not commutative. Addition is.", `**${a} + ${b} = ${b} + ${a}**`] }; },
      () => { const b = ri(2, 6), a = b * ri(3, 9), opts = shuffle([`${a} ÷ ${b} = ${b} ÷ ${a}`, `${a} × ${b} = ${b} × ${a}`]);
        return { q: "Which statement is true?", kind: "pick", opts, ans: [`${a} × ${b} = ${b} × ${a}`], hint: `Is ${a} ÷ ${b} the same as ${b} ÷ ${a}?`, w: [`~${a} ÷ ${b} = ${a / b}~ but ~${b} ÷ ${a}~ is less than 1`, "Division is not commutative. Multiplication is.", `**${a} × ${b} = ${b} × ${a}**`] }; }
    ],
    M409: [
      () => { const c = ri(2, 9), b = 10 * ri(1, 5) - c, a = ri(11, 89), ans = a + b + c;
        return { q: `Work out ~${a} + ${b} + ${c}~ in your head.`, kind: "num", ans, hint: `${b} + ${c} makes a multiple of 10.`, w: [`~${a} + (${b} + ${c}) = ${a} + ${b + c}~`, `**${ans}**`] }; },
      () => { const a = ri(2, 9), b = ri(2, 9), c = pick([2, 5, 10]), ans = a * b * c;
        return { q: `~(${a} × ${b}) × ${c} = ${ans}~. Use this to complete:`, line: `${a} × (${b} × ${c}) = □`, kind: "num", ans, hint: "When you only multiply, you can group the numbers any way you like.", w: ["Multiplication is associative: the brackets don't change the answer.", `**${ans}**`] }; },
      () => { const c = ri(2, 6), b = ri(c + 1, 12), a = ri(b + 5, 30);
        return { q: "Work out both of these.", kind: "multi", parts: [{ label: `(${a} − ${b}) − ${c}`, ans: a - b - c }, { label: `${a} − (${b} − ${c})`, ans: a - (b - c) }], hint: "Do the brackets first in each one.", w: [`~(${a} − ${b}) − ${c} = ${a - b} − ${c} = ${a - b - c}~`, `~${a} − (${b} − ${c}) = ${a} − ${b - c} = ${a - b + c}~`, "The answers are different, so subtraction is not associative.", `**${a - b - c} and ${a - b + c}**`] }; },
      () => { const c = 2, b = pick([4, 6, 8]), a = b * pick([4, 6, 8, 10]);
        return { q: "Work out both of these.", kind: "multi", parts: [{ label: `(${a} ÷ ${b}) ÷ ${c}`, ans: a / b / c }, { label: `${a} ÷ (${b} ÷ ${c})`, ans: a / (b / c) }], hint: "Do the brackets first in each one.", w: [`~(${a} ÷ ${b}) ÷ ${c} = ${a / b} ÷ ${c} = ${show(a / b / c)}~`, `~${a} ÷ (${b} ÷ ${c}) = ${a} ÷ ${b / c} = ${a / (b / c)}~`, "The answers are different, so division is not associative.", `**${show(a / b / c)} and ${a / (b / c)}**`] }; }
    ]
  };
})();
