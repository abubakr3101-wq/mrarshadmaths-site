// Self-marking practice: Year 8 Significant figures and estimating. One generator per Sparx learning point.
(() => {
  const { ri, pick, show, fromInt, roundInt } = window.PR;
  const SF = n => `${n} significant figure${n > 1 ? "s" : ""}`;
  // Round N × 10^-dp to s significant figures. Returns { v, txt, dp } with significant trailing zeros kept in txt.
  function sf(N, dp, s) {
    const k = String(Math.abs(N)).length; let to = dp - (k - s);
    let R = roundInt(N, dp, to);
    if (to > 0 && String(Math.abs(R)).length > s) { R = Math.round(R / 10); to -= 1; }
    const txt = to >= 0 ? fromInt(R, to) : show(R);
    return { v: to >= 0 ? R / 10 ** to : R, txt, dp: Math.max(0, to) };
  }
  // A num answer for a rounded value: trailing zeros required only when they are significant.
  const A = (r, s) => ({ kind: "num", ans: r.v, show: r.txt, ...(r.dp > 0 && /0$/.test(r.txt) ? { dp: r.dp, dpMsg: `Nearly! To ${SF(s)} you need to write ${s} figures, including any zeros at the end.` } : {}) });
  const firstSig = "The first significant figure is the first digit that is not zero.";
  const again = (k, i) => window.PRACTICE["y8-significant-figures"][k][i]();
  const W = (txt, r, s, extra = []) => [`${txt} to ${SF(s)}:`, ...extra, `**${r.txt}**`];

  window.PRACTICE["y8-significant-figures"] = {
    M994: [
      () => { const N = ri(11, 9899) * pick([1, 10]); const r = sf(N, 0, 1); return { q: `Round ${show(N)} to 1 significant figure.`, ...A(r, 1), hint: "Keep only the first digit, then fill the place values with zeros.", w: W(show(N), r, 1, [`Look at the second digit to decide whether to round up.`]) }; },
      () => { const N = ri(101, 99899); const r = sf(N, 0, 2); return { q: `Round ${show(N)} to 2 significant figures.`, ...A(r, 2), hint: "Keep the first two digits. Look at the third digit to decide.", w: W(show(N), r, 2, ["Fill the rest of the place values with zeros."]) }; },
      () => { const N = ri(10100, 998999), [what, u] = pick([["people watched a football match", ""], ["people live in a town", ""], ["visitors went to a museum last year", ""]]); const r = sf(N, 0, 3); return { q: `${show(N)} ${what}. Round this number to 3 significant figures.`, ...A(r, 3), hint: "Keep the first three digits. Look at the fourth digit to decide.", w: W(show(N), r, 3) }; },
      () => { const N = ri(10001, 99999), s = pick([1, 2, 3]); const r = sf(N, 0, s); return { q: `Round ${show(N)} to ${SF(s)}.`, ...A(r, s), hint: `Count ${s} digit${s > 1 ? "s" : ""} from the left, then look at the next digit.`, w: W(show(N), r, s) }; },
      () => { const a = ri(1, 9), b = ri(1, 9), N = Number(`${a}0${b}${ri(0, 9)}${ri(0, 9)}`); const r = sf(N, 0, 3); return { q: `Round ${show(N)} to 3 significant figures.`, ...A(r, 3), hint: "Zeros between other digits are significant, so count them.", w: W(show(N), r, 3, ["The 0 in the middle counts as a significant figure."]) }; },
      () => { const s = pick([1, 2, 3]), lead = s === 1 ? "9" : s === 2 ? pick(["19", "29", "39", "49", "99"]) : pick(["199", "299", "399", "999", "459"]), N = Number(lead + ri(5, 9) + ri(0, 9) + ri(0, 9)); const r = sf(N, 0, s); return { q: `Round ${show(N)} to ${SF(s)}.`, ...A(r, s), hint: "When a 9 rounds up, it carries into the next place value.", w: W(show(N), r, s, ["Rounding up makes the 9 carry over."]) }; }
    ],
    M131: [
      () => { const N = ri(101, 999), dp = pick([1, 2]); const r = sf(N, dp, 1); if (r.v === 0) return again("M131", 0); return { q: `Round ${fromInt(N, dp)} to 1 significant figure.`, ...A(r, 1), hint: "Look at the second significant figure to decide whether to round up.", w: W(fromInt(N, dp), r, 1) }; },
      () => { const N = ri(1001, 9999), dp = pick([2, 3]); const r = sf(N, dp, 2); return { q: `Round ${fromInt(N, dp)} to 2 significant figures.`, ...A(r, 2), hint: "Keep two significant figures. Look at the third to decide.", w: W(fromInt(N, dp), r, 2) }; },
      () => { const N = ri(10001, 99999), dp = pick([2, 3]), s = pick([2, 3]); const r = sf(N, dp, s); return { q: `Round ${fromInt(N, dp)} to ${SF(s)}.`, ...A(r, s), hint: "Count significant figures from the first digit, including digits before the decimal point.", w: W(fromInt(N, dp), r, s) }; },
      () => { const N = ri(101, 9999), dp = String(N).length + pick([1, 2]), s = pick([1, 2]); const r = sf(N, dp, s); return { q: `Round ${fromInt(N, dp)} to ${SF(s)}.`, ...A(r, s), hint: firstSig, w: W(fromInt(N, dp), r, s, ["The zeros at the start are not significant."]) }; },
      () => { const a = ri(1, 9), N = Number(`${a}0${ri(0, 9)}${ri(1, 9)}`), dp = pick([2, 3, 5]); const r = sf(N, dp, 2 + pick([0, 1])); return { q: `Round ${fromInt(N, dp)} to ${SF(r.txt.replace(/[^0-9]/g, "").replace(/^0+/, "").length)}.`, ...A(r, r.txt.replace(/[^0-9]/g, "").replace(/^0+/, "").length), hint: "A zero after the first significant figure is significant, so count it.", w: [`${fromInt(N, dp)}: the 0 after the ${a} is significant.`, `**${r.txt}**`] }; },
      () => { const s = pick([1, 2]), lead = s === 1 ? "9" : pick(["19", "39", "69", "99"]), N = Number(lead + ri(5, 9) + ri(1, 9)), dp = pick([2, 3, lead.length + 2]); const r = sf(N, dp, s); return { q: `Round ${fromInt(N, dp)} to ${SF(s)}.`, ...A(r, s), hint: "When a 9 rounds up, it carries into the next place value.", w: W(fromInt(N, dp), r, s, ["Rounding up makes the 9 carry over."]) }; }
    ],
    M878: [
      () => { const a = ri(101, 999), b = ri(101, 999), A1 = sf(a, 0, 1).v, B1 = sf(b, 0, 1).v; return { q: `Estimate ${a} + ${b} by rounding each number to 1 significant figure.`, kind: "num", ans: A1 + B1, hint: "Round each number to 1 significant figure first.", w: [`~${a} ≈ ${A1}~, ~${b} ≈ ${B1}~`, `~${A1} + ${B1} = ${A1 + B1}~`, `**${A1 + B1}**`] }; },
      () => { const a = ri(11, 99), b = ri(11, 99), A1 = sf(a, 0, 1).v, B1 = sf(b, 0, 1).v; return { q: `Estimate ${a} × ${b} by rounding each number to 1 significant figure.`, kind: "num", ans: A1 * B1, hint: "Round each number to 1 significant figure first.", w: [`~${a} ≈ ${A1}~, ~${b} ≈ ${B1}~`, `~${A1} × ${B1} = ${show(A1 * B1)}~`, `**${show(A1 * B1)}**`] }; },
      () => { const a = ri(101, 999), b = ri(11, 99), A1 = sf(a, 0, 1).v, B1 = sf(b, 0, 1).v; return { q: `Estimate ${a} × ${b} by rounding each number to 1 significant figure.`, kind: "num", ans: A1 * B1, hint: "Round each number to 1 significant figure first.", w: [`~${a} ≈ ${A1}~, ~${b} ≈ ${B1}~`, `~${A1} × ${B1} = ${show(A1 * B1)}~`, `**${show(A1 * B1)}**`] }; },
      () => { const B1 = pick([2, 3, 4, 5, 20, 30, 40, 50]), q = pick([2, 3, 4, 5, 10, 20, 30]), A1 = B1 * q; if (String(A1).replace(/0+$/, "").length > 1) return again("M878", 3); const a = A1 + Math.round((Math.random() - 0.5) * A1 / 5), b = B1 + (B1 >= 20 ? ri(-4, 4) : 0); if (sf(a, 0, 1).v !== A1 || sf(b, 0, 1).v !== B1 || a === A1) return again("M878", 3); return { q: `Estimate ${show(a)} ÷ ${b} by rounding each number to 1 significant figure.`, kind: "num", ans: q, hint: "Round each number to 1 significant figure first.", w: [`~${show(a)} ≈ ${show(A1)}~, ~${b} ≈ ${B1}~`, `~${show(A1)} ÷ ${B1} = ${q}~`, `**${q}**`] }; },
      () => { const a = ri(201, 999), b = ri(11, 99), dp = 1, A1 = sf(a, dp, 1).v, B1 = sf(b, dp, 1).v; if (A1 <= B1) return again("M878", 4); return { q: `Estimate ${fromInt(a, dp)} − ${fromInt(b, dp)} by rounding each number to 1 significant figure.`, kind: "num", neg: true, ans: Math.round((A1 - B1) * 10) / 10, hint: "Round each number to 1 significant figure first.", w: [`~${fromInt(a, dp)} ≈ ${show(A1)}~, ~${fromInt(b, dp)} ≈ ${show(B1)}~`, `~${show(A1)} − ${show(B1)} = ${show(A1 - B1)}~`, `**${show(A1 - B1)}**`] }; },
      () => { const a = ri(101, 999), b = ri(11, 99), A1 = sf(a, 1, 1).v, B1 = sf(b, 2, 1).v, p = Math.round(A1 * B1 * 1000) / 1000; return { q: `Estimate ${fromInt(a, 1)} × ${fromInt(b, 2)} by rounding each number to 1 significant figure.`, kind: "num", ans: p, hint: "Round each number to 1 significant figure first.", w: [`~${fromInt(a, 1)} ≈ ${show(A1)}~, ~${fromInt(b, 2)} ≈ ${show(B1)}~`, `~${show(A1)} × ${show(B1)} = ${show(p)}~`, `**${show(p)}**`] }; },
      () => { const [A1, B1] = pick([[60, 0.2], [80, 0.4], [9, 0.3], [40, 0.5], [6, 0.2], [200, 0.5], [30, 0.6]]), q = Math.round(A1 / B1), a = Math.round(A1 * 10 + ri(-3, 3) * (A1 >= 10 ? 10 : 1)) / 10, b = Math.round(B1 * 100 + ri(-4, 4)) / 100; if (sf(Math.round(a * 10), 1, 1).v !== A1 || sf(Math.round(b * 100), 2, 1).v !== B1 || a === A1 || b === B1) return again("M878", 6); return { q: `Estimate ${show(a)} ÷ ${show(b)} by rounding each number to 1 significant figure.`, kind: "num", ans: q, hint: "Round each number to 1 significant figure. Dividing by a number less than 1 makes the answer bigger.", w: [`~${show(a)} ≈ ${show(A1)}~, ~${show(b)} ≈ ${show(B1)}~`, `~${show(A1)} ÷ ${show(B1)} = ${q}~`, `**${q}**`] }; },
      () => { const n = ri(11, 49), p = ri(101, 999), it = pick(["T-shirts", "tickets", "books", "plants"]), N1 = sf(n, 0, 1).v, P1 = sf(p, 2, 1).v; return { q: `A school buys ${n} ${it} at £${fromInt(p, 2)} each. Estimate the total cost by rounding each number to 1 significant figure.`, kind: "num", pre: "£", ans: N1 * P1, hint: "Round the number of items and the price to 1 significant figure, then multiply.", w: [`~${n} ≈ ${N1}~, ~£${fromInt(p, 2)} ≈ £${show(P1)}~`, `~${N1} × ${show(P1)} = ${show(N1 * P1)}~`, `**£${show(N1 * P1)}**`] }; }
    ]
  };
})();
