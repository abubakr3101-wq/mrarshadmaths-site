/* Question of the day (homepage).
   Questions come from content/qotd-bank.js (UKMT junior papers). Multiple-choice questions are
   asked without their options: the student types the answer.
   Schedule: one question per day for everyone, changing at midnight Dubai time.
   Monday to Friday use the main pool, Saturday and Sunday use the harder pool (h: 1).
   Each pool is shuffled once (fixed order) and then followed day by day.
   For checking a particular question: add ?q=<id> to the address, e.g. ?q=jmc25-05. */
(function () {
  const BANK = window.QOTD_BANK || [];
  if (!BANK.length) { window.QOTD = { card: () => "" }; return; }

  const NAMES = { JMC: "Junior Maths Challenge", JK: "Junior Kangaroo", JMO: "Junior Mathematical Olympiad" };
  const DAY = 864e5, EPOCH = Date.UTC(2026, 11, 7); // Monday 7 December 2026

  // Fixed shuffle so competitions and years are mixed up.
  function shuffled(list) {
    const a = list.slice(); let s = 20261207;
    const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  const easy = shuffled(BANK.filter(q => !q.h)), hard = shuffled(BANK.filter(q => q.h));

  function pick() {
    const forced = new URLSearchParams(location.search).get("q");
    const dubai = new Date(Date.now() + 4 * 3600e3);
    const day = Date.UTC(dubai.getUTCFullYear(), dubai.getUTCMonth(), dubai.getUTCDate());
    const label = dubai.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
    if (forced && BANK.find(q => q.id === forced)) return { item: BANK.find(q => q.id === forced), label };
    // Count weekdays / weekend days from the start date up to today.
    const n = Math.round((day - EPOCH) / DAY);
    const weeks = Math.floor(n / 7), r = ((n % 7) + 7) % 7; // r: 0 = Monday ... 6 = Sunday
    const weekend = r >= 5;
    const idx = weekend ? weeks * 2 + (r - 5) : weeks * 5 + r;
    const pool = weekend ? hard : easy;
    return { item: pool[((idx % pool.length) + pool.length) % pool.length], label };
  }

  /* ---------- Marking ---------- */
  const UNITS = /(cm²|cm2|cm\^2|cm|mm|km\/h|kmh|kph|km|mph|kg|m²|m2|m|minutes|minute|mins|min|days|day|seconds|second|secs|s|pence|p|litres|l|%)$/;
  function norm(s) {
    s = String(s).toLowerCase().replace(/&[a-z]+;/g, "").replace(/[−–]/g, "-")
      .replace(/\s+/g, "").replace(/,/g, "").replace(/£/g, "").replace(/°|degrees?|deg/g, "");
    if (!/:/.test(s) && !/(am|pm|o'clock)$/.test(s)) s = s.replace(UNITS, "");
    return s;
  }
  function num(s) {
    let m;
    if ((m = s.match(/^(-?\d+)\/(\d+)$/))) return +m[1] / +m[2];
    if (/^-?\d*\.?\d+$/.test(s)) return +s;
    return null;
  }
  function isRight(input, q = item) {
    const a = norm(input);
    return q.ans.some(x => {
      const b = norm(x);
      if (a === b) return true;
      const p = num(a), q = num(b);
      return p !== null && q !== null && Math.abs(p - q) < 1e-9;
    });
  }

  /* ---------- Card ---------- */
  const { item, label } = pick();
  const st = { hints: 0, tries: 0, done: false, last: "", gave: false };
  const esc = s => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

  function body() {
    const H = item.hints, left = H.length - st.hints;
    const hintList = H.slice(0, st.hints).map((h, i) => `<li><b>Hint ${i + 1}</b> ${h}</li>`).join("");
    const hintBtn = st.done ? "" : left > 0
      ? `<button class="btn qd-hint" type="button">${st.hints ? "Another hint" : "Need a hint?"}</button><span class="qd-left">${left} hint${left === 1 ? "" : "s"} left</span>`
      : `<span class="qd-left">No hints left</span>`;
    let fb = "";
    if (st.done && !st.gave) fb = `<div class="qd-fb good"><b>Correct! ${item.show}</b>${st.hints ? "" : " And no hints. Brilliant!"}</div>`;
    else if (st.gave) fb = `<div class="qd-fb reveal">The answer is <b>${item.show}</b></div>`;
    else if (st.tries) fb = `<div class="qd-fb bad"><b>Not quite.</b> ${left > 0 ? "Have another go, or take a hint." : "Have another go."}</div>`;
    const reveal = !st.done && st.tries >= 2 ? `<button class="qd-link qd-give" type="button">Show me the answer</button>` : "";
    return `
      <div class="qd-q">
        <div class="qd-text">${item.q}</div>
        ${item.fig ? `<div class="qd-fig"><img src="img/qotd/${item.id}.png?v=1" width="${item.w}" alt="Diagram from the paper"></div>` : ""}
      </div>
      ${hintList ? `<ol class="qd-hints">${hintList}</ol>` : ""}
      <div class="qd-hintrow">${hintBtn}</div>
      <form class="qd-ans" autocomplete="off">
        <label for="qd-in">Your answer</label>
        <span class="qd-box"><input id="qd-in" value="${esc(st.last)}" ${st.done ? "disabled" : ""}>${item.unit ? `<span class="qd-unit">${item.unit}</span>` : ""}</span>
        ${st.done ? "" : `<button class="btn main" type="submit">Check</button>`}
      </form>
      ${fb}${reveal}
      ${st.done ? `<details class="qd-sol" ${st.gave ? "open" : ""}><summary>See the full solution</summary><p>${item.sol}</p></details>
        <p class="qd-next">A new question appears tomorrow.</p>` : ""}`;
  }

  function card() {
    return `<section class="qd" aria-labelledby="qd-h">
      <div class="qd-top">
        <h2 id="qd-h"><span>Question of the day</span></h2>
        <span class="qd-date">${label}</span>
      </div>
      <p class="qd-src">From the ${NAMES[item.c]} ${item.y}, question ${item.n} &middot; &copy; UKMT</p>
      <div class="qd-body">${body()}</div>
    </section>`;
  }

  function redraw(focus) {
    const b = document.querySelector(".qd-body");
    if (!b) return;
    b.innerHTML = body();
    if (focus && !st.done) document.getElementById("qd-in")?.focus();
  }

  document.addEventListener("click", e => {
    if (e.target.closest(".qd-hint")) { st.hints++; redraw(false); }
    else if (e.target.closest(".qd-give")) { st.done = st.gave = true; redraw(false); }
  });
  document.addEventListener("submit", e => {
    if (!e.target.classList.contains("qd-ans")) return;
    e.preventDefault();
    const v = document.getElementById("qd-in").value.trim();
    if (!v) return;
    st.last = v; st.tries++;
    if (isRight(v)) st.done = true;
    redraw(true);
  });

  window.QOTD = { card, isRight, easy, hard };
})();
