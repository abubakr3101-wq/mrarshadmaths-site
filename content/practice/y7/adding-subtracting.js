// Self-marking practice: Year 7 Adding and subtracting. One generator per Sparx learning point.
(() => {
  const { ri, pick, show, money, shuffle } = window.PR;
  // How many columns carry when adding whole numbers (counts in units of 10^-dp).
  const carries = nums => { let c = 0, carry = 0; const L = Math.max(...nums.map(n => String(n).length)); for (let i = 0; i < L; i++) { const s = nums.reduce((a, n) => a + Math.floor(n / 10 ** i) % 10, carry); carry = Math.floor(s / 10); if (carry) c++; } return c; };
  const borrows = (a, b) => { let c = 0, br = 0; for (let i = 0; i < String(a).length; i++) { const d = Math.floor(a / 10 ** i) % 10 - br - Math.floor(b / 10 ** i) % 10; br = d < 0 ? 1 : 0; c += br; } return c; };
  const bigCarry = nums => { let carry = 0; const L = Math.max(...nums.map(n => String(n).length)); for (let i = 0; i < L; i++) { const s = nums.reduce((a, n) => a + Math.floor(n / 10 ** i) % 10, carry); carry = Math.floor(s / 10); if (carry >= 2) return true; } return false; };
  const find = (make, test) => { for (let k = 0; k < 400; k++) { const v = make(); if (test(v)) return v; } return make(); };
  const d = (N, dp) => N / 10 ** dp;
  const colHint = "Line up the digits in columns (and the decimal points). Start from the right.";
  const decHint = "Line up the decimal points. Fill any gaps with zeros, then work from the right.";

  window.PRACTICE["y7-adding-subtracting"] = {
    M928: [
      () => { const [a, b] = find(() => [ri(100, 899), ri(100, 899)], ([a, b]) => carries([a, b]) === 0);
        return { q: `Work out ~${a} + ${b}~`, kind: "num", ans: a + b, hint: colHint, w: ["Add each column: ones, then tens, then hundreds.", "No column makes 10 or more, so there is nothing to carry.", `**${a + b}**`] }; },
      () => { const [a, b] = find(() => [ri(100, 899), ri(11, 99)], ([a, b]) => carries([a, b]) === 1);
        return { q: `Work out ~${a} + ${b}~`, kind: "num", ans: a + b, hint: "Line up the ones under the ones. When a column makes 10 or more, carry 1 to the next column.", w: [`Line up ${b} under the tens and ones of ${a}.`, "One column makes 10 or more, so carry 1 into the next column.", `**${a + b}**`] }; },
      () => { const [unit, what] = pick([["m", "Three pieces of rope are"], ["g", "Three bags of flour weigh"], ["ml", "Three bottles hold"], ["km", "A runner runs on three days:"]]);
        const n = [ri(120, 480), ri(120, 480), ri(120, 480)], t = n[0] + n[1] + n[2];
        return { q: `${what} ${n[0]} ${unit}, ${n[1]} ${unit} and ${n[2]} ${unit}. What is the total?`, kind: "num", ans: t, unit, hint: colHint, w: [`~${n.join(" + ")}~`, "Add the three numbers in columns, carrying where you need to.", `**${t} ${unit}**`] }; },
      () => { const n = find(() => [ri(100, 999), ri(100, 999), ri(10, 999)], n => bigCarry(n) && carries(n) >= 2); const t = n[0] + n[1] + n[2];
        return { q: `Work out ~${n.join(" + ")}~`, kind: "num", ans: t, hint: "Add all three digits in each column. If a column makes 20 or more, carry 2.", w: ["Add the ones column first. It makes 20 or more, so write the ones digit and carry 2.", "Keep going column by column, adding in what you carried.", `**${t}**`] }; }
    ],
    M429: [
      () => { const dp = pick([1, 2]); const [A, B] = find(() => [ri(10 ** dp, 50 * 10 ** dp), ri(10 ** dp, 40 * 10 ** dp)], ([A, B]) => carries([A, B]) === 0 && A % 10 && B % 10);
        return { q: `Work out ~${show(d(A, dp))} + ${show(d(B, dp))}~`, kind: "num", ans: d(A + B, dp), hint: decHint, w: ["Line up the decimal points.", "Add each column from the right. Nothing needs carrying.", `**${show(d(A + B, dp))}**`] }; },
      () => { const [A, B] = find(() => [ri(100, 4999), ri(100, 4999)], ([A, B]) => carries([A, B]) === 2 && A % 10 && B % 10 && (A + B) % 10);
        return { q: `Work out ~${show(d(A, 2))} + ${show(d(B, 2))}~`, kind: "num", ans: d(A + B, 2), hint: decHint, w: ["Line up the decimal points.", "Two columns make 10 or more, so carry 1 each time.", `**${show(d(A + B, 2))}**`] }; },
      () => { const a = ri(105, 2499) / 100, b = ri(2, 30), item = pick([["a book", "a game"], ["a T-shirt", "a cap"], ["a lunch", "a cinema ticket"]]);
        return { q: `${item[0][0].toUpperCase() + item[0].slice(1)} costs ${money(a)} and ${item[1]} costs £${b}. What is the total cost?`, kind: "num", pre: "£", ans: a + b, dp: 2, hint: `£${b} is the same as ${money(b)}. Line up the decimal points.`, w: [`£${b} = ${money(b)}`, `~${money(a)} + ${money(b)} = ${money(a + b)}~`, `**${money(a + b)}**`] }; },
      () => { const items = shuffle([["Apples", ri(11, 39) / 10], ["Bread", ri(105, 299) / 100], ["Cheese", ri(1105, 1999) / 1000], ["Milk", ri(55, 99) / 100], ["Rice", ri(21, 49) / 10]]).slice(0, 4);
        const unit = "kg", pickd = shuffle(items).slice(0, 3), t = Math.round(pickd.reduce((a, x) => a + x[1], 0) * 1000) / 1000;
        const tbl = `<div class="tbl"><table><thead><tr><th>Item</th><th>Mass (kg)</th></tr></thead><tbody>${items.map(x => `<tr><td>${x[0]}</td><td>${show(x[1])}</td></tr>`).join("")}</tbody></table></div>`;
        return { q: `Use the table. Find the total mass of the ${pickd[0][0].toLowerCase()}, ${pickd[1][0].toLowerCase()} and ${pickd[2][0].toLowerCase()}.`, svg: tbl, kind: "num", ans: t, unit, hint: decHint, w: [`~${pickd.map(x => show(x[1])).join(" + ")}~`, "Line up the decimal points and fill gaps with zeros.", `**${show(t)} kg**`] }; },
      () => { const n = ri(3, 19), [A, B] = find(() => [ri(105, 999), ri(105, 999)], ([A, B]) => A % 10 + B % 10 >= 10 && Math.floor(A / 10) % 10 + Math.floor(B / 10) % 10 >= 9 && A % 10 && B % 10); const t = n + d(A + B, 2);
        return { q: `Work out ~${n} + ${show(d(A, 2))} + ${show(d(B, 2))}~`, kind: "num", ans: t, hint: `Write ${n} as ${n}.00 so all three numbers have 2 decimal places.`, w: [`${n} = ${n}.00`, "Add the hundredths, then the tenths (you may carry 2), then the ones.", `**${show(t)}**`] }; }
    ],
    M347: [
      () => { const [a, b] = find(() => [ri(120, 999), ri(10, 99)], ([a, b]) => borrows(a, b) === 0);
        return { q: `Work out ~${a} − ${b}~`, kind: "num", ans: a - b, hint: "Line up the ones and tens. Subtract each column, starting from the right.", w: ["Each top digit is bigger than the one below, so no exchanging.", `**${a - b}**`] }; },
      () => { const [a, b] = find(() => [ri(120, 999), ri(10, 99)], ([a, b]) => borrows(a, b) === 1);
        return { q: `Work out ~${a} − ${b}~`, kind: "num", ans: a - b, hint: "If a top digit is too small, exchange 1 ten for 10 ones (or 1 hundred for 10 tens).", w: ["One column needs exchanging: take 1 from the column on its left.", `**${a - b}**`] }; },
      () => { const [a, b] = find(() => [ri(200, 999), ri(11, 199)], ([a, b]) => borrows(a, b) >= 1);
        return { q: `Subtract ${b} from ${a}.`, kind: "num", ans: a - b, hint: `"Subtract ${b} from ${a}" means start with ${a} and take ${b} away.`, w: [`Subtract ${b} from ${a} means ~${a} − ${b}~`, `**${a - b}**`] }; },
      () => { const [a, b] = find(() => [ri(301, 999), ri(101, 299)], ([a, b]) => borrows(a, b) === 2 && Math.floor(a / 10) % 10 === 0);
        return { q: `Sam has £${a}. Sam spends £${b} on a bike. How much money does Sam have left?`, kind: "num", pre: "£", ans: a - b, hint: "Work out the subtraction in columns. The tens digit is 0, so exchange from the hundreds first.", w: [`~${a} − ${b}~`, "The ones need an exchange, but there are no tens, so exchange 1 hundred for 10 tens first.", `**£${a - b}**`] }; },
      () => { const [a, b] = find(() => [100 * ri(3, 9) + ri(0, 9), ri(101, 299)], ([a, b]) => Math.floor(a / 10) % 10 === 0 && a % 10 < b % 10 && a > b);
        const [x, y] = Math.random() < 0.5 ? [a, b] : [b, a];
        return { q: `Find the difference between ${x} and ${y}.`, kind: "num", ans: a - b, hint: "The difference is the bigger number take away the smaller number.", w: [`~${a} − ${b}~`, "There are no tens to exchange, so exchange from the hundreds into the tens, then from the tens into the ones.", `**${a - b}**`] }; }
    ],
    M152: [
      () => { const [A, B] = find(() => [ri(200, 9999), ri(100, 999)], ([A, B]) => A > B && borrows(A, B) === 0 && A % 10 && B % 10);
        return { q: `Work out ~${show(d(A, 2))} − ${show(d(B, 2))}~`, kind: "num", ans: d(A - B, 2), hint: decHint, w: ["Line up the decimal points.", "Subtract each column from the right. No exchanging needed.", `**${show(d(A - B, 2))}**`] }; },
      () => { const [A, B] = find(() => [ri(500, 4999), ri(100, 2999)], ([A, B]) => A > B && borrows(A, B) === 1);
        return { q: `A jacket costs ${money(A / 100)}. A shirt costs ${money(B / 100)}. What is the difference in price?`, kind: "num", pre: "£", ans: (A - B) / 100, dp: 2, hint: "Take the smaller price away from the bigger one. Line up the decimal points.", w: [`~${money(A / 100)} − ${money(B / 100)}~`, `**${money((A - B) / 100)}**`] }; },
      () => { const a = ri(51, 199) / 10, b = ri(101, 499) / 100; if (b >= a) return window.PRACTICE["y7-adding-subtracting"].M152[2]();
        const [u, what] = pick([["m", "A plank is %a m long. %b m is cut off. How long is the plank now?"], ["kg", "A bag of potatoes weighs %a kg. %b kg are used. How much is left?"], ["l", "A tank holds %a litres. %b litres leak out. How much is left?"]]);
        return { q: what.replace("%a", show(a)).replace("%b", show(b)), kind: "num", ans: Math.round((a - b) * 100) / 100, unit: u === "l" ? "litres" : u, hint: `Write ${show(a)} as ${a.toFixed(2)} so both numbers have 2 decimal places.`, w: [`${show(a)} = ${a.toFixed(2)}`, `~${a.toFixed(2)} − ${b.toFixed(2)} = ${show(Math.round((a - b) * 100) / 100)}~`, `**${show(Math.round((a - b) * 100) / 100)}**`] }; },
      () => { const a = ri(51, 199) / 10 + ri(1, 9) / 100, b = ri(11, 49) / 10; const r = Math.round((a - b) * 100) / 100;
        return { q: `Subtract ${show(b)} from ${show(a)}.`, kind: "num", ans: r, hint: `Start with ${show(a)} and take away ${show(b)}. Write ${show(b)} as ${b.toFixed(2)}.`, w: [`~${show(a)} − ${b.toFixed(2)}~`, `**${show(r)}**`] }; },
      () => { const a = ri(11, 60), b = ri(11, 99) / 10; const r = Math.round((a - b) * 10) / 10;
        return { q: `Work out ~${a} − ${show(b)}~`, kind: "num", ans: r, hint: `Write ${a} as ${a}.0. You will need to exchange from the tens into the ones, then into the tenths.`, w: [`${a} = ${a}.0`, `~${a}.0 − ${show(b)}~: exchange across the zero.`, `**${show(r)}**`] }; }
    ]
  };
})();
