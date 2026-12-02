// Self-marking practice: Year 7 Time. One generator per Sparx learning point.
(() => {
  const { ri, pick, shuffle, distinct } = window.PR;
  const D = () => window.Y7D;
  const pad = n => String(n).padStart(2, "0");
  const t24 = m => { m = ((m % 1440) + 1440) % 1440; return `${pad(Math.floor(m / 60))}:${pad(m % 60)}`; };
  const t12 = m => { m = ((m % 1440) + 1440) % 1440; const h = Math.floor(m / 60), mi = m % 60; return `${h % 12 || 12}:${pad(mi)} ${h < 12 ? "am" : "pm"}`; };
  const hm = m => `${Math.floor(m / 60)} hour${Math.floor(m / 60) === 1 ? "" : "s"}${m % 60 ? ` ${m % 60} minutes` : ""}`;
  const clockOf = (m, label) => D().clock({ h: Math.floor(m / 60) % 12, m: m % 60, r: 74 }, label || `Clock showing ${t12(m)}`);
  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const LEN = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  const th = d => d + (d % 10 === 1 && d !== 11 ? "st" : d % 10 === 2 && d !== 12 ? "nd" : d % 10 === 3 && d !== 13 ? "rd" : "th");
  const addDays = (d, m, n) => { d += n; while (d > LEN[m]) { d -= LEN[m]; m = (m + 1) % 12; } while (d < 1) { m = (m + 11) % 12; d += LEN[m]; } return [d, m]; };
  const ss = (a, b) => a.reduce((t, _, i) => t, 0);

  window.PRACTICE["y7-time"] = {
    M515: [
      () => { const h = ri(2, 9), toMin = Math.random() < 0.6; return toMin ? { q: `How many minutes are there in ${h} hours?`, kind: "num", ans: 60 * h, unit: "minutes", hint: "There are 60 minutes in 1 hour.", w: [`~${h} × 60 = ${60 * h}~`, `**${60 * h} minutes**`] }
        : { q: `How many hours is ${60 * h} minutes?`, kind: "num", ans: h, unit: "hours", hint: "There are 60 minutes in 1 hour.", w: [`~${60 * h} ÷ 60 = ${h}~`, `**${h} hours**`] }; },
      () => { const h = ri(1, 6), m = ri(5, 55); return { q: `Write ${h} hour${h > 1 ? "s" : ""} ${m} minutes in minutes.`, kind: "num", ans: 60 * h + m, unit: "minutes", hint: "Change the hours into minutes, then add the extra minutes.", w: [`~${h} × 60 = ${60 * h}~`, `~${60 * h} + ${m} = ${60 * h + m}~`, `**${60 * h + m} minutes**`] }; },
      () => { const m = ri(1, 9), s = ri(5, 55); return { q: `Write ${m} minute${m > 1 ? "s" : ""} ${s} seconds in seconds.`, kind: "num", ans: 60 * m + s, unit: "seconds", hint: "There are 60 seconds in 1 minute.", w: [`~${m} × 60 = ${60 * m}~`, `~${60 * m} + ${s} = ${60 * m + s}~`, `**${60 * m + s} seconds**`] }; },
      () => { const m = ri(1, 9), s = ri(1, 59), t = 60 * m + s; return { q: `Write ${t} seconds in minutes and seconds.`, kind: "multi", parts: [{ label: "Minutes", ans: m }, { label: "Seconds", ans: s }], hint: "How many lots of 60 seconds fit into it?", w: [`~${m} × 60 = ${60 * m}~`, `~${t} − ${60 * m} = ${s}~`, `**${m} minutes ${s} seconds**`] }; },
      () => { const h = ri(1, 6), m = ri(1, 59), t = 60 * h + m; return { q: `Write ${t} minutes in hours and minutes.`, kind: "multi", parts: [{ label: "Hours", ans: h }, { label: "Minutes", ans: m }], hint: "How many lots of 60 minutes fit into it?", w: [`~${h} × 60 = ${60 * h}~`, `~${t} − ${60 * h} = ${m}~`, `**${h} hours ${m} minutes**`] }; },
      () => { const w = ri(2, 12), toDays = Math.random() < 0.6; return toDays ? { q: `How many days are there in ${w} weeks?`, kind: "num", ans: 7 * w, unit: "days", hint: "There are 7 days in a week.", w: [`~${w} × 7 = ${7 * w}~`, `**${7 * w} days**`] }
        : { q: `How many weeks is ${7 * w} days?`, kind: "num", ans: w, unit: "weeks", hint: "There are 7 days in a week.", w: [`~${7 * w} ÷ 7 = ${w}~`, `**${w} weeks**`] }; },
      () => { const [f, v] = pick([["{1/2}", 12], ["{1/4}", 6], ["{3/4}", 18], ["{1/3}", 8], ["{2/3}", 16], ["{1/6}", 4], ["{1/8}", 3]]); return { q: `How many hours are there in ~${f}~ of a day?`, kind: "num", ans: v, unit: "hours", hint: "There are 24 hours in a day.", w: [`~${f} × 24 = ${v}~`, `**${v} hours**`] }; },
      () => { const [f, v] = pick([["{1/2}", 30], ["{1/4}", 15], ["{3/4}", 45], ["{1/3}", 20], ["{2/3}", 40], ["{1/5}", 12], ["{1/10}", 6], ["{1/6}", 10]]); return { q: `How many minutes are there in ~${f}~ of an hour?`, kind: "num", ans: v, unit: "minutes", hint: "There are 60 minutes in an hour.", w: [`~${f} × 60 = ${v}~`, `**${v} minutes**`] }; },
      () => { const h = ri(1, 3), m = ri(1, 59), t = (60 * h + m) * 60; return { q: `Write ${h} hour${h > 1 ? "s" : ""} ${m} minutes in seconds.`, kind: "num", ans: t, unit: "seconds", hint: "Change it all into minutes first, then × 60.", w: [`~${h} × 60 + ${m} = ${60 * h + m}~ minutes`, `~${60 * h + m} × 60 = ${t}~`, `**${window.PR.show(t)} seconds**`] }; }
    ],
    M892: [
      () => { const m = 60 * ri(1, 12) + pick([0, 30]); return { q: "What time does the clock show?", svg: clockOf(m), kind: "time", clock: true, ans: t24(m), show: t12(m).replace(/ [ap]m/, ""), label: "Time (like 4:30)", hint: "The short hand shows the hour. The long hand shows the minutes.", w: [m % 60 ? "The minute hand points to 6, so it is half past." : "The minute hand points to 12, so it is o'clock.", `**${t12(m).replace(/ [ap]m/, "")}**`] }; },
      () => { const h = ri(1, 12), past = Math.random() < 0.5, m = 60 * h + (past ? 15 : -15), name = `quarter ${past ? "past" : "to"} ${past ? h : h}`;
        const opts = shuffle([`quarter past ${h}`, `quarter to ${h}`, `quarter past ${h % 12 + 1}`, `quarter to ${h % 12 + 1}`]);
        return { q: "What time does the clock show?", svg: clockOf((m + 720) % 720 || 720), kind: "pick", opts, ans: [name], hint: "Quarter past: the minute hand points to 3. Quarter to: it points to 9.", w: [past ? `The minute hand points to 3, and the hour hand has just passed ${h}.` : `The minute hand points to 9, and the hour hand is nearly at ${h}.`, `**${name}**`] }; },
      () => { const m = 60 * ri(1, 12) + 5 * ri(1, 11); return { q: "What time does the clock show?", svg: clockOf(m), kind: "time", clock: true, ans: t24(m), show: t12(m).replace(/ [ap]m/, ""), label: "Time (like 4:25)", hint: "Each number on the clock is 5 minutes for the long hand.", w: [`The minute hand points to ${(m % 60) / 5}, which is ${m % 60} minutes.`, `**${t12(m).replace(/ [ap]m/, "")}**`] }; },
      () => { const m = ri(0, 1439); return { q: `Write ${t12(m)} using the 24 hour clock.`, kind: "time", ans: t24(m), label: "Time (like 14:35)", hint: "For pm times from 1 pm, add 12 to the hour. Always use 4 digits.", w: [m >= 780 ? `pm, so add 12 to the hour: ${Math.floor(m / 60) - 12} + 12 = ${Math.floor(m / 60)}` : m < 60 ? "12 am (midnight) is 00 in the 24 hour clock." : "Morning (or 12 pm) times keep the same hour.", `**${t24(m)}**`] }; },
      () => { const m = ri(0, 1439); return { q: `Write ${t24(m)} using the 12 hour clock.`, kind: "time", ans: t12(m), label: "Time (like 2:35 pm)", hint: "If the hour is 13 or more, take away 12 and use pm.", w: [m >= 780 ? `~${Math.floor(m / 60)} − 12 = ${Math.floor(m / 60) - 12}~, so pm` : m < 720 ? "Before 12:00, so am" : "12 something is after midday, so pm", `**${t12(m)}**`] }; },
      () => { const m = 60 * ri(13, 22) + ri(1, 59); if ((m % 60) % 5 === 0) return window.PRACTICE["y7-time"].M892[5]();
        return { q: "The clock shows a time in the afternoon or evening. Write the time using the 24 hour clock.", svg: clockOf(m), kind: "time", ans: t24(m), label: "Time (like 16:23)", hint: "Count the small marks for the minutes. Then add 12 to the hour because it is pm.", w: [`The clock shows ${t12(m).replace(/ pm/, "")}.`, `It is pm, so add 12 to the hour.`, `**${t24(m)}**`] }; }
    ],
    M627: [
      () => { const s = ri(7 * 60, 14 * 60) + 5 * ri(0, 11), d = 60 * ri(1, 4) + 5 * ri(1, 11); return { q: `A film starts at ${t24(s)}. It lasts ${hm(d)}. What time does it finish?`, kind: "time", ans: t24(s + d), label: "Time (like 14:35)", hint: "Add the hours first, then the minutes.", w: [`~${t24(s)} + ${Math.floor(d / 60)} h = ${t24(s + 60 * Math.floor(d / 60))}~`, `Add ${d % 60} minutes`, `**${t24(s + d)}**`] }; },
      () => { const e = ri(11 * 60, 20 * 60) + 5 * ri(0, 11), d = 60 * ri(1, 4) + 5 * ri(1, 11); return { q: `A train arrives at ${t24(e)}. The journey took ${hm(d)}. What time did it leave?`, kind: "time", ans: t24(e - d), label: "Time (like 09:35)", hint: "Count back the hours first, then the minutes.", w: [`~${t24(e)} − ${Math.floor(d / 60)} h = ${t24(e - 60 * Math.floor(d / 60))}~`, `Take away ${d % 60} minutes`, `**${t24(e - d)}**`] }; },
      () => { const s = 60 * ri(8, 18) + ri(35, 55), d = ri(10, 40); if (s % 60 + d < 60) return window.PRACTICE["y7-time"].M627[2]();
        return { q: `It is ${t24(s)}. What time will it be in ${d} minutes?`, kind: "time", ans: t24(s + d), label: "Time (like 14:35)", hint: `Count on to the next o'clock first: ${60 - s % 60} minutes gets you to ${t24(s - s % 60 + 60)}.`, w: [`${60 - s % 60} minutes takes you to ${t24(s - s % 60 + 60)}`, `${d - (60 - s % 60)} minutes more`, `**${t24(s + d)}**`] }; },
      () => { const s = 60 * ri(8, 18) + ri(5, 25), d = ri(s % 60 + 5, s % 60 + 40); return { q: `It is ${t24(s)}. What time was it ${d} minutes ago?`, kind: "time", ans: t24(s - d), label: "Time (like 14:35)", hint: `Count back to the o'clock first: ${s % 60} minutes takes you to ${t24(s - s % 60)}.`, w: [`${s % 60} minutes back to ${t24(s - s % 60)}`, `${d - s % 60} minutes more`, `**${t24(s - d)}**`] }; },
      () => { const s = ri(6 * 60, 15 * 60), d = ri(40, 300), e = s + d; return { q: `A coach leaves at ${t24(s)} and arrives at ${t24(e)}. How long is the journey?`, kind: "multi", parts: [{ label: "Hours", ans: Math.floor(d / 60) }, { label: "Minutes", ans: d % 60 }], hint: "Count on to the next o'clock, then the whole hours, then the rest.", w: [`From ${t24(s)} to ${t24(e)}`, `**${hm(d)}**`] }; },
      () => { const s = 60 * ri(1, 10) + 5 * ri(0, 11), d = 5 * ri(6, 18), e = s + d; if (e >= 720) return window.PRACTICE["y7-time"].M627[5]();
        return { q: "The clocks show when a lesson starts and ends. How long is the lesson, in minutes?", svg: D().clocks([{ h: Math.floor(s / 60), m: s % 60, cap: "Start" }, { h: Math.floor(e / 60), m: e % 60, cap: "End" }], `Start ${t12(s)}, end ${t12(e)}`), kind: "num", ans: d, unit: "minutes", hint: "Read both times, then count on from the start to the end.", w: [`Start ${t12(s).replace(/ [ap]m/, "")}, end ${t12(e).replace(/ [ap]m/, "")}`, `**${d} minutes**`] }; }
    ],
    M963: [
      ...[0, 1, 2, 3, 4].map(k => () => {
        const stops = shuffle(["Park Road", "High Street", "Station", "Library", "Hospital", "Market"]).slice(0, 4);
        const gaps = [ri(6, 18), ri(8, 22), ri(5, 15)], starts = [ri(7 * 60, 8 * 60), 0, 0].map((v, i, a) => v); starts[1] = starts[0] + ri(25, 50); starts[2] = starts[1] + ri(25, 50);
        const times = starts.map(st => { const r = [st]; gaps.forEach(g => r.push(r[r.length - 1] + g)); return r; });
        const tbl = `<div class="tbl"><table><tbody>${stops.map((s, i) => `<tr><th>${s}</th>${times.map(t => `<td>${t24(t[i])}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
        if (k === 0) { const a = ri(0, 1), b = ri(a + 2, 3), j = ri(0, 2), d = times[j][b] - times[j][a];
          return { q: `Use the bus timetable. How long does the bus that leaves ${stops[a]} at ${t24(times[j][a])} take to get to ${stops[b]}?`, svg: tbl, kind: "num", ans: d, unit: "minutes", hint: "Find both times in the same column, then find the difference.", w: [`${t24(times[j][a])} to ${t24(times[j][b])}`, `**${d} minutes**`] }; }
        if (k === 1) { const j = ri(0, 2), seg = ri(0, 2), now = times[j][seg] + ri(1, gaps[seg] - 1), left = times[j][3] - now;
          return { q: `Use the bus timetable. Jo is on the bus that left ${stops[0]} at ${t24(times[j][0])}. At ${t24(now)}, how many more minutes until the bus reaches ${stops[3]}?`, svg: tbl, kind: "num", ans: left, unit: "minutes", hint: `Find when that bus reaches ${stops[3]}, then count on from ${t24(now)}.`, w: [`It reaches ${stops[3]} at ${t24(times[j][3])}`, `From ${t24(now)} to ${t24(times[j][3])}`, `**${left} minutes**`] }; }
        if (k === 2) { const d = times[0][3] - times[0][0], s = times[2][0] + ri(20, 90);
          return { q: `Use the bus timetable. A later bus leaves ${stops[0]} at ${t24(s)} and takes the same time as the others. When does it reach ${stops[3]}?`, svg: tbl, kind: "time", ans: t24(s + d), label: "Time (like 09:35)", hint: `Work out how long the journey takes from the timetable first.`, w: [`Journey: ${t24(times[0][0])} to ${t24(times[0][3])} = ${d} minutes`, `~${t24(s)}~ + ${d} minutes`, `**${t24(s + d)}**`] }; }
        if (k === 3) { const d = times[0][3] - times[0][0], e = times[2][3] + ri(20, 90);
          return { q: `Use the bus timetable. A later bus reaches ${stops[3]} at ${t24(e)} and takes the same time as the others. When did it leave ${stops[0]}?`, svg: tbl, kind: "time", ans: t24(e - d), label: "Time (like 09:35)", hint: "Work out how long the journey takes, then count back.", w: [`Journey: ${d} minutes`, `~${t24(e)}~ − ${d} minutes`, `**${t24(e - d)}**`] }; }
        const walk = 5 * ri(2, 5), bus = 5 * ri(5, 12), arr = 60 * ri(8, 9) + 5 * ri(0, 11);
        return { q: `Kai walks for ${walk} minutes to the bus stop, then the bus takes ${bus} minutes. Kai needs to arrive at ${t24(arr)}. What is the latest time Kai can set off?`, kind: "time", ans: t24(arr - walk - bus), label: "Time (like 07:45)", hint: "Add the two times together, then count back from the arrival time.", w: [`~${walk} + ${bus} = ${walk + bus}~ minutes`, `~${t24(arr)}~ − ${walk + bus} minutes`, `**${t24(arr - walk - bus)}**`] };
      })
    ],
    M747: [
      () => { const m = ri(0, 11), start = ri(0, 6), d = ri(1, LEN[m]), ask = Math.random() < 0.4;
        const cal = D().cal({ title: MONTHS[m], start, days: LEN[m] }, `Calendar for ${MONTHS[m]}`);
        if (ask) return { q: `How many days are there in ${MONTHS[m]}?`, svg: cal, kind: "num", ans: LEN[m], unit: "days", hint: "Look at the last date on the calendar.", w: [`**${LEN[m]} days**`] };
        const day = DAYS[(start + d - 1) % 7];
        return { q: `Use the calendar. What day of the week is ${th(d)} ${MONTHS[m]}?`, svg: cal, kind: "pick", opts: DAYS, ans: [day], hint: "Find the date, then look up to the top of its column.", w: [`**${day}**`] }; },
      () => { const d = ri(1, 28), m = ri(0, 11), y = ri(2024, 2030), toNum = Math.random() < 0.6, num = `${pad(d)}/${pad(m + 1)}/${y}`;
        if (toNum) return { q: `Write ${th(d)} ${MONTHS[m]} ${y} in the form dd/mm/yyyy.`, kind: "word", ans: [num, `${d}/${m + 1}/${y}`], show: num, label: "Date (like 07/03/2025)", hint: `${MONTHS[m]} is month number ${m + 1}.`, w: [`${MONTHS[m]} is the ${th(m + 1)} month.`, `**${num}**`] };
        return { q: `Which date is ${num}?`, kind: "pick", opts: shuffle([`${th(d)} ${MONTHS[m]} ${y}`, `${th(m + 1)} ${MONTHS[d % 12]} ${y}`, `${th(d)} ${MONTHS[(m + 1) % 12]} ${y}`]).filter((v, i, a) => a.indexOf(v) === i), ans: [`${th(d)} ${MONTHS[m]} ${y}`], hint: "The day comes first, then the month number.", w: [`Month ${m + 1} is ${MONTHS[m]}.`, `**${th(d)} ${MONTHS[m]} ${y}**`] }; },
      () => { const m = ri(0, 11), d = ri(15, LEN[m]), n = ri(8, 25), [D2, M2] = addDays(d, m, n);
        return { q: `What is the date ${n} days after ${th(d)} ${MONTHS[m]}?`, kind: "date", ans: [D2, M2 + 1], label: "Date (like 4 June)", hint: `${MONTHS[m]} has ${LEN[m]} days.`, w: [`${LEN[m] - d} days takes you to ${th(LEN[m])} ${MONTHS[m]}`, `${n - (LEN[m] - d)} more days into ${MONTHS[M2]}`, `**${th(D2)} ${MONTHS[M2]}**`] }; },
      () => { const m = ri(0, 10), d1 = ri(5, 25), d2 = ri(3, 25), n = LEN[m] - d1 + d2;
        return { q: `How many days is it from ${th(d1)} ${MONTHS[m]} to ${th(d2)} ${MONTHS[m + 1]}?`, kind: "num", ans: n, unit: "days", hint: `${MONTHS[m]} has ${LEN[m]} days. Count to the end of ${MONTHS[m]} first.`, w: [`~${LEN[m]} − ${d1} = ${LEN[m] - d1}~ days to the end of ${MONTHS[m]}`, `~${LEN[m] - d1} + ${d2} = ${n}~`, `**${n} days**`] }; },
      () => { const m = ri(0, 11), d = ri(25, LEN[m]), wk = ri(1, 3), dy = ri(1, 6), n = 7 * wk + dy, [D2, M2] = addDays(d, m, -n);
        return { q: `What was the date ${wk} week${wk > 1 ? "s" : ""} and ${dy} day${dy > 1 ? "s" : ""} before ${th(d)} ${MONTHS[m]}?`, kind: "date", ans: [D2, M2 + 1], label: "Date (like 4 June)", hint: `${wk} week${wk > 1 ? "s" : ""} and ${dy} day${dy > 1 ? "s" : ""} is ${n} days.`, w: [`~${wk} × 7 + ${dy} = ${n}~ days`, `~${d} − ${n} = ${D2}~`, `**${th(D2)} ${MONTHS[M2]}**`] }; },
      () => { const m = ri(1, 11), d = ri(2, 20), wk = ri(2, 5), n = 7 * wk; if (n < d) return window.PRACTICE["y7-time"].M747[5](); const [D2, M2] = addDays(d, m, -n);
        return { q: `What was the date ${wk} weeks before ${th(d)} ${MONTHS[m]}?`, kind: "date", ans: [D2, M2 + 1], label: "Date (like 4 June)", hint: `${wk} weeks is ${n} days. ${MONTHS[(m + 11) % 12]} has ${LEN[(m + 11) % 12]} days.`, w: [`${wk} weeks = ${n} days`, `${d} days back takes you to the end of ${MONTHS[(m + 11) % 12]} (${th(LEN[(m + 11) % 12])})`, `${n - d} more days back`, `**${th(D2)} ${MONTHS[M2]}**`] }; }
    ]
  };
})();
