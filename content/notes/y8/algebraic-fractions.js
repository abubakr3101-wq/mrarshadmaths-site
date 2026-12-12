// Year 8 Summer: Algebraic fractions. Style guide: docs/worksheet-style.md
// Built to match the Sparx learning points for each code, in order.
window.NOTES = window.NOTES || {};
(() => {
const NOTES = window.NOTES;

// ---------- M754 Simplifying algebraic fractions by factorising ----------
NOTES.M754 = {
  notes: [
    { h: "Simplifying algebraic fractions" },
    { p: "You can only cancel **factors**: things that multiply the whole top and the whole bottom. Factorise first, then cancel." },
    { h: "Cancelling factors outside brackets" },
    { ex: { q: "Fully simplify ~{3(n + 2)/9p}~.", w: ["3 is a factor of the top and of 9", "~{3(n + 2)/9p} = **{n + 2/3p}**~"] } },
    { ex: { q: "Fully simplify ~{7t(2h + 5)/21t}~.", w: ["Cancel 7 and the t", "**~{2h + 5/3}~**"] } },
    { h: "Factorise the numerator, cancel a number" },
    { ex: { q: "Fully simplify ~{6x + 9/15}~.", w: ["~6x + 9 = 3(2x + 3)~", "~{3(2x + 3)/15}~: cancel 3", "**~{2x + 3/5}~**"] } },
    { h: "Factorise the denominator, cancel a letter" },
    { ex: { q: "Fully simplify ~{5x/10x + 3xy}~.", w: ["~10x + 3xy = x(10 + 3y)~", "~{5x/x(10 + 3y)}~: cancel x", "**~{5/10 + 3y}~**"] } },
    { h: "Cancelling a number and a letter" },
    { ex: { q: "Fully simplify ~{10fh + 15f/20f}~.", w: ["~10fh + 15f = 5f(2h + 3)~", "~{5f(2h + 3)/20f}~: cancel 5f", "**~{2h + 3/4}~**"] } },
    { h: "Using index laws" },
    { ex: { q: "Fully simplify ~{7h² + 7h³/21h²}~.", w: ["~7h² + 7h³ = 7h²(1 + h)~", "~{7h²(1 + h)/21h²}~: cancel 7h²", "**~{1 + h/3}~**"] } },
    { h: "Cancelling a common bracket" },
    { ex: { q: "Fully simplify ~{8h + 16/9h + 18}~.", w: ["Top: 8(h + 2). Bottom: 9(h + 2)", "Cancel (h + 2)", "**~{8/9}~**"] } },
    { tip: "~{x + 6/6}~ cannot be simplified: 6 is not a factor of the whole top. Only cancel when everything is multiplied." }
  ],
  sheet: {
    title: "Simplifying Algebraic Fractions",
    intro: "Factorise first, then cancel common factors.",
    toolkit: ["Only cancel factors of the whole numerator and the whole denominator", "~6x + 9 = 3(2x + 3)~      ~x² + 4x = x(x + 4)~"],
    sections: [
      { name: "Section A – Fluency", note: "Fully simplify:", cols: true, qs: [
        { q: "~{4(x + 1)/8}~", a: "{x + 1/2}" },
        { q: "~{6(y − 3)/18}~", a: "{y − 3/3}" },
        { q: "~{5(a + 2)/15b}~", a: "{a + 2/3b}" },
        { q: "~{2x(x + 7)/6x}~", a: "{x + 7/3}" },
        { q: "~{9(m + 4)/12}~", a: "{3(m + 4)/4}" },
        { q: "~{10p(q − 1)/15p}~", a: "{2(q − 1)/3}" },
        { q: "~{3(x + 5)/x + 5}~", a: "3" },
        { q: "~{8k(2k + 1)/4k}~", a: "~2(2k + 1)~" }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Fraction", "Factorised", "Simplest form"], rows: [
        { cells: ["~{3x + 6/9}~", null, null], ans: [null, "~{3(x + 2)/9}~", "~{x + 2/3}~"] },
        { cells: ["~{10y − 15/5}~", null, null], ans: [null, "~{5(2y − 3)/5}~", "~2y − 3~"] },
        { cells: ["~{6a/6a + ab}~", null, null], ans: [null, "~{6a/a(6 + b)}~", "~{6/6 + b}~"] },
        { cells: ["~{14m + 21/7m}~", null, null], ans: [null, "~{7(2m + 3)/7m}~", "~{2m + 3/m}~"] },
        { cells: ["~{2x² + 8x/4x}~", null, null], ans: [null, "~{2x(x + 4)/4x}~", "~{x + 4/2}~"] }
      ] } },
      { name: "Section C – Factorise and cancel", note: "Fully simplify:", cols: 2, qs: [
        { q: "~{15ab + 10a/20a}~", a: "{3b + 2/4}", w: ["~{5a(3b + 2)/20a}~"] },
        { q: "~{9tv + 6t/15t}~", a: "{3v + 2/5}", w: ["~{3t(3v + 2)/15t}~"] },
        { q: "~{5r³ + 5r²/10r²}~", a: "{r + 1/2}", w: ["~{5r²(r + 1)/10r²}~"] },
        { q: "~{4x³ − 8x²/12x²}~", a: "{x − 2/3}", w: ["~{4x²(x − 2)/12x²}~"] },
        { q: "~{5k + 15/7k + 21}~", a: "{5/7}", w: ["~{5(k + 3)/7(k + 3)}~"] },
        { q: "~{6y − 12/3y − 6}~", a: "2", w: ["~{6(y − 2)/3(y − 2)}~"] }
      ] },
      { name: "Section D – Harder", qs: [
        { q: "Fully simplify ~{x² + 3x/2x + 6}~.", a: "{x/2}", w: ["~{x(x + 3)/2(x + 3)}~"] },
        { q: "Fully simplify ~{ab + ac/b + c}~.", a: "a", w: ["~{a(b + c)/b + c}~"] },
        { q: "Find the missing numerator: ~{□/4x + 8} = {3/4}~", a: "~3x + 6~", w: ["~4x + 8 = 4(x + 2)~", "The top must be ~3(x + 2)~"] },
        { q: "Show that ~{6n + 9/4n + 6} = {3/2}~.", a: "{3/2}", w: ["~{3(2n + 3)/2(2n + 3)}~", "Cancel ~(2n + 3)~"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Simplify ~{x + 6/6}~.", lines: ["~{x + 6/6} = x + 1~"], a: "It cannot be simplified", w: ["6 is not a factor of x, so the 6s cannot be cancelled"] },
        { q: "Simplify ~{8a + 4/4}~.", lines: ["~{8a + 4/4} = 8a + 1~"], a: "~2a + 1~", w: ["Only the 4 was divided. Factorise: ~{4(2a + 1)/4}~"] }
      ] }
    ],
    ext: { qs: [
      { q: "Fully simplify ~{x² + 5x/x² − 2x}~.", a: "{x + 5/x − 2}", w: ["~{x(x + 5)/x(x − 2)}~"] },
      { q: "Fully simplify ~{3x + 3y/6x + 6y}~.", a: "{1/2}", w: ["~{3(x + y)/6(x + y)}~"] },
      { q: "Fully simplify ~{10a²b + 15ab²/5ab}~.", a: "~2a + 3b~", w: ["~{5ab(2a + 3b)/5ab}~"] },
      { q: "Fully simplify ~{4m² + 6m/10m + 15}~.", a: "{2m/5}", w: ["~{2m(2m + 3)/5(2m + 3)}~"] }
    ] }
  }
};

// ---------- M336 Adding and subtracting algebraic fractions ----------
NOTES.M336 = {
  notes: [
    { h: "The same denominator" },
    { p: "Add or subtract the numerators. Keep the denominator. Simplify if you can." },
    { ex: { q: "Fully simplify ~{2/x} + {8/x}~.", w: ["**~{10/x}~**"] } },
    { ex: { q: "Fully simplify ~{h/12} + {5h/12}~.", w: ["~{6h/12}~", "**~{h/2}~**"] } },
    { h: "One denominator is a multiple of the other" },
    { ex: { q: "Fully simplify ~{y/4} + {5/8}~.", w: ["~{y/4} = {2y/8}~", "**~{2y + 5/8}~**"] } },
    { ex: { q: "Fully simplify ~{9r/15} − {r/3}~.", w: ["~{r/3} = {5r/15}~", "**~{4r/15}~**"] } },
    { h: "Denominators with no common factor" },
    { p: "Multiply the denominators to get the common denominator." },
    { ex: { q: "Fully simplify ~{2/5} + {x/3}~.", w: ["Common denominator 15", "~{6/15} + {5x/15}~ = **~{6 + 5x/15}~**"] } },
    { ex: { q: "Fully simplify ~{5y/7} − {y/3}~.", w: ["Common denominator 21", "~{15y/21} − {7y/21}~ = **~{8y/21}~**"] } },
    { h: "More than one term on top" },
    { ex: { q: "Fully simplify ~{a + 3/10} + {4a/15}~.", w: ["Common denominator 30", "~{3(a + 3)/30} + {8a/30}~", "~{3a + 9 + 8a/30}~ = **~{11a + 9/30}~**"] } },
    { h: "Letters in the denominator" },
    { ex: { q: "Fully simplify ~{3/8p} + {5/8}~.", w: ["Common denominator 8p", "~{3/8p} + {5p/8p}~ = **~{3 + 5p/8p}~**"] } },
    { ex: { q: "Fully simplify ~{5/h} − {7/2h}~.", w: ["Common denominator 2h", "~{10/2h} − {7/2h}~ = **~{3/2h}~**"] } },
    { h: "Denominators with nothing in common" },
    { ex: { q: "Fully simplify ~{4/5} + {3/2h}~.", w: ["Common denominator ~5 × 2h = 10h~", "~{8h/10h} + {15/10h}~ = **~{8h + 15/10h}~**"] } },
    { ex: { q: "Fully simplify ~{5/6t} − {3/u}~.", w: ["Common denominator 6tu", "~{5u/6tu} − {18t/6tu}~ = **~{5u − 18t/6tu}~**"] } },
    { tip: "Whatever you multiply the bottom by, multiply the whole top by the same thing. Use brackets when the top has more than one term." }
  ],
  sheet: {
    title: "Adding and Subtracting Algebraic Fractions",
    intro: "Same denominator first, then add or subtract the tops.",
    toolkit: ["Find a common denominator, just like with number fractions", "Multiply the whole numerator: ~{x + 1/2} = {3(x + 1)/6}~"],
    sections: [
      { name: "Section A – Fluency", note: "Fully simplify:", cols: true, qs: [
        { q: "~{3/x} + {4/x}~", a: "{7/x}" },
        { q: "~{5/y} − {2/y}~", a: "{3/y}" },
        { q: "~{a/9} + {4a/9}~", a: "{5a/9}" },
        { q: "~{7m/10} − {2m/10}~", a: "{m/2}", w: ["~{5m/10}~"] },
        { q: "~{x/3} + {x/6}~", a: "{x/2}", w: ["~{2x/6} + {x/6} = {3x/6}~"] },
        { q: "~{3b/4} − {b/8}~", a: "{5b/8}", w: ["~{6b/8} − {b/8}~"] },
        { q: "~{x/2} + {x/5}~", a: "{7x/10}", w: ["~{5x/10} + {2x/10}~"] },
        { q: "~{2y/3} − {y/4}~", a: "{5y/12}", w: ["~{8y/12} − {3y/12}~"] }
      ] },
      { name: "Section B – Complete the table", table: { head: ["Calculation", "Common denominator", "Simplest form"], rows: [
        { cells: ["~{x/4} + {3/8}~", null, null], ans: [null, "8", "~{2x + 3/8}~"] },
        { cells: ["~{2/3} + {y/7}~", null, null], ans: [null, "21", "~{14 + 3y/21}~"] },
        { cells: ["~{x + 1/2} + {x/3}~", null, null], ans: [null, "6", "~{5x + 3/6}~"] },
        { cells: ["~{4/a} + {1/2a}~", null, null], ans: [null, "2a", "~{9/2a}~"] },
        { cells: ["~{3/x} − {2/5}~", null, null], ans: [null, "5x", "~{15 − 2x/5x}~"] }
      ] } },
      { name: "Section C – Harder fractions", note: "Fully simplify:", cols: 2, qs: [
        { q: "~{x + 2/3} + {x − 1/4}~", a: "{7x + 5/12}", w: ["~{4(x + 2) + 3(x − 1)/12}~", "~{4x + 8 + 3x − 3/12}~"] },
        { q: "~{2a + 1/5} + {a/2}~", a: "{9a + 2/10}", w: ["~{4a + 2 + 5a/10}~"] },
        { q: "~{3/4p} + {1/4}~", a: "{3 + p/4p}", w: ["~{3/4p} + {p/4p}~"] },
        { q: "~{7/x} − {3/2x}~", a: "{11/2x}", w: ["~{14/2x} − {3/2x}~"] },
        { q: "~{2/3} + {5/4k}~", a: "{8k + 15/12k}", w: ["~{8k/12k} + {15/12k}~"] },
        { q: "~{3/a} − {4/b}~", a: "{3b − 4a/ab}", w: ["~{3b/ab} − {4a/ab}~"] }
      ] },
      { name: "Section D – Applied and working backwards", qs: [
        { q: "A triangle has sides of length ~{x/2}~ cm, ~{x/3}~ cm and ~{x/4}~ cm. Find an expression for its perimeter.", a: "~{13x/12}~ cm", w: ["~{6x/12} + {4x/12} + {3x/12}~"] },
        { q: "Find the missing fraction: ~{x/3} + □ = {7x/12}~", a: "{x/4}", w: ["~{7x/12} − {4x/12} = {3x/12}~"] },
        { q: "Fully simplify ~{x + 3/4} − {x − 1/6}~.", a: "{x + 11/12}", w: ["~{3(x + 3) − 2(x − 1)/12}~", "~{3x + 9 − 2x + 2/12}~"] },
        { q: "Fully simplify ~{5/2m} − {1/3n}~.", a: "{15n − 2m/6mn}", w: ["Common denominator 6mn", "~{15n/6mn} − {2m/6mn}~"] }
      ] },
      { name: "Section E – Spot the mistake", note: "Explain the mistake, then write the correct answer.", qs: [
        { q: "Simplify ~{x/3} + {x/4}~.", lines: ["~{x/3} + {x/4} = {2x/7}~"], a: "{7x/12}", w: ["The denominators cannot be added. Use 12", "~{4x/12} + {3x/12}~"] },
        { q: "Simplify ~{x + 2/3} − {x − 1/2}~.", lines: ["~{2(x + 2)/6} − {3(x − 1)/6}~", "~= {2x + 4 − 3x − 3/6}~", "~= {1 − x/6}~"], a: "{7 − x/6}", w: ["~−3 × −1 = +3~, so the last term should be + 3", "~{2x + 4 − 3x + 3/6}~"] }
      ] }
    ],
    ext: { qs: [
      { q: "Fully simplify ~{1/x} + {1/y}~.", a: "{x + y/xy}", w: ["~{y/xy} + {x/xy}~"] },
      { q: "Fully simplify ~{2x − 1/3} − {x + 2/5}~.", a: "{7x − 11/15}", w: ["~{5(2x − 1) − 3(x + 2)/15}~", "~{10x − 5 − 3x − 6/15}~"] },
      { q: "Fully simplify ~{a/b} + {b/a}~.", a: "{a² + b²/ab}", w: ["~{a²/ab} + {b²/ab}~"] },
      { q: "Show that ~{1/n} − {1/n + 1} = {1/n(n + 1)}~.", a: "{1/n(n + 1)}", w: ["Common denominator ~n(n + 1)~", "~{n + 1 − n/n(n + 1)}~"] }
    ] }
  }
};
NOTES.M754.t = [
  ["Fully simplify ~{5(m + 4)/15k}~.", { afr: "(m + 4)/(3k)" }, "5 is a factor of the top and of 15.", ["Cancel 5", "{m + 4/3k}"]],
  ["Fully simplify ~{6w(3h + 2)/18w}~.", { afr: "(3h + 2)/3" }, "Cancel 6 and the w.", ["Cancel 6w", "{3h + 2/3}"]],
  ["Fully simplify ~{8x + 12/20}~.", { afr: "(2x + 3)/5" }, "Factorise the top first: 4(2x + 3).", ["8x + 12 = 4(2x + 3)", "{4(2x + 3)/20}: cancel 4", "{2x + 3/5}"]],
  ["Fully simplify ~{3y/12y + 5xy}~.", { afr: "3/(12 + 5x)" }, "Factorise the bottom: y(12 + 5x).", ["12y + 5xy = y(12 + 5x)", "{3y/y(12 + 5x)}: cancel y", "{3/12 + 5x}"]],
  ["Fully simplify ~{6gk + 9g/12g}~.", { afr: "(2k + 3)/4" }, "Factorise the top: 3g(2k + 3).", ["6gk + 9g = 3g(2k + 3)", "{3g(2k + 3)/12g}: cancel 3g", "{2k + 3/4}"]],
  ["Fully simplify ~{5p² + 5p³/15p²}~.", { afr: "(1 + p)/3" }, "Factorise the top: 5p²(1 + p).", ["5p² + 5p³ = 5p²(1 + p)", "{5p²(1 + p)/15p²}: cancel 5p²", "{1 + p/3}"]],
  ["Fully simplify ~{6h + 18/7h + 21}~.", { afr: "6/7" }, "Factorise the top and the bottom.", ["Top: 6(h + 3). Bottom: 7(h + 3)", "Cancel (h + 3)", "{6/7}"]]
];
NOTES.M754.g = [["You can only cancel a [?factor] of the whole top and the whole bottom.", "So first [?factorise] the top and the bottom."], ["factor", "factorise", "term", "expand"]];
NOTES.M336.t = [
  ["Fully simplify ~{3/y} + {4/y}~.", { afr: "7/y" }, "The denominators are the same.", ["{7/y}"]],
  ["Fully simplify ~{k/10} + {3k/10}~.", { afr: "2k/5" }, "Add the tops, then simplify.", ["{4k/10}", "{2k/5}"]],
  ["Fully simplify ~{a/3} + {2/9}~.", { afr: "(3a + 2)/9" }, "Change {a/3} into ninths.", ["{a/3} = {3a/9}", "{3a + 2/9}"]],
  ["Fully simplify ~{7m/12} − {m/4}~.", { afr: "m/3" }, "Change {m/4} into twelfths. Then simplify.", ["{m/4} = {3m/12}", "{4m/12} = {m/3}"]],
  ["Fully simplify ~{3/4} + {x/5}~.", { afr: "(15 + 4x)/20" }, "Common denominator 20.", ["{15/20} + {4x/20}", "{15 + 4x/20}"]],
  ["Fully simplify ~{4y/5} − {y/2}~.", { afr: "3y/10" }, "Common denominator 10.", ["{8y/10} − {5y/10}", "{3y/10}"]],
  ["Fully simplify ~{b + 2/6} + {3b/4}~.", { afr: "(11b + 4)/12" }, "Common denominator 12. Use a bracket for the top.", ["{2(b + 2)/12} + {9b/12}", "{2b + 4 + 9b/12}", "{11b + 4/12}"]],
  ["Fully simplify ~{2/5q} + {3/5}~.", { afr: "(2 + 3q)/(5q)" }, "Common denominator 5q.", ["{2/5q} + {3q/5q}", "{2 + 3q/5q}"]],
  ["Fully simplify ~{4/k} − {5/3k}~.", { afr: "7/(3k)" }, "Common denominator 3k.", ["{12/3k} − {5/3k}", "{7/3k}"]],
  ["Fully simplify ~{2/3} + {5/4w}~.", { afr: "(8w + 15)/(12w)" }, "Common denominator 12w.", ["{8w/12w} + {15/12w}", "{8w + 15/12w}"]],
  ["Fully simplify ~{3/4a} − {2/b}~.", { afr: "(3b − 8a)/(4ab)" }, "Common denominator 4ab.", ["{3b/4ab} − {8a/4ab}", "{3b − 8a/4ab}"]]
];
NOTES.M336.g = [["To add {x/2} and {x/3}, use the common denominator [?6].", "So {x/2} + {x/3} = {3x/6} + {2x/6} = [?5x/6]"], null, "Multiply the top by the same number as the bottom."];
})();
