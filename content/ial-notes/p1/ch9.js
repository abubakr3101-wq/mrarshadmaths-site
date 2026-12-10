// IAL Pure 1, Chapter 9: Integration. Mr Arshad's own notes and examples, in the order of the Pure 1 book.
(() => {
const { chapter, sketch } = window.IALD;

// A family of curves y = x² + c: same gradient function 2x.
const family = sketch({ x: [-3, 4.4], y: [-3, 8], W: 330, H: 240,
  curves: [{ f: x => x * x + 3, a: -2.2, b: 2.2, lab: [2.25, 7.5, "y = x² + 3"] }, { f: x => x * x, a: -2.7, b: 2.7, lab: [2.55, 5.6, "y = x²"] }, { f: x => x * x - 2, a: -3, b: 3, lab: [2.0, 0.6, "y = x² − 2"] }] },
  "Three curves y = x² + 3, y = x² and y = x² − 2. They are translations of each other and all have gradient function 2x.");

chapter("p1", { n: 9, title: "Integration", secs: [
{ id: "9.1", title: "Integrating xⁿ", keys: "integrate power rule constant of integration reverse of differentiation", tries: [
  { q: "~{dy/dx} = x⁷~. Find ~y~.", kind: "fx", c: true, ans: "x^8/8", show: "y = {1/8}x⁸ + c", hint: "Add 1 to the power, divide by the new power, and add ~c~.", w: ["**y = {x⁸/8} + c**"] },
  { q: "~{dy/dx} = 5x^{3/2}~. Find ~y~.", kind: "fx", c: true, ans: "2x^(5/2)", show: "y = 2x^{5/2} + c", hint: "New power ~{5/2}~. Dividing by ~{5/2}~ is multiplying by ~{2/5}~.", w: ["~y = 5 × {2/5}x^{5/2} + c~", "**y = 2x^{5/2} + c**"] },
  { q: "~{dy/dx} = 6x⁻³~. Find ~y~.", kind: "fx", c: true, ans: "-3x^(-2)", show: "y = −3x⁻² + c", hint: "New power ~−2~. Divide by ~−2~.", w: ["~y = 6 × {x⁻²/−2} + c~", "**y = −3x⁻² + c**"] }
], notes: [
  { p: "**Integration** is the reverse of differentiation. If you know ~{dy/dx}~, integrating gets you back to ~y~." },
  { p: "~y = x² + 3~, ~y = x²~ and ~y = x² − 2~ all have ~{dy/dx} = 2x~, because a constant differentiates to 0. So when you integrate you add a **constant of integration**, ~c~." },
  { svg: family },
  { key: "If ~{dy/dx} = xⁿ~, then ~y = {1/n + 1}x^{n + 1} + c~, for ~n ≠ −1~" },
  { p: "Add one to the power, then divide by the new power. Don't forget ~+ c~." },
  { ex: { q: "~{dy/dx} = x⁵~. Find ~y~.", w: ["~y = {x⁶/6} + c~", "**y = {1/6}x⁶ + c**"] } },
  { ex: { q: "~{dy/dx} = 6x^{1/2}~. Find ~y~.", w: ["Add one to the power: ~{1/2} + 1 = {3/2}~", "~y = 6 × x^{3/2} ÷ {3/2} + c~", "**y = 4x^{3/2} + c**"] } },
  { ex: { q: "~{dy/dx} = 3x⁻⁴~. Find ~y~.", w: ["~y = 3 × {x⁻³/−3} + c~", "**y = −x⁻³ + c**, which is ~−{1/x³} + c~"] } },
  { tip: "Dividing by a fraction means multiplying by its reciprocal: dividing by ~{3/2}~ is multiplying by ~{2/3}~." }
] },

{ id: "9.2", title: "Indefinite integrals", keys: "indefinite integral integral sign dx polynomial", tries: [
  { q: "Find ~∫ (6x² − 4x + 3) dx~", kind: "fx", c: true, ans: "2x^3 - 2x^2 + 3x", show: "2x³ − 2x² + 3x + c", hint: "Integrate term by term. ~∫ 3 dx = 3x~.", w: ["~{6x³/3} − {4x²/2} + 3x + c~", "= **2x³ − 2x² + 3x + c**"] },
  { q: "Find ~∫ (x − 1)(x + 4) dx~", kind: "fx", c: true, ans: "x^3/3 + 3x^2/2 - 4x", show: "{1/3}x³ + {3/2}x² − 4x + c", hint: "Multiply out first: ~x² + 3x − 4~.", w: ["~∫ (x² + 3x − 4) dx~", "= **{1/3}x³ + {3/2}x² − 4x + c**"] },
  { q: "Find ~∫ {2 + x²/√x} dx~", kind: "fx", c: true, ans: "4x^(1/2) + (2/5)x^(5/2)", show: "4√x + {2/5}x^{5/2} + c", hint: "~{2/x^{1/2}} + {x²/x^{1/2}} = 2x^{−1/2} + x^{3/2}~", w: ["~∫ (2x^{−1/2} + x^{3/2}) dx~", "~= 2 × 2x^{1/2} + {2/5}x^{5/2} + c~", "= **4√x + {2/5}x^{5/2} + c**"] }
], notes: [
  { p: "The symbol ~∫ … dx~ means \"integrate with respect to ~x~\"." },
  { key: ["~∫ xⁿ dx = {xⁿ⁺¹/n + 1} + c~, ~n ≠ −1~", "~∫ (f(x) + g(x)) dx = ∫ f(x) dx + ∫ g(x) dx~"] },
  { p: "This is called an **indefinite integral** because it has a ~+ c~: there are many possible answers." },
  { ex: { q: "Find ~∫ (4x³ − 6x + 5) dx~", w: ["Integrate term by term.", "~{4x⁴/4} − {6x²/2} + 5x + c~", "**= x⁴ − 3x² + 5x + c**"] } },
  { h: "Rewrite first" },
  { p: "As with differentiating, multiply out brackets and turn roots and fractions into powers of ~x~ before you integrate." },
  { ex: { q: "Find ~∫ (x + 2)(x − 3) dx~", w: ["~∫ (x² − x − 6) dx~", "**= {1/3}x³ − {1/2}x² − 6x + c**"] } },
  { ex: { q: "Find ~∫ {3 + x/√x} dx~", w: ["~{3/x^{1/2}} + {x/x^{1/2}} = 3x^{−1/2} + x^{1/2}~", "~∫ (3x^{−1/2} + x^{1/2}) dx = 3 × 2x^{1/2} + {2/3}x^{3/2} + c~", "**= 6√x + {2/3}x^{3/2} + c**"] } },
  { p: "The ~dx~ tells you which letter is the variable. Any other letter is a constant: ~∫ (3t² + 2) dt = t³ + 2t + c~." },
  { tip: "You cannot integrate a product or a fraction term by term. Multiply out or split it up first." }
] },

{ id: "9.3", title: "Finding functions", keys: "find constant of integration point on curve f(x) from f'(x)", tries: [
  { q: "~{dy/dx} = 3x² + 2~, and the curve passes through ~(1, 6)~. Find ~y~ in terms of ~x~.", kind: "fx", ans: "x^3 + 2x + 3", show: "y = x³ + 2x + 3", hint: "~y = x³ + 2x + c~. Put in ~x = 1~, ~y = 6~ to find ~c~.", w: ["~6 = 1 + 2 + c~, so ~c = 3~", "**y = x³ + 2x + 3**"] },
  { q: "~f′(x) = 4x − {12/x²}~ for ~x > 0~, and ~f(2) = 10~. Find ~f(x)~.", kind: "fx", ans: "2x^2 + 12/x - 4", show: "f(x) = 2x² + {12/x} − 4", hint: "~f′(x) = 4x − 12x⁻²~, so ~f(x) = 2x² + 12x⁻¹ + c~.", w: ["~f(2) = 8 + 6 + c = 10~, so ~c = −4~", "**f(x) = 2x² + {12/x} − 4**"] },
  { q: "A ball is thrown up from a platform. Its height is ~h~ metres after ~t~ seconds, where ~{dh/dt} = 20 − 10t~. When ~t = 0~, ~h = 15~. Find ~h~ in terms of ~t~.", kind: "fx", v: "t", ans: "15 + 20t - 5t^2", show: "h = 15 + 20t − 5t²", hint: "~h = 20t − 5t² + c~. When ~t = 0~, ~h = 15~.", w: ["~c = 15~", "**h = 15 + 20t − 5t²**"] }
], notes: [
  { p: "If you know the gradient function **and** one point on the curve, you can find the value of ~c~." },
  { steps: ["Integrate to get ~y~ (or ~f(x)~) with ~+ c~.", "Substitute the coordinates of the point you are given.", "Solve to find ~c~.", "Write out the full equation."] },
  { ex: { q: "~{dy/dx} = 6x² − 4x~, and the curve passes through ~(2, 9)~. Find ~y~ in terms of ~x~.", w: ["~y = 2x³ − 2x² + c~", "~9 = 2(8) − 2(4) + c~", "~9 = 8 + c~, so ~c = 1~", "**y = 2x³ − 2x² + 1**"] } },
  { ex: { q: "~f′(x) = {8/x²} + 3~ for ~x > 0~, and ~f(4) = 15~. Find ~f(x)~.", w: ["~f′(x) = 8x⁻² + 3~", "~f(x) = −8x⁻¹ + 3x + c~", "~f(4) = −2 + 12 + c = 15~, so ~c = 5~", "**f(x) = −{8/x} + 3x + 5**"] } },
  { h: "In context" },
  { ex: { q: "A stone is thrown from the top of a cliff. Its height above the sea after ~t~ seconds is ~h~ metres, where ~{dh/dt} = 12 − 10t~. When ~t = 0~, ~h = 40~. Find ~h~ in terms of ~t~.", w: ["~h = 12t − 5t² + c~", "~t = 0~, ~h = 40~: ~c = 40~", "**h = 40 + 12t − 5t²**"] } },
  { tip: "Read the question carefully: the point you are given goes into the **integrated** equation, not into the gradient function." }
] }
] });
})();
