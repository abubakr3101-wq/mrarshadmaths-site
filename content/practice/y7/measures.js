// Self-marking practice: Year 7 Measures. One generator per Sparx learning point.
(() => {
  const { ri, pick, show, shuffle } = window.PR;
  const D = () => window.Y7D;
  const r6 = v => Math.round(v * 1e6) / 1e6;
  // [small unit, big unit, factor]
  const PAIRS = [["mm", "cm", 10], ["cm", "m", 100], ["m", "km", 1000], ["g", "kg", 1000], ["ml", "l", 1000]];
  function conv([s, b, f], dec) {
    const up = Math.random() < 0.5;
    if (up) { const v = dec ? r6(ri(11, 999) / pick([10, 100])) : ri(2, 30); return { q: `Convert ${show(v)} ${b} into ${s}.`, kind: "num", ans: r6(v * f), unit: s, hint: `1 ${b} = ${f} ${s}, so multiply by ${f}.`, w: [`1 ${b} = ${f} ${s}`, `~${show(v)} × ${f} = ${show(r6(v * f))}~`, `**${show(r6(v * f))} ${s}**`] }; }
    const v = dec ? ri(11, 99) * pick([1, 10, f / 10]) + ri(1, 9) : f * ri(2, 30); return { q: `Convert ${show(v)} ${s} into ${b}.`, kind: "num", ans: r6(v / f), unit: b, hint: `1 ${b} = ${f} ${s}, so divide by ${f}.`, w: [`1 ${b} = ${f} ${s}`, `~${show(v)} ÷ ${f} = ${show(r6(v / f))}~`, `**${show(r6(v / f))} ${b}**`] };
  }
  const est = (things, opts) => () => { const [thing, right] = pick(things); const o = shuffle([right, ...opts(right)]); return { q: `Which is the best estimate for ${thing}?`, kind: "pick", opts: o, ans: [right], hint: "Think of something you know the size of, and compare.", w: [`**${right}**`] }; };
  const unitQ = (items, opts) => () => { const [thing, right] = pick(items); return { q: `Which unit would you use to measure ${thing}?`, kind: "pick", opts: opts, ans: [right], hint: "Pick the unit that gives a sensible number, not a huge or tiny one.", w: [`**${right}**`] }; };

  window.PRACTICE["y7-measures"] = {
    M828: [
      () => { const lv = 50 * ri(1, 19); return { q: "How much water is in the jug?", svg: D().jug({ max: 1000, label: 100, minor: 50, level: lv, unit: "ml" }, `Measuring jug with water at ${lv} ml`), kind: "num", ans: lv, unit: "ml", hint: "Every 100 ml is labelled. Each small mark is 50 ml.", w: ["Each small gap is 50 ml.", `**${lv} ml**`] }; },
      () => { const rd = 10 * ri(1, 49); return { q: "What mass does the scale show?", svg: D().dial({ max: 500, label: 100, minor: 10, reading: rd, unit: "g" }, `Weighing scale pointing to ${rd} g`), kind: "num", ans: rd, unit: "g", hint: "Every 100 g is labelled. Count the small marks: each is 10 g.", w: ["Each small mark is 10 g.", `**${rd} g**`] }; },
      () => { const a = ri(0, 3), len = r6(ri(11, 49) / 10); const to = r6(a + len); if (to > 6) return window.PRACTICE["y7-measures"].M828[2]();
        return { q: "How long is the bar?", svg: D().ruler({ min: 0, max: 7, from: a, to, u: 64 }, `Bar on a ruler from ${a} cm to ${show(to)} cm`), kind: "num", ans: len, unit: "cm", hint: "Find where each end is. Each small mark is 0.1 cm (1 mm). Then subtract.", w: [`Ends at ${show(to)} cm, starts at ${a} cm`, `~${show(to)} − ${a} = ${show(len)}~`, `**${show(len)} cm**`] }; },
      () => { const [u, a, b, txt] = pick([["g", 10 * ri(12, 45), 10 * ri(12, 45), "A bag of flour weighs %a g and a bag of sugar weighs %b g. What is their total mass?"], ["ml", 50 * ri(3, 12), 50 * ri(3, 12), "One jug holds %a ml and another holds %b ml. How much is that altogether?"], ["cm", r6(ri(21, 69) / 10), r6(ri(21, 69) / 10), "Two pencils are %a cm and %b cm long. What is their total length?"]]);
        return { q: txt.replace("%a", show(a)).replace("%b", show(b)), kind: "num", ans: r6(a + b), unit: u, hint: "Add the two measurements.", w: [`~${show(a)} + ${show(b)} = ${show(r6(a + b))}~`, `**${show(r6(a + b))} ${u}**`] }; },
      () => { const [u, a, b, txt] = pick([["g", 10 * ri(40, 90), 10 * ri(10, 39), "A parcel weighs %a g. A letter weighs %b g. What is the difference in mass?"], ["ml", 50 * ri(10, 19), 50 * ri(2, 9), "A bottle holds %a ml. A cup holds %b ml. How much more does the bottle hold?"], ["cm", r6(ri(50, 99) / 10), r6(ri(11, 49) / 10), "A ribbon is %a cm long. Another is %b cm long. What is the difference in length?"]]);
        return { q: txt.replace("%a", show(a)).replace("%b", show(b)), kind: "num", ans: r6(a - b), unit: u, hint: "Take the smaller measurement from the bigger one.", w: [`~${show(a)} − ${show(b)} = ${show(r6(a - b))}~`, `**${show(r6(a - b))} ${u}**`] }; },
      est([["the mass of an apple", "150 g"], ["the mass of a bag of sugar", "1 kg"], ["the mass of an adult", "70 kg"], ["the mass of a paper clip", "1 g"]], r => ["15 g", "150 g", "1.5 kg", "15 kg", "1 kg", "70 kg", "1 g", "700 kg"].filter(x => x !== r).sort(() => Math.random() - 0.5).slice(0, 3)),
      est([["the length of a pencil", "15 cm"], ["the height of a door", "2 m"], ["the length of a football pitch", "100 m"], ["the width of a fingernail", "1 cm"]], r => ["15 mm", "15 cm", "1.5 m", "2 m", "20 m", "100 m", "1 cm", "1 km"].filter(x => x !== r).sort(() => Math.random() - 0.5).slice(0, 3)),
      est([["the capacity of a mug", "300 ml"], ["the capacity of a bath", "150 litres"], ["the capacity of a teaspoon", "5 ml"], ["the capacity of a bucket", "10 litres"]], r => ["3 ml", "300 ml", "30 litres", "150 litres", "5 ml", "500 ml", "10 litres", "1000 litres"].filter(x => x !== r).sort(() => Math.random() - 0.5).slice(0, 3))
    ],
    M774: [
      ...PAIRS.map(p => () => conv(p, false)),
      ...PAIRS.map(p => () => conv(p, true)),
      () => { const a = r6(ri(12, 95) / 10), b = 10 * ri(12, 80), tot = r6(a * 100 + b);
        return { q: `A plank is ${show(a)} m long. A piece ${b} cm long is added to it. How long is it now, in cm?`, kind: "num", ans: tot, unit: "cm", hint: "Change the metres into cm first, then add.", w: [`~${show(a)} m = ${show(a * 100)} cm~`, `~${show(a * 100)} + ${b} = ${show(tot)}~`, `**${show(tot)} cm**`] }; }
    ],
    M487: [
      unitQ([["the mass of a lorry", "tonnes"], ["the mass of a dog", "kilograms"], ["the mass of a grape", "grams"]], ["grams", "kilograms", "tonnes"]),
      unitQ([["the length of an ant", "millimetres"], ["the length of a book", "centimetres"], ["the length of a classroom", "metres"], ["the distance from London to Paris", "kilometres"]], ["millimetres", "centimetres", "metres", "kilometres"]),
      unitQ([["the amount of water in a swimming pool", "litres"], ["the amount of medicine on a spoon", "millilitres"], ["the amount of milk in a big bottle", "litres"]], ["millilitres", "litres"]),
      unitQ([["the mass of a laptop", "kilograms"], ["the height of a tree", "metres"], ["the amount of water in a glass", "millilitres"], ["the width of a phone", "centimetres"]], ["kilograms", "metres", "millilitres", "centimetres"]),
      unitQ([["the area of a football pitch", "m²"], ["the length of a garden", "m"], ["the area of a stamp", "cm²"], ["the length of a pen", "cm"]], ["cm", "m", "cm²", "m²"])
    ]
  };
})();
