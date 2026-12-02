// Self-marking practice: Year 7 Multiplying. One generator per Sparx learning point.
(() => {
  const { ri, pick, show, money } = window.PR;
  const r6 = v => Math.round(v * 1e6) / 1e6;
  const dec = () => r6(ri(11, 999) / pick([10, 100]));

  window.PRACTICE["y7-multiplying"] = {
    M113: [
      () => { const n = ri(3, 999), m = pick([10, 100]);
        return { q: `Work out ~${n} × ${m}~`, kind: "num", ans: n * m, hint: `Multiplying by ${m} moves every digit ${m === 10 ? "1 place" : "2 places"} to the left.`, w: [`Move the digits ${m === 10 ? "1 place" : "2 places"} left and fill with ${m === 10 ? "a zero" : "zeros"}.`, `**${show(n * m)}**`] }; },
      () => { const m = pick([10, 100]), n = m === 10 ? ri(11, 999) : ri(101, 9999);
        return { q: `Work out ~${show(n)} ÷ ${m}~`, kind: "num", ans: r6(n / m), hint: `Dividing by ${m} moves every digit ${m === 10 ? "1 place" : "2 places"} to the right.`, w: [`Move the digits ${m === 10 ? "1 place" : "2 places"} to the right.`, `**${show(r6(n / m))}**`] }; },
      () => { const n = dec(), m = pick([100, 1000]);
        return { q: `Work out ~${show(n)} × ${show(m)}~`, kind: "num", ans: r6(n * m), hint: `Multiplying by ${show(m)} moves every digit ${m === 100 ? 2 : 3} places to the left.`, w: [`Move the digits ${m === 100 ? 2 : 3} places left. Fill any gaps with zeros.`, `**${show(r6(n * m))}**`] }; },
      () => { const n = r6(ri(11, 9999) / pick([1, 10])), m = pick([100, 1000]);
        return { q: `Work out ~${show(n)} ÷ ${show(m)}~`, kind: "num", ans: r6(n / m), hint: `Dividing by ${show(m)} moves every digit ${m === 100 ? 2 : 3} places to the right.`, w: [`Move the digits ${m === 100 ? 2 : 3} places right. Put a 0 in front of the decimal point if needed.`, `**${show(r6(n / m))}**`] }; },
      () => { const n = Math.random() < 0.5 ? ri(11, 999) : dec();
        return { q: `Work out ~${show(n)} × 0.1~`, kind: "num", ans: r6(n / 10), hint: "Multiplying by 0.1 is the same as dividing by 10.", w: ["× 0.1 is the same as ÷ 10", `~${show(n)} ÷ 10 = ${show(r6(n / 10))}~`, `**${show(r6(n / 10))}**`] }; }
    ],
    M911: [
      () => { const a = ri(2, 9), b = 100 * ri(2, 9);
        return { q: `Work out ~${a} × ${b}~`, kind: "num", ans: a * b, hint: `Work out ${a} × ${b / 100}, then multiply by 100.`, w: [`~${a} × ${b / 100} = ${a * b / 100}~`, `~${a * b / 100} × 100 = ${a * b}~`, `**${show(a * b)}**`] }; },
      () => { const a = 10 * ri(2, 9), b = 10 * ri(2, 9);
        return { q: `Work out ~${a} × ${b}~`, kind: "num", ans: a * b, hint: `Work out ${a / 10} × ${b / 10}, then multiply by 100.`, w: [`~${a / 10} × ${b / 10} = ${a * b / 100}~`, `There are two tens, so × 100: **${show(a * b)}**`] }; },
      () => { const n = 100 * ri(2, 9), p = 10 * ri(2, 9), item = pick(["pencils", "stickers", "rubbers", "sweets"]), pence = n * p;
        return { q: `A school buys ${n} ${item} for ${p}p each. What is the total cost in pounds?`, kind: "num", pre: "£", ans: pence / 100, hint: `Work out ${n} × ${p} in pence, then divide by 100 to change pence into pounds.`, w: [`~${n} × ${p} = ${show(pence)}p~`, `~${show(pence)} ÷ 100 = £${show(pence / 100)}~`, `**£${show(pence / 100)}**`] }; },
      () => { const a = ri(2, 9), b = r6(ri(2, 9) / pick([10, 100]));
        return { q: `Work out ~${a} × ${show(b)}~`, kind: "num", ans: r6(a * b), hint: `Work out ${a} × ${Math.round(b * (b < 0.1 ? 100 : 10))}, then make it ${b < 0.1 ? "100" : "10"} times smaller.`, w: [`~${a} × ${Math.round(b * (b < 0.1 ? 100 : 10))} = ${a * Math.round(b * (b < 0.1 ? 100 : 10))}~`, `Then ÷ ${b < 0.1 ? 100 : 10}: **${show(r6(a * b))}**`] }; },
      () => { const a = ri(12, 49), b = ri(12, 49), p = a * b, sa = pick([1, 10]), sb = pick([10, 100]);
        const A = r6(a / sa), B = r6(b / sb), ans = r6(A * B);
        return { q: `Use ~${a} × ${b} = ${p}~ to work out ~${show(A)} × ${show(B)}~`, kind: "num", ans, hint: `How many times smaller is each number than in ${a} × ${b}?`, w: [`${show(A)} is ${a} ÷ ${sa} and ${show(B)} is ${b} ÷ ${sb}`, `So the answer is ${p} ÷ ${sa * sb}`, `**${show(ans)}**`] }; }
    ],
    M187: [
      () => { const a = ri(3, 9), b = ri(13, 99);
        return { q: `Work out ~${b} × ${a}~`, kind: "num", ans: a * b, hint: "Multiply the ones first, then the tens, carrying when you need to.", w: [`~${b % 10} × ${a} = ${b % 10 * a}~ and ~${Math.floor(b / 10) * 10} × ${a} = ${Math.floor(b / 10) * 10 * a}~`, `**${a * b}**`] }; },
      () => { const b = 100 * ri(1, 9) + ri(1, 9), a = ri(3, 9);
        return { q: `Work out ~${b} × ${a}~`, kind: "num", ans: a * b, hint: "The 0 in the tens column still needs a column. Add any carried digit to it.", w: [`~${b % 10} × ${a} = ${b % 10 * a}~`, `~0 × ${a} = 0~, plus anything carried`, `~${Math.floor(b / 100)} × ${a} = ${Math.floor(b / 100) * a}~`, `**${show(a * b)}**`] }; },
      () => { const a = ri(12, 59), b = ri(12, 59);
        return { q: `Work out ~${a} × ${b}~`, kind: "num", ans: a * b, hint: `Work out ${a} × ${b % 10} and ${a} × ${b - b % 10}, then add them.`, w: [`~${a} × ${b % 10} = ${a * (b % 10)}~`, `~${a} × ${b - b % 10} = ${a * (b - b % 10)}~`, `~${a * (b % 10)} + ${a * (b - b % 10)} = ${a * b}~`, `**${show(a * b)}**`] }; },
      () => { const n = ri(12, 48), c = ri(105, 499), what = pick(["coach tickets", "hotel rooms", "laptops", "bikes"]);
        return { q: `A school buys ${n} ${what} costing £${c} each. What is the total cost?`, kind: "num", pre: "£", ans: n * c, hint: `Work out ${c} × ${n} with a written method.`, w: [`~${c} × ${n % 10} = ${c * (n % 10)}~`, `~${c} × ${n - n % 10} = ${c * (n - n % 10)}~`, `~${c * (n % 10)} + ${c * (n - n % 10)} = ${n * c}~`, `**£${show(n * c)}**`] }; },
      () => { const n = ri(12, 48), p = 10 * ri(12, 49), pence = n * p, item = pick(["cakes", "badges", "drinks", "books"]);
        return { q: `${n} ${item} cost ${p}p each. What is the total cost in pounds?`, kind: "num", pre: "£", ans: pence / 100, dp: 2, hint: `Work out ${n} × ${p} in pence, then ÷ 100 for pounds.`, w: [`~${n} × ${p} = ${show(pence)}p~`, `~${show(pence)}p = ${money(pence / 100)}~`, `**${money(pence / 100)}**`] }; }
    ],
    M803: [
      () => { const a = ri(3, 9), b = ri(3, 9) / 10;
        return { q: `Work out ~${a} × ${show(b)}~`, kind: "num", ans: r6(a * b), hint: `Work out ${a} × ${b * 10}, then divide by 10.`, w: [`~${a} × ${b * 10} = ${a * b * 10}~`, `~${a * b * 10} ÷ 10 = ${show(r6(a * b))}~`, `**${show(r6(a * b))}**`] }; },
      () => { const a = ri(12, 49), b = ri(12, 59) / 10, p = a * Math.round(b * 10);
        return { q: `Work out ~${a} × ${show(b)}~`, kind: "num", ans: r6(p / 10), hint: `Work out ${a} × ${Math.round(b * 10)}, then divide by 10.`, w: [`~${a} × ${Math.round(b * 10)} = ${p}~`, `There is 1 decimal place in the question, so ÷ 10`, `**${show(r6(p / 10))}**`] }; },
      () => { const a = ri(2, 9), b = ri(2, 9), A = a / 10, B = b / 10;
        return { q: `Work out ~${show(A)} × ${show(B)}~`, kind: "num", ans: r6(a * b / 100), hint: `Work out ${a} × ${b}, then count the decimal places in the question.`, w: [`~${a} × ${b} = ${a * b}~`, "There are 2 decimal places in the question, so ÷ 100", `**${show(r6(a * b / 100))}**`] }; },
      () => { const a = ri(11, 49), b = ri(11, 49), A = a / 10, B = b / 10;
        return { q: `Work out ~${show(A)} × ${show(B)}~`, kind: "num", ans: r6(a * b / 100), hint: `Work out ${a} × ${b}, then count the decimal places in the question.`, w: [`~${a} × ${b} = ${a * b}~`, "2 decimal places in the question, so ÷ 100", `**${show(r6(a * b / 100))}**`] }; },
      () => { const n = ri(3, 9), c = ri(105, 999) / 100, item = pick(["cinema tickets", "pizzas", "notebooks", "bus fares"]);
        return { q: `${n} ${item} cost ${money(c)} each. What is the total cost?`, kind: "num", pre: "£", ans: r6(n * c), dp: 2, hint: `Work out ${Math.round(c * 100)} × ${n} in pence, then ÷ 100.`, w: [`~${Math.round(c * 100)} × ${n} = ${Math.round(c * 100) * n}~`, "÷ 100 to get pounds", `**${money(n * c)}**`] }; }
    ]
  };
})();
