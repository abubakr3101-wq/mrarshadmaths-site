// Self-marking practice: Year 7 Substitution. One generator per Sparx learning point.
(() => {
  const { ri, pick, show, br, money } = window.PR;
  const V = () => pick(["a", "b", "c", "m", "n", "p", "t", "x", "y"]);
  const sub = "Replace the letter with its value, then work it out (remember the order of operations).";
  const r6 = v => Math.round(v * 1e6) / 1e6;

  window.PRACTICE["y7-substitution"] = {
    M417: [
      () => { const v = V(), x = ri(2, 20), k = ri(2, 20);
        return { q: `Work out ~${v} + ${k}~ when ~${v} = ${x}~`, kind: "num", ans: x + k, hint: sub, w: [`~${x} + ${k} = ${x + k}~`, `**${x + k}**`] }; },
      () => { const v = V(), x = ri(10, 30), k = ri(2, 9);
        return { q: `Work out ~${v} − ${k}~ when ~${v} = ${x}~`, kind: "num", ans: x - k, hint: sub, w: [`~${x} − ${k} = ${x - k}~`, `**${x - k}**`] }; },
      () => { const v = V(), x = ri(2, 12), k = ri(2, 9);
        return { q: `Work out ~${k}${v}~ when ~${v} = ${x}~`, kind: "num", ans: k * x, hint: `${k}${v} means ${k} × ${v}.`, w: [`~${k} × ${x} = ${k * x}~`, `**${k * x}**`] }; },
      () => { const v = V(), k = ri(2, 9), x = k * ri(2, 12);
        return { q: `Work out ~{${v}/${k}}~ when ~${v} = ${x}~`, kind: "num", ans: x / k, hint: `{${v}/${k}} means ${v} ÷ ${k}.`, w: [`~${x} ÷ ${k} = ${x / k}~`, `**${x / k}**`] }; },
      () => { const v = V(), x = 2 * ri(3, 9), a = ri(2, 9), b = ri(1, x - 1), c = ri(2, 6);
        return { q: `~${v} = ${x}~. Work out the value of each expression.`, kind: "multi", parts: [{ label: `${v} + ${a}`, ans: x + a }, { label: `${v} − ${b}`, ans: x - b }, { label: `${c}${v}`, ans: c * x }, { label: `${v} ÷ 2`, ans: x / 2 }], hint: sub, w: [`~${x} + ${a} = ${x + a}~`, `~${x} − ${b} = ${x - b}~`, `~${c} × ${x} = ${c * x}~`, `~${x} ÷ 2 = ${x / 2}~`, `**${x + a}, ${x - b}, ${c * x}, ${x / 2}**`] }; }
    ],
    M327: [
      () => { const v = V(), x = ri(2, 10), a = ri(2, 9), b = ri(1, 15);
        return { q: `Work out ~${a}${v} + ${b}~ when ~${v} = ${x}~`, kind: "num", ans: a * x + b, hint: "Multiply first, then add.", w: [`~${a} × ${x} + ${b} = ${a * x} + ${b}~`, `**${a * x + b}**`] }; },
      () => { const v = V(), x = ri(3, 10), a = ri(2, 9), b = ri(1, a * x - 1);
        return { q: `Work out ~${a}${v} − ${b}~ when ~${v} = ${x}~`, kind: "num", ans: a * x - b, hint: "Multiply first, then subtract.", w: [`~${a} × ${x} − ${b} = ${a * x} − ${b}~`, `**${a * x - b}**`] }; },
      () => { const v = V(), k = ri(2, 6), x = k * ri(2, 10), b = ri(1, 15);
        return { q: `Work out ~{${v}/${k}} + ${b}~ when ~${v} = ${x}~`, kind: "num", ans: x / k + b, hint: "Divide first, then add.", w: [`~${x} ÷ ${k} + ${b} = ${x / k} + ${b}~`, `**${x / k + b}**`] }; },
      () => { const v = V(), x = ri(2, 9), a = ri(1, 5), b = ri(0, 10), ans = a * x * x + b;
        return { q: `Work out ~${a === 1 ? "" : a}${v}²${b ? " + " + b : ""}~ when ~${v} = ${x}~`, kind: "num", ans, hint: `Square ${v} first${a > 1 ? `, then × ${a}` : ""}.`, w: [`~${v}² = ${x} × ${x} = ${x * x}~`, a > 1 ? `~${a} × ${x * x} = ${a * x * x}~` : "", b ? `~${a * x * x} + ${b} = ${ans}~` : "", `**${ans}**`].filter(Boolean) }; },
      () => { const v = V(), x = ri(2, 10), a = ri(2, 6), b = ri(1, 9), ans = a * (x + b);
        return { q: `Work out ~${a}(${v} + ${b})~ when ~${v} = ${x}~`, kind: "num", ans, hint: "Work out the bracket first.", w: [`~${x} + ${b} = ${x + b}~`, `~${a} × ${x + b} = ${ans}~`, `**${ans}**`] }; }
    ],
    M208: [
      () => { const [f, F, l] = pick([["P = 4s", "P", "s"], ["C = 3n", "C", "n"], ["A = 5w", "A", "w"], ["y = 7x", "y", "x"]]), x = ri(2, 15), k = +f.match(/\d+/)[0];
        return { q: `~${f}~. Find ${F} when ~${l} = ${x}~`, kind: "num", ans: k * x, hint: sub, w: [`~${F} = ${k} × ${x}~`, `**${k * x}**`] }; },
      () => { const l = ri(2, 15), w = ri(2, 12);
        return { q: `~A = lw~. Find A when ~l = ${l}~ and ~w = ${w}~`, kind: "num", ans: l * w, hint: "lw means l × w.", w: [`~A = ${l} × ${w}~`, `**${l * w}**`] }; },
      () => { const m = ri(2, 9), x = ri(2, 9), c = -ri(1, 20), ans = m * x + c;
        return { q: `~y = mx + c~. Find y when ~m = ${m}~, ~x = ${x}~ and ~c = ${show(c)}~`, kind: "num", neg: true, ans, hint: "Adding a negative number is the same as subtracting.", w: [`~y = ${m} × ${x} + ${br(c)}~`, `~= ${m * x} − ${-c}~`, `**${show(ans)}**`] }; },
      () => { const k = ri(2, 6), a = ri(11, 49) / 10, b = ri(1, 9), ans = r6(k * (a + b));
        return { q: `~T = ${k}(a + ${b})~. Find T when ~a = ${show(a)}~`, kind: "num", ans, hint: "Work out the bracket first.", w: [`~${show(a)} + ${b} = ${show(a + b)}~`, `~${k} × ${show(a + b)} = ${show(ans)}~`, `**${show(ans)}**`] }; },
      () => { const x = -ri(2, 9), c = ri(1, 20), ans = x * x - c;
        return { q: `~y = x² − ${c}~. Find y when ~x = ${show(x)}~`, kind: "num", neg: true, ans, hint: "A negative number squared is positive.", w: [`~x² = (${show(x)})² = ${x * x}~`, `~${x * x} − ${c} = ${ans}~`, `**${show(ans)}**`] }; }
    ],
    M979: [
      () => { const r = ri(4, 12), h = ri(2, 9);
        return { q: `A plumber uses this rule: Cost in pounds = ${r} × number of hours. How much does a ${h} hour job cost?`, kind: "num", pre: "£", ans: r * h, hint: "Put the number of hours into the rule.", w: [`~${r} × ${h} = ${r * h}~`, `**£${r * h}**`] }; },
      () => { const l = ri(3, 15), w = ri(2, 9);
        return { q: `Area of a rectangle = length × width. Find the area when the length is ${l} cm and the width is ${w} cm.`, kind: "num", ans: l * w, unit: "cm²", hint: "Multiply the length by the width.", w: [`~${l} × ${w} = ${l * w}~`, `**${l * w} cm²**`] }; },
      () => { const r = ri(2, 4), f = ri(2, 6), m = ri(3, 15), ans = r * m + f;
        return { q: `Taxi fare in pounds = ${r} × number of miles + ${f}. How much is a ${m} mile journey?`, kind: "num", pre: "£", ans, hint: "Multiply first, then add.", w: [`~${r} × ${m} + ${f} = ${r * m} + ${f}~`, `**£${ans}**`] }; },
      () => { const f = ri(5, 20), r = pick([0.5, 0.2, 0.25, 1.5]), m = 4 * ri(2, 20), ans = r6(f + r * m);
        return { q: `The cost of hiring a bike is ~C = ${f} + ${show(r)}h~, where C is in pounds and h is the number of hours. Find C when ~h = ${m}~`, kind: "num", pre: "£", ans, hint: `${show(r)}h means ${show(r)} × h. Multiply first.`, w: [`~${show(r)} × ${m} = ${show(r * m)}~`, `~${f} + ${show(r * m)} = ${show(ans)}~`, `**£${show(ans)}**`] }; },
      () => { const a = ri(3, 12), b = ri(2, 9), c = ri(1, 9), ans = 2 * (a + b) + c;
        return { q: `~T = 2(a + b) + c~. Find T when ~a = ${a}~, ~b = ${b}~ and ~c = ${c}~`, kind: "num", ans, hint: "Bracket first, then multiply, then add.", w: [`~${a} + ${b} = ${a + b}~`, `~2 × ${a + b} + ${c} = ${2 * (a + b)} + ${c}~`, `**${ans}**`] }; }
    ]
  };
})();
