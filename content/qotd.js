/* Question of the day (homepage).
   Questions come from UKMT junior papers: Junior Maths Challenge (JMC), Junior Kangaroo (JK)
   and Junior Mathematical Olympiad (JMO). Multiple-choice questions are asked without the
   options; the student types the answer instead.
   Each entry: src, q (HTML), fig (SVG or ""), hints[], ans (accepted answers, compared after
   tidying), unit (shown after the box), show (answer as displayed), sol (worked solution HTML). */
(function () {
  const Q = [
    {
      src: "Junior Maths Challenge 2025", num: 5,
      q: "The diagram shows the square <i>PQRS</i> and the equilateral triangle <i>PTS</i>.<br>What is the size of the angle <i>RPT</i>?",
      fig: `<svg viewBox="0 0 150 150" width="190" role="img" aria-label="Square PQRS with P top left, S top right, Q bottom left and R bottom right. Equilateral triangle PTS points down inside the square. The diagonal PR is drawn and angle RPT is shaded.">
        <g fill="none" stroke="#000" stroke-width="1.4" stroke-linejoin="round">
          <path d="M25 25 L40.6 40.6 A22 22 0 0 1 36 44.05 Z" fill="#aaa" stroke="none"/>
          <rect x="25" y="25" width="100" height="100"/>
          <path d="M25 25 L75 111.6 L125 25"/>
          <path d="M25 25 L125 125"/>
        </g>
        <g font-family="Times New Roman, serif" font-style="italic" font-size="15" fill="#000">
          <text x="10" y="22">P</text><text x="129" y="22">S</text>
          <text x="9" y="139">Q</text><text x="129" y="139">R</text>
          <text x="60" y="121">T</text>
        </g></svg>`,
      hints: [
        "What size is each angle in an equilateral triangle? That tells you angle <i>SPT</i>.",
        "<i>PR</i> is a diagonal of the square. It cuts the right angle at <i>P</i> exactly in half, so what is angle <i>SPR</i>?",
        "Angle <i>RPT</i> is the gap between those two angles: angle <i>SPT</i> &minus; angle <i>SPR</i>."
      ],
      ans: ["15"], unit: "&deg;", show: "15&deg;",
      sol: "Triangle <i>PTS</i> is equilateral, so angle <i>SPT</i> = 60&deg;.<br>The diagonal <i>PR</i> halves the 90&deg; angle at <i>P</i>, so angle <i>SPR</i> = 45&deg;.<br>Angle <i>RPT</i> = 60&deg; &minus; 45&deg; = <b>15&deg;</b>."
    }
  ];

  // Same question all day for everyone (Dubai date), moves on at midnight.
  const today = () => {
    const d = new Date(Date.now() + 4 * 3600e3);
    return { n: Math.floor(d.getTime() / 864e5), label: d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }) };
  };
  const t = today();
  const item = Q[t.n % Q.length];
  const st = { hints: 0, tries: 0, done: false, last: "", gave: false };

  const tidy = s => String(s).toLowerCase().replace(/[°\s]|deg(rees)?|cm|m\b/g, "").replace(/,/g, "");

  function body() {
    const H = item.hints;
    const hintList = H.slice(0, st.hints).map((h, i) => `<li><b>Hint ${i + 1}</b> ${h}</li>`).join("");
    const hintBtn = st.done ? "" : st.hints < H.length
      ? `<button class="btn qd-hint" type="button">${st.hints ? "Another hint" : "Need a hint?"}</button><span class="qd-left">${H.length - st.hints} hint${H.length - st.hints === 1 ? "" : "s"} left</span>`
      : `<span class="qd-left">No hints left</span>`;
    let fb = "";
    if (st.done && !st.gave) fb = `<div class="qd-fb good"><b>Correct! ${item.show}</b> ${st.hints ? "" : "And no hints. Brilliant!"}</div>`;
    else if (st.gave) fb = `<div class="qd-fb reveal">The answer is <b>${item.show}</b></div>`;
    else if (st.tries) fb = `<div class="qd-fb bad"><b>Not quite.</b> ${st.hints < H.length ? "Have another go, or take a hint." : "Have another go."}</div>`;
    const reveal = !st.done && st.tries >= 2 ? `<button class="qd-link qd-give" type="button">Show me the answer</button>` : "";
    return `
      <div class="qd-q">
        <div class="qd-text">${item.q}</div>
        ${item.fig ? `<div class="qd-fig">${item.fig}</div>` : ""}
      </div>
      ${hintList ? `<ol class="qd-hints">${hintList}</ol>` : ""}
      <div class="qd-hintrow">${hintBtn}</div>
      <form class="qd-ans" autocomplete="off">
        <label for="qd-in">Your answer</label>
        <span class="qd-box"><input id="qd-in" inputmode="decimal" value="${st.last.replace(/"/g, "&quot;")}" ${st.done ? "disabled" : ""}>${item.unit ? `<span class="qd-unit">${item.unit}</span>` : ""}</span>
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
        <span class="qd-date">${t.label}</span>
      </div>
      <p class="qd-src">From the ${item.src}, question ${item.num} &middot; &copy; UKMT</p>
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
    if (item.ans.some(a => tidy(a) === tidy(v))) st.done = true;
    redraw(true);
  });

  window.QOTD = { card };
})();
