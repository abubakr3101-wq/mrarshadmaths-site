// IGCSE grade practice: Area and volume. Original questions in the style of Edexcel 4MA1 Higher.
// Format: see content/igcse/practice.js.
(() => {
  const { ri, pick, show } = window.PR;
  const tryQ = f => { for (let i = 0; i < 500; i++) { const q = f(); if (q) return q; } };
  const PI = Math.PI, D = PI / 180;
  const r1 = v => Math.round(v * 10) / 10;
  const safe = v => { const x = Math.abs(v * 10) % 1; return Math.abs(x - 0.5) > 0.03; };
  const NOTE = "The diagram is not drawn accurately.";
  const num1 = (A, unit) => ({ kind: "num", dp: 1, ans: A, t: A.toFixed(1), unit, show: `${A.toFixed(1)} ${unit}` });
  const FORM = "Formulae: volume of a cone = {1/3}πr²h, curved surface area of a cone = πrl, volume of a sphere = {4/3}πr³, surface area of a sphere = 4πr²";

  /* ---------- Diagrams ---------- */
  const svgWrap = (w, h, label, s) => `<svg class="dg" viewBox="0 -8 ${w} ${h + 8}" role="img" aria-label="${label}" style="max-width:${w}px">${s}</svg>`;
  const T = (x, y, t, a = "middle") => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="15">${t}</text>`;
  const ST = 'fill="none" stroke="currentColor" stroke-width="2"', DA = 'fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 5"';
  const cylinder = (rl, hl) => svgWrap(260, 230, "A cylinder", `<ellipse cx="130" cy="40" rx="80" ry="20" ${ST}/><line x1="50" y1="40" x2="50" y2="180" ${ST}/><line x1="210" y1="40" x2="210" y2="180" ${ST}/><path d="M50 180 A80 20 0 0 0 210 180" ${ST}/><path d="M50 180 A80 20 0 0 1 210 180" ${DA}/><line x1="130" y1="40" x2="210" y2="40" ${ST}/>${T(170, 12, rl)}${T(220, 115, hl, "start")}`);
  const cone = (rl, hl, slant) => svgWrap(260, 240, "A cone", `<path d="M130 25 L40 185 M130 25 L220 185" ${ST}/><path d="M40 185 A90 20 0 0 0 220 185" ${ST}/><path d="M40 185 A90 20 0 0 1 220 185" ${DA}/>${hl ? `<line x1="130" y1="25" x2="130" y2="185" ${DA}/><path d="M130 173 h12 v12" fill="none" stroke="currentColor" stroke-width="1.5"/>${T(124, 152, hl, "end")}` : ""}<line x1="130" y1="185" x2="220" y2="185" ${ST}/>${T(175, 230, rl)}${slant ? T(182, 100, slant, "start") : ""}`);
  const sector = (r, th, rl, al) => {
    const cx = 130, cy = 150, R = 110, a0 = 90 + th / 2, a1 = 90 - th / 2, P = a => [cx + R * Math.cos(a * D), cy - R * Math.sin(a * D)];
    const [x0, y0] = P(a0), [x1, y1] = P(a1), big = th > 180 ? 1 : 0;
    const top = Math.min(y0, y1, th > 180 ? cy - R : cy - R * Math.sin(Math.min(a0, 180) * D), cy - R);
    return svgWrap(260, 280, "A sector of a circle", `<path d="M${cx} ${cy} L${x0.toFixed(1)} ${y0.toFixed(1)} A${R} ${R} 0 ${big} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" ${ST}/><path d="M${(cx + 22 * Math.cos(a0 * D)).toFixed(1)} ${(cy - 22 * Math.sin(a0 * D)).toFixed(1)} A22 22 0 ${big} 1 ${(cx + 22 * Math.cos(a1 * D)).toFixed(1)} ${(cy - 22 * Math.sin(a1 * D)).toFixed(1)}" fill="none" stroke="currentColor" stroke-width="1.5"/>${al ? T(cx, cy - (th < 60 ? 52 : 34), al) : ""}${T((cx * 0.45 + x1 * 0.55 + 12).toFixed(1), (cy * 0.45 + y1 * 0.55 + (th > 180 ? -8 : 18)).toFixed(1), rl, "start")}${T(cx, cy + 18, "O")}`) .replace('viewBox="0 -8 260 288"', `viewBox="0 ${Math.floor(Math.min(top, 30) - 15)} 260 ${Math.ceil(280 - Math.min(top, 30) + 15)}"`);
  };
  const semiRect = (L, W) => svgWrap(320, 200, "A rectangle with a semicircle on one end", `<path d="M40 40 L220 40 A60 60 0 0 1 220 160 L40 160 Z" ${ST}/>${T(130, 30, L)}${T(32, 105, W, "end")}`);
  const trapPrism = (a, b, h, l) => svgWrap(330, 220, "A prism with a trapezium cross-section", `<path d="M30 190 L190 190 L150 90 L70 90 Z" ${ST}/><path d="M70 90 L150 30 L230 30 L150 90 M230 30 L310 130 L190 190" ${ST}/><path d="M30 190 L110 130 L310 130 M110 130 L150 30" ${DA}/><line x1="70" y1="90" x2="70" y2="190" ${DA}/>${T(110, 208, b)}${T(126, 106, a, "start")}${T(76, 180, h, "start")}${T(262, 168, l, "start")}`);
  const coneHemi = (rl, hl) => svgWrap(260, 290, "A cone on top of a hemisphere", `<path d="M130 25 L50 165 M130 25 L210 165" ${ST}/><path d="M50 165 A80 80 0 0 0 210 165" ${ST}/><path d="M50 165 A80 20 0 0 0 210 165" ${ST}/><path d="M50 165 A80 20 0 0 1 210 165" ${DA}/><line x1="130" y1="25" x2="130" y2="165" ${DA}/><line x1="130" y1="165" x2="210" y2="165" ${ST}/>${T(170, 184, rl)}${T(124, 132, hl, "end")}`);
  const frustum = (R, r, h) => svgWrap(280, 235, "A frustum of a cone", `<ellipse cx="140" cy="50" rx="50" ry="12" ${ST}/><path d="M90 50 L40 180 M190 50 L240 180" ${ST}/><path d="M40 180 A100 22 0 0 0 240 180" ${ST}/><path d="M40 180 A100 22 0 0 1 240 180" ${DA}/><line x1="140" y1="50" x2="190" y2="50" ${ST}/><line x1="140" y1="180" x2="240" y2="180" ${ST}/><line x1="140" y1="50" x2="140" y2="180" ${DA}/>${T(165, 30, r)}${T(190, 222, R)}${T(134, 120, h, "end")}`);

  const G = {};

  /* ---------- Grade 5 ---------- */
  G[5] = [
    // Volume of a cylinder.
    () => tryQ(() => {
      const r = ri(20, 120) / 10, h = ri(30, 250) / 10, V = PI * r * r * h;
      if (!safe(V)) return null;
      const A = r1(V);
      return {
        q: `A cylinder has radius ${show(r)} cm and height ${show(h)} cm. ${NOTE}`, svg: cylinder(`${show(r)} cm`, `${show(h)} cm`),
        parts: [{ label: "", q: "Work out the volume of the cylinder. Give your answer correct to 1 decimal place.", steps: [{ ask: "", ...num1(A, "cm³"),
          marks: [["M1", `for π × ${show(r)}² × ${show(h)}`], ["A1", `for ${A.toFixed(1)}`]], hint: "Volume of a cylinder = πr²h." }] }],
        w: [`~π × ${show(r)}² × ${show(h)} = ${V.toFixed(4)}…~`, `**${A.toFixed(1)} cm³**`]
      };
    }),
    // Volume of a trapezium prism.
    () => tryQ(() => {
      const a = ri(3, 12), b = a + ri(2, 10), h = ri(3, 12), l = ri(5, 30), area = (a + b) / 2 * h, V = area * l;
      return {
        q: `The diagram shows a prism. The cross-section of the prism is a trapezium. ${NOTE}`, svg: trapPrism(`${a} cm`, `${b} cm`, `${h} cm`, `${l} cm`),
        parts: [{ label: "", q: "Work out the volume of the prism.", steps: [{ ask: "", kind: "num", ans: V, unit: "cm³", show: `${show(V)} cm³`,
          marks: [["M1", `for the area of the trapezium: {1/2}(${a} + ${b}) × ${h} (= ${show(area)})`], ["M1", `for ${show(area)} × ${l}`], ["A1", `for ${show(V)}`]],
          hint: "Find the area of the trapezium, then multiply by the length of the prism.",
          award: t => { const v = window.IGX.num(String(t[0] || "")); return v && Math.abs(v.v - area) < 1e-9 ? 1 : 0; } }] }],
        w: [`Area of trapezium: ~{1/2}(${a} + ${b}) × ${h} = ${show(area)} cm²~`, `~${show(area)} × ${l} = ${show(V)}~`, `**${show(V)} cm³**`]
      };
    }),
    // Perimeter of a rectangle with a semicircle.
    () => tryQ(() => {
      const L = ri(6, 25), W = ri(4, 16), P = 2 * L + W + PI * W / 2;
      if (!safe(P)) return null;
      const A = r1(P);
      return {
        q: `The shape is made from a rectangle and a semicircle. The rectangle is ${L} cm long and ${W} cm wide. The diameter of the semicircle is the end of the rectangle. ${NOTE}`, svg: semiRect(`${L} cm`, `${W} cm`),
        parts: [{ label: "", q: "Work out the perimeter of the shape. Give your answer correct to 1 decimal place.", steps: [{ ask: "", ...num1(A, "cm"),
          marks: [["M1", `for the curved part: {1/2} × π × ${W} (= ${(PI * W / 2).toFixed(3)}…)`], ["M1", `for ${L} + ${L} + ${W} + their curved part`], ["A1", `for ${A.toFixed(1)}`]],
          hint: "The perimeter is the distance all the way round. The curved part is half the circumference of a circle with diameter " + W + " cm." }] }],
        w: [`Curved part: ~{1/2} × π × ${W} = ${(PI * W / 2).toFixed(4)}…~`, `Straight parts: ~${L} + ${L} + ${W} = ${2 * L + W}~`, `~${2 * L + W} + ${(PI * W / 2).toFixed(4)}… = ${P.toFixed(4)}…~`, `**${A.toFixed(1)} cm**`]
      };
    })
  ];

  /* ---------- Grade 6 ---------- */
  G[6] = [
    // Perimeter of a sector.
    () => tryQ(() => {
      const r = ri(4, 20), th = ri(3, 30) * 10, arc = th / 360 * 2 * PI * r, P = arc + 2 * r;
      if (th === 180 || !safe(P)) return null;
      const A = r1(P);
      return {
        q: `The diagram shows a sector of a circle, centre O. The radius is ${r} cm and the angle at O is ${th}°. ${NOTE}`, svg: sector(r, th, `${r} cm`, `${th}°`),
        parts: [{ label: "", q: "Work out the perimeter of the sector. Give your answer correct to 1 decimal place.", steps: [{ ask: "", ...num1(A, "cm"),
          marks: [["M1", `for the arc: {${th}/360} × 2 × π × ${r} (= ${arc.toFixed(3)}…)`], ["M1", `for their arc + ${r} + ${r}`], ["A1", `for ${A.toFixed(1)}`]],
          hint: `The arc is {${th}/360} of the whole circumference. Don't forget the two radii.` }] }],
        w: [`Arc: ~{${th}/360} × 2π × ${r} = ${arc.toFixed(4)}…~`, `~${arc.toFixed(4)}… + ${r} + ${r} = ${P.toFixed(4)}…~`, `**${A.toFixed(1)} cm**`]
      };
    }),
    // Area of a sector in terms of π.
    () => tryQ(() => {
      const r = ri(3, 15), th = pick([30, 40, 45, 60, 72, 80, 90, 120, 135, 150, 216, 240, 270]), k = th / 360 * r * r;
      if (!Number.isInteger(k * 2)) return null;
      return {
        q: `The diagram shows a sector of a circle, centre O. The radius is ${r} cm and the angle at O is ${th}°. ${NOTE}`, svg: sector(r, th, `${r} cm`, `${th}°`),
        parts: [{ label: "", q: "Work out the area of the sector. Give your answer in terms of π.", steps: [{ ask: "", kind: "pi", ans: k, show: `${show(k)}π cm²`, unit: "cm²", label: "Area",
          marks: [["M1", `for {${th}/360} × π × ${r}²`], ["A1", `for ${show(k)}π`]],
          hint: `The sector is {${th}/360} of the whole circle. Leave π in your answer.` }] }],
        w: [`~{${th}/360} × π × ${r}² = {${th}/360} × ${r * r}π~`, `**${show(k)}π cm²**`]
      };
    }),
    // Volume of a cone or sphere.
    () => tryQ(() => {
      const isCone = Math.random() < 0.5, r = ri(20, 100) / 10, h = ri(40, 200) / 10, V = isCone ? PI * r * r * h / 3 : 4 / 3 * PI * r ** 3;
      if (!safe(V)) return null;
      const A = r1(V);
      return {
        q: isCone ? `A solid cone has base radius ${show(r)} cm and vertical height ${show(h)} cm. ${NOTE}` : `A solid sphere has radius ${show(r)} cm.`,
        svg: isCone ? cone(`${show(r)} cm`, `${show(h)} cm`) : "",
        parts: [{ label: "", q: `Work out the volume of the ${isCone ? "cone" : "sphere"}. Give your answer correct to 1 decimal place.`, line: isCone ? "Volume of a cone = {1/3}πr²h" : "Volume of a sphere = {4/3}πr³", steps: [{ ask: "", ...num1(A, "cm³"),
          marks: [["M1", isCone ? `for {1/3} × π × ${show(r)}² × ${show(h)}` : `for {4/3} × π × ${show(r)}³`], ["A1", `for ${A.toFixed(1)}`]],
          hint: "Use the formula given, then round at the end." }] }],
        w: [isCone ? `~{1/3} × π × ${show(r)}² × ${show(h)} = ${V.toFixed(4)}…~` : `~{4/3} × π × ${show(r)}³ = ${V.toFixed(4)}…~`, `**${A.toFixed(1)} cm³**`]
      };
    })
  ];

  /* ---------- Grade 7 ---------- */
  G[7] = [
    // Cone on a hemisphere.
    () => tryQ(() => {
      const r = ri(2, 9), h = r + ri(2, 12), V = PI * r * r * h / 3 + 2 / 3 * PI * r ** 3;
      if (!safe(V)) return null;
      const A = r1(V);
      return {
        q: `A solid is made from a cone and a hemisphere. The cone and the hemisphere both have radius ${r} cm. The height of the cone is ${h} cm. ${NOTE}`, svg: coneHemi(`${r} cm`, `${h} cm`),
        parts: [{ label: "", q: "Work out the total volume of the solid. Give your answer correct to 1 decimal place.", line: FORM, steps: [{ ask: "", ...num1(A, "cm³"),
          marks: [["M1", `for the cone: {1/3} × π × ${r}² × ${h} (= ${(PI * r * r * h / 3).toFixed(2)}…)`], ["M1", `for the hemisphere: {1/2} × {4/3} × π × ${r}³ (= ${(2 / 3 * PI * r ** 3).toFixed(2)}…)`], ["A1", `for ${A.toFixed(1)}`]],
          hint: "Add the volume of the cone to the volume of the hemisphere (half a sphere)." }] }],
        w: [`Cone: ~{1/3}π × ${r}² × ${h} = ${(PI * r * r * h / 3).toFixed(4)}…~`, `Hemisphere: ~{2/3}π × ${r}³ = ${(2 / 3 * PI * r ** 3).toFixed(4)}…~`, `Total: ~${V.toFixed(4)}…~`, `**${A.toFixed(1)} cm³**`]
      };
    }),
    // Total surface area of a cone from its height.
    () => tryQ(() => {
      const [r, h] = pick([[3, 4], [5, 12], [6, 8], [8, 15], [9, 12], [7, 24], [12, 5], [8, 6]]).map((v, i, a) => v), l = Math.hypot(r, h), S = PI * r * l + PI * r * r;
      if (!safe(S)) return null;
      const A = r1(S);
      return {
        q: `A solid cone has base radius ${r} cm and vertical height ${h} cm. ${NOTE}`, svg: cone(`${r} cm`, `${h} cm`),
        parts: [{ label: "", q: "Work out the total surface area of the cone. Give your answer correct to 1 decimal place.", line: "Curved surface area of a cone = πrl", steps: [{ ask: "", ...num1(A, "cm²"),
          marks: [["M1", `for the slant height l = √(${r}² + ${h}²) = ${l}`], ["M1", `for π × ${r} × ${l} + π × ${r}²`], ["A1", `for ${A.toFixed(1)}`]],
          hint: "Find the slant height with Pythagoras first. Then add the curved surface and the circular base." }] }],
        w: [`~l = √(${r}² + ${h}²) = ${l}~`, `Curved surface: ~π × ${r} × ${l} = ${(PI * r * l).toFixed(4)}…~. Base: ~π × ${r}² = ${(PI * r * r).toFixed(4)}…~`, `**${A.toFixed(1)} cm²**`]
      };
    }),
    // Area of a segment.
    () => tryQ(() => {
      const r = ri(5, 16), th = ri(5, 14) * 10, sec = th / 360 * PI * r * r, tri = 0.5 * r * r * Math.sin(th * D), seg = sec - tri;
      if (!safe(seg)) return null;
      const A = r1(seg);
      const cx = 130, cy = 160, R = 110, a0 = 90 + th / 2, a1 = 90 - th / 2, P = a => [cx + R * Math.cos(a * D), cy - R * Math.sin(a * D)];
      const [x0, y0] = P(a0), [x1, y1] = P(a1);
      const svg = svgWrap(260, 200, "A segment of a circle", `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 5"/><path d="M${x0.toFixed(1)} ${y0.toFixed(1)} A${R} ${R} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="currentColor" fill-opacity="0.15" stroke="currentColor" stroke-width="2"/><path d="M${x0.toFixed(1)} ${y0.toFixed(1)} L${cx} ${cy} L${x1.toFixed(1)} ${y1.toFixed(1)}" ${ST}/>${T(cx, cy - 26, `${th}°`)}${T(((cx + x1) / 2 + 14).toFixed(1), ((cy + y1) / 2 + 12).toFixed(1), `${r} cm`, "start")}${T(cx, cy + 18, "O")}`).replace('viewBox="0 -8 260 208"', 'viewBox="0 30 260 160"');
      return {
        q: `The diagram shows a circle, centre O, radius ${r} cm. The chord AB makes an angle of ${th}° at O. The shaded region is a segment. ${NOTE}`, svg,
        parts: [{ label: "", q: "Work out the area of the shaded segment. Give your answer correct to 1 decimal place.", steps: [{ ask: "", ...num1(A, "cm²"),
          marks: [["M1", `for the sector: {${th}/360} × π × ${r}² (= ${sec.toFixed(3)}…)`], ["M1", `for the triangle: {1/2} × ${r} × ${r} × sin ${th}° (= ${tri.toFixed(3)}…)`], ["A1", `for ${A.toFixed(1)}`]],
          hint: "Segment = sector − triangle. Use {1/2}ab sin C for the triangle." }] }],
        w: [`Sector: ~{${th}/360} × π × ${r}² = ${sec.toFixed(4)}…~`, `Triangle: ~{1/2} × ${r}² × sin ${th}° = ${tri.toFixed(4)}…~`, `~${sec.toFixed(4)}… − ${tri.toFixed(4)}… = ${seg.toFixed(4)}…~`, `**${A.toFixed(1)} cm²**`]
      };
    })
  ];

  /* ---------- Grade 8 ---------- */
  G[8] = [
    // Frustum.
    () => tryQ(() => {
      const r = ri(2, 6), R = r * pick([2, 3]), hs = ri(3, 10), H = hs * R / r, hf = H - hs;
      const V = PI / 3 * (R * R * H - r * r * hs);
      if (!safe(V)) return null;
      const A = r1(V);
      return {
        q: `The diagram shows a frustum. It is made by removing a small cone from a large cone. The large cone has base radius ${R} cm and height ${H} cm. The small cone removed has base radius ${r} cm and height ${hs} cm. ${NOTE}`,
        svg: frustum(`${R} cm`, `${r} cm`, `${hf} cm`),
        parts: [{ label: "", q: "Work out the volume of the frustum. Give your answer correct to 1 decimal place.", line: "Volume of a cone = {1/3}πr²h", steps: [{ ask: "", ...num1(A, "cm³"),
          marks: [["M1", `for {1/3} × π × ${R}² × ${H} or {1/3} × π × ${r}² × ${hs}`], ["M1", `for {1/3}π × ${R}² × ${H} − {1/3}π × ${r}² × ${hs}`], ["A1", `for ${A.toFixed(1)}`]],
          hint: "Volume of the frustum = volume of the large cone − volume of the small cone." }] }],
        w: [`Large cone: ~{1/3}π × ${R}² × ${H} = ${(PI / 3 * R * R * H).toFixed(4)}…~`, `Small cone: ~{1/3}π × ${r}² × ${hs} = ${(PI / 3 * r * r * hs).toFixed(4)}…~`, `~${V.toFixed(4)}…~`, `**${A.toFixed(1)} cm³**`]
      };
    }),
    // Melting a sphere into cones.
    () => tryQ(() => {
      const R = ri(5, 15), r = ri(1, 4), h = ri(2, 10), Vs = 4 / 3 * PI * R ** 3, Vc = PI * r * r * h / 3, n = Math.floor(Vs / Vc);
      if (n < 3 || n > 2000 || Vs / Vc - n < 0.02 || Vs / Vc - n > 0.98) return null;
      return {
        q: `A solid metal sphere has radius ${R} cm. The sphere is melted down and all the metal is used to make solid cones. Each cone has base radius ${r} cm and height ${h} cm.`,
        parts: [{ label: "", q: "Work out the greatest number of cones that can be made.", line: FORM, steps: [{ ask: "", kind: "num", ans: n, show: String(n),
          marks: [["M1", `for {4/3} × π × ${R}³ (= ${Vs.toFixed(2)}…)`], ["M1", `for {1/3} × π × ${r}² × ${h} (= ${Vc.toFixed(3)}…)`], ["M1", `for ${Vs.toFixed(2)}… ÷ ${Vc.toFixed(3)}… (= ${(Vs / Vc).toFixed(2)}…)`], ["A1", `for ${n}`]],
          hint: "Divide the volume of the sphere by the volume of one cone. Only whole cones count." }] }],
        w: [`Sphere: ~{4/3}π × ${R}³ = ${Vs.toFixed(4)}…~`, `Cone: ~{1/3}π × ${r}² × ${h} = ${Vc.toFixed(4)}…~`, `~${Vs.toFixed(4)}… ÷ ${Vc.toFixed(4)}… = ${(Vs / Vc).toFixed(3)}…~`, `**${n} cones**`]
      };
    }),
    // Find the radius of a cylinder from its volume.
    () => tryQ(() => {
      const h = ri(5, 30), V = ri(100, 3000), r = Math.sqrt(V / (PI * h));
      if (!safe(r)) return null;
      const A = r1(r);
      return {
        q: `A cylinder has height ${h} cm and volume ${V} cm³.`,
        parts: [{ label: "", q: "Work out the radius of the cylinder. Give your answer correct to 1 decimal place.", steps: [{ ask: "", ...num1(A, "cm"),
          marks: [["M1", `for π × r² × ${h} = ${V}`], ["M1", `for r² = {${V}/${h}π} (= ${(V / (PI * h)).toFixed(3)}…)`], ["A1", `for ${A.toFixed(1)}`]],
          hint: "Write πr²h = volume, put in the numbers and rearrange to find r." }] }],
        w: [`~π × r² × ${h} = ${V}~`, `~r² = {${V}/${h}π} = ${(V / (PI * h)).toFixed(4)}…~`, `~r = ${r.toFixed(4)}…~`, `**${A.toFixed(1)} cm**`]
      };
    })
  ];

  /* ---------- Grade 9 ---------- */
  G[9] = [
    // Sphere dropped into a cylinder of water.
    () => tryQ(() => {
      const R = ri(6, 15), r = ri(2, R - 2), rise = (4 / 3 * PI * r ** 3) / (PI * R * R);
      if (!safe(rise)) return null;
      const A = r1(rise);
      return {
        q: `A cylinder has radius ${R} cm. It contains water. A solid metal sphere of radius ${r} cm is placed in the water. The sphere is completely covered by the water.`,
        parts: [{ label: "", q: "Work out the rise in the water level. Give your answer correct to 1 decimal place.", line: "Volume of a sphere = {4/3}πr³", steps: [{ ask: "", ...num1(A, "cm"),
          marks: [["M1", `for the volume of the sphere: {4/3} × π × ${r}³`], ["M1", `for π × ${R}² × h = {4/3} × π × ${r}³`], ["A1", `for ${A.toFixed(1)}`]] }] }],
        w: [`The water rises by the volume of the sphere: ~{4/3}π × ${r}³ = ${(4 / 3 * PI * r ** 3).toFixed(4)}…~`, `~π × ${R}² × h = ${(4 / 3 * PI * r ** 3).toFixed(4)}…~`, `~h = {4 × ${r}³/3 × ${R}²} = ${rise.toFixed(4)}…~`, `**${A.toFixed(1)} cm**`]
      };
    }),
    // Angle of a sector from its area in terms of π.
    () => tryQ(() => {
      const r = ri(4, 18), th = ri(2, 33) * 10, k = th / 360 * r * r;
      if (!Number.isInteger(k * 2) || th === 180) return null;
      return {
        q: `A sector of a circle has radius ${r} cm. The area of the sector is ${show(k)}π cm².`,
        parts: [{ label: "", q: "Work out the angle of the sector.", steps: [{ ask: "", kind: "num", ans: th, unit: "°", show: `${th}°`,
          marks: [["M1", `for {θ/360} × π × ${r}² = ${show(k)}π`], ["M1", `for θ = {${show(k)} × 360/${r * r}}`], ["A1", `for ${th}`]] }] }],
        w: [`~{θ/360} × ${r * r}π = ${show(k)}π~`, `~θ = {${show(k)} × 360/${r * r}}~`, `**${th}°**`]
      };
    }),
    // A sector rolled into a cone.
    () => tryQ(() => {
      const L = ri(8, 25), th = ri(9, 30) * 10, rc = L * th / 360, hc = Math.sqrt(L * L - rc * rc);
      if (!safe(hc) || th >= 360) return null;
      const A = r1(hc);
      return {
        q: `The diagram shows a sector of a circle with radius ${L} cm and angle ${th}°. The two straight edges are joined together to make the curved surface of a cone. ${NOTE}`, svg: sector(L, th, `${L} cm`, `${th}°`),
        parts: [{ label: "", q: "Work out the vertical height of the cone. Give your answer correct to 1 decimal place.", steps: [{ ask: "", ...num1(A, "cm"),
          marks: [["M1", `for the arc length: {${th}/360} × 2π × ${L}`], ["M1", `for the radius of the cone: 2πr = arc length, so r = ${show(Math.round(rc * 1000) / 1000)}`], ["M1", `for h² = ${L}² − r²`], ["A1", `for ${A.toFixed(1)}`]] }] }],
        w: [`Arc length: ~{${th}/360} × 2π × ${L}~. This is the circumference of the base of the cone.`, `~2πr = {${th}/360} × 2π × ${L}~, so ~r = ${show(Math.round(rc * 1000) / 1000)}~`, `The slant height is ${L}: ~h = √(${L}² − r²) = ${hc.toFixed(4)}…~`, `**${A.toFixed(1)} cm**`]
      };
    })
  ];

  window.IGPRAC.mensuration = { cat: "geometry", name: "Area and volume", blurb: "Prisms, cylinders, sectors, cones, spheres and frustums", grades: G };
})();
