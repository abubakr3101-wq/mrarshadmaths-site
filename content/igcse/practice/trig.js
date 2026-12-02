// IGCSE grade practice: Trigonometry. Original questions in the style of Edexcel 4MA1 Higher.
// Format: see content/igcse/practice.js. Diagrams: content/igcse/practice/geom.js (IGGEO).
(() => {
  const { ri, pick, show } = window.PR;
  const tryQ = f => { for (let i = 0; i < 500; i++) { const q = f(); if (q) return q; } };
  const D = Math.PI / 180, sin = a => Math.sin(a * D), cos = a => Math.cos(a * D), tan = a => Math.tan(a * D);
  const asin = v => Math.asin(v) / D, acos = v => Math.acos(v) / D, atan = v => Math.atan(v) / D;
  const r1 = v => Math.round(v * 10) / 10;
  const safe = (v, dp = 1) => { const x = Math.abs(v * 10 ** dp) % 1; return Math.abs(x - 0.5) > 0.03; };
  const deg = v => `${show(v)}°`;
  const cm = (v, u = "cm") => `${show(v)} ${u}`;
  const NOTE = "The diagram is not drawn accurately.";
  const num1 = (A, unit) => ({ kind: "num", dp: 1, ans: A, t: A.toFixed(1), unit, show: `${A.toFixed(1)}${unit === "°" ? "°" : unit ? " " + unit : ""}` });
  const G = {};
  const geo = () => window.IGGEO;
  // Right-angled triangle ABC with the right angle at B: A at the left, B bottom right, C above B.
  const rightTri = (adj, opp, o) => geo().poly({ A: [0, 0], B: [adj, 0], C: [adj, opp] }, { right: ["B"], ...o });

  /* ---------- Grade 5 ---------- */
  G[5] = [
    // Find a side.
    () => tryQ(() => {
      const th = ri(22, 68), T = pick(["sinOpp", "cosAdj", "tanOpp", "sinHyp", "tanAdj"]), k = ri(45, 180) / 10;
      let adj, opp, hyp, ask, known, given, A, ratio, work;
      if (T === "sinOpp") { hyp = k; opp = hyp * sin(th); adj = hyp * cos(th); A = opp; ask = "BC"; known = { AC: cm(hyp) }; ratio = `sin ${th}° = {x/${show(hyp)}}`; work = `x = ${show(hyp)} × sin ${th}°`; }
      if (T === "cosAdj") { hyp = k; adj = hyp * cos(th); opp = hyp * sin(th); A = adj; ask = "AB"; known = { AC: cm(hyp) }; ratio = `cos ${th}° = {x/${show(hyp)}}`; work = `x = ${show(hyp)} × cos ${th}°`; }
      if (T === "tanOpp") { adj = k; opp = adj * tan(th); A = opp; ask = "BC"; known = { AB: cm(adj) }; ratio = `tan ${th}° = {x/${show(adj)}}`; work = `x = ${show(adj)} × tan ${th}°`; }
      if (T === "sinHyp") { opp = k; hyp = opp / sin(th); adj = hyp * cos(th); A = hyp; ask = "AC"; known = { BC: cm(opp) }; ratio = `sin ${th}° = {${show(opp)}/x}`; work = `x = {${show(opp)}/sin ${th}°}`; }
      if (T === "tanAdj") { opp = k; adj = opp / tan(th); A = adj; ask = "AB"; known = { BC: cm(opp) }; ratio = `tan ${th}° = {${show(opp)}/x}`; work = `x = {${show(opp)}/tan ${th}°}`; }
      if (!safe(A) || A > 60) return null;
      const Ar = r1(A);
      return {
        q: `ABC is a right-angled triangle. ${NOTE}`,
        svg: rightTri(adj, opp, { sides: { ...known, [ask]: "x cm" }, angles: { A: `${th}°` }, label: "Right-angled triangle ABC" }),
        parts: [{ label: "", q: "Work out the value of x. Give your answer correct to 1 decimal place.", steps: [{ ask: "", ...num1(Ar, "cm"), label: "x =",
          marks: [["M1", `for ${ratio}`], ["A1", `for ${Ar.toFixed(1)}`]],
          hint: "Label the sides opposite, adjacent and hypotenuse from the angle. Then pick sin, cos or tan." }] }],
        w: [`~${ratio}~`, `~${work} = ${A.toFixed(4)}…~`, `**${Ar.toFixed(1)} cm**`]
      };
    }),
    // Find an angle.
    () => tryQ(() => {
      const T = pick(["tan", "sin", "cos"]), a = ri(40, 150) / 10, b = ri(40, 150) / 10;
      let adj, opp, known, th, ratio;
      if (T === "tan") { adj = a; opp = b; known = { AB: cm(adj), BC: cm(opp) }; th = atan(opp / adj); ratio = `tan x = {${show(opp)}/${show(adj)}}`; }
      else { const hyp = Math.max(a, b) + ri(5, 40) / 10, s = Math.min(a, b); if (T === "sin") { opp = s; adj = Math.sqrt(hyp * hyp - s * s); known = { BC: cm(opp), AC: cm(hyp) }; th = asin(s / hyp); ratio = `sin x = {${show(opp)}/${show(hyp)}}`; } else { adj = s; opp = Math.sqrt(hyp * hyp - s * s); known = { AB: cm(adj), AC: cm(hyp) }; th = acos(s / hyp); ratio = `cos x = {${show(adj)}/${show(hyp)}}`; } }
      if (!safe(th) || th < 15 || th > 75) return null;
      const A = r1(th), fn = ratio.split(" ")[0];
      return {
        q: `ABC is a right-angled triangle. ${NOTE}`,
        svg: rightTri(adj, opp, { sides: known, angles: { A: "x" }, label: "Right-angled triangle ABC" }),
        parts: [{ label: "", q: "Work out the size of the angle marked x. Give your answer correct to 1 decimal place.", steps: [{ ask: "", ...num1(A, "°"), label: "x =",
          marks: [["M1", `for ${ratio}`], ["A1", `for ${A.toFixed(1)}`]],
          hint: "Which two sides do you know, compared to the angle? Use the inverse of sin, cos or tan." }] }],
        w: [`~${ratio}~`, `~x = ${fn}⁻¹(${ratio.split("= ")[1]}) = ${th.toFixed(4)}…~`, `**${A.toFixed(1)}°**`]
      };
    }),
    // Ladder against a wall.
    () => tryQ(() => {
      const L = ri(35, 90) / 10, foot = ri(8, Math.floor(L * 4)) / 10, askAngle = Math.random() < 0.5;
      if (foot >= L * 0.7) return null;
      const th = acos(foot / L), h = Math.sqrt(L * L - foot * foot), A = askAngle ? th : h;
      if (!safe(A)) return null;
      const Ar = r1(A);
      const svg = geo().poly({ F: [0, 0], W: [foot, 0], T: [foot, h] }, { right: ["W"], sides: { FT: `${show(L)} m`, FW: `${show(foot)} m` }, angles: askAngle ? { F: "x" } : {}, hide: ["F", "W", "T"], label: "A ladder leaning against a wall" });
      return {
        q: `A ladder ${show(L)} m long leans against a vertical wall. The foot of the ladder is on horizontal ground, ${show(foot)} m from the wall.`,
        svg,
        parts: [{ label: "", q: askAngle ? "Work out the angle the ladder makes with the ground. Give your answer correct to 1 decimal place." : "Work out how far up the wall the ladder reaches. Give your answer correct to 1 decimal place.", steps: [{ ask: "", ...num1(Ar, askAngle ? "°" : "m"),
          marks: askAngle ? [["M1", `for cos x = {${show(foot)}/${show(L)}}`], ["A1", `for ${Ar.toFixed(1)}`]] : [["M1", `for ${show(L)}² − ${show(foot)}²`], ["A1", `for ${Ar.toFixed(1)}`]],
          hint: askAngle ? "You know the adjacent side and the hypotenuse." : "Use Pythagoras' theorem. The ladder is the hypotenuse." }] }],
        w: askAngle ? [`~cos x = {${show(foot)}/${show(L)}}~`, `~x = ${th.toFixed(4)}…~`, `**${Ar.toFixed(1)}°**`] : [`~h² = ${show(L)}² − ${show(foot)}² = ${show(Math.round((L * L - foot * foot) * 100) / 100)}~`, `~h = ${h.toFixed(4)}…~`, `**${Ar.toFixed(1)} m**`]
      };
    })
  ];

  /* ---------- Grade 6 ---------- */
  G[6] = [
    // Two right-angled triangles sharing a height.
    () => tryQ(() => {
      const AB = ri(60, 150) / 10, B = ri(35, 70), DC = ri(40, 140) / 10;
      const AD = AB * sin(B), BD = AB * cos(B), C = atan(AD / DC);
      if (!safe(C) || C < 15 || C > 75) return null;
      const A = r1(C);
      return {
        q: `ABC is a triangle. D is the point on BC such that AD is perpendicular to BC. ${NOTE}`,
        svg: geo().poly({ B: [0, 0], D: [BD, 0], C: [BD + DC, 0], A: [BD, AD] }, { order: ["A", "B", "C"], extra: [["A", "D"]], right: ["D"], rightAt: { D: ["A", "C"] }, sides: { AB: cm(AB), DC: cm(DC) }, angles: { ABD: `${B}°`, ACD: "x" }, label: "Triangle ABC with height AD" }),
        parts: [{ label: "", q: "Work out the size of angle x. Give your answer correct to 1 decimal place.", steps: [{ ask: "", ...num1(A, "°"), label: "x =",
          marks: [["M1", `for AD = ${show(AB)} × sin ${B}° (= ${AD.toFixed(3)}…)`], ["M1", `for tan x = {AD/${show(DC)}}`], ["A1", `for ${A.toFixed(1)}`]],
          hint: "Find AD first, using triangle ABD. Then use triangle ADC." }] }],
        w: [`~AD = ${show(AB)} × sin ${B}° = ${AD.toFixed(4)}…~`, `~tan x = {${AD.toFixed(4)}…/${show(DC)}}~`, `~x = ${C.toFixed(4)}…~`, `**${A.toFixed(1)}°**`]
      };
    }),
    // Isosceles triangle: split in half.
    () => tryQ(() => {
      const s = ri(60, 160) / 10, b = ri(40, Math.floor(s * 18)) / 10;
      if (b >= 1.9 * s) return null;
      const half = asin(b / 2 / s), top = 2 * half;
      if (!safe(top)) return null;
      const A = r1(top), hgt = Math.sqrt(s * s - b * b / 4);
      return {
        q: `ABC is an isosceles triangle with AB = AC = ${show(s)} cm and BC = ${show(b)} cm. ${NOTE}`,
        svg: geo().poly({ B: [0, 0], C: [b, 0], A: [b / 2, hgt] }, { sides: { AB: cm(s), AC: cm(s), BC: cm(b) }, angles: { A: "x" }, label: "Isosceles triangle ABC" }),
        parts: [{ label: "", q: "Work out the size of angle BAC. Give your answer correct to 1 decimal place.", steps: [{ ask: "", ...num1(A, "°"),
          marks: [["M1", `for splitting into right-angled triangles: sin(x/2) = {${show(b / 2)}/${show(s)}} (or another correct method, e.g. the cosine rule)`], ["M1", `for doubling: 2 × ${half.toFixed(3)}…`], ["A1", `for ${A.toFixed(1)}`]],
          hint: "Draw the line from A to the middle of BC. It cuts the triangle into two right-angled triangles." }] }],
        w: [`Half of BC is ${show(b / 2)} cm. ~sin(x/2) = {${show(b / 2)}/${show(s)}}~`, `~x/2 = ${half.toFixed(4)}…~`, `~x = ${top.toFixed(4)}…~`, `**${A.toFixed(1)}°**`]
      };
    }),
    // Bearing after two legs.
    () => tryQ(() => {
      const N = ri(20, 90) / 10 * pick([1, -1]), E = ri(20, 90) / 10 * pick([1, -1]);
      let br = atan(Math.abs(E) / Math.abs(N));
      if (N > 0 && E < 0) br = 360 - br; else if (N < 0 && E > 0) br = 180 - br; else if (N < 0 && E < 0) br = 180 + br;
      if (!safe(br, 0)) return null;
      const A = Math.round(br), d1 = N > 0 ? "north" : "south", d2 = E > 0 ? "east" : "west";
      return {
        q: `A boat sails ${show(Math.abs(N))} km due ${d1} from a harbour H to a buoy B. It then sails ${show(Math.abs(E))} km due ${d2} from B to a point P.`,
        parts: [{ label: "", q: "Work out the bearing of P from H. Give your answer correct to the nearest degree.", steps: [{ ask: "", kind: "num", ans: A, unit: "°", show: `${String(A).padStart(3, "0")}°`, t: String(A),
          marks: [["M1", `for tan θ = {${show(Math.abs(E))}/${show(Math.abs(N))}} (θ = ${atan(Math.abs(E) / Math.abs(N)).toFixed(1)}…)`], ["M1", "for a correct method to turn θ into a bearing"], ["A1", `for ${String(A).padStart(3, "0")}°`]],
          hint: "Draw a sketch with a north line at H. Find the angle at H in the right-angled triangle, then measure the bearing clockwise from north." }] }],
        w: [`~tan θ = {${show(Math.abs(E))}/${show(Math.abs(N))}}~, ~θ = ${atan(Math.abs(E) / Math.abs(N)).toFixed(3)}…°~`, `Bearing = ${N > 0 && E > 0 ? "θ" : N > 0 ? "360° − θ" : E > 0 ? "180° − θ" : "180° + θ"} = ${br.toFixed(2)}…°`, `**${String(A).padStart(3, "0")}°**`]
      };
    })
  ];

  /* ---------- Grade 7 ---------- */
  // A triangle from two sides and the angle between: A at origin, B on the x-axis.
  const sas = (b, c, Aang) => ({ A: [0, 0], B: [c, 0], C: [b * cos(Aang), b * sin(Aang)] });
  G[7] = [
    // Sine rule: a side.
    () => tryQ(() => {
      const Aa = ri(30, 80), Ba = ri(30, 80), Ca = 180 - Aa - Ba, a = ri(50, 150) / 10;
      if (Ca < 25) return null;
      const b = a * sin(Ba) / sin(Aa), c = a * sin(Ca) / sin(Aa);
      if (!safe(b)) return null;
      const A = r1(b);
      return {
        q: NOTE,
        svg: geo().poly(sas(b, c, Aa), { sides: { BC: cm(a), AC: "x cm" }, angles: { A: `${Aa}°`, B: `${Ba}°` }, label: "Triangle ABC" }),
        parts: [{ label: "", q: "Work out the value of x. Give your answer correct to 1 decimal place.", steps: [{ ask: "", ...num1(A, "cm"), label: "x =",
          marks: [["M1", `for {x/sin ${Ba}°} = {${show(a)}/sin ${Aa}°}`], ["M1", `for x = {${show(a)} × sin ${Ba}°/sin ${Aa}°}`], ["A1", `for ${A.toFixed(1)}`]],
          hint: "You know a side and the angle opposite it. Use the sine rule." }] }],
        w: [`~{x/sin ${Ba}°} = {${show(a)}/sin ${Aa}°}~`, `~x = {${show(a)} × sin ${Ba}°/sin ${Aa}°} = ${b.toFixed(4)}…~`, `**${A.toFixed(1)} cm**`]
      };
    }),
    // Cosine rule: a side.
    () => tryQ(() => {
      const b = ri(50, 150) / 10, c = ri(50, 150) / 10, Aa = ri(35, 130), a = Math.sqrt(b * b + c * c - 2 * b * c * cos(Aa));
      if (!safe(a)) return null;
      const A = r1(a);
      return {
        q: NOTE,
        svg: geo().poly(sas(b, c, Aa), { sides: { AB: cm(c), AC: cm(b), BC: "x cm" }, angles: { A: `${Aa}°` }, label: "Triangle ABC" }),
        parts: [{ label: "", q: "Work out the value of x. Give your answer correct to 1 decimal place.", steps: [{ ask: "", ...num1(A, "cm"), label: "x =",
          marks: [["M1", `for x² = ${show(b)}² + ${show(c)}² − 2 × ${show(b)} × ${show(c)} × cos ${Aa}°`], ["M1", `for x² = ${(a * a).toFixed(3)}…`], ["A1", `for ${A.toFixed(1)}`]],
          hint: "You know two sides and the angle between them. Use the cosine rule." }] }],
        w: [`~x² = ${show(b)}² + ${show(c)}² − 2 × ${show(b)} × ${show(c)} × cos ${Aa}°~`, `~x² = ${(a * a).toFixed(4)}…~`, `~x = ${a.toFixed(4)}…~`, `**${A.toFixed(1)} cm**`]
      };
    }),
    // Area of a triangle.
    () => tryQ(() => {
      const b = ri(40, 160) / 10, c = ri(40, 160) / 10, Aa = ri(25, 150), ar = 0.5 * b * c * sin(Aa);
      if (!safe(ar)) return null;
      const A = r1(ar);
      return {
        q: NOTE,
        svg: geo().poly(sas(b, c, Aa), { sides: { AB: cm(c), AC: cm(b) }, angles: { A: `${Aa}°` }, label: "Triangle ABC" }),
        parts: [{ label: "", q: "Work out the area of triangle ABC. Give your answer correct to 1 decimal place.", steps: [{ ask: "", ...num1(A, "cm²"),
          marks: [["M1", `for {1/2} × ${show(b)} × ${show(c)} × sin ${Aa}°`], ["A1", `for ${A.toFixed(1)}`]],
          hint: "Area = {1/2}ab sin C, using two sides and the angle between them." }] }],
        w: [`~Area = {1/2} × ${show(b)} × ${show(c)} × sin ${Aa}°~`, `~= ${ar.toFixed(4)}…~`, `**${A.toFixed(1)} cm²**`]
      };
    })
  ];

  /* ---------- Grade 8 ---------- */
  G[8] = [
    // Cosine rule: an angle.
    () => tryQ(() => {
      const a = ri(40, 150) / 10, b = ri(40, 150) / 10, c = ri(40, 150) / 10;
      if (a + b <= c + 1 || a + c <= b + 1 || b + c <= a + 1) return null;
      const Aa = acos((b * b + c * c - a * a) / (2 * b * c));
      if (!safe(Aa) || Aa < 20) return null;
      const A = r1(Aa);
      return {
        q: NOTE,
        svg: geo().poly(sas(b, c, Aa), { sides: { AB: cm(c), AC: cm(b), BC: cm(a) }, angles: { A: "x" }, label: "Triangle ABC" }),
        parts: [{ label: "", q: "Work out the size of the angle marked x. Give your answer correct to 1 decimal place.", steps: [{ ask: "", ...num1(A, "°"), label: "x =",
          marks: [["M1", `for ${show(a)}² = ${show(b)}² + ${show(c)}² − 2 × ${show(b)} × ${show(c)} × cos x`], ["M1", `for cos x = {${show(b)}² + ${show(c)}² − ${show(a)}²/2 × ${show(b)} × ${show(c)}}`], ["A1", `for ${A.toFixed(1)}`]],
          hint: "You know all three sides. Rearrange the cosine rule to find cos x." }] }],
        w: [`~cos x = {${show(b)}² + ${show(c)}² − ${show(a)}²/2 × ${show(b)} × ${show(c)}} = ${((b * b + c * c - a * a) / (2 * b * c)).toFixed(5)}…~`, `~x = ${Aa.toFixed(4)}…~`, `**${A.toFixed(1)}°**`]
      };
    }),
    // Sine rule: an angle.
    () => tryQ(() => {
      const Aa = ri(40, 110), a = ri(80, 160) / 10, b = ri(40, Math.floor(a * 9)) / 10;
      if (b >= a) return null;
      const Ba = asin(b * sin(Aa) / a), Ca = 180 - Aa - Ba, c = a * sin(Ca) / sin(Aa);
      if (!safe(Ba) || Ca < 15) return null;
      const A = r1(Ba);
      return {
        q: NOTE,
        svg: geo().poly(sas(b, c, Aa), { sides: { BC: cm(a), AC: cm(b) }, angles: { A: `${Aa}°`, B: "x" }, label: "Triangle ABC" }),
        parts: [{ label: "", q: "Work out the size of the angle marked x. Give your answer correct to 1 decimal place.", steps: [{ ask: "", ...num1(A, "°"), label: "x =",
          marks: [["M1", `for {sin x/${show(b)}} = {sin ${Aa}°/${show(a)}}`], ["M1", `for sin x = {${show(b)} × sin ${Aa}°/${show(a)}}`], ["A1", `for ${A.toFixed(1)}`]],
          hint: "You know a side and its opposite angle, and the side opposite x. Use the sine rule." }] }],
        w: [`~{sin x/${show(b)}} = {sin ${Aa}°/${show(a)}}~`, `~sin x = ${(b * sin(Aa) / a).toFixed(5)}…~`, `~x = ${Ba.toFixed(4)}…~`, `**${A.toFixed(1)}°**`]
      };
    }),
    // 3D: angle between a cuboid's diagonal and its base.
    () => tryQ(() => {
      const l = ri(5, 15), w = ri(3, 10), h = ri(3, 12), d = Math.hypot(l, w), th = atan(h / d);
      if (!safe(th)) return null;
      const A = r1(th);
      const sx = 0.45, sy = 0.35, P = { A: [0, 0], B: [l, 0], C: [l + w * sx, w * sy], D: [w * sx, w * sy] };
      const up = p => [p[0], p[1] + h];
      const Q = { ...P, E: up(P.A), F: up(P.B), G: up(P.C), H: up(P.D) };
      const T = geo().fit(Object.values(Q), 320, 240, 30), q = {}; Object.keys(Q).forEach(n => q[n] = T(Q[n]));
      const L = (a, b, dash) => `<line x1="${q[a][0].toFixed(1)}" y1="${q[a][1].toFixed(1)}" x2="${q[b][0].toFixed(1)}" y2="${q[b][1].toFixed(1)}" stroke="currentColor" stroke-width="${dash ? 1.5 : 2}"${dash ? ' stroke-dasharray="6 5"' : ""}/>`;
      let s = ["AB", "BC", "BF", "AE", "EF", "FG", "GH", "HE", "CG"].map(e => L(e[0], e[1])).join("") + ["AD", "DC", "DH"].map(e => L(e[0], e[1], true)).join("") + L("A", "G", true) + L("A", "C", true);
      const lab = (n, dx, dy) => `<text x="${(q[n][0] + dx).toFixed(1)}" y="${(q[n][1] + dy).toFixed(1)}" font-size="15" text-anchor="middle">${n}</text>`;
      s += lab("A", -10, 14) + lab("B", 10, 14) + lab("C", 12, 6) + lab("D", -12, 0) + lab("E", -12, 0) + lab("F", 12, 4) + lab("G", 10, -6) + lab("H", -8, -8);
      const mid = (a, b, dx, dy, t) => `<text x="${((q[a][0] + q[b][0]) / 2 + dx).toFixed(1)}" y="${((q[a][1] + q[b][1]) / 2 + dy).toFixed(1)}" font-size="14" text-anchor="middle">${t}</text>`;
      s += mid("A", "B", 0, 20, `${l} cm`) + mid("B", "C", 26, 10, `${w} cm`) + mid("A", "E", -26, 4, `${h} cm`);
      const svg = `<svg class="dg" viewBox="0 0 320 240" role="img" aria-label="Cuboid ABCDEFGH" style="max-width:320px">${s}</svg>`;
      return {
        q: `The diagram shows a cuboid ABCDEFGH. AB = ${l} cm, BC = ${w} cm and AE = ${h} cm. ${NOTE}`,
        svg,
        parts: [{ label: "", q: "Work out the size of the angle between AG and the plane ABCD. Give your answer correct to 1 decimal place.", steps: [{ ask: "", ...num1(A, "°"),
          marks: [["M1", `for AC² = ${l}² + ${w}² (AC = ${d.toFixed(3)}…)`], ["M1", `for tan θ = {${h}/AC}`], ["A1", `for ${A.toFixed(1)}`]],
          hint: "The angle is GAC. Find AC on the base first, then use triangle ACG." }] }],
        w: [`~AC = √(${l}² + ${w}²) = ${d.toFixed(4)}…~`, `~tan θ = {${h}/${d.toFixed(4)}…}~`, `~θ = ${th.toFixed(4)}…~`, `**${A.toFixed(1)}°**`]
      };
    })
  ];

  /* ---------- Grade 9 ---------- */
  G[9] = [
    // Area given: find a side, then the third side.
    () => tryQ(() => {
      const c = ri(60, 150) / 10, Aa = ri(30, 75), b = ri(50, 140) / 10, area = Math.round(0.5 * b * c * sin(Aa));
      const bb = 2 * area / (c * sin(Aa)), a = Math.sqrt(bb * bb + c * c - 2 * bb * c * cos(Aa));
      if (!safe(a) || area < 10) return null;
      const A = r1(a);
      return {
        q: `ABC is a triangle. The area of the triangle is ${area} cm². ${NOTE}`,
        svg: geo().poly(sas(bb, c, Aa), { sides: { AB: cm(c) }, angles: { A: `${Aa}°` }, label: "Triangle ABC" }),
        parts: [{ label: "", q: "Work out the length of BC. Give your answer correct to 1 decimal place.", steps: [{ ask: "", ...num1(A, "cm"),
          marks: [["M1", `for {1/2} × ${show(c)} × AC × sin ${Aa}° = ${area}`], ["A1", `for AC = ${bb.toFixed(3)}…`], ["M1", `for BC² = AC² + ${show(c)}² − 2 × AC × ${show(c)} × cos ${Aa}°`], ["A1", `for ${A.toFixed(1)}`]] }] }],
        w: [`~{1/2} × ${show(c)} × AC × sin ${Aa}° = ${area}~, so ~AC = ${bb.toFixed(4)}…~`, `~BC² = ${bb.toFixed(4)}…² + ${show(c)}² − 2 × ${bb.toFixed(4)}… × ${show(c)} × cos ${Aa}°~`, `~BC = ${a.toFixed(4)}…~`, `**${A.toFixed(1)} cm**`]
      };
    }),
    // Quadrilateral: cosine rule then sine rule.
    () => tryQ(() => {
      const AB = ri(60, 140) / 10, AD = ri(60, 140) / 10, Aa = ri(55, 110), BD = Math.sqrt(AB * AB + AD * AD - 2 * AB * AD * cos(Aa));
      const Ca = ri(40, 80), CD = ri(40, Math.floor(BD * 9)) / 10;
      if (CD >= BD) return null;
      const CBD = asin(CD * sin(Ca) / BD), BDC = 180 - Ca - CBD;
      if (!safe(CBD) || BDC < 15) return null;
      const BC = BD * sin(BDC) / sin(Ca);
      // place A at origin, B on x-axis; D above; C on the other side of BD
      const B = [AB, 0], Dp = [AD * cos(Aa), AD * sin(Aa)];
      const u = [(Dp[0] - B[0]) / BD, (Dp[1] - B[1]) / BD], ang = CBD * D, rot = [u[0] * Math.cos(-ang) - u[1] * Math.sin(-ang), u[0] * Math.sin(-ang) + u[1] * Math.cos(-ang)];
      const C = [B[0] + rot[0] * BC, B[1] + rot[1] * BC];
      const A = r1(CBD);
      return {
        q: `ABCD is a quadrilateral. ${NOTE}`,
        svg: geo().poly({ A: [0, 0], B, C, D: Dp }, { order: ["A", "B", "C", "D"], extra: [["B", "D"]], sides: { AB: cm(AB), AD: cm(AD), CD: cm(CD) }, angles: { BAD: `${Aa}°`, BCD: `${Ca}°`, CBD: "x" }, label: "Quadrilateral ABCD with diagonal BD" }),
        parts: [{ label: "", q: "Work out the size of angle CBD, marked x. Give your answer correct to 1 decimal place.", steps: [{ ask: "", ...num1(A, "°"), label: "x =",
          marks: [["M1", `for BD² = ${show(AB)}² + ${show(AD)}² − 2 × ${show(AB)} × ${show(AD)} × cos ${Aa}°`], ["A1", `for BD = ${BD.toFixed(3)}…`], ["M1", `for {sin x/${show(CD)}} = {sin ${Ca}°/BD}`], ["A1", `for ${A.toFixed(1)}`]] }] }],
        w: [`~BD² = ${show(AB)}² + ${show(AD)}² − 2 × ${show(AB)} × ${show(AD)} × cos ${Aa}°~, ~BD = ${BD.toFixed(4)}…~`, `~{sin x/${show(CD)}} = {sin ${Ca}°/${BD.toFixed(4)}…}~`, `~sin x = ${(CD * sin(Ca) / BD).toFixed(5)}…~, ~x = ${CBD.toFixed(4)}…~`, `**${A.toFixed(1)}°**`]
      };
    }),
    // Square-based pyramid.
    () => tryQ(() => {
      const s = ri(5, 14), e = ri(s + 1, Math.round(1.5 * s) + 2), half = s * Math.SQRT2 / 2;
      if (e <= half + 0.5) return null;
      const th = acos(half / e);
      if (!safe(th)) return null;
      const A = r1(th);
      const P = { A: [0, 0], B: [s, 0], C: [s + s * 0.45, s * 0.35], D: [s * 0.45, s * 0.35] }, M = [(P.A[0] + P.C[0]) / 2, (P.A[1] + P.C[1]) / 2];
      const hgt = Math.sqrt(e * e - half * half), V = [M[0], M[1] + hgt];
      const all = { ...P, V, M }, T = geo().fit(Object.values(all), 300, 250, 30), q = {}; Object.keys(all).forEach(n => q[n] = T(all[n]));
      const L = (a, b, dash) => `<line x1="${q[a][0].toFixed(1)}" y1="${q[a][1].toFixed(1)}" x2="${q[b][0].toFixed(1)}" y2="${q[b][1].toFixed(1)}" stroke="currentColor" stroke-width="${dash ? 1.5 : 2}"${dash ? ' stroke-dasharray="6 5"' : ""}/>`;
      let sv = ["AB", "BC", "VA", "VB", "VC"].map(x => L(x[0], x[1])).join("") + ["AD", "DC", "VD", "AC", "VM"].map(x => L(x[0], x[1], true)).join("");
      const lab = (n, dx, dy) => `<text x="${(q[n][0] + dx).toFixed(1)}" y="${(q[n][1] + dy).toFixed(1)}" font-size="15" text-anchor="middle">${n}</text>`;
      sv += lab("A", -10, 14) + lab("B", 10, 14) + lab("C", 12, 6) + lab("D", -12, 2) + lab("V", 0, -8) + lab("M", 10, 14);
      sv += `<text x="${((q.A[0] + q.B[0]) / 2).toFixed(1)}" y="${(q.A[1] + 22).toFixed(1)}" font-size="14" text-anchor="middle">${s} cm</text>`;
      return {
        q: `VABCD is a pyramid with a square base ABCD of side ${s} cm. The vertex V is directly above M, the centre of the base. VA = VB = VC = VD = ${e} cm. ${NOTE}`,
        svg: `<svg class="dg" viewBox="0 0 300 250" role="img" aria-label="Square-based pyramid VABCD" style="max-width:300px">${sv}</svg>`,
        parts: [{ label: "", q: "Work out the size of the angle between VA and the base ABCD. Give your answer correct to 1 decimal place.", steps: [{ ask: "", ...num1(A, "°"),
          marks: [["M1", `for AC = √(${s}² + ${s}²) (= ${(s * Math.SQRT2).toFixed(3)}…)`], ["M1", `for AM = ${half.toFixed(3)}…`], ["M1", `for cos θ = {AM/${e}}`], ["A1", `for ${A.toFixed(1)}`]] }] }],
        w: [`~AC = √(${s}² + ${s}²) = ${(s * Math.SQRT2).toFixed(4)}…~, so ~AM = ${half.toFixed(4)}…~`, `~cos θ = {${half.toFixed(4)}…/${e}}~`, `~θ = ${th.toFixed(4)}…~`, `**${A.toFixed(1)}°**`]
      };
    })
  ];

  window.IGPRAC.trig = { cat: "geometry", name: "Trigonometry", blurb: "Right-angled triangles, bearings, sine and cosine rules, area and 3D problems", grades: G };
})();
