// Self-marking practice: shared helpers (window.PR).
// Each lesson file adds PRACTICE["y7-number-sense"] = { M763: [gen, gen, ...], ... }.
// One generator per Sparx learning point. Calling it returns a fresh random question:
//   { q, svg, kind, ans, w: [worked lines], wsvg }
//   kind "num":   type a number. ans = number. dp = exact decimal places needed (rounding questions).
//                 neg: true lets phones show a full keyboard so students can type a minus sign.
//   kind "multi": several typed parts. parts = [{ label, ans, dp }].
//   kind "pick":  tap the right option(s). opts = [text], ans = [text] (pickN = how many to choose).
//   kind "order": tap the numbers in order. opts = [text], ans = [text in the right order].
//   line: a line of maths shown big under the question, e.g. "937 = 900 + □ + 7".
window.PRACTICE = window.PRACTICE || {};
window.PR = (() => {
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[ri(0, a.length - 1)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = ri(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // n different values from make() (tries again on a repeat).
  const distinct = (n, make) => { const out = []; let guard = 0; while (out.length < n && guard++ < 500) { const v = make(); if (!out.includes(v)) out.push(v); } return out; };

  // Integer part with a space every three digits from 10 000 up (UK style: 2998, 29 988, 1 002 042).
  const group = s => s.length > 4 ? s.replace(/\B(?=(\d{3})+(?!\d))/g, " ") : s;
  // An exact decimal from an integer count of 10^-dp, e.g. fromInt(93462, 3) = "93.462", fromInt(280, 1) = "28.0".
  function fromInt(N, dp = 0) {
    const neg = N < 0, s = String(Math.abs(N)).padStart(dp + 1, "0");
    const a = dp ? s.slice(0, -dp) : s, b = dp ? s.slice(-dp) : "";
    return (neg ? "−" : "") + group(a) + (dp ? "." + b : "");
  }
  // A number for display: minus sign, spaces in big numbers, no float noise.
  function show(v, dp) {
    if (dp == null) { const s = String(Math.round(Math.abs(v) * 1e6) / 1e6); dp = (s.split(".")[1] || "").length; }
    return fromInt(Math.round(v * 10 ** dp), dp);
  }
  // Round a whole number of 10^-dp units to `to` decimal places (or to the nearest 10/100/1000 with to = -1/-2/-3), halves up.
  function roundInt(N, dp, to) { const f = 10 ** (dp - to); return Math.floor((N + f / 2) / f) * (to < 0 ? 10 ** -to : 1); }

  // Numbers in words, British style: "one million, two thousand and forty-two".
  const ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
  const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
  const under100 = n => n < 20 ? ONES[n] : TENS[Math.floor(n / 10)] + (n % 10 ? "-" + ONES[n % 10] : "");
  const under1000 = n => { const h = Math.floor(n / 100), r = n % 100; return h ? ONES[h] + " hundred" + (r ? " and " + under100(r) : "") : under100(r); };
  function words(n) {
    if (n === 0) return "zero";
    const m = Math.floor(n / 1e6), th = Math.floor(n / 1000) % 1000, r = n % 1000, out = [];
    if (m) out.push(under1000(m) + " million");
    if (th) out.push(under1000(th) + " thousand");
    if (r) out.push((out.length && r < 100 ? "and " : "") + under1000(r));
    return out.map((p, i) => i && !p.startsWith("and") ? ", " + p : (i ? " " + p : p)).join("");
  }

  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  const money = v => "£" + (Math.round(v * 100) / 100).toFixed(2);
  // A fraction for fmt(): {3/4}. Whole numbers stay plain. mixed: true writes 1{2/3}.
  function fr(n, d, mixed) {
    if (d < 0) { n = -n; d = -d; }
    const g = gcd(n, d) || 1; n /= g; d /= g;
    if (d === 1) return show(n);
    const sg = n < 0 ? "−" : ""; n = Math.abs(n);
    if (mixed && n > d) return `${sg}${Math.floor(n / d)}{${n % d}/${d}}`;
    return `${sg}{${n}/${d}}`;
  }
  // Algebra in nice print: alg([[3, "x"], [-1, "y"], [4, ""]]) = "3x − y + 4". Zero terms are dropped.
  function alg(terms) {
    let out = "";
    terms.filter(([c]) => c !== 0).forEach(([c, v], i) => {
      const a = Math.abs(c), body = v ? (a === 1 ? "" : show(a)) + v : show(a);
      out += i === 0 ? (c < 0 ? "−" : "") + body : (c < 0 ? " − " : " + ") + body;
    });
    return out || "0";
  }
  // A number with brackets if negative, for substitution working: (−3).
  const br = v => v < 0 ? `(${show(v)})` : show(v);
  const sgnShow = v => (v < 0 ? "− " : "+ ") + show(Math.abs(v));

  return { ri, pick, shuffle, distinct, group, fromInt, show, roundInt, words, ONES, gcd, money, fr, alg, br, sgnShow };
})();
