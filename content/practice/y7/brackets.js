// Self-marking practice: Year 7 Expanding and factorising single brackets. One generator per Sparx learning point.
(() => {
  const { ri, pick, alg } = window.PR;
  const V = () => pick(["x", "y", "a", "m", "n", "p", "t"]);
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  const k = c => c === 1 ? "" : String(c);
  const ex = (q, terms, hint, w, extra = {}) => { const a = alg(terms); return { q: "Expand the brackets.", line: q, kind: "expr", ans: a, show: a, hint, w: [...w, `**${a}**`], ...extra }; };
  const simpQ = (q, terms, hint, w) => { const a = alg(terms); return { q: "Expand and simplify.", line: q, kind: "expr", ans: a, show: a, hint, w: [...w, `**${a}**`] }; };
  const fac = (expr, out, inside, hint, w) => { const a = `${out}(${inside})`, compact = a.replace(/\s/g, "");
    return { q: "Factorise fully.", line: expr, kind: "expr", factor: true, full: true, test: s => s.replace(/\s/g, "").replace(/[−–]/g, "-").replace(/\*/g, "") === compact.replace(/[−–]/g, "-") || s.replace(/\s/g, "").replace(/[−–]/g, "-").startsWith(out + "("), ans: a, show: a, hint, w: [...w, `**${a}**`] }; };
  const SB = "Multiply everything inside the bracket by the term outside.";

  window.PRACTICE["y7-single-brackets"] = {
    M637: [
      () => { const a = ri(3, 9), t = 10 * ri(1, 8), u = ri(1, 9), b = t + u;
        return { q: `Work out ~${a} × ${b}~ by writing ${b} as ~${t} + ${u}~.`, kind: "num", ans: a * b, hint: `~${a} × (${t} + ${u}) = ${a} × ${t} + ${a} × ${u}~`, w: [`~${a} × ${t} = ${a * t}~`, `~${a} × ${u} = ${a * u}~`, `~${a * t} + ${a * u} = ${a * b}~`, `**${a * b}**`] }; },
      () => { const a = ri(3, 12), b = ri(11, 38), c = 10 * Math.ceil(b / 10) - b || 10;
        return { q: `Work out ~${a} × ${b} + ${a} × ${c}~`, kind: "num", ans: a * (b + c), hint: `Both parts have × ${a}, so this is ~${a} × (${b} + ${c})~.`, w: [`~${a} × (${b} + ${c}) = ${a} × ${b + c}~`, `**${a * (b + c)}**`] }; },
      () => { const a = ri(3, 12), c = ri(2, 9), b = 10 * ri(1, 6) + c;
        return { q: `Work out ~${a} × ${b} − ${a} × ${c}~`, kind: "num", ans: a * (b - c), hint: `Both parts have × ${a}, so this is ~${a} × (${b} − ${c})~.`, w: [`~${a} × (${b} − ${c}) = ${a} × ${b - c}~`, `**${a * (b - c)}**`] }; },
      () => { const a = ri(3, 9), t = 10 * ri(2, 9), u = ri(1, 2), b = t - u;
        return { q: `Work out ~${a} × ${b}~ by writing ${b} as ~${t} − ${u}~.`, kind: "num", ans: a * b, hint: `~${a} × (${t} − ${u}) = ${a} × ${t} − ${a} × ${u}~`, w: [`~${a} × ${t} = ${a * t}~`, `~${a} × ${u} = ${a * u}~`, `~${a * t} − ${a * u} = ${a * b}~`, `**${a * b}**`] }; }
    ],
    M237: [
      () => { const v = V(), a = ri(2, 9), b = ri(1, 9); return ex(`${a}(${v} + ${b})`, [[a, v], [a * b, ""]], SB, [`~${a} × ${v} = ${a}${v}~ and ~${a} × ${b} = ${a * b}~`]); },
      () => { const v = V(), a = ri(2, 9), b = ri(1, 9); return ex(`${a}(${v} − ${b})`, [[a, v], [-a * b, ""]], SB, [`~${a} × ${v} = ${a}${v}~ and ~${a} × ${b} = ${a * b}~`]); },
      () => { const v = V(), a = ri(2, 9), b = ri(2, 6), c = ri(1, 9); return ex(`${a}(${b}${v} + ${c})`, [[a * b, v], [a * c, ""]], SB, [`~${a} × ${b}${v} = ${a * b}${v}~ and ~${a} × ${c} = ${a * c}~`]); },
      () => { const v = V(), a = ri(2, 9), b = ri(2, 6), c = ri(1, 9); return ex(`${a}(${b}${v} − ${c})`, [[a * b, v], [-a * c, ""]], SB, [`~${a} × ${b}${v} = ${a * b}${v}~ and ~${a} × ${c} = ${a * c}~`]); },
      () => { const v = V(), a = ri(2, 9), b = ri(1, 9), c = ri(2, 6); return ex(`${a}(${b} − ${c}${v})`, [[a * b, ""], [-a * c, v]], SB, [`~${a} × ${b} = ${a * b}~ and ~${a} × ${c}${v} = ${a * c}${v}~`]); },
      () => { const v = V(), a = ri(1, 9); return ex(`${v}(${v} + ${a})`, [[1, v + "²"], [a, v]], SB, [`~${v} × ${v} = ${v}²~ and ~${v} × ${a} = ${a}${v}~`]); },
      () => { const v = V(), a = ri(2, 6), c = ri(1, 9), m = pick([1, -1]); return ex(`${a}${v}(${v} ${m > 0 ? "+" : "−"} ${c})`, [[a, v + "²"], [m * a * c, v]], SB, [`~${a}${v} × ${v} = ${a}${v}²~ and ~${a}${v} × ${c} = ${a * c}${v}~`]); },
      () => { const [x, y] = pick([["x", "y"], ["a", "b"], ["m", "n"], ["p", "q"]]), a = ri(2, 7), b = ri(1, 5), c = ri(1, 5), m = pick([1, -1]); return ex(`${a}(${k(b)}${x} ${m > 0 ? "+" : "−"} ${k(c)}${y})`, [[a * b, x], [m * a * c, y]], SB, [`~${a} × ${k(b)}${x} = ${a * b}${x}~ and ~${a} × ${k(c)}${y} = ${a * c}${y}~`]); }
    ],
    M792: [
      () => { const v = V(), a = ri(2, 8), b = ri(1, 9), c = ri(1, 15); return simpQ(`${a}(${v} + ${b}) + ${c}`, [[a, v], [a * b + c, ""]], "Expand the bracket first, then collect the number terms.", [`~${a}${v} + ${a * b} + ${c}~`]); },
      () => { const v = V(), a = ri(2, 8), b = ri(1, 9), c = ri(1, 9); return simpQ(`${a}(${v} + ${b}) + ${c}${v}`, [[a + c, v], [a * b, ""]], "Expand the bracket first, then collect the terms in " + v + ".", [`~${a}${v} + ${a * b} + ${c}${v}~`]); },
      () => { const v = V(), a = ri(2, 6), b = ri(1, 9), c = ri(2, 6), d = ri(1, 9); return simpQ(`${a}(${v} + ${b}) + ${c}(${v} + ${d})`, [[a + c, v], [a * b + c * d, ""]], "Expand both brackets, then collect like terms.", [`~${a}${v} + ${a * b} + ${c}${v} + ${c * d}~`]); },
      () => { const v = V(), a = ri(2, 6), b = ri(1, 9), c = ri(2, 6), d = ri(1, 9); return simpQ(`${a}(${v} − ${b}) + ${c}(${v} + ${d})`, [[a + c, v], [c * d - a * b, ""]], "Expand both brackets. Watch the negative sign.", [`~${a}${v} − ${a * b} + ${c}${v} + ${c * d}~`]); },
      () => { const v = V(), c = ri(2, 4), a = ri(c + 1, 8), b = ri(1, 9), d = ri(1, 9); return simpQ(`${a}(${v} + ${b}) − ${c}(${v} + ${d})`, [[a - c, v], [a * b - c * d, ""]], `The − in front of ${c} multiplies everything in the second bracket.`, [`~${a}${v} + ${a * b} − ${c}${v} − ${c * d}~`]); },
      () => { const v = V(), a = ri(1, 9), b = ri(1, 9), p = ri(1, 3); return simpQ(`${k(p)}${v}(${v} + ${a}) + ${v}(${v} + ${b})`, [[p + 1, v + "²"], [p * a + b, v]], "Expand both brackets, then collect the squared terms and the other terms.", [`~${k(p)}${v}² + ${p * a}${v} + ${v}² + ${b}${v}~`]); }
    ],
    M100: [
      () => { const v = V(), a = ri(2, 9), n = ri(2, 9), inner = `${v} + ${n}`; return fac(`${a}${v} + ${a * n}`, String(a), inner, `${a} goes into both terms.`, [`~${a}${v} = ${a} × ${v}~ and ~${a * n} = ${a} × ${n}~`]); },
      () => { const v = V(), b = ri(2, 9), m = ri(2, 9); return fac(`${b * m}${v} + ${b}`, String(b), `${m}${v} + 1`, `${b} goes into both terms. What's left of ${b} after you take out ${b}?`, [`~${b * m}${v} = ${b} × ${m}${v}~ and ~${b} = ${b} × 1~`]); },
      () => { let h, p, q; do { h = pick([2, 3, 5]); p = ri(2, 7); q = ri(2, 9); } while (gcd(p, q) > 1 || p === q); const v = V(); return fac(`${h * p}${v} + ${h * q}`, String(h), `${p}${v} + ${q}`, "Find the highest common factor of the two numbers.", [`HCF of ${h * p} and ${h * q} is ${h}`]); },
      () => { let h, p, q; do { h = pick([4, 6, 8, 9, 10, 12]); p = ri(2, 7); q = ri(1, 9); } while (gcd(p, q) > 1 || p === q); const v = V(), sg = pick([1, -1]); return fac(`${h * p}${v} ${sg > 0 ? "+" : "−"} ${h * q}`, String(h), `${p}${v} ${sg > 0 ? "+" : "−"} ${q}`, "Use the highest common factor, so nothing else can come out of the bracket.", [`HCF of ${h * p} and ${h * q} is ${h}`]); },
      () => { const v = V(), b = ri(1, 9), sg = pick([1, -1]); return fac(`${v}² ${sg > 0 ? "+" : "−"} ${k(b)}${v}`, v, `${v} ${sg > 0 ? "+" : "−"} ${b}`, `${v} goes into both terms.`, [`~${v}² = ${v} × ${v}~ and ~${k(b)}${v} = ${v} × ${b}~`]); },
      () => { let h, p, q; do { h = ri(2, 6); p = ri(1, 5); q = ri(1, 7); } while (gcd(p, q) > 1); const v = V(); return fac(`${h * p}${v}² + ${h * q}${v}`, `${h}${v}`, `${k(p)}${v} + ${q}`, `Take out the HCF of the numbers and a ${v}.`, [`HCF is ${h}${v}`]); }
    ]
  };
})();
