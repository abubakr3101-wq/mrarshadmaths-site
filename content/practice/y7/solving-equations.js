// Self-marking practice: Year 7 Solving equations. One generator per Sparx learning point.
(() => {
  const { ri, pick, show, br } = window.PR;
  const V = () => pick(["x", "y", "a", "m", "n", "p"]);
  const sgn = k => (k < 0 ? "− " : "+ ") + Math.abs(k);
  const inv = "Do the opposite operation to both sides to get the letter on its own.";
  const r6 = v => Math.round(v * 1e6) / 1e6;
  const S = (q, line, ans, w, hint) => ({ q: q || "Solve the equation.", line, kind: "num", neg: ans < 0, ans, label: "Answer", hint: hint || inv, w: w.concat(`**${show(ans)}**`) });

  window.PRACTICE["y7-solving-equations-y7"] = {
    M707: [
      () => { const v = V(), x = ri(2, 30), a = ri(2, 15); return S(0, `${v} − ${a} = ${show(x - a)}`, x, [`Add ${a} to both sides: ~${v} = ${x - a} + ${a}~`]); },
      () => { const v = V(), x = ri(2, 30), a = ri(2, 15); return S(0, `${v} + ${a} = ${x + a}`, x, [`Subtract ${a} from both sides: ~${v} = ${x + a} − ${a}~`]); },
      () => { const v = V(), x = ri(2, 12), a = ri(2, 9); return S(0, `${a}${v} = ${a * x}`, x, [`Divide both sides by ${a}: ~${v} = ${a * x} ÷ ${a}~`]); },
      () => { const v = V(), x = ri(2, 12), a = ri(2, 9); return S(0, `{${v}/${a}} = ${x}`, a * x, [`Multiply both sides by ${a}: ~${v} = ${x} × ${a}~`]); },
      () => { const v = V(), x = ri(2, 30), b = ri(2, 15); return S(0, `${x + b} = ${v} + ${b}`, x, [`Subtract ${b} from both sides: ~${x + b} − ${b} = ${v}~`], "The letter can be on the right. Undo the + to get it on its own."); },
      () => { const v = V(), b = pick([2, 4, 5, 8, 10]), x = r6(ri(11, 99) / 10); if (Number.isInteger(x * b * 10) === false || Number.isInteger(x)) return window.PRACTICE["y7-solving-equations-y7"].M707[5]();
        const a = r6(b * x); return S(0, `${show(a)} = ${b}${v}`, x, [`Divide both sides by ${b}: ~${v} = ${show(a)} ÷ ${b}~`], `Divide both sides by ${b}. The answer can be a decimal.`); },
      () => { const v = V(), x = -ri(2, 12), t = Math.random() < 0.5;
        if (t) { const a = ri(2, 12); return S(0, `${a} + ${v} = ${show(a + x)}`, x, [`Subtract ${a} from both sides: ~${v} = ${show(a + x)} − ${a}~`]); }
        const a = ri(2, 6); return S(0, `{${v}/${a}} = ${show(x)}`, a * x, [`Multiply both sides by ${a}: ~${v} = ${show(x)} × ${a}~`]); }
    ],
    M634: [
      () => { const v = V(), x = ri(2, 12), a = ri(2, 9), b = ri(1, 15); return S(0, `${a}${v} − ${b} = ${show(a * x - b)}`, x, [`Add ${b} to both sides: ~${a}${v} = ${a * x}~`, `Divide by ${a}: ~${v} = ${x}~`]); },
      () => { const v = V(), x = ri(2, 12), a = ri(2, 9), b = ri(1, 15); return S(0, `${a}${v} + ${b} = ${a * x + b}`, x, [`Subtract ${b} from both sides: ~${a}${v} = ${a * x}~`, `Divide by ${a}: ~${v} = ${x}~`]); },
      () => { const v = V(), x = ri(2, 12), b = ri(2, 9), c = ri(1, 15); return S(0, `${b * x - c} = ${b}${v} − ${c}`, x, [`Add ${c} to both sides: ~${b * x} = ${b}${v}~`, `Divide by ${b}: ~${v} = ${x}~`]); },
      () => { const v = V(), c = pick([2, 4, 5]), x = r6(ri(11, 59) / 10), b = ri(1, 15); const cx = r6(c * x); if (!Number.isInteger(cx * 10) || Number.isInteger(x)) return window.PRACTICE["y7-solving-equations-y7"].M634[3]();
        return S(0, `${show(r6(b + cx))} = ${b} + ${c}${v}`, x, [`Subtract ${b} from both sides: ~${show(cx)} = ${c}${v}~`, `Divide by ${c}: ~${v} = ${show(x)}~`]); },
      () => { const v = V(), x = -ri(1, 9), a = ri(2, 6), b = ri(1, 12), rhs = a * x - b; return S(0, `${a}${v} − ${b} = ${show(rhs)}`, x, [`Add ${b} to both sides: ~${a}${v} = ${show(a * x)}~`, `Divide by ${a}: ~${v} = ${show(x)}~`], "Add first, then divide. The answer is negative."); },
      () => { const v = V(), x = ri(1, 9), b = ri(2, 6), a = b * x + ri(1, 20), c = a - b * x; return S(0, `${a} − ${b}${v} = ${c}`, x, [`Add ${b}${v} to both sides: ~${a} = ${c} + ${b}${v}~`, `Subtract ${c}: ~${a - c} = ${b}${v}~`, `Divide by ${b}: ~${v} = ${x}~`], `Add ${b}${v} to both sides so the letter term is positive.`); }
    ],
    M647: [
      () => { const v = V(), a = ri(2, 9), q = ri(2, 9), b = ri(1, 12); return S(0, `{${v}/${a}} + ${b} = ${q + b}`, a * q, [`Subtract ${b}: ~{${v}/${a}} = ${q}~`, `Multiply by ${a}: ~${v} = ${a * q}~`]); },
      () => { const v = V(), a = ri(2, 6), q = ri(1, 6), b = q + ri(1, 9), c = q - b; return S(0, `{${v}/${a}} − ${b} = ${show(c)}`, a * q, [`Add ${b}: ~{${v}/${a}} = ${q}~`, `Multiply by ${a}: ~${v} = ${a * q}~`]); },
      () => { const v = V(), b = ri(2, 9), q = ri(2, 12), c = ri(1, 9); return S(0, `${show(q - c)} = {${v}/${b}} − ${c}`, b * q, [`Add ${c}: ~${q} = {${v}/${b}}~`, `Multiply by ${b}: ~${v} = ${b * q}~`]); },
      () => { const v = V(), b = ri(2, 6), q = ri(1, 9), a = q + ri(2, 15), c = a - q; return S(0, `${a} − {${v}/${b}} = ${c}`, b * q, [`Add {${v}/${b}} and subtract ${c}: ~${a} − ${c} = {${v}/${b}}~`, `~${q} = {${v}/${b}}~`, `Multiply by ${b}: ~${v} = ${b * q}~`], `Get {${v}/${b}} on its own first.`); },
      () => { const v = V(), b = ri(2, 5), a = ri(2, 5), k = ri(1, 6), x = b * k, c = ri(1, 9), d = a * k + c; return S(0, `{${a}${v}/${b}} + ${c} = ${d}`, x, [`Subtract ${c}: ~{${a}${v}/${b}} = ${a * k}~`, `Multiply by ${b}: ~${a}${v} = ${a * k * b}~`, `Divide by ${a}: ~${v} = ${x}~`]); }
    ]
  };
})();
