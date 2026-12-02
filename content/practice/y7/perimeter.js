// Self-marking practice: Year 7 Perimeter. One generator per Sparx learning point.
(() => {
  const { ri, pick, show, shuffle } = window.PR;
  const D = () => window.Y7D;
  const r6 = v => Math.round(v * 1e6) / 1e6;
  const cm = v => v == null ? null : typeof v === "string" ? v : `${show(v)} cm`;
  const R = (w, h) => [[0, h], [w, h], [w, 0], [0, 0]];
  // L-shape: upright a wide and H tall on the left, foot b tall along the bottom, W wide. Sides: top a, inner down H−b, inner across W−a, right end b, bottom W, left H.
  const Lpts = (W, H, a, b) => [[0, 0], [a, 0], [a, H - b], [W, H - b], [W, H], [0, H]];
  const Lsides = (W, H, a, b) => [a, H - b, W - a, b, W, H];
  const Lshape = () => { const W = ri(7, 12), H = ri(6, 10), a = ri(2, W - 4), b = ri(2, H - 4); return { W, H, a, b, pts: Lpts(W, H, a, b), s: Lsides(W, H, a, b) }; };
  const grid = (pts, lab) => D().shp({ pts, grid: true, u: 24 }, lab + " Drawn on a centimetre square grid.");
  const fig = (pts, labs, lab) => D().shp({ pts, labs: labs.map(cm), ra: true }, lab);
  const sumW = s => [`~${s.map(v => show(v)).join(" + ")} = ${show(r6(s.reduce((a, b) => a + b, 0)))}~`];
  const POLY = [[3, "equilateral triangle"], [4, "square"], [5, "regular pentagon"], [6, "regular hexagon"], [8, "regular octagon"], [10, "regular decagon"]];
  const note = "Each square is 1 cm long.";

  window.PRACTICE["y7-perimeter"] = {
    M920: [
      () => { const w = ri(2, 8), h = ri(2, 6), P = 2 * (w + h);
        return { q: "Work out the perimeter of the rectangle. " + note, svg: grid(R(w, h), `Rectangle ${w} squares by ${h} squares.`), kind: "num", ans: P, unit: "cm", hint: "Count the edges of the squares all the way round the outside.", w: [`~${w} + ${h} + ${w} + ${h} = ${P}~`, `**${P} cm**`] }; },
      () => { const W = ri(4, 8), H = ri(4, 7), a = ri(1, W - 2), b = ri(1, H - 2), s = Lsides(W, H, a, b), P = 2 * (W + H);
        return { q: "Work out the perimeter of the shape. " + note, svg: grid(Lpts(W, H, a, b), "L-shape made from two rectangles."), kind: "num", ans: P, unit: "cm", hint: "Start at one corner and count the edges all the way round. Tick off each side as you go.", w: ["Go round the shape side by side:", ...sumW(s), `**${P} cm**`] }; },
      () => { const a = ri(1, 3), c = ri(1, 3), e = ri(1, 3), h1 = ri(1, 2), h2 = ri(1, 2), h3 = ri(1, 3), W = a + c + e, H = h1 + h2 + h3;
        const pts = [[0, 0], [a, 0], [a, h1], [a + c, h1], [a + c, h1 + h2], [W, h1 + h2], [W, H], [0, H]], s = [a, h1, c, h2, e, h3, W, H], P = s.reduce((x, y) => x + y, 0);
        return { q: "Work out the perimeter of the shape. " + note, svg: grid(pts, "Staircase shape made from three rectangles."), kind: "num", ans: P, unit: "cm", hint: "Start at one corner and count the edges all the way round. Tick off each side as you go.", w: ["Go round the shape side by side:", ...sumW(s), `**${P} cm**`] }; }
    ],
    M635: [
      () => { const w = ri(4, 15), h = ri(2, w - 1), P = 2 * (w + h);
        return { q: "Work out the perimeter of the rectangle.", svg: fig(R(w, h), [w, h, w, h], `Rectangle ${w} cm by ${h} cm with all four sides labelled.`), kind: "num", ans: P, unit: "cm", hint: "Add up all four sides.", w: [...sumW([w, h, w, h]), `**${P} cm**`] }; },
      () => { let a, b, c; do { a = ri(4, 14); b = ri(4, 14); c = ri(4, 14); } while (a + b <= c + 1 || a + c <= b + 1 || b + c <= a + 1); const P = a + b + c;
        return { q: "Work out the perimeter of the triangle. The diagram is not drawn to scale.", svg: D().shp({ pts: [[0, 3], [6, 3], [2, 0]], labs: [cm(a), cm(b), cm(c)] }, "Triangle with its three sides labelled. Not drawn to scale."), kind: "num", ans: P, unit: "cm", hint: "Add the three sides.", w: [...sumW([a, b, c]), `**${P} cm**`] }; },
      () => { const w = ri(5, 15), h = ri(2, w - 1), P = 2 * (w + h);
        return { q: "Work out the perimeter of the rectangle.", svg: fig(R(w, h), [w, h, null, null], `Rectangle with length ${w} cm and width ${h} cm.`), kind: "num", ans: P, unit: "cm", hint: "Opposite sides of a rectangle are equal, so there are two of each length.", w: [`~${w} + ${h} + ${w} + ${h} = ${P}~`, `**${P} cm**`] }; },
      () => { const top = r6(ri(30, 60) / 10), over = r6(ri(10, 25) / 10), bot = r6(top + 2 * over), leg = r6(ri(25, 50) / 10), P = r6(top + bot + 2 * leg);
        return { q: "Work out the perimeter of the trapezium. The diagram is not drawn to scale.", svg: D().shp({ pts: [[0, 3], [6, 3], [4.5, 0], [1.5, 0]], labs: [cm(bot), cm(leg), cm(top), cm(leg)] }, "Trapezium with sides labelled in decimals. Not drawn to scale."), kind: "num", ans: P, unit: "cm", hint: "Add all four sides. Line up the decimal points if you add in columns.", w: [...sumW([bot, leg, top, leg]), `**${show(P)} cm**`] }; },
      () => { const [n, name] = pick(POLY), s = Math.random() < 0.5 ? ri(3, 15) : r6(ri(21, 99) / 10), P = r6(n * s);
        return { q: `A ${name} has sides of ${show(s)} cm. Work out its perimeter.`, kind: "num", ans: P, unit: "cm", hint: `All the sides of a ${name} are the same length. How many sides are there?`, w: [`A ${name} has ${n} equal sides.`, `~${n} × ${show(s)} = ${show(P)}~`, `**${show(P)} cm**`] }; },
      () => { const w = ri(5, 15), h = ri(2, w - 1), P = 2 * (w + h);
        return { q: `The perimeter of this rectangle is ${P} cm. Work out the missing length.`, svg: fig(R(w, h), [w, "?", null, null], `Rectangle with length ${w} cm and an unknown width.`), kind: "num", ans: h, unit: "cm", hint: "Take away the two known sides from the perimeter, then halve what is left.", w: [`~${P} − ${w} − ${w} = ${P - 2 * w}~`, `~${P - 2 * w} ÷ 2 = ${h}~`, `**${h} cm**`] }; }
    ],
    M690: [
      () => { const L = Lshape(), P = 2 * (L.W + L.H);
        return { q: "Work out the perimeter of the shape.", svg: fig(L.pts, L.s, "L-shape with all six sides labelled."), kind: "num", ans: P, unit: "cm", hint: "Add up every side. Tick each one off as you go round.", w: [...sumW(L.s), `**${P} cm**`] }; },
      () => { const L = Lshape(), labs = L.s.slice(); labs[1] = "x"; labs[2] = "y";
        return { q: "Work out the missing lengths x and y.", svg: fig(L.pts, labs, "L-shape with two unknown sides x and y."), kind: "multi", parts: [{ label: "x", ans: L.H - L.b, unit: "cm" }, { label: "y", ans: L.W - L.a, unit: "cm" }], hint: "Matching sides on opposite sides of the shape add up to the same total.", w: [`~x = ${L.H} − ${L.b} = ${L.H - L.b}~`, `~y = ${L.W} − ${L.a} = ${L.W - L.a}~`, `**x = ${L.H - L.b} cm, y = ${L.W - L.a} cm**`] }; },
      () => { const L = Lshape(), labs = L.s.slice(), P = 2 * (L.W + L.H), sub = Math.random() < 0.5; if (sub) labs[2] = null; else labs[5] = null;
        const miss = sub ? L.W - L.a : L.H;
        return { q: "Work out the perimeter of the shape.", svg: fig(L.pts, labs, "L-shape with one side not labelled."), kind: "multi", parts: [{ label: "Missing side", ans: miss, unit: "cm" }, { label: "Perimeter", ans: P, unit: "cm" }], hint: "Find the missing side first, using the sides opposite it. Then add up all six sides.", w: [sub ? `Missing side: ~${L.W} − ${L.a} = ${miss}~` : `Missing side: ~${L.H - L.b} + ${L.b} = ${miss}~`, ...sumW(L.s), `**${miss} cm and ${P} cm**`] }; },
      () => { const L = Lshape(), labs = L.s.slice(), P = 2 * (L.W + L.H), k = pick([1, 2, 4, 5]); labs[k] = null;
        return { q: "Work out the perimeter of the shape.", svg: fig(L.pts, labs, "L-shape with one side not labelled."), kind: "num", ans: P, unit: "cm", hint: "Use the other sides to work out the missing one first.", w: [`Missing side: ${show(L.s[k])} cm`, ...sumW(L.s), `**${P} cm**`] }; },
      () => { const W = ri(8, 20), H = ri(6, 15), a = ri(3, W - 3), b = ri(2, H - 3), s = Lsides(W, H, a, b), labs = s.slice(), P = 2 * (W + H); labs[1] = null; labs[2] = null;
        return { q: `Here is a plan of a garden. How many metres of fencing are needed to go all the way round it?`, svg: D().shp({ pts: Lpts(W, H, a, b), labs: labs.map(v => v == null ? null : `${v} m`), ra: true }, "L-shaped garden with two sides not labelled."), kind: "num", ans: P, unit: "m", hint: "Work out the two missing sides first, then add all six.", w: [`Missing sides: ~${H} − ${b} = ${H - b}~ and ~${W} − ${a} = ${W - a}~`, ...sumW(s), `**${P} m**`] }; }
    ]
  };
})();
