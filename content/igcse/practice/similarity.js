// IGCSE grade practice: Similar shapes. Original questions in the style of Edexcel 4MA1 Higher.
// Format: see content/igcse/practice.js. Diagrams: content/igcse/practice/geom.js (IGGEO).
(() => {
  const { ri, pick, show } = window.PR;
  const tryQ = f => { for (let i = 0; i < 500; i++) { const q = f(); if (q) return q; } };
  const r1 = v => Math.round(v * 10) / 10;
  const nice = v => Math.abs(v * 100 - Math.round(v * 100)) < 1e-6;
  const NOTE = "The diagrams are not drawn accurately.", NOTE1 = "The diagram is not drawn accurately.";
  const geo = () => window.IGGEO;
  const cm = v => `${show(v)} cm`;
  const exact = (A, unit, extra = {}) => ({ kind: "num", ans: A, unit, show: `${show(A)} ${unit}`, ...extra });
  // Triangle ABC with DE parallel to BC (D on AB, E on AC).
  const deTri = (k, o) => { k = Math.min(0.62, Math.max(0.35, k)); const B = [0, 0], C = [10, 0], A = [3.5, 7]; const D = [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k], E = [A[0] + (C[0] - A[0]) * k, A[1] + (C[1] - A[1]) * k];
    return geo().poly({ A, B, C, D, E }, { order: ["A", "B", "C"], extra: [["D", "E"]], label: "Triangle ABC with DE parallel to BC", ...o }); };
  const pair = (s1, s2) => `<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">${s1}${s2}</div>`;
  const KS = [1.5, 2, 2.5, 3, 4, 1.25, 0.5];

  const G = {};

  /* ---------- Grade 5 ---------- */
  G[5] = [
    // Two similar triangles.
    () => tryQ(() => {
      const k = pick([1.5, 2, 2.5, 3, 1.2, 1.6]), AB = ri(3, 12), BC = ri(4, 14), AC = ri(Math.abs(AB - BC) + 2, AB + BC - 2);
      const DE = r1(AB * k), EF = BC * k;
      if (!nice(DE) || !nice(EF) || AC <= 0) return null;
      const cosB = (AB * AB + BC * BC - AC * AC) / (2 * AB * BC), sB = Math.sqrt(1 - cosB * cosB);
      const t = (s, a, c, names, sides) => geo().poly({ [names[0]]: [a * cosB * s, a * sB * s], [names[1]]: [0, 0], [names[2]]: [c * s, 0] }, { w: 200, h: 170, sides, label: "Triangle " + names.join("") });
      return {
        q: `Triangle ABC is similar to triangle DEF. ${NOTE}`,
        svg: pair(t(1, AB, BC, ["A", "B", "C"], { AB: cm(AB), BC: cm(BC) }), t(k, AB, BC, ["D", "E", "F"], { DE: cm(DE), EF: "x cm" })),
        parts: [{ label: "", q: "Work out the value of x.", steps: [{ ask: "", ...exact(EF, "cm"), label: "x =",
          marks: [["M1", `for the scale factor ${show(DE)} ÷ ${AB} = ${show(k)}`], ["A1", `for ${show(EF)}`]],
          hint: "AB matches DE. Find the scale factor, then multiply BC by it." }] }],
        w: [`Scale factor: ~${show(DE)} ÷ ${AB} = ${show(k)}~`, `~x = ${BC} × ${show(k)} = ${show(EF)}~`, `**${show(EF)} cm**`]
      };
    }),
    // DE parallel to BC: find BC.
    () => tryQ(() => {
      const AD = ri(3, 10), k = pick([2, 3, 1.5, 2.5]), AB = AD * k, DE = ri(3, 10), BC = DE * k;
      if (!nice(AB) || !nice(BC)) return null;
      return {
        q: `ADB and AEC are straight lines. DE is parallel to BC. AD = ${AD} cm, AB = ${show(AB)} cm and DE = ${DE} cm. ${NOTE1}`,
        svg: deTri(1 / k, { sides: { DE: cm(DE) } }),
        parts: [{ label: "", q: "Work out the length of BC.", steps: [{ ask: "", ...exact(BC, "cm"),
          marks: [["M1", `for the scale factor ${show(AB)} ÷ ${AD} = ${show(k)}`], ["A1", `for ${show(BC)}`]],
          hint: "Triangles ADE and ABC are similar. AB matches AD." }] }],
        w: [`Triangles ADE and ABC are similar. Scale factor: ~${show(AB)} ÷ ${AD} = ${show(k)}~`, `~BC = ${DE} × ${show(k)} = ${show(BC)}~`, `**${show(BC)} cm**`]
      };
    }),
    // Enlarged photo.
    () => tryQ(() => {
      const w = ri(6, 15), h = ri(4, w - 1), k = pick([1.5, 2, 2.5, 3, 1.2, 4]), W = w * k, H = h * k;
      if (!nice(W) || !nice(H)) return null;
      return {
        q: `A photo is ${w} cm wide and ${h} cm tall. It is enlarged to make a poster that is similar to the photo. The poster is ${show(W)} cm wide.`,
        parts: [{ label: "", q: "Work out the height of the poster.", steps: [{ ask: "", ...exact(H, "cm"),
          marks: [["M1", `for ${show(W)} ÷ ${w} (= ${show(k)})`], ["A1", `for ${show(H)}`]],
          hint: "Find the scale factor from the widths." }] }],
        w: [`Scale factor: ~${show(W)} ÷ ${w} = ${show(k)}~`, `~${h} × ${show(k)} = ${show(H)}~`, `**${show(H)} cm**`]
      };
    })
  ];

  /* ---------- Grade 6 ---------- */
  G[6] = [
    // Area scale factor.
    () => tryQ(() => {
      const k = pick(KS.filter(x => x > 1)), l1 = ri(3, 12), a1 = ri(10, 120), l2 = l1 * k, a2 = a1 * k * k;
      if (!nice(l2) || !nice(a2)) return null;
      const sh = pick(["pentagons", "trapeziums", "kites", "hexagons"]);
      return {
        q: `Shapes P and Q are mathematically similar ${sh}. A side of P is ${l1} cm long. The matching side of Q is ${show(l2)} cm long. The area of P is ${a1} cm².`,
        parts: [{ label: "", q: "Work out the area of Q.", steps: [{ ask: "", ...exact(a2, "cm²"),
          marks: [["M1", `for the length scale factor ${show(k)}`], ["M1", `for ${a1} × ${show(k)}²`], ["A1", `for ${show(a2)}`]],
          hint: "If lengths are multiplied by k, areas are multiplied by k².",
          award: t => { const v = window.IGX.num(String(t[0] || "")); return v && Math.abs(v.v - a1 * k) < 1e-6 ? 1 : 0; } }] }],
        w: [`Length scale factor: ~${show(l2)} ÷ ${l1} = ${show(k)}~`, `Area scale factor: ~${show(k)}² = ${show(k * k)}~`, `~${a1} × ${show(k * k)} = ${show(a2)}~`, `**${show(a2)} cm²**`]
      };
    }),
    // DE parallel to BC: find DB.
    () => tryQ(() => {
      const AD = ri(3, 12), DE = ri(3, 10), k = pick([1.5, 2, 2.5, 3, 1.25]), BC = DE * k, AB = AD * k, DB = AB - AD;
      if (!nice(BC) || !nice(AB)) return null;
      return {
        q: `ADB and AEC are straight lines. DE is parallel to BC. AD = ${AD} cm, DE = ${DE} cm and BC = ${show(BC)} cm. ${NOTE1}`,
        svg: deTri(1 / k, { sides: { DE: cm(DE), BC: cm(BC) } }),
        parts: [{ label: "", q: "Work out the length of DB.", steps: [{ ask: "", ...exact(DB, "cm"),
          marks: [["M1", `for the scale factor ${show(BC)} ÷ ${DE} = ${show(k)}`], ["M1", `for AB = ${AD} × ${show(k)} = ${show(AB)}`], ["A1", `for ${show(DB)}`]],
          hint: "Find AB first, using the scale factor. Then DB = AB − AD.",
          award: t => { const v = window.IGX.num(String(t[0] || "")); return v && Math.abs(v.v - AB) < 1e-6 ? 2 : 0; } }] }],
        w: [`Scale factor: ~${show(BC)} ÷ ${DE} = ${show(k)}~`, `~AB = ${AD} × ${show(k)} = ${show(AB)}~`, `~DB = ${show(AB)} − ${AD} = ${show(DB)}~`, `**${show(DB)} cm**`]
      };
    }),
    // Volume scale factor.
    () => tryQ(() => {
      const k = pick([2, 3, 1.5, 2.5, 0.5]), h1 = ri(4, 15), v1 = ri(20, 300), h2 = h1 * k, v2 = v1 * k ** 3;
      if (!nice(h2) || !nice(v2)) return null;
      const obj = pick(["cylinders", "cones", "jugs", "vases"]);
      return {
        q: `Two ${obj} A and B are mathematically similar. A has height ${h1} cm and B has height ${show(h2)} cm. The volume of A is ${v1} cm³.`,
        parts: [{ label: "", q: "Work out the volume of B.", steps: [{ ask: "", ...exact(v2, "cm³"),
          marks: [["M1", `for the length scale factor ${show(k)}`], ["M1", `for ${v1} × ${show(k)}³`], ["A1", `for ${show(v2)}`]],
          hint: "If lengths are multiplied by k, volumes are multiplied by k³." }] }],
        w: [`Length scale factor: ~${show(h2)} ÷ ${h1} = ${show(k)}~`, `Volume scale factor: ~${show(k)}³ = ${show(k ** 3)}~`, `~${v1} × ${show(k ** 3)} = ${show(v2)}~`, `**${show(v2)} cm³**`]
      };
    })
  ];

  /* ---------- Grade 7 ---------- */
  G[7] = [
    // Areas -> lengths.
    () => tryQ(() => {
      const k = pick([1.5, 2, 2.5, 3, 4, 1.25]), a1 = ri(4, 60), a2 = a1 * k * k, l1 = ri(2, 15), l2 = l1 * k;
      if (!nice(a2) || !nice(l2)) return null;
      return {
        q: `Two triangles are mathematically similar. The smaller triangle has area ${a1} cm² and the larger triangle has area ${show(a2)} cm². The shortest side of the smaller triangle is ${l1} cm.`,
        parts: [{ label: "", q: "Work out the length of the shortest side of the larger triangle.", steps: [{ ask: "", ...exact(l2, "cm"),
          marks: [["M1", `for ${show(a2)} ÷ ${a1} (= ${show(k * k)})`], ["M1", `for √${show(k * k)} = ${show(k)}`], ["A1", `for ${show(l2)}`]],
          hint: "The area scale factor is k². Take the square root to get the length scale factor k." }] }],
        w: [`Area scale factor: ~${show(a2)} ÷ ${a1} = ${show(k * k)}~`, `Length scale factor: ~√${show(k * k)} = ${show(k)}~`, `~${l1} × ${show(k)} = ${show(l2)}~`, `**${show(l2)} cm**`]
      };
    }),
    // Volumes -> surface areas.
    () => tryQ(() => {
      const k = pick([2, 3, 1.5, 2.5, 4]), v1 = ri(10, 200), v2 = v1 * k ** 3, s1 = ri(20, 200), s2 = s1 * k * k;
      if (!nice(v2) || !nice(s2)) return null;
      return {
        q: `Solid A and solid B are mathematically similar. The volume of A is ${v1} cm³ and the volume of B is ${show(v2)} cm³. The surface area of A is ${s1} cm².`,
        parts: [{ label: "", q: "Work out the surface area of B.", steps: [{ ask: "", ...exact(s2, "cm²"),
          marks: [["M1", `for the volume scale factor ${show(k ** 3)}`], ["M1", `for the length scale factor ∛${show(k ** 3)} = ${show(k)}`], ["A1", `for ${show(s2)}`]],
          hint: "Volume scale factor = k³. Find k with a cube root, then use k² for areas." }] }],
        w: [`~${show(v2)} ÷ ${v1} = ${show(k ** 3)}~, so ~k = ∛${show(k ** 3)} = ${show(k)}~`, `Area scale factor: ~${show(k * k)}~`, `~${s1} × ${show(k * k)} = ${show(s2)}~`, `**${show(s2)} cm²**`]
      };
    }),
    // Similar bottles: capacity from height.
    () => tryQ(() => {
      const h1 = ri(10, 25), k = pick([1.2, 1.5, 0.8, 0.6, 1.4]), h2 = r1(h1 * k), c1 = ri(150, 900), c2 = c1 * k ** 3;
      if (!nice(h2) || Math.abs(c2 * 10 - Math.round(c2 * 10)) > 1e-6) return null;
      return {
        q: `Bottle A and bottle B are mathematically similar. Bottle A is ${h1} cm tall and holds ${c1} ml. Bottle B is ${show(h2)} cm tall.`,
        parts: [{ label: "", q: "Work out how much bottle B holds.", steps: [{ ask: "", ...exact(c2, "ml"),
          marks: [["M1", `for the length scale factor ${show(h2)} ÷ ${h1} = ${show(k)}`], ["M1", `for ${c1} × ${show(k)}³`], ["A1", `for ${show(c2)}`]],
          hint: "Capacity is a volume, so multiply by the cube of the length scale factor." }] }],
        w: [`~${show(h2)} ÷ ${h1} = ${show(k)}~`, `~${c1} × ${show(k)}³ = ${show(c2)}~`, `**${show(c2)} ml**`]
      };
    })
  ];

  /* ---------- Grade 8 ---------- */
  G[8] = [
    // Surface areas -> volume.
    () => tryQ(() => {
      const [p, q] = pick([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [1, 2], [1, 3]]), m = ri(2, 12), s1 = p * p * m, s2 = q * q * m, n = ri(1, 6), v1 = p ** 3 * n, v2 = q ** 3 * n;
      return {
        q: `Two solids, A and B, are mathematically similar. The surface area of A is ${s1} cm² and the surface area of B is ${s2} cm². The volume of B is ${v2} cm³.`,
        parts: [{ label: "", q: "Work out the volume of A.", steps: [{ ask: "", ...exact(v1, "cm³"),
          marks: [["M1", `for the area ratio ${s1} : ${s2}, or the length scale factor √(${s2}/${s1}) = ${q}/${p}`], ["M1", `for ${v2} × ({${p}/${q}})³`], ["A1", `for ${v1}`]],
          hint: "Use the surface areas to find the length scale factor, then cube it for volumes." }] }],
        w: [`Area scale factor (A to B): ~{${s2}/${s1}} = {${q * q}/${p * p}}~, so the length scale factor is ~{${q}/${p}}~`, `Volume of A: ~${v2} × ({${p}/${q}})³ = ${v2} × {${p ** 3}/${q ** 3}}~`, `**${v1} cm³**`]
      };
    }),
    // Area of the trapezium DBCE.
    () => tryQ(() => {
      const AD = ri(2, 8), DB = ri(1, 8), aADE = ri(3, 30), k = (AD + DB) / AD, aABC = aADE * k * k, trap = aABC - aADE;
      if (!nice(aABC)) return null;
      return {
        q: `ADB and AEC are straight lines. DE is parallel to BC. AD = ${AD} cm and DB = ${DB} cm. The area of triangle ADE is ${aADE} cm². ${NOTE1}`,
        svg: deTri(1 / k, { sides: {} }),
        parts: [{ label: "", q: "Work out the area of the trapezium DBCE.", steps: [{ ask: "", ...exact(trap, "cm²"),
          marks: [["M1", `for the length scale factor {${AD + DB}/${AD}}`], ["M1", `for the area of ABC: ${aADE} × ({${AD + DB}/${AD}})² (= ${show(aABC)})`], ["A1", `for ${show(trap)}`]],
          hint: "Find the area of triangle ABC first, then subtract the area of ADE.",
          award: t => { const v = window.IGX.num(String(t[0] || "")); return v && Math.abs(v.v - aABC) < 1e-6 ? 2 : 0; } }] }],
        w: [`AB = ${AD + DB} cm, so the scale factor is ~{${AD + DB}/${AD}}~`, `Area of ABC: ~${aADE} × ({${AD + DB}/${AD}})² = ${show(aABC)}~`, `~${show(aABC)} − ${aADE} = ${show(trap)}~`, `**${show(trap)} cm²**`]
      };
    }),
    // Cone cut parallel to its base.
    () => tryQ(() => {
      const H = ri(6, 30), [p, q] = pick([[1, 2], [1, 3], [2, 3], [3, 4], [2, 5]]), V = ri(20, 400) * q ** 3, h = H * p / q, Vs = V * (p / q) ** 3, Vf = V - Vs;
      if (!nice(h)) return null;
      return {
        q: `A solid cone has height ${H} cm and volume ${V} cm³. The cone is cut parallel to its base, ${show(h)} cm from the top, to make a small cone and a frustum.`,
        parts: [{ label: "", q: "Work out the volume of the frustum.", steps: [{ ask: "", ...exact(Vf, "cm³"),
          marks: [["M1", `for the length scale factor {${p}/${q}}`], ["M1", `for the small cone: ${V} × ({${p}/${q}})³ (= ${show(Vs)})`], ["A1", `for ${show(Vf)}`]],
          hint: "The small cone is similar to the whole cone. Find its volume, then subtract.",
          award: t => { const v = window.IGX.num(String(t[0] || "")); return v && Math.abs(v.v - Vs) < 1e-6 ? 2 : 0; } }] }],
        w: [`Scale factor: ~${show(h)} ÷ ${H} = {${p}/${q}}~`, `Small cone: ~${V} × {${p ** 3}/${q ** 3}} = ${show(Vs)}~`, `~${V} − ${show(Vs)} = ${show(Vf)}~`, `**${show(Vf)} cm³**`]
      };
    })
  ];

  /* ---------- Grade 9 ---------- */
  G[9] = [
    // Mass -> height.
    () => tryQ(() => {
      const [p, q] = pick([[2, 3], [3, 4], [3, 5], [4, 5], [1, 2], [2, 5]]), n = ri(1, 9), m1 = p ** 3 * n * 10, m2 = q ** 3 * n * 10, h2 = ri(4, 20) * q, h1 = h2 * p / q;
      return {
        q: `Two statues are mathematically similar and made of the same metal. The small statue has a mass of ${m1} g. The large statue has a mass of ${m2} g and a height of ${h2} cm.`,
        parts: [{ label: "", q: "Work out the height of the small statue.", steps: [{ ask: "", ...exact(h1, "cm"),
          marks: [["M1", `for the mass (volume) ratio ${m1} : ${m2} = ${p ** 3} : ${q ** 3}`], ["M1", `for the length scale factor ∛(${p ** 3}/${q ** 3}) = ${p}/${q}`], ["A1", `for ${show(h1)}`]] }] }],
        w: [`Mass is proportional to volume: ~{${m1}/${m2}} = {${p ** 3}/${q ** 3}}~`, `Length scale factor: ~∛{${p ** 3}/${q ** 3}} = {${p}/${q}}~`, `~${h2} × {${p}/${q}} = ${show(h1)}~`, `**${show(h1)} cm**`]
      };
    }),
    // Algebra with DE parallel to BC.
    () => tryQ(() => {
      const a = ri(2, 10), d = ri(2, 9), b = d + ri(1, 8), x = a * d / (b - d);
      if (!Number.isInteger(x * 2)) return null;
      return {
        q: `ADB and AEC are straight lines. DE is parallel to BC. AD = x cm, DB = ${a} cm, DE = ${d} cm and BC = ${b} cm. ${NOTE1}`,
        svg: deTri(d / b, { sides: { DE: cm(d), BC: cm(b) } }),
        parts: [{ label: "", q: "Work out the value of x.", steps: [{ ask: "", ...exact(x, "cm"), label: "x =",
          marks: [["M1", `for {x/x + ${a}} = {${d}/${b}}`], ["M1", `for ${b}x = ${d}(x + ${a})`], ["A1", `for ${show(x)}`]] }] }],
        w: [`~{x/x + ${a}} = {${d}/${b}}~`, `~${b}x = ${d}x + ${d * a}~`, `~${b - d}x = ${d * a}~`, `**x = ${show(x)}**`]
      };
    }),
    // Surface area ratio not a perfect square.
    () => tryQ(() => {
      const [p, q] = pick([[5, 6], [4, 7], [3, 7], [5, 8], [7, 9]]), m = ri(2, 6), s1 = p * p * m, s2 = q * q * m, v2 = q ** 3 * ri(1, 4), v1 = v2 * (p / q) ** 3;
      return {
        q: `Containers A and B are mathematically similar. The surface area of A is ${s1} cm² and the surface area of B is ${s2} cm². B has a capacity of ${v2} cm³.`,
        parts: [{ label: "", q: "Work out the capacity of A.", steps: [{ ask: "", ...exact(v1, "cm³"),
          marks: [["M1", `for √(${s1}/${s2}) = ${p}/${q}`], ["M1", `for ${v2} × (${p}/${q})³`], ["A1", `for ${show(v1)}`]] }] }],
        w: [`~{${s1}/${s2}} = {${p * p}/${q * q}}~, so the length scale factor is ~{${p}/${q}}~`, `~${v2} × {${p ** 3}/${q ** 3}} = ${show(v1)}~`, `**${show(v1)} cm³**`]
      };
    })
  ];

  window.IGPRAC.similarity = { cat: "geometry", name: "Similar shapes", blurb: "Lengths, areas and volumes of similar shapes and solids", grades: G };
})();
