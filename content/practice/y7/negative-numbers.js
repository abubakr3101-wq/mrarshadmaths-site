// Self-marking practice: Year 7 Calculating with negative numbers. One generator per Sparx learning point.
(() => {
  const { ri, pick, show, br } = window.PR;
  const D = () => window.Y7D;
  const nl = (lo, hi, jumps) => D().nline({ min: lo, max: hi, step: 1, labels: Array.from({ length: hi - lo + 1 }, (_, i) => lo + i).filter(v => v % 5 === 0 || v === lo || v === hi), u: Math.min(36, 480 / (hi - lo)), jumps }, "Number line");
  const span = (...v) => [Math.min(...v, 0) - 1, Math.max(...v, 0) + 1];

  window.PRACTICE["y7-negative-numbers"] = {
    M106: [
      () => { const a = ri(1, 8), b = ri(a + 1, a + 10), ans = a - b;
        return { q: `The temperature is ${a} °C. It falls by ${b} degrees. What is the new temperature?`, svg: D().thermo({ min: -10, max: 10, step: 5, reading: a, u: 11 }, `Thermometer showing ${a} °C`), kind: "num", neg: true, ans, unit: "°C",
          hint: `Count down ${a} degrees to get to 0, then keep going.`, w: [`~${a} − ${b}~`, `Down ${a} gets to 0, then down ${b - a} more.`, `**${show(ans)} °C**`] }; },
      () => { const a = -ri(2, 9), b = ri(-a + 1, -a + 9), ans = a + b;
        return { q: `The temperature is ${show(a)} °C. It rises by ${b} degrees. What is the new temperature?`, svg: D().thermo({ min: -10, max: 10, step: 5, reading: a, u: 11 }, `Thermometer showing ${show(a)} °C`), kind: "num", neg: true, ans, unit: "°C",
          hint: `Count up ${-a} degrees to get to 0, then keep going.`, w: [`~${show(a)} + ${b}~`, `Up ${-a} gets to 0, then up ${b + a} more.`, `**${show(ans)} °C**`] }; },
      () => { const a = -ri(5, 12), b = ri(1, -a - 1), ans = a + b, [lo, hi] = span(a, ans);
        return { q: `Work out ~${show(a)} + ${b}~`, svg: nl(lo, hi), kind: "num", neg: true, ans, hint: "Adding a positive number moves you right on the number line.", w: [`Start at ${show(a)} and move ${b} to the right.`, `**${show(ans)}**`], wsvg: nl(lo, hi, [[a, ans, "+" + b]]) }; },
      () => { const a = -ri(1, 7), b = ri(2, 8), ans = a - b, [lo, hi] = span(a, ans);
        return { q: `Work out ~${show(a)} − ${b}~`, svg: nl(lo, hi), kind: "num", neg: true, ans, hint: "Subtracting a positive number moves you left on the number line.", w: [`Start at ${show(a)} and move ${b} to the left.`, `**${show(ans)}**`], wsvg: nl(lo, hi, [[a, ans, "−" + b]]) }; },
      () => { const a = -ri(6, 12), b = -ri(1, -a - 1), ans = a - b, [lo, hi] = span(a, ans);
        return { q: `Work out ~${show(a)} − ${br(b)}~`, kind: "num", neg: true, ans, hint: "Subtracting a negative is the same as adding the positive.", w: [`~− ${br(b)}~ is the same as ~+ ${-b}~`, `~${show(a)} + ${-b} = ${show(ans)}~`, `**${show(ans)}**`], wsvg: nl(lo, hi, [[a, ans, "+" + -b]]) }; },
      () => { const t = ri(0, 2), a = -ri(2, 9), x = ri(-9, 9) || 4;
        const [line, ans, w] = t === 0 ? [`${show(a)} + □ = ${show(a + x)}`, x, `From ${show(a)} to ${show(a + x)} is ${show(x)}`] : t === 1 ? [`□ − ${Math.abs(x)} = ${show(a)}`, a + Math.abs(x), `Work backwards: ~${show(a)} + ${Math.abs(x)} = ${show(a + Math.abs(x))}~`] : [`${show(a)} − □ = ${show(a - Math.abs(x))}`, Math.abs(x), `From ${show(a)} down to ${show(a - Math.abs(x))} is ${Math.abs(x)}`];
        return { q: "What number goes in the box?", line, kind: "num", neg: true, ans, hint: "Use a number line. How far, and which way, do you move?", w: [w, `**${show(ans)}**`] }; }
    ],
    M288: [
      () => { const a = ri(2, 12) * pick([1, -1]), b = ri(2, 12) * (a > 0 ? -1 : pick([1, -1])), ans = a * b;
        return { q: `Work out ~${show(a)} × ${br(b)}~`, kind: "num", neg: true, ans, hint: "Same signs give a positive answer. Different signs give a negative answer.", w: [`~${Math.abs(a)} × ${Math.abs(b)} = ${Math.abs(ans)}~`, a * b > 0 ? "The signs are the same, so the answer is positive." : "The signs are different, so the answer is negative.", `**${show(ans)}**`] }; },
      () => { const q = ri(2, 12) * pick([1, -1]), b = ri(2, 12) * pick([1, -1]), a = q * b; if (a > 0 && b > 0) return window.PRACTICE["y7-negative-numbers"].M288[1]();
        return { q: `Work out ~${show(a)} ÷ ${br(b)}~`, kind: "num", neg: true, ans: q, hint: "Same signs give a positive answer. Different signs give a negative answer.", w: [`~${Math.abs(a)} ÷ ${Math.abs(b)} = ${Math.abs(q)}~`, q > 0 ? "The signs are the same, so the answer is positive." : "The signs are different, so the answer is negative.", `**${show(q)}**`] }; },
      () => { const a = -ri(2, 12);
        return { q: `Work out ~(${show(a)})²~`, kind: "num", neg: true, ans: a * a, hint: `Squaring means multiplying the number by itself: ${br(a)} × ${br(a)}.`, w: [`~${br(a)} × ${br(a)}~`, "Negative × negative = positive", `**${a * a}**`] }; },
      () => { const x = -ri(2, 9), m = pick([-2, -3, -4, 2, 3, 4, 5]), c = ri(-10, 10) || 3, s2 = c < 0 ? `− ${-c}` : `+ ${c}`, mid = x * m, ans = mid + c;
        return { q: "What comes out of the function machine?", svg: D().machine([`× ${show(m)}`, s2], show(x), "?", `Function machine: input ${show(x)}, multiply by ${show(m)}, then ${s2}`), kind: "num", neg: true, ans,
          hint: "Do the steps in order. Watch the signs when you multiply.", w: [`~${show(x)} × ${br(m)} = ${show(mid)}~`, `~${show(mid)} ${s2} = ${show(ans)}~`, `**${show(ans)}**`] }; }
    ]
  };
})();
