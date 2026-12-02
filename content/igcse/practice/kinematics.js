// IGCSE grade practice: Distance-time and speed-time graphs. Original questions in the style of Edexcel 4MA1 Higher.
(() => {
  const { ri, pick, show } = window.PR;
  const { tryQ, part, num, plot, name, names } = window.IGK;
  const r1 = v => Math.round(v * 10) / 10, r2 = v => Math.round(v * 100) / 100;
  const nice = v => Math.abs(v * 2 - Math.round(v * 2)) < 1e-9;
  const G = {};

  // A schematic speed-time graph with letters on the axes (not to scale).
  const sketchST = (V, t1, t2, t3) => `<svg class="dg" viewBox="0 0 380 230" role="img" aria-label="Speed-time graph" style="max-width:380px">
    <line x1="50" y1="190" x2="360" y2="190" stroke="currentColor" stroke-width="1.6"/><line x1="50" y1="190" x2="50" y2="20" stroke="currentColor" stroke-width="1.6"/>
    <path d="M50 190 L120 60 L270 60 L330 190" fill="none" stroke="currentColor" stroke-width="2.2"/>
    <line x1="50" y1="60" x2="120" y2="60" stroke="currentColor" stroke-dasharray="5 4"/><line x1="120" y1="60" x2="120" y2="190" stroke="currentColor" stroke-dasharray="5 4"/><line x1="270" y1="60" x2="270" y2="190" stroke="currentColor" stroke-dasharray="5 4"/>
    <text x="42" y="65" text-anchor="end" font-size="14">${V}</text><text x="42" y="196" text-anchor="end" font-size="13">0</text>
    <text x="120" y="208" text-anchor="middle" font-size="14">${t1}</text><text x="270" y="208" text-anchor="middle" font-size="14">${t2}</text><text x="330" y="208" text-anchor="middle" font-size="14">${t3}</text>
    <text x="360" y="224" text-anchor="end" font-size="13">Time (s)</text><text x="56" y="22" font-size="13">Speed (m/s)</text></svg>`;

  /* ---------- Grade 5: distance-time graphs ---------- */
  G[5] = [
    () => tryQ(() => {
      const who = name(), ctx = pick([["cycles from home to a park", "cycles home", 4, 20], ["drives from home to a shop", "drives home", 10, 40], ["walks from home to a friend's house", "walks home", 2, 8]]);
      const t1 = pick([20, 30, 40, 60]), d = ri(ctx[2], ctx[3]), stop = pick([10, 20, 30]), t2 = t1 + stop, back = pick([20, 30, 40, 60]), t3 = t2 + back;
      const s1 = d * 60 / t1, s2 = d * 60 / back, av = 2 * d * 60 / t3;
      if (!nice(s1) || !nice(s2) || t3 > 180 || s1 === s2) return null;
      const yMax = Math.ceil(d / 2) * 2 + 2, ys = yMax > 20 ? 2 : 1;
      const svg = plot({ x: [0, Math.ceil(t3 / 30) * 30, 10, 3], y: [0, yMax, ys, yMax > 20 ? 5 : 2], xl: "Time (minutes)", yl: "Distance from home (km)", curves: [{ pts: [[0, 0], [t1, d], [t2, d], [t3, 0]] }], label: "Distance-time graph" });
      const asks = pick([["stop", "s1"], ["s2", "stop"], ["s1", "av"], ["s2", "av"]]);
      const P = {
        stop: L => part(L, `For how many minutes did ${who} stop?`, num(stop, { unit: "minutes" }), [["B1", `for ${stop}`]], "Look for the flat part of the graph."),
        s1: L => part(L, `Work out ${who}'s speed on the way there. Give your answer in km/h.`, num(s1, { unit: "km/h" }), [["M1", `for ${d} ÷ ${show(t1 / 60)} or ${d} km in ${t1} minutes scaled to 60 minutes`], ["A1", `for ${show(s1)}`]], "Speed = distance ÷ time. Change the minutes to hours."),
        s2: L => part(L, `Work out ${who}'s speed on the way home. Give your answer in km/h.`, num(s2, { unit: "km/h" }), [["M1", `for ${d} ÷ ${show(r2(back / 60))} or ${d} km in ${back} minutes scaled to 60 minutes`], ["A1", `for ${show(s2)}`]], "Speed = distance ÷ time. Change the minutes to hours."),
        av: L => part(L, `Work out ${who}'s average speed for the whole journey, including the stop. Give your answer in km/h.`, num(r2(av), { unit: "km/h", t: String(r2(av)) }), [["M1", `for ${2 * d} ÷ ${show(r2(t3 / 60))}`], ["A1", `for ${show(r2(av))}`]], "Use the total distance and the total time.")
      };
      return { q: `${who} ${ctx[0]}, stops for a while, then ${ctx[1]}. The graph shows the journey.`, svg, parts: [P[asks[0]]("(a)"), P[asks[1]]("(b)")],
        w: asks.map((a, i) => `(${"ab"[i]}) ` + ({ stop: `Flat from ${t1} to ${t2} minutes: **${stop} minutes**`, s1: `~${d} ÷ ${show(r2(t1 / 60))} = ${show(s1)}~ **${show(s1)} km/h**`, s2: `~${d} ÷ ${show(r2(back / 60))} = ${show(s2)}~ **${show(s2)} km/h**`, av: `~${2 * d} ÷ ${show(r2(t3 / 60))} = ${show(r2(av))}~ **${show(r2(av))} km/h**` })[a]) };
    })
  ];

  /* ---------- Grade 6: speed-time graphs, and two journeys ---------- */
  const stGraph = () => tryQ(() => {
    const ctx = pick([["A car", 1], ["A cyclist", 0.5], ["A train", 2]]);
    const V = pick([8, 10, 12, 15, 16, 20]) * ctx[1], t1 = pick([4, 5, 8, 10]), t2 = t1 + pick([10, 15, 20]), t3 = t2 + pick([4, 5, 6, 8, 10]);
    if (V > 30) return null;
    const acc = V / t1, dec = V / (t3 - t2), D = V * (t2 - t1 + t3) / 2;
    if (!Number.isInteger(acc * 4) || !Number.isInteger(dec * 4)) return null;
    const svg = plot({ x: [0, Math.ceil(t3 / 5) * 5, 1, 5], y: [0, Math.ceil(V / 5) * 5 + 5, 1, 5], xl: "Time (s)", yl: "Speed (m/s)", w: 400, curves: [{ pts: [[0, 0], [t1, V], [t2, V], [t3, 0]] }], label: "Speed-time graph" });
    const asks = pick([["acc", "dist"], ["dec", "dist"], ["acc", "avg"], ["dist", "dec"]]);
    const P = {
      acc: L => part(L, `Work out the acceleration during the first ${t1} seconds.`, num(acc, { unit: "m/s²" }), [["M1", `for ${V} ÷ ${t1}`], ["A1", `for ${show(acc)}`]], "Acceleration is the gradient of a speed-time graph."),
      dec: L => part(L, `Work out the deceleration during the last ${t3 - t2} seconds.`, num(dec, { unit: "m/s²" }), [["M1", `for ${V} ÷ ${t3 - t2}`], ["A1", `for ${show(dec)}`]], "Deceleration is how fast the speed falls: change in speed ÷ time."),
      dist: L => part(L, `Work out the total distance travelled in the ${t3} seconds.`, num(D, { unit: "m" }), [["M1", "for a correct method to find the area of one part of the shape under the graph"], ["M1", "for a complete method for the total area"], ["A1", `for ${show(D)}`]], "Distance is the area under a speed-time graph."),
      avg: L => part(L, `Work out the average speed for the ${t3} seconds.`, num(r2(D / t3), { unit: "m/s", t: String(r2(D / t3)) }), [["M1", `for the total distance ${show(D)} m`], ["M1", `for ${show(D)} ÷ ${t3}`], ["A1", `for ${show(r2(D / t3))}`]], "Find the total distance first, from the area under the graph.")
    };
    const W = { acc: `~${V} ÷ ${t1} = ${show(acc)}~ **${show(acc)} m/s²**`, dec: `~${V} ÷ ${t3 - t2} = ${show(dec)}~ **${show(dec)} m/s²**`, dist: `Trapezium: ~{1/2}(${t2 - t1} + ${t3}) × ${V} = ${show(D)}~ **${show(D)} m**`, avg: `Distance ~${show(D)}~ m, so ~${show(D)} ÷ ${t3} = ${show(r2(D / t3))}~ **${show(r2(D / t3))} m/s**` };
    return { q: `${ctx[0]} starts from rest and speeds up steadily, travels at a constant speed, then slows down steadily until it stops. The graph shows its speed during the journey.`, svg,
      parts: [P[asks[0]]("(a)"), P[asks[1]]("(b)")], w: asks.map((a, i) => `(${"ab"[i]}) ${W[a]}`) };
  });
  G[6] = [
    stGraph,
    // Two journeys on one graph.
    () => tryQ(() => {
      const [A, B] = names(2), D = pick([20, 24, 30, 36, 40]), tA = pick([60, 90, 120]), tB = pick([60, 80, 90, 120]), start = pick([0, 10, 20, 30]);
      // A leaves home at 0 going to town (D km away) in tA minutes. B leaves town at "start" going home in tB minutes.
      const vA = D / tA, vB = D / tB, tm = (D + vB * start) / (vA + vB), dm = vA * tm;
      if (tm <= start || tm >= Math.min(tA, start + tB) || start + tB > 150) return null;
      const svg = plot({ x: [0, 150, 10, 3], y: [0, D + 4, 2, D > 24 ? 5 : 2], xl: "Minutes after 9 am", yl: "Distance from home (km)", w: 420, curves: [{ pts: [[0, 0], [tA, D]] }, { pts: [[start, D], [start + tB, 0]], dashed: true }], label: "Two journeys on a distance-time graph" });
      const askT = Math.random() < 0.5;
      return { q: `${A} cycles from home to a town ${D} km away. ${B} cycles along the same road from the town to ${A}'s home. The graph shows both journeys. ${A}'s journey is the solid line and ${B}'s journey is the dashed line.`, svg,
        parts: [askT ? part("", `How many minutes after 9 am did ${A} and ${B} pass each other?`, { kind: "num", ans: r1(tm), tol: 3, t: String(Math.round(tm)), show: `${Math.round(tm)} minutes (accept ${Math.round(tm) - 3} to ${Math.round(tm) + 3})`, unit: "minutes" }, [["B1", `for a time from ${Math.round(tm) - 3} to ${Math.round(tm) + 3} minutes`]], "They pass where the two lines cross.")
          : part("", `How far from ${A}'s home were they when they passed each other?`, { kind: "num", ans: r1(dm), tol: 1, t: String(r1(dm)), show: `${show(r1(dm))} km (accept ${show(r1(dm - 1))} to ${show(r1(dm + 1))})`, unit: "km" }, [["B1", `for a distance from ${show(r1(dm - 1))} to ${show(r1(dm + 1))} km`]], "They pass where the two lines cross.")],
        w: ["The lines cross where they pass each other.", askT ? `**About ${Math.round(tm)} minutes after 9 am**` : `**About ${show(r1(dm))} km from home**`] };
    })
  ];

  /* ---------- Grade 7: working backwards ---------- */
  G[7] = [
    () => tryQ(() => {
      const V = pick([6, 8, 10, 12, 14, 15, 16, 18, 20, 24]), t1 = pick([4, 5, 6, 8, 10]), T = pick([10, 12, 15, 20, 25, 30]), t3 = pick([4, 5, 6, 8, 10]);
      const D = V * (2 * T + t1 + t3) / 2;
      if (!Number.isInteger(D)) return null;
      if (Math.random() < 0.5) return { q: `The graph shows the speed of a car during a journey of ${t1 + T + t3} seconds. The car travels a total distance of ${D} m.`, svg: sketchST("V", t1, t1 + T, t1 + T + t3),
        parts: [part("", "Work out the value of V.", num(V, { label: "V =" }), [["M1", `for an expression for the area, e.g. {1/2}(${T} + ${t1 + T + t3}) × V`], ["M1", `for {1/2}(${T} + ${t1 + T + t3})V = ${D}`], ["A1", `for ${V}`]], "The area under the graph is the distance.")],
        w: [`Area = ~{1/2}(${T} + ${t1 + T + t3}) × V = ${(2 * T + t1 + t3) / 2}V~`, `~${(2 * T + t1 + t3) / 2}V = ${D}~`, `**V = ${V}**`] };
      return { q: `The graph shows the speed of a train. It speeds up for ${t1} seconds, travels at ${V} m/s for T seconds, then slows down for ${t3} seconds until it stops. The train travels a total distance of ${D} m.`, svg: sketchST(V, t1, `${t1} + T`, `${t1 + t3} + T`),
        parts: [part("", "Work out the value of T.", num(T, { label: "T =" }), [["M1", `for an expression for the total area in terms of T, e.g. {1/2} × ${t1} × ${V} + ${V}T + {1/2} × ${t3} × ${V}`], ["M1", `for setting it equal to ${D}`], ["A1", `for ${T}`]], "Split the area into two triangles and a rectangle.")],
        w: [`Area = ~${t1 * V / 2} + ${V}T + ${t3 * V / 2}~`, `~${(t1 + t3) * V / 2} + ${V}T = ${D}~`, `~${V}T = ${D - (t1 + t3) * V / 2}~`, `**T = ${T}**`] };
    }),
    stGraph
  ];

  /* ---------- Grade 8: curved graphs and rates ---------- */
  G[8] = [
    // Estimate an acceleration with a tangent.
    () => tryQ(() => {
      const k = pick([0.2, 0.25, 0.3]), vmax = pick([12, 15, 20, 24]), f = t => vmax * (1 - Math.exp(-k * t)), df = t => vmax * k * Math.exp(-k * t), t0 = pick([2, 3, 4, 5]);
      const a = df(t0), tol = Math.max(0.3, a * 0.2);
      const svg = plot({ x: [0, 16, 1, 4], y: [0, Math.ceil(vmax / 5) * 5 + 5, 1, 5], xl: "Time (s)", yl: "Speed (m/s)", w: 400, curves: [{ f }], label: "Speed-time curve" });
      return { q: "The graph shows the speed of a cyclist during the first 16 seconds of a race.", svg,
        parts: [part("", `Find an estimate of the acceleration of the cyclist at ${t0} seconds.`, { kind: "num", ans: r2(a), tol, t: String(r1(a)), show: `${show(r1(a))} m/s² (accept ${show(r2(a - tol))} to ${show(r2(a + tol))})`, unit: "m/s²" },
          [["M1", `for drawing a tangent at t = ${t0}`], ["M1", "for the gradient of their tangent"], ["A1", `for an answer in the range ${show(r2(a - tol))} to ${show(r2(a + tol))}`]], "Draw a tangent to the curve and find its gradient.")],
        w: [`Draw the tangent at ~t = ${t0}~.`, `Its gradient is about ~${show(r1(a))}~.`, `**About ${show(r1(a))} m/s²**`] };
    }),
    () => window.IGPRAC.calculus.grades[8][2]()
  ];

  // Maths Genie: distance-time graphs 4-5, velocity-time graphs 6-7, gradients of curves 7-8; calculus kinematics 8-9.
  window.IGPRAC.kinematics = { cat: "algebra", name: "Distance-time and speed-time graphs", blurb: "Speeds, accelerations and distances from travel graphs", grades: G };
})();
