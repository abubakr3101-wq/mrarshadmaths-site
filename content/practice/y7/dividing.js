// Self-marking practice: Year 7 Dividing. One generator per Sparx learning point.
(() => {
  const { ri, pick, show } = window.PR;
  const r6 = v => Math.round(v * 1e6) / 1e6;
  const find = (make, test) => { for (let k = 0; k < 500; k++) { const v = make(); if (test(v)) return v; } return make(); };
  // Carries in short division of n by d.
  const carries = (n, d) => { let r = 0, c = 0; String(n).split("").forEach((ch, i) => { const v = r * 10 + +ch; if (i && r) c++; r = v % d; }); return c; };
  const bus = "Use the bus stop method: divide each digit in turn, and carry any remainder to the next digit.";

  window.PRACTICE["y7-dividing"] = {
    M462: [
      () => { const d = ri(2, 12), q = ri(2, 12);
        return { q: `Work out ~${d * q} ÷ ${d}~`, kind: "num", ans: q, hint: `Which number times ${d} makes ${d * q}?`, w: [`~${q} × ${d} = ${d * q}~`, `**${q}**`] }; },
      () => { const d = ri(3, 9), q = ri(4, 12), r = ri(1, d - 1), n = d * q + r, [thing, box] = pick([["sweets", "bags"], ["pencils", "pots"], ["eggs", "boxes"], ["stickers", "children"]]);
        return { q: `${n} ${thing} are shared equally between ${d} ${box}. How many go in each, and how many are left over?`, kind: "multi",
          parts: [{ label: "In each", ans: q }, { label: "Left over", ans: r }], hint: `Use your ${d} times table. Which multiple of ${d} is just below ${n}?`,
          w: [`~${d} × ${q} = ${d * q}~`, `~${n} − ${d * q} = ${r}~`, `**${q} in each, ${r} left over**`] }; },
      () => { const a = ri(12, 39), b = ri(12, 39), p = a * b;
        return { q: `Use ~${a} × ${b} = ${p}~ to work out ~${p} ÷ ${b}~`, kind: "num", ans: a, hint: "Division undoes multiplication.", w: [`If ~${a} × ${b} = ${p}~ then ~${p} ÷ ${b} = ${a}~`, `**${a}**`] }; }
    ],
    M354: [
      () => { const d = ri(2, 4), q = find(() => ri(111, 333), q => carries(q * d, d) === 0 && String(q * d).length === 3);
        return { q: `Work out ~${q * d} ÷ ${d}~`, kind: "num", ans: q, hint: bus, w: ["Each digit divides exactly, so there is nothing to carry.", `**${q}**`] }; },
      () => { const d = ri(3, 8), q = find(() => ri(102, 999 / d | 0), q => carries(q * d, d) === 1);
        return { q: `Work out ~${q * d} ÷ ${d}~`, kind: "num", ans: q, hint: bus, w: ["One digit leaves a remainder, so carry it to the next digit.", `**${q}**`] }; },
      () => { const d = ri(3, 9), q = find(() => ri(102, 999 / d | 0), q => carries(q * d, d) === 2);
        return { q: `Work out ~${q * d} ÷ ${d}~`, kind: "num", ans: q, hint: bus, w: ["Two digits leave remainders, so carry each one to the next digit.", `**${q}**`] }; },
      () => { const d = ri(4, 9), q = find(() => ri(12, 99), q => String(q * d)[0] < d && q * d >= 100), [item, grp] = pick([["cards", "packs"], ["chairs", "rows"], ["cupcakes", "trays"], ["pupils", "teams"]]);
        return { q: `${q * d} ${item} are put into ${grp} of ${d}. How many ${grp} are there?`, kind: "num", ans: q, hint: `Work out ${q * d} ÷ ${d}. ${d} doesn't go into ${String(q * d)[0]}, so start by dividing into ${String(q * d).slice(0, 2)}.`, w: [`~${q * d} ÷ ${d}~`, `${d} into ${String(q * d)[0]} goes 0 times, so carry the ${String(q * d)[0]}.`, `**${q}**`] }; },
      () => { const d = ri(11, 15), q = find(() => ri(102, 899), q => q * d >= 1000);
        return { q: `Work out ~${show(q * d)} ÷ ${d}~`, kind: "num", ans: q, hint: `Write out the ${d} times table first: ${d}, ${2 * d}, ${3 * d}, ...`, w: [`Use the ${d} times table at each step. The remainders can be 2 digits.`, `**${q}**`] }; }
    ],
    M873: [
      () => { const d = ri(4, 9), q = ri(11, 40), r = ri(1, d - 1), n = d * q + r;
        return { q: `${n} sweets are shared equally between ${d} friends. How many does each friend get, and how many are left over?`, kind: "multi", parts: [{ label: "Each gets", ans: q }, { label: "Left over", ans: r }], hint: `Work out ${n} ÷ ${d}. The remainder is what is left over.`, w: [`~${n} ÷ ${d} = ${q}~ remainder ${r}`, `Check: ~${d} × ${q} + ${r} = ${n}~`, `**${q} each, ${r} left over**`] }; },
      () => { const d = ri(3, 9), q = ri(101, 299), r = ri(1, d - 1), n = d * q + r;
        return { q: `Work out ~${n} ÷ ${d}~. Give the answer and the remainder.`, kind: "multi", parts: [{ label: "Answer", ans: q }, { label: "Remainder", ans: r }], hint: bus, w: [`~${d} × ${q} = ${d * q}~`, `~${n} − ${d * q} = ${r}~`, `**${q} remainder ${r}**`] }; },
      () => { const d = pick([4, 6, 8, 12, 15, 30, 40, 52]), n = d * ri(3, 12) + ri(1, d - 1), q = Math.floor(n / d), up = Math.random() < 0.5;
        const ctx = up ? [`${n} people need to travel. Each minibus holds ${d} people. How many minibuses are needed?`, q + 1, "Some people would be left behind, so you need one more minibus."]
                       : [`Eggs are packed in boxes of ${d}. How many full boxes can be made from ${n} eggs?`, q, "The left over eggs can't fill a box, so don't count it."];
        return { q: ctx[0], kind: "num", ans: ctx[1], hint: `Work out ${n} ÷ ${d}, then think about what the remainder means.`, w: [`~${n} ÷ ${d} = ${q}~ remainder ${n - q * d}`, ctx[2], `**${ctx[1]}**`] }; }
    ],
    M262: [
      () => { const d = ri(2, 9), q = find(() => ri(111, 999) / 100, q => true), n = r6(q * d);
        return { q: `Work out ~${show(n)} ÷ ${d}~`, kind: "num", ans: q, hint: "Use the bus stop method. Put the decimal point in the answer directly above the one in the question.", w: ["Keep the decimal point in line.", `**${show(q)}**`] }; },
      () => { const d = ri(3, 9), q = ri(11, 99) / 100, n = r6(q * d); if (n >= d) return window.PRACTICE["y7-dividing"].M262[1]();
        return { q: `Work out ~${show(n)} ÷ ${d}~`, kind: "num", ans: q, hint: `${d} doesn't go into ${Math.floor(n)}, so the answer starts with 0.`, w: [`${d} into ${Math.floor(n)} goes 0 times, so write 0 and carry.`, `**${show(q)}**`] }; },
      () => { const d = ri(3, 9), q = ri(11, 99) / 100, n = r6(q * d), [u, txt] = pick([["kg", "A %n kg bag of rice is shared equally into %d pots. How much rice goes in each pot?"], ["m", "A %n m length of ribbon is cut into %d equal pieces. How long is each piece?"], ["litres", "%n litres of juice is poured equally into %d jugs. How much is in each jug?"]]);
        if (n >= d || Number.isInteger(n)) return window.PRACTICE["y7-dividing"].M262[2]();
        return { q: txt.replace("%n", show(n)).replace("%d", d), kind: "num", ans: q, unit: u, hint: `Work out ${show(n)} ÷ ${d}. The answer is less than 1.`, w: [`~${show(n)} ÷ ${d}~`, `**${show(q)} ${u}**`] }; },
      () => { const d = pick([2, 4, 5, 8]), n = find(() => ri(11, 99), n => n % d !== 0);
        return { q: `Work out ~${n} ÷ ${d}~. Give your answer as a decimal.`, kind: "num", ans: n / d, hint: `Write ${n} as ${n}.000 and keep dividing into the zeros.`, w: [`~${n} ÷ ${d}~: write ${n} as ${n}.000`, "Carry the remainders into the zeros after the decimal point.", `**${show(n / d)}**`] }; },
      () => { const d = pick([4, 8]), n = find(() => ri(11, 99) / 10, n => Math.round(n * 1000 / d) * d === Math.round(n * 1000) && Math.round(n * 100 / d) * d !== Math.round(n * 100));
        return { q: `Work out ~${show(n)} ÷ ${d}~`, kind: "num", ans: r6(n / d), hint: "Add zeros after the last digit and keep dividing until there is no remainder.", w: [`Write ${show(n)} as ${n.toFixed(3)}`, `**${show(r6(n / d))}**`] }; }
    ],
    M491: [
      () => { const [b, q] = find(() => [ri(1, 9) / 10, ri(2, 12) * pick([1, 10])], ([b, q]) => Number.isInteger(r6(b * q))), a = r6(b * q);
        return { q: `Work out ~${show(a)} ÷ ${show(b)}~`, kind: "num", ans: q, hint: `Multiply both numbers by 10 so you divide by a whole number: ${show(a * 10)} ÷ ${b * 10}.`, w: [`~${show(a)} ÷ ${show(b)} = ${show(r6(a * 10))} ÷ ${Math.round(b * 10)}~`, `**${show(q)}**`] }; },
      () => { const [b, q] = find(() => [ri(2, 9) / 10, ri(2, 12)], ([b, q]) => !Number.isInteger(r6(b * q))), a = r6(b * q);
        return { q: `Work out ~${show(a)} ÷ ${show(b)}~`, kind: "num", ans: q, hint: "Multiply both numbers by 10 so you are dividing by a whole number.", w: [`~${show(a)} ÷ ${show(b)} = ${show(r6(a * 10))} ÷ ${Math.round(b * 10)}~`, `**${q}**`] }; },
      () => { const b = ri(11, 29) / 10, q = ri(2, 9) + pick([0, 0.5]), a = r6(b * q);
        if (Math.round(a * 10) !== a * 10 && Math.round(a * 100) / 100 !== a) return window.PRACTICE["y7-dividing"].M491[2]();
        return { q: `Work out ~${show(a)} ÷ ${show(b)}~`, kind: "num", ans: q, hint: `Multiply both numbers by 10: ${show(r6(a * 10))} ÷ ${Math.round(b * 10)}.`, w: [`~${show(a)} ÷ ${show(b)} = ${show(r6(a * 10))} ÷ ${Math.round(b * 10)}~`, `**${show(q)}**`] }; }
    ]
  };
})();
