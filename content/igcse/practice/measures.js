// IGCSE grade practice: Compound measures (speed, density, pressure, rates). Original questions in the style of Edexcel 4MA1 Higher.
(() => {
  const { ri, pick, show } = window.PR;
  const { tryQ, r6, num, dp, part, name, safe } = window.IGK;
  const hm = m => `${Math.floor(m / 60)} hour${Math.floor(m / 60) === 1 ? "" : "s"}${m % 60 ? ` ${m % 60} minutes` : ""}`;
  const G = {};

  G[5] = [
    // Speed, distance, time with hours and minutes.
    () => tryQ(() => {
      const v = pick([["A train", 60, 140], ["A cyclist", 12, 30], ["A coach", 50, 90], ["A ferry", 20, 45]]), s = ri(v[1], v[2]), mins = pick([15, 20, 30, 40, 45, 50, 75, 90, 100, 105, 135, 150]);
      const d = r6(s * mins / 60); if (!Number.isInteger(d * 10)) return null;
      const ask = pick(["speed", "dist", "time"]);
      if (ask === "speed") return { q: `${v[0]} travels ${show(d)} km in ${hm(mins)}.`, parts: [part("", "Work out the average speed in km/h.", num(s, { unit: "km/h" }), [["M1", `for ${show(d)} ÷ ${show(r6(mins / 60))}`], ["A1", `for ${s}`]], "Change the time into hours first.")], w: [`~${hm(mins)} = ${show(r6(mins / 60))}~ hours`, `~${show(d)} ÷ ${show(r6(mins / 60))} = ${s}~`, `**${s} km/h**`] };
      if (ask === "dist") return { q: `${v[0]} travels at an average speed of ${s} km/h for ${hm(mins)}.`, parts: [part("", "How far does it travel?", num(d, { unit: "km" }), [["M1", `for ${s} × ${show(r6(mins / 60))}`], ["A1", `for ${show(d)}`]], "Distance = speed × time, with time in hours.")], w: [`~${s} × ${show(r6(mins / 60))} = ${show(d)}~`, `**${show(d)} km**`] };
      return { q: `${v[0]} travels ${show(d)} km at an average speed of ${s} km/h.`, parts: [part("", "How many minutes does the journey take?", num(mins, { unit: "minutes" }), [["M1", `for ${show(d)} ÷ ${s}`], ["A1", `for ${mins}`]], "Time = distance ÷ speed. Then change hours into minutes.")], w: [`~${show(d)} ÷ ${s} = ${show(r6(mins / 60))}~ hours`, `~${show(r6(mins / 60))} × 60 = ${mins}~`, `**${mins} minutes**`] };
    }),
    // Density: from a cuboid, a solid or a liquid.
    () => tryQ(() => {
      const mat = pick([["gold", 19.3], ["silver", 10.5], ["iron", 7.9], ["aluminium", 2.7], ["oak", 0.75], ["glass", 2.5]]);
      const l = ri(2, 12), w = ri(2, 10), h = ri(1, 8), V = l * w * h, M = r6(V * mat[1]);
      if (Math.random() < 0.5) return { q: `A solid cuboid of ${mat[0]} measures ${l} cm by ${w} cm by ${h} cm. The density of ${mat[0]} is ${show(mat[1])} g/cm³.`,
        parts: [part("", "Work out the mass of the cuboid.", num(M, { unit: "g" }), [["M1", `for volume ${V}`], ["M1", `for ${V} × ${show(mat[1])}`], ["A1", `for ${show(M)}`]], "Find the volume first. Mass = density × volume.")],
        w: [`~V = ${l} × ${w} × ${h} = ${V}~ cm³`, `~${V} × ${show(mat[1])} = ${show(M)}~`, `**${show(M)} g**`] };
      const ask = pick(["den", "vol"]);
      return ask === "den" ? { q: `A piece of metal has a mass of ${show(M)} g and a volume of ${V} cm³.`, parts: [part("", "Work out the density of the metal.", num(mat[1], { unit: "g/cm³" }), [["M1", `for ${show(M)} ÷ ${V}`], ["A1", `for ${show(mat[1])}`]], "Density = mass ÷ volume.")], w: [`~${show(M)} ÷ ${V} = ${show(mat[1])}~`, `**${show(mat[1])} g/cm³**`] }
        : { q: `The density of ${mat[0]} is ${show(mat[1])} g/cm³. A ${mat[0]} ornament has a mass of ${show(M)} g.`, parts: [part("", "Work out the volume of the ornament.", num(V, { unit: "cm³" }), [["M1", `for ${show(M)} ÷ ${show(mat[1])}`], ["A1", `for ${V}`]], "Volume = mass ÷ density.")], w: [`~${show(M)} ÷ ${show(mat[1])} = ${V}~`, `**${V} cm³**`] };
    }),
    // Pressure.
    () => tryQ(() => {
      const a = ri(2, 8) / 10, b = ri(2, 9) / 10, A = r6(a * b), F = ri(5, 60) * 10, P = r6(F / A); if (!Number.isInteger(P * 10)) return null;
      const thing = pick(["box", "crate", "statue", "machine"]);
      const rev = Math.random() < 0.4;
      return { q: rev ? `A ${thing} rests on a rectangular face that measures ${show(a)} m by ${show(b)} m. The pressure on the ground is ${show(P)} newtons/m². Pressure = force ÷ area.` : `A ${thing} rests on a rectangular face that measures ${show(a)} m by ${show(b)} m. The ${thing} exerts a force of ${F} newtons on the ground. Pressure = force ÷ area.`,
        parts: [rev ? part("", `Work out the force the ${thing} exerts on the ground.`, num(F, { unit: "newtons" }), [["M1", `for area ${show(A)}`], ["M1", `for ${show(P)} × ${show(A)}`], ["A1", `for ${F}`]], "Force = pressure × area.")
          : part("", "Work out the pressure on the ground.", num(P, { unit: "newtons/m²" }), [["M1", `for area ${show(A)}`], ["M1", `for ${F} ÷ ${show(A)}`], ["A1", `for ${show(P)}`]], "Find the area first.")],
        w: [`Area = ~${show(a)} × ${show(b)} = ${show(A)}~ m²`, rev ? `~${show(P)} × ${show(A)} = ${F}~` : `~${F} ÷ ${show(A)} = ${show(P)}~`, `**${rev ? F + " newtons" : show(P) + " newtons/m²"}**`] };
    })
  ];

  G[6] = [
    // Average speed over two parts of a journey.
    () => tryQ(() => {
      const who = name(), s1 = ri(4, 16) * 5, m1 = pick([20, 30, 40, 45, 90]), s2 = ri(4, 16) * 5, d2 = ri(5, 60), d1 = r6(s1 * m1 / 60), t2 = r6(d2 / s2 * 60);
      if (!Number.isInteger(t2) || s1 === s2) return null;
      const avg = r6((d1 + d2) / ((m1 + t2) / 60)); if (!safe(avg, 1)) return null;
      const A = Math.round(avg * 10) / 10;
      return { q: `${who} drives for ${m1} minutes at an average speed of ${s1} km/h. ${who} then drives ${d2} km at an average speed of ${s2} km/h.`,
        parts: [part("", "Work out the average speed for the whole journey. Give your answer correct to 1 decimal place.", dp(avg, 1, { unit: "km/h" }), [["M1", `for ${show(d1)} km in the first part`], ["M1", `for ${t2} minutes in the second part`], ["M1", `for ${show(d1 + d2)} ÷ ${show(r6((m1 + t2) / 60))}`], ["A1", `for ${A.toFixed(1)}`]], "Average speed = total distance ÷ total time.")],
        w: [`First part: ~${s1} × ${show(r6(m1 / 60))} = ${show(d1)}~ km`, `Second part: ~${d2} ÷ ${s2} = ${show(r6(t2 / 60))}~ hours ~= ${t2}~ minutes`, `~${show(d1 + d2)} ÷ ${show(r6((m1 + t2) / 60))} = ${show(avg, 3)}…~`, `**${A.toFixed(1)} km/h**`] };
    }),
    // Converting compound units.
    () => tryQ(() => {
      const t = pick(["kmh", "ms", "dens"]);
      if (t === "kmh") { const veh = pick([["A car", 4, 14], ["A high-speed train", 20, 36], ["A cyclist", 2, 5]]), v = ri(veh[1], veh[2]) * 9; const ms = v / 3.6;
        return { q: `${veh[0]} travels at ${v} km/h.`, parts: [part("", "Change this speed to metres per second.", num(ms, { unit: "m/s" }), [["M1", `for ${v} × 1000 or ÷ 3600`], ["A1", `for ${show(ms)}`]], "1 km = 1000 m and 1 hour = 3600 seconds.")], w: [`~${v} × 1000 ÷ 3600 = ${show(ms)}~`, `**${show(ms)} m/s**`] }; }
      if (t === "ms") { const ms = ri(2, 40) * 5; const kmh = ms * 3.6;
        return { q: `A cheetah can run at ${ms} metres per second.`.replace("cheetah", pick(["cheetah", "racing car", "speedboat"])), parts: [part("", "Change this speed to kilometres per hour.", num(kmh, { unit: "km/h" }), [["M1", `for ${ms} × 3600 or ÷ 1000`], ["A1", `for ${show(kmh)}`]], "Work out how far it goes in an hour, in km.")], w: [`~${ms} × 3600 ÷ 1000 = ${show(kmh)}~`, `**${show(kmh)} km/h**`] }; }
      const d = ri(5, 120) / 10;
      return { q: `The density of a liquid is ${show(d)} g/cm³.`, parts: [part("", "Change this density to kg/m³.", num(d * 1000, { unit: "kg/m³" }), [["M1", "for × 1 000 000 or ÷ 1000"], ["A1", `for ${show(d * 1000)}`]], "1 m³ = 1 000 000 cm³ and 1 kg = 1000 g.")], w: [`~${show(d)} × 1 000 000 ÷ 1000 = ${show(d * 1000)}~`, `**${show(d * 1000)} kg/m³**`] };
    }),
    // Rate of flow: filling a tank.
    () => tryQ(() => {
      const l = ri(4, 12) * 10, w = ri(3, 8) * 10, h = ri(3, 10) * 10, L = l * w * h / 1000, rate = pick([4, 5, 6, 8, 10, 12, 15, 20, 25]), t = L / rate;
      if (!Number.isInteger(t) || t < 10) return null;
      const half = Math.random() < 0.4, need = half ? L / 2 : L, tt = need / rate; if (!Number.isInteger(tt)) return null;
      return { q: `A water tank is a cuboid ${l} cm long, ${w} cm wide and ${h} cm high. The tank is empty. Water flows into the tank at a rate of ${rate} litres per minute. 1 litre = 1000 cm³.`,
        parts: [part("", `How many minutes does it take to fill the tank${half ? " to half of its height" : ""}?`, num(tt, { unit: "minutes" }), [["M1", `for volume ${l * w * h} cm³`], ["M1", `for ${show(need)} litres`], ["A1", `for ${tt}`]], "Find the volume in litres first.")],
        w: [`~V = ${l} × ${w} × ${h} = ${l * w * h}~ cm³ ~= ${show(L)}~ litres`, half ? `Half: ~${show(need)}~ litres` : "", `~${show(need)} ÷ ${rate} = ${tt}~`, `**${tt} minutes**`].filter(Boolean) };
    })
  ];

  G[7] = [
    // Density of an alloy or mixture.
    () => tryQ(() => {
      const A = pick([["copper", 8.9], ["zinc", 7.1], ["tin", 7.3], ["lead", 11.3]]), B = pick([["nickel", 8.8], ["aluminium", 2.7], ["iron", 7.9]]);
      const byMass = Math.random() < 0.5, va = ri(20, 200), vb = ri(20, 200);
      const ma = r6(va * A[1]), mb = r6(vb * B[1]), den = r6((ma + mb) / (va + vb)); if (!safe(den, 2)) return null;
      const D = Math.round(den * 100) / 100;
      return { q: byMass ? `An alloy is made from ${show(ma)} g of ${A[0]} and ${show(mb)} g of ${B[0]}. The density of ${A[0]} is ${show(A[1])} g/cm³. The density of ${B[0]} is ${show(B[1])} g/cm³.` : `An alloy is made from ${va} cm³ of ${A[0]} and ${vb} cm³ of ${B[0]}. The density of ${A[0]} is ${show(A[1])} g/cm³. The density of ${B[0]} is ${show(B[1])} g/cm³.`,
        parts: [part("", "Work out the density of the alloy. Give your answer correct to 2 decimal places.", dp(den, 2, { unit: "g/cm³" }), [["M1", byMass ? `for ${va} or ${vb} (volumes)` : `for ${show(ma)} or ${show(mb)} (masses)`], ["M1", `for ${show(ma + mb)} ÷ ${va + vb}`], ["A1", `for ${D.toFixed(2)}`]], byMass ? "Find the volume of each metal." : "Find the mass of each metal.")],
        w: [byMass ? `Volumes: ~${show(ma)} ÷ ${show(A[1])} = ${va}~ and ~${show(mb)} ÷ ${show(B[1])} = ${vb}~` : `Masses: ~${va} × ${show(A[1])} = ${show(ma)}~ and ~${vb} × ${show(B[1])} = ${show(mb)}~`, `~${show(ma + mb)} ÷ ${va + vb} = ${show(den, 4)}…~`, `**${D.toFixed(2)} g/cm³**`] };
    }),
    // Pressure changes: smallest face, or change of area.
    () => tryQ(() => {
      const d = [ri(2, 9) / 10, ri(2, 9) / 10, ri(2, 9) / 10].sort((x, y) => x - y); if (d[0] === d[1] || d[1] === d[2]) return null;
      const F = ri(10, 90) * 10, P = r6(F / (d[0] * d[1])); if (!Number.isInteger(P)) return null;
      return { q: `A box in the shape of a cuboid measures ${show(d[0])} m by ${show(d[1])} m by ${show(d[2])} m. The box exerts a force of ${F} newtons on the ground. Pressure = force ÷ area.`,
        parts: [part("", "The box can rest on any of its faces. Work out the greatest possible pressure the box exerts on the ground.", num(P, { unit: "newtons/m²" }), [["M1", `for using the smallest face, ${show(d[0])} × ${show(d[1])}`], ["M1", `for ${F} ÷ ${show(r6(d[0] * d[1]))}`], ["A1", `for ${show(P)}`]], "The greatest pressure comes from the smallest area.")],
        w: [`Smallest face: ~${show(d[0])} × ${show(d[1])} = ${show(r6(d[0] * d[1]))}~ m²`, `~${F} ÷ ${show(r6(d[0] * d[1]))} = ${show(P)}~`, `**${show(P)} newtons/m²**`] };
    })
  ];

  window.IGPRAC.measures = { cat: "number", name: "Compound measures", blurb: "Speed, density, pressure and rates of flow", grades: G };
})();
