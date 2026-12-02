// IGCSE grade practice: Fractions. Original questions in the style of Edexcel 4MA1 Higher.
(() => {
  const { ri, pick, show, fr } = window.PR;
  const { tryQ, red, num, frac, part, showPart, name } = window.IGK;
  const mix = (w, n, d) => `${w}{${n}/${d}}`;
  const imp = (w, n, d) => [w * d + n, d];
  // A random mixed number with a proper fraction part.
  const rmix = (wmax = 4) => { const d = pick([2, 3, 4, 5, 6, 7, 8, 9, 10, 12]), n = ri(1, d - 1); if (red(n, d)[1] !== d) return null; return [ri(1, wmax), n, d]; };
  const OPS = { "×": (a, b) => [a[0] * b[0], a[1] * b[1]], "÷": (a, b) => [a[0] * b[1], a[1] * b[0]], "+": (a, b) => [a[0] * b[1] + b[0] * a[1], a[1] * b[1]], "−": (a, b) => [a[0] * b[1] - b[0] * a[1], a[1] * b[1]] };
  const G = {};

  G[5] = [
    // Mixed number calculation: answer box or "show that".
    () => tryQ(() => {
      const A = rmix(), B = rmix(3); if (!A || !B) return null;
      const op = pick(["×", "÷", "+", "−"]), a = imp(...A), b = imp(...B), [n, d] = red(...OPS[op](a, b));
      if (n <= 0 || d === 1 || n < d) return null;
      const res = fr(n, d, true), expr = `~${mix(...A)} ${op} ${mix(...B)}~`;
      const marks = [["M1", `for writing both as improper fractions, ${fr(...a)} and ${fr(...b)}`], ["M1", op === "÷" ? `for ${fr(...a)} × {${b[1]}/${b[0]}}` : op === "×" ? `for ${fr(a[0] * b[0], a[1] * b[1])} oe` : "for both fractions with a common denominator"], ["A1", `for ${res}`]];
      const w = [`~${mix(...A)} = ${fr(...a)}~ and ~${mix(...B)} = ${fr(...b)}~`, op === "÷" ? `~${fr(...a)} × {${b[1]}/${b[0]}} = ${fr(n, d)}~` : `~${fr(...a)} ${op} ${fr(...b)} = ${fr(n, d)}~`, `**${res}**`];
      if (Math.random() < 0.35) return { parts: [showPart("", `Show that ${expr} = ~${res}~`, marks)], w };
      return { parts: [part("", `Work out ${expr}. Give your answer as a mixed number in its simplest form.`, frac(n, d, { mixed: true }), marks, "Change both to improper fractions first.")], w };
    }),
    // Fractions of a group, forward or reverse.
    () => tryQ(() => {
      const ctx = pick([["a school", "students", "walk to school", "come by bus", "come by car"], ["a concert", "people", "are adults", "are teenagers", "are children"],
        ["a library", "books", "are fiction", "are reference books", "are textbooks"], ["a sports club", "members", "play football", "play tennis", "swim"]]);
      const d1 = pick([3, 4, 5, 8]), n1 = ri(1, d1 - 1), d2 = pick([3, 4, 5, 7]), n2 = ri(1, d2 - 1);
      if (red(n1, d1)[1] !== d1 || red(n2, d2)[1] !== d2) return null;
      // left after first = (d1-n1)/d1; second = n2/d2 of the rest; third = rest.
      const unit = d1 * d2, k = ri(2, 12), T = unit * k, f1 = T * n1 / d1, rest = T - f1, f2 = rest * n2 / d2, f3 = rest - f2;
      if (T > 1200 || f3 <= 0) return null;
      const rules = `${fr(n1, d1)} of the ${ctx[1]} ${ctx[2]}. ${fr(n2, d2)} of the rest ${ctx[3]}. The others ${ctx[4]}.`;
      if (Math.random() < 0.5) {
        return { q: `There are ${T} ${ctx[1]} in ${ctx[0]}. ${rules}`,
          parts: [part("", `How many ${ctx[1]} ${ctx[4]}?`, num(f3), [["M1", `for ${fr(n1, d1)} × ${T} = ${f1}`], ["M1", `for ${fr(n2, d2)} × ${rest} = ${f2}`], ["A1", `for ${f3}`]], "Work out how many are left after the first group, then take the fraction of the rest.")],
          w: [`~${fr(n1, d1)} × ${T} = ${f1}~, so ~${rest}~ are left`, `~${fr(n2, d2)} × ${rest} = ${f2}~`, `~${rest} − ${f2} = ${f3}~`, `**${f3}**`] };
      }
      const [fn, fd] = red((d1 - n1) * (d2 - n2), d1 * d2);
      return { q: `In ${ctx[0]}, ${rules} ${f3} ${ctx[1]} ${ctx[4]}.`,
        parts: [part("", `How many ${ctx[1]} are there in ${ctx[0]}?`, num(T), [["M1", `for the fraction who ${ctx[4]}: ${fr(fn, fd)}`], ["M1", `for ${f3} ÷ ${fr(fn, fd)}`], ["A1", `for ${T}`]], `What fraction of the total ${ctx[4]}?`)],
        w: [`Fraction left after the first group: ~${fr(d1 - n1, d1)}~`, `Fraction who ${ctx[4]}: ~${fr(d2 - n2, d2)} × ${fr(d1 - n1, d1)} = ${fr(fn, fd)}~`, `~${f3} ÷ ${fr(fn, fd)} = ${T}~`, `**${T}**`] };
    }),
    // How many pieces / portions fit.
    () => tryQ(() => {
      const ctx = pick([["A piece of wood is", "m long", "It is cut into pieces that are each", "m long", "How many pieces can be cut?", "metre"],
        ["A jug holds", "litres of juice", "Each glass holds", "litres", "How many glasses can be filled completely?", "litre"],
        ["A bag holds", "kg of rice", "Each portion uses", "kg", "How many portions can be made?", "kilogram"],
        ["A roll of ribbon is", "m long", "Each bow needs", "m", "How many bows can be made?", "metre"]]);
      const A = rmix(9); if (!A) return null;
      const d = pick([3, 4, 5, 8]), n = ri(1, d - 1); if (red(n, d)[1] !== d) return null;
      const a = imp(...A), q = a[0] * d / (a[1] * n), whole = Math.floor(q + 1e-9);
      if (whole < 3 || Math.abs(q - whole) < 1e-9) return null;
      const left = red(a[0] * d - whole * n * a[1], a[1] * d);
      const askLeft = Math.random() < 0.4;
      return { q: `${ctx[0]} ~${mix(...A)}~ ${ctx[1]}. ${ctx[2]} ~${fr(n, d)}~ ${ctx[3]}.`,
        parts: [askLeft ? part("", `As many as possible are made. How much is left over? Give your answer as a fraction of a ${ctx[5]}.`, frac(...left), [["M1", `for ${fr(...a)} ÷ ${fr(n, d)}`], ["M1", `for ${whole} × ${fr(n, d)} = ${fr(whole * n, d)}`], ["A1", `for ${fr(...left)}`]], "Find how many whole ones fit, then subtract what they use.")
          : part("", ctx[4], num(whole), [["M1", `for ${fr(...a)} ÷ ${fr(n, d)}`], ["A1", `for ${whole}`]], "Divide, then think about whole numbers.")],
        w: [`~${fr(...a)} ÷ ${fr(n, d)} = ${fr(...red(a[0] * d, a[1] * n), true)}~`, `So ${whole} whole ones`, askLeft ? `Left over: ~${fr(...a)} − ${whole} × ${fr(n, d)} = ${fr(...left)}~` : "", `**${askLeft ? fr(...left) : whole}**`].filter(Boolean) };
    })
  ];

  G[6] = [
    // Fractions and percentages of what is left.
    () => tryQ(() => {
      const who = name(), d = pick([3, 4, 5, 6, 8]), n = ri(1, d - 1), p = pick([10, 20, 25, 30, 40, 50, 60, 75]);
      if (red(n, d)[1] !== d) return null;
      const ctx = pick([["spends", "of a month's wages on rent", "on food", "saves the rest"], ["gives", "of a bag of sweets to a friend", "to a cousin", "keeps the rest"], ["uses", "of a tank of fuel on Monday", "on Tuesday", "the rest is left in the tank"]]);
      const [fn, fd] = red((d - n) * (100 - p), d * 100);
      return { q: `${who} ${ctx[0]} ${fr(n, d)} ${ctx[1]}. ${who} then ${ctx[0]} ${p}% of what is left ${ctx[2]}.`,
        parts: [part("", `What fraction of the original amount is left? Give your answer in its simplest form.`, frac(fn, fd), [["M1", `for ${fr(d - n, d)} left after the first part`], ["M1", `for ${fr(100 - p, 100)} × ${fr(d - n, d)}`], ["A1", `for ${fr(fn, fd)}`]], "Write the percentage as a fraction of what is left.")],
        w: [`After the first part: ~${fr(d - n, d)}~ is left`, `~${100 - p}%~ of that is left: ~${fr(100 - p, 100)} × ${fr(d - n, d)} = ${fr(fn, fd)}~`, `**${fr(fn, fd)}**`] };
    }),
    // Chain of fractions.
    () => tryQ(() => {
      const [a, b] = [pick([2, 3, 4, 5]), pick([3, 5, 7, 9])], [c, d] = [pick([1, 2, 3, 4]), pick([5, 7, 9, 11])];
      if (a >= b || c >= d || red(a, b)[1] !== b || red(c, d)[1] !== d) return null;
      const [n, m] = red(a * c, b * d), style = pick([0, 1]);
      const S = style ? ["The mass of a chair is", "of the mass of a table. The mass of the table is", "of the mass of a bed.", "Write the mass of the chair as a fraction of the mass of the bed."]
        : ["x is", "of y and y is", "of z.", "Write x as a fraction of z."];
      return { q: `${S[0]} ${fr(a, b)} ${S[1]} ${fr(c, d)} ${S[2]}`,
        parts: [part("", S[3], frac(n, m), [["M1", `for ${fr(a, b)} × ${fr(c, d)}`], ["A1", `for ${fr(n, m)}`]], "Multiply the fractions.")],
        w: [`~${fr(a, b)} × ${fr(c, d)} = ${fr(n, m)}~`, `**${fr(n, m)}**`] };
    }),
    // Rectangle with mixed-number sides.
    () => tryQ(() => {
      const L = rmix(6), Wd = rmix(3); if (!L || !Wd) return null;
      const l = imp(...L), w = imp(...Wd), [an, ad] = red(l[0] * w[0], l[1] * w[1]);
      if (ad === 1 || an < ad) return null;
      if (Math.random() < 0.5) return { q: `A rectangle is ~${mix(...L)}~ cm long and ~${mix(...Wd)}~ cm wide.`,
        parts: [part("", "Work out the area of the rectangle. Give your answer as a mixed number.", { ...frac(an, ad, { mixed: true }), unit: "cm²" }, [["M1", `for ${fr(...l)} × ${fr(...w)}`], ["A1", `for ${fr(an, ad, true)}`]], "Change to improper fractions, then multiply.")],
        w: [`~${fr(...l)} × ${fr(...w)} = ${fr(an, ad)} = ${fr(an, ad, true)}~`, `**${fr(an, ad, true)} cm²**`] };
      return { q: `The area of a rectangle is ~${fr(an, ad, true)}~ cm². The length of the rectangle is ~${mix(...L)}~ cm.`,
        parts: [part("", "Work out the width of the rectangle. Give your answer as a mixed number.", { ...frac(...w, { mixed: true }), unit: "cm" }, [["M1", `for ${fr(an, ad)} ÷ ${fr(...l)}`], ["A1", `for ${fr(...w, true)}`]], "Width = area ÷ length.")],
        w: [`~${fr(an, ad)} ÷ ${fr(...l)} = ${fr(an, ad)} × {${l[1]}/${l[0]}} = ${fr(...w, true)}~`, `**${fr(...w, true)} cm**`] };
    })
  ];

  window.IGPRAC.fractions = { cat: "number", name: "Fractions", blurb: "Mixed numbers, fractions of amounts and worded problems", grades: G };
})();
