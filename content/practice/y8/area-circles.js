// Self-marking practice: Year 8 Area of parallelograms and trapeziums, units of area, and circles. One generator per Sparx learning point.
(() => {
  const { ri, pick, show, shuffle } = window.PR;
  const D = () => window.Y7D;
  const r6 = v => Math.round(v * 1e6) / 1e6;
  const cm = v => `${show(v)} cm`;
  const NS = "The diagram is not drawn to scale.";
  const again = (L, k, i) => window.PRACTICE[L][k][i]();
  const ht = (a, b, lab, o = {}) => ({ a, b, dash: true, lab, ...o });

  /* ---------- Parallelograms and trapeziums ---------- */
  // Parallelogram, base b along the bottom, height h, slant offset s (drawing units).
  const para = (b, h, s, labs, hl, extra = "") => D().shp({ pts: [[0, h], [b, h], [b + s, 0], [s, 0]], labs, segs: [ht([s, 0], [s, h], hl, { dx: 0, dy: 0, a2: "start" })], extra: () => extra }, "Parallelogram with its base and perpendicular height marked. " + NS);
  const paraV = (b, h, s, labs, hl) => D().shp({ pts: [[0, s], [0, s + b], [h, b], [h, 0]], labs, segs: [ht([0, s], [h, s], hl, { dy: -14 })] }, "Parallelogram drawn on its side, with its base and perpendicular height marked. " + NS);
  // Trapezium: bottom side a, top side c (offset o), height h.
  const trap = (a, c, o, h, labs, hl) => D().shp({ pts: [[0, h], [a, h], [o + c, 0], [o, 0]], labs, segs: [ht([o, 0], [o, h], hl)] }, "Trapezium with its parallel sides and perpendicular height marked. " + NS);

  window.PRACTICE["y8-area-units"] = {
    M291: [
      () => { const b = ri(4, 15), h = ri(3, 10); return { q: `Work out the area of the parallelogram. ${NS}`, svg: para(b, h * 0.7, 2, [cm(b)], cm(h)), kind: "num", ans: b * h, unit: "cm²", hint: "Area of a parallelogram = base × perpendicular height.", w: [`~${b} × ${h} = ${b * h}~`, `**${b * h} cm²**`] }; },
      () => { const b = ri(5, 15), h = ri(3, 9), sl = h + ri(1, 4); return { q: `Work out the area of the parallelogram. ${NS}`, svg: para(b, h * 0.7, 2.5, [cm(b), cm(sl)], cm(h)), kind: "num", ans: b * h, unit: "cm²", hint: "Use the perpendicular height, not the sloping side.", w: [`The ${sl} cm side is not needed.`, `~${b} × ${h} = ${b * h}~`, `**${b * h} cm²**`] }; },
      () => { const b = ri(4, 12), h = ri(3, 9), sl = h + ri(1, 3); return { q: `Work out the area of the parallelogram. ${NS}`, svg: paraV(b * 0.7, h * 0.7, 1.5, [cm(b), "", "", cm(sl)].slice(0, 1), cm(h)), kind: "num", ans: b * h, unit: "cm²", hint: "The base can be any side. The height must be at right angles to it.", w: [`~${b} × ${h} = ${b * h}~`, `**${b * h} cm²**`] }; },
      () => { const b = ri(4, 15), h = ri(3, 12); return { q: `A parallelogram has an area of ${b * h} cm². Its base is ${b} cm. Work out its perpendicular height.`, kind: "num", ans: h, unit: "cm", hint: "Area = base × height, so height = area ÷ base.", w: [`~${b * h} ÷ ${b} = ${h}~`, `**${h} cm**`] }; }
    ],
    M705: [
      () => { const c = ri(3, 9), a = c + 2 * ri(1, 4), h = ri(2, 9); const A = (a + c) / 2 * h; return { q: `Work out the area of the trapezium. ${NS}`, svg: trap(a, c, (a - c) / 2, h * 0.7, [cm(a), "", cm(c)], cm(h)), kind: "num", ans: A, unit: "cm²", hint: "Area = (a + b) ÷ 2 × h, where a and b are the parallel sides.", w: [`~(${a} + ${c}) ÷ 2 × ${h}~`, `~${show((a + c) / 2)} × ${h} = ${show(A)}~`, `**${show(A)} cm²**`] }; },
      () => { const a = ri(3, 8), c = a + 2 * ri(1, 3), h = ri(2, 9), A = (a + c) / 2 * h; return { q: `Work out the area of the trapezium. ${NS}`, svg: trap(a, c, -(c - a) / 2, h * 0.7, [cm(a), "", cm(c)], cm(h)), kind: "num", ans: A, unit: "cm²", hint: "Add the two parallel sides, halve, then multiply by the height.", w: [`~(${a} + ${c}) ÷ 2 × ${h}~`, `~${show((a + c) / 2)} × ${h} = ${show(A)}~`, `**${show(A)} cm²**`] }; },
      () => { const c = ri(3, 9), a = c + ri(2, 5), h = ri(3, 8), sl = Math.ceil(Math.hypot(a - c, h)) + ri(0, 1), A = (a + c) / 2 * h; return { q: `Work out the area of the trapezium. ${NS}`, svg: D().shp({ pts: [[0, h * 0.7], [a, h * 0.7], [c, 0], [0, 0]], labs: [cm(a), cm(sl), cm(c), cm(h)], ra: [0, 3] }, "Right-angled trapezium with all four sides labelled. " + NS), kind: "num", ans: A, unit: "cm²", hint: "The height is the side at right angles to the parallel sides. The sloping side is not needed.", w: [`The ${sl} cm side is not needed.`, `~(${a} + ${c}) ÷ 2 × ${h} = ${show(A)}~`, `**${show(A)} cm²**`] }; },
      () => { const c = ri(3, 8), a = c + 2 * ri(1, 3), h = ri(3, 9), sl = h + ri(1, 3), A = (a + c) / 2 * h, o = (a - c) / 2; return { q: `Work out the area of the trapezium. ${NS}`, svg: D().shp({ pts: [[0, 0], [0, a * 0.7], [h * 0.7, (o + c) * 0.7], [h * 0.7, o * 0.7]], labs: [cm(a), cm(sl), cm(c)], segs: [ht([0, o * 0.7], [h * 0.7, o * 0.7], cm(h), { dy: -14 })] }, "Trapezium on its side, parallel sides upright, with the height marked. " + NS), kind: "num", ans: A, unit: "cm²", hint: "Find the two parallel sides. The height is at right angles to them.", w: [`Parallel sides ${a} cm and ${c} cm. The ${sl} cm side is not needed.`, `~(${a} + ${c}) ÷ 2 × ${h} = ${show(A)}~`, `**${show(A)} cm²**`] }; },
      () => { const a = ri(4, 14), c = ri(2, 12), h = ri(2, 10); if (a === c || (a + c) % 2) return again("y8-area-units", "M705", 4); const A = (a + c) / 2 * h; return { q: `A trapezium has an area of ${A} cm². Its parallel sides are ${a} cm and ${c} cm. Work out its perpendicular height.`, kind: "num", ans: h, unit: "cm", hint: "Area = (a + b) ÷ 2 × h. Work out (a + b) ÷ 2 first, then divide the area by it.", w: [`~(${a} + ${c}) ÷ 2 = ${(a + c) / 2}~`, `~${A} ÷ ${(a + c) / 2} = ${h}~`, `**${h} cm**`] }; }
    ],
    M728: [
      () => { const [thing, u] = pick([["a football pitch", "m²"], ["a stamp", "mm²"], ["a page of a book", "cm²"], ["a country", "km²"], ["a classroom floor", "m²"], ["a fingernail", "mm²"], ["a phone screen", "cm²"], ["a city", "km²"]]); return { q: `Which unit would be best for measuring the area of ${thing}?`, kind: "pick", opts: ["mm²", "cm²", "m²", "km²"], ans: [u], hint: "Think about how big the object is.", w: [`**${u}**`] }; },
      () => { const v = ri(2, 90), to = Math.random() < 0.5; return to ? { q: `Convert ${v} cm² into mm².`, kind: "num", ans: v * 100, unit: "mm²", hint: "1 cm² = 10 mm × 10 mm = 100 mm².", w: [`~${v} × 100 = ${show(v * 100)}~`, `**${show(v * 100)} mm²**`] } : { q: `Convert ${show(v * 100)} mm² into cm².`, kind: "num", ans: v, unit: "cm²", hint: "1 cm² = 100 mm², so divide by 100.", w: [`~${show(v * 100)} ÷ 100 = ${v}~`, `**${v} cm²**`] }; },
      () => { const v = r6(ri(11, 999) / 10), to = Math.random() < 0.5; return to ? { q: `Convert ${show(v)} cm² into mm².`, kind: "num", ans: r6(v * 100), unit: "mm²", hint: "Multiply by 100.", w: [`~${show(v)} × 100 = ${show(r6(v * 100))}~`, `**${show(r6(v * 100))} mm²**`] } : { q: `Convert ${show(r6(v))} mm² into cm².`, kind: "num", ans: r6(v / 100), unit: "cm²", hint: "Divide by 100.", w: [`~${show(v)} ÷ 100 = ${show(r6(v / 100))}~`, `**${show(r6(v / 100))} cm²**`] }; },
      () => { const v = r6(ri(2, 90) / pick([1, 10])), to = Math.random() < 0.5; return to ? { q: `Convert ${show(v)} m² into cm².`, kind: "num", ans: r6(v * 10000), unit: "cm²", hint: "1 m² = 100 cm × 100 cm = 10 000 cm².", w: [`~${show(v)} × 10 000 = ${show(r6(v * 10000))}~`, `**${show(r6(v * 10000))} cm²**`] } : { q: `Convert ${show(r6(v * 10000))} cm² into m².`, kind: "num", ans: v, unit: "m²", hint: "1 m² = 10 000 cm², so divide by 10 000.", w: [`~${show(r6(v * 10000))} ÷ 10 000 = ${show(v)}~`, `**${show(v)} m²**`] }; },
      () => { const c = ri(4, 9) * 10, a = c + 2 * ri(1, 4) * 10, h = ri(3, 9) * 10, A = (a + c) / 2 * h; return { q: `Work out the area of the trapezium in m². ${NS}`, svg: trap(a / 10, c / 10, (a - c) / 20, h * 0.07, [cm(a), "", cm(c)], cm(h)), kind: "num", ans: r6(A / 10000), unit: "m²", hint: "Work out the area in cm², then divide by 10 000.", w: [`~(${a} + ${c}) ÷ 2 × ${h} = ${show(A)}~ cm²`, `~${show(A)} ÷ 10 000 = ${show(r6(A / 10000))}~`, `**${show(r6(A / 10000))} m²**`] }; },
      () => { const L = r6(ri(11, 49) / 10), w = ri(2, 9) * 10, A = r6(L * 100 * w); return { q: `A rectangular rug is ${show(L)} m long and ${w} cm wide. Work out its area in cm².`, kind: "num", ans: A, unit: "cm²", hint: "Change both lengths into the same unit first.", w: [`~${show(L)} m = ${show(r6(L * 100))} cm~`, `~${show(r6(L * 100))} × ${w} = ${show(A)}~`, `**${show(A)} cm²**`] }; },
      () => { const v = r6(ri(2, 90) / pick([1, 10])), to = Math.random() < 0.5; return to ? { q: `Convert ${show(v)} km² into m².`, kind: "num", ans: r6(v * 1e6), unit: "m²", hint: "1 km² = 1000 m × 1000 m = 1 000 000 m².", w: [`~${show(v)} × 1 000 000 = ${show(r6(v * 1e6))}~`, `**${show(r6(v * 1e6))} m²**`] } : { q: `Convert ${show(r6(v * 1e6))} m² into km².`, kind: "num", ans: v, unit: "km²", hint: "1 km² = 1 000 000 m², so divide by 1 000 000.", w: [`~${show(r6(v * 1e6))} ÷ 1 000 000 = ${show(v)}~`, `**${show(v)} km²**`] }; }
    ]
  };

  /* ---------- Circles ---------- */
  const { svg, ln, t, defs } = window.D, INK = "#17223b", BL = "#1d4ed8", SH = "rgba(29,78,216,0.28)";
  const cx = 120, cy = 110, R = 80, pt = a => [cx + R * Math.cos(a * Math.PI / 180), cy - R * Math.sin(a * Math.PI / 180)];
  const arcP = (a1, a2) => { const [x1, y1] = pt(a1), [x2, y2] = pt(a2), large = ((a2 - a1 + 360) % 360) > 180 ? 1 : 0; return `M${x1},${y1} A${R},${R} 0 ${large} 0 ${x2},${y2}`; };
  // Draw a circle with one part picked out in blue.
  function circFig(part, o = {}) {
    let s = defs + `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#fff" stroke="${INK}" stroke-width="2"/>`;
    const a = o.a ?? ri(0, 359), span = o.span ?? ri(60, 130), b = a + span;
    if (part === "radius") s += ln(cx, cy, ...pt(a), { c: BL, w: 4 });
    if (part === "diameter") s += ln(...pt(a), ...pt(a + 180), { c: BL, w: 4 });
    if (part === "circumference") s += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${BL}" stroke-width="5"/>`;
    if (part === "chord") s += ln(...pt(a), ...pt(b), { c: BL, w: 4 });
    if (part === "tangent") { const [x, y] = pt(a), dx = -Math.sin(a * Math.PI / 180) * 90, dy = -Math.cos(a * Math.PI / 180) * 90; s += ln(x - dx, y - dy, x + dx, y + dy, { c: BL, w: 4 }); }
    if (/arc$/.test(part)) { const [p, q] = part === "major arc" ? [b, a + 360] : [a, b]; s += `<path d="${arcP(p, q)}" fill="none" stroke="${BL}" stroke-width="6"/>`; }
    if (/sector$/.test(part)) { const [p, q] = part === "major sector" ? [b, a + 360] : [a, b]; s += `<path d="M${cx},${cy} L${pt(p).join(",")} ${arcP(p, q).replace(/^M[^A]+/, "")} Z" fill="${SH}" stroke="${BL}" stroke-width="2.5"/>`; }
    if (/segment$/.test(part)) { const [p, q] = part === "major segment" ? [b, a + 360] : [a, b]; s += `<path d="${arcP(p, q)} Z" fill="${SH}" stroke="${BL}" stroke-width="2.5"/>`; }
    s += `<circle cx="${cx}" cy="${cy}" r="3.5" fill="${INK}"/>`;
    return D().big(svg(240, 220, s, o.label || `A circle with one part shown in blue.`, 240));
  }
  // A circle with its radius or diameter labelled.
  function circLab(kind, lab) {
    const a = 20, [x, y] = pt(a);
    let s = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="rgba(29,78,216,0.10)" stroke="${INK}" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="3.5" fill="${INK}"/>`;
    if (kind === "r") s += ln(cx, cy, x, y, { w: 2.5 }) + t((cx + x) / 2, (cy + y) / 2 - 14, lab, { size: 16, b: true });
    else { const [x2, y2] = pt(a + 180); s += ln(x2, y2, x, y, { w: 2.5 }) + t(cx + 10, cy - 18, lab, { size: 16, b: true }); }
    return D().big(svg(240, 220, s, `A circle with its ${kind === "r" ? "radius" : "diameter"} labelled ${lab}. Not drawn to scale.`, 240));
  }
  function semiLab(lab) {
    const s = `<path d="M${cx - R},${cy + 30} A${R},${R} 0 0 1 ${cx + R},${cy + 30} Z" fill="rgba(29,78,216,0.10)" stroke="${INK}" stroke-width="2"/>` + t(cx, cy + 46, lab, { size: 16, b: true });
    return D().big(svg(240, 170, s, `A semicircle with diameter ${lab}. Not drawn to scale.`, 240));
  }
  const d1 = v => { const a = Math.round(v * 10) / 10; return { kind: "num", ans: a, dp: 1, show: a.toFixed(1) }; };
  const piBtn = "Use the π button on your calculator. Round to 1 decimal place.";
  const PART3 = ["radius", "diameter", "circumference"];

  window.PRACTICE["y8-circles-y8"] = {
    M595: [
      () => { const p = pick(PART3); return { q: "What is the name of the part of the circle shown in blue?", svg: circFig(p), kind: "pick", opts: PART3, ans: [p], hint: "Radius: centre to edge. Diameter: edge to edge through the centre. Circumference: all the way round.", w: [`**${p}**`] }; },
      () => { const v = ri(2, 40), toR = Math.random() < 0.5; return toR ? { q: `A circle has a diameter of ${2 * v} cm. What is its radius?`, kind: "num", ans: v, unit: "cm", hint: "The radius is half of the diameter.", w: [`~${2 * v} ÷ 2 = ${v}~`, `**${v} cm**`] } : { q: `A circle has a radius of ${v} cm. What is its diameter?`, kind: "num", ans: 2 * v, unit: "cm", hint: "The diameter is twice the radius.", w: [`~${v} × 2 = ${2 * v}~`, `**${2 * v} cm**`] }; },
      () => { const p = pick(["chord", "tangent"]), O = ["chord", "tangent", "radius", "diameter"]; return { q: "What is the name of the line shown in blue?", svg: circFig(p), kind: "pick", opts: O, ans: [p], hint: "A chord joins two points on the circle. A tangent touches the circle at one point.", w: [`**${p}**`] }; },
      () => { const p = pick(["arc", "sector", "segment"]), O = ["arc", "sector", "segment", "chord"]; return { q: "What is the name of the part shown in blue?", svg: circFig(p === "arc" ? "minor arc" : "minor " + p), kind: "pick", opts: O, ans: [p], hint: "Arc: part of the circumference. Sector: a slice made by two radii. Segment: cut off by a chord.", w: [`**${p}**`] }; },
      () => { const p = pick(["major arc", "minor arc"]); return { q: "Is the arc shown in blue a major arc or a minor arc?", svg: circFig(p), kind: "pick", opts: ["major arc", "minor arc"], ans: [p], hint: "A major arc is more than half the circumference. A minor arc is less than half.", w: [`**${p}**`] }; },
      () => { const p = pick(["major sector", "minor sector", "major segment", "minor segment"]); return { q: "What is the name of the shaded part?", svg: circFig(p), kind: "pick", opts: ["major sector", "minor sector", "major segment", "minor segment"], ans: [p], hint: "Sectors are made by two radii; segments by a chord. Major means more than half.", w: [`**${p}**`] }; }
    ],
    M169: [
      () => { const d = ri(3, 30); return { q: `Work out the circumference of the circle. ${piBtn}`, svg: circLab("d", cm(d)), ...d1(Math.PI * d), unit: "cm", hint: "Circumference = π × diameter.", w: [`~π × ${d} = ${(Math.PI * d).toFixed(4)}…~`, `**${(Math.round(Math.PI * d * 10) / 10).toFixed(1)} cm**`] }; },
      () => { const r = ri(2, 20); return { q: `Work out the circumference of the circle. ${piBtn}`, svg: circLab("r", cm(r)), ...d1(2 * Math.PI * r), unit: "cm", hint: "Double the radius to get the diameter, then multiply by π.", w: [`Diameter: ~${2 * r}~ cm`, `~π × ${2 * r} = ${(2 * Math.PI * r).toFixed(4)}…~`, `**${(Math.round(2 * Math.PI * r * 10) / 10).toFixed(1)} cm**`] }; },
      () => { const r = r6(ri(15, 150) / 10); return { q: `A circle has a radius of ${show(r)} m. Work out its circumference. ${piBtn}`, ...d1(2 * Math.PI * r), unit: "m", hint: "Circumference = 2 × π × radius.", w: [`~2 × π × ${show(r)} = ${(2 * Math.PI * r).toFixed(4)}…~`, `**${(Math.round(2 * Math.PI * r * 10) / 10).toFixed(1)} m**`] }; },
      () => { const d = ri(3, 30); return { q: "Work out the circumference of the circle. Give your answer in terms of π.", svg: circLab("d", cm(d)), kind: "pi", ans: d, unit: "cm", hint: "Circumference = π × diameter. Write the number in front of π.", w: [`~π × ${d} = ${d}π~`, `**${d}π cm**`] }; },
      () => { const r = ri(2, 20); return { q: "Work out the circumference of the circle. Give your answer in terms of π.", svg: circLab("r", cm(r)), kind: "pi", ans: 2 * r, unit: "cm", hint: "The diameter is double the radius. Circumference = π × diameter.", w: [`Diameter: ~${2 * r}~ cm`, `**${2 * r}π cm**`] }; },
      () => { const C = r6(ri(100, 999) / 10), d = C / Math.PI; return { q: `A circle has a circumference of ${show(C)} cm. Work out its diameter and its radius. ${piBtn}`, kind: "multi", parts: [{ label: "Diameter", ...d1(d), unit: "cm" }, { label: "Radius", ...d1(d / 2), unit: "cm" }], hint: "Diameter = circumference ÷ π. Then halve it for the radius.", w: [`~${show(C)} ÷ π = ${d.toFixed(4)}…~`, `~${d.toFixed(4)}… ÷ 2 = ${(d / 2).toFixed(4)}…~`, `**${(Math.round(d * 10) / 10).toFixed(1)} cm and ${(Math.round(d * 5) / 10).toFixed(1)} cm**`] }; },
      () => { const [thing, lo, hi] = pick([["bicycle wheel", 150, 230], ["round table", 300, 500], ["hula hoop", 200, 300], ["clock face", 60, 120]]), C = ri(lo, hi), r = C / Math.PI / 2; return { q: `The circumference of a ${thing} is ${C} cm. Work out the radius of the ${thing}. ${piBtn}`, ...d1(r), unit: "cm", hint: "Divide by π to get the diameter, then halve it.", w: [`~${C} ÷ π = ${(C / Math.PI).toFixed(4)}…~`, `~÷ 2 = ${r.toFixed(4)}…~`, `**${(Math.round(r * 10) / 10).toFixed(1)} cm**`] }; }
    ],
    M231: [
      () => { const r = ri(2, 15); return { q: `Work out the area of the circle. ${piBtn}`, svg: circLab("r", cm(r)), ...d1(Math.PI * r * r), unit: "cm²", hint: "Area = π × radius².", w: [`~π × ${r}² = ${(Math.PI * r * r).toFixed(4)}…~`, `**${(Math.round(Math.PI * r * r * 10) / 10).toFixed(1)} cm²**`] }; },
      () => { const d = 2 * ri(2, 15) + pick([0, 1]), r = d / 2; return { q: `Work out the area of the circle. ${piBtn}`, svg: circLab("d", cm(d)), ...d1(Math.PI * r * r), unit: "cm²", hint: "Halve the diameter to get the radius first.", w: [`Radius: ~${d} ÷ 2 = ${show(r)}~`, `~π × ${show(r)}² = ${(Math.PI * r * r).toFixed(4)}…~`, `**${(Math.round(Math.PI * r * r * 10) / 10).toFixed(1)} cm²**`] }; },
      () => { const d = 2 * ri(2, 12), r = d / 2, A = Math.PI * r * r / 2; return { q: `Work out the area of the semicircle. ${piBtn}`, svg: semiLab(cm(d)), ...d1(A), unit: "cm²", hint: "Find the area of the whole circle, then halve it.", w: [`Radius: ~${r}~ cm`, `~π × ${r}² ÷ 2 = ${A.toFixed(4)}…~`, `**${(Math.round(A * 10) / 10).toFixed(1)} cm²**`] }; },
      () => { const r = ri(2, 15); return { q: "Work out the area of the circle. Give your answer in terms of π.", svg: circLab("r", cm(r)), kind: "pi", ans: r * r, unit: "cm²", hint: "Area = π × radius². Square the radius.", w: [`~π × ${r}² = ${r * r}π~`, `**${r * r}π cm²**`] }; },
      () => { const d = 2 * ri(2, 12); return { q: `A circle has a diameter of ${d} cm. Work out its area. Give your answer in terms of π.`, kind: "pi", ans: d * d / 4, unit: "cm²", hint: "Halve the diameter to get the radius, then square it.", w: [`Radius: ~${d / 2}~ cm`, `~π × ${d / 2}² = ${d * d / 4}π~`, `**${d * d / 4}π cm²**`] }; },
      () => { const A = ri(20, 900), r = Math.sqrt(A / Math.PI); return { q: `A circle has an area of ${A} cm². Work out its radius. ${piBtn}`, ...d1(r), unit: "cm", hint: "Divide the area by π, then square root.", w: [`~${A} ÷ π = ${(A / Math.PI).toFixed(4)}…~`, `~√${(A / Math.PI).toFixed(4)}… = ${r.toFixed(4)}…~`, `**${(Math.round(r * 10) / 10).toFixed(1)} cm**`] }; },
      () => { const A = ri(20, 900), r = Math.sqrt(A / Math.PI); return { q: `A circle has an area of ${A} cm². Work out its diameter. ${piBtn}`, ...d1(2 * r), unit: "cm", hint: "Divide by π and square root to get the radius. Then double it.", w: [`~√(${A} ÷ π) = ${r.toFixed(4)}…~`, `~× 2 = ${(2 * r).toFixed(4)}…~`, `**${(Math.round(2 * r * 10) / 10).toFixed(1)} cm**`] }; }
    ]
  };
})();
