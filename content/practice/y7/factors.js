// Self-marking practice: Year 7 Factors and multiples, and Primes. One generator per Sparx learning point.
(() => {
  const { ri, pick, shuffle } = window.PR;
  const D = () => window.Y7D;
  const gcd = (a, b) => b ? gcd(b, a % b) : a, lcm = (a, b) => a * b / gcd(a, b);
  const facs = n => Array.from({ length: n }, (_, i) => i + 1).filter(d => n % d === 0);
  const isP = n => n > 1 && facs(n).length === 2;
  const PR = Array.from({ length: 100 }, (_, i) => i).filter(isP);
  const ord = ["first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth", "eleventh", "twelfth"];
  const mults = (n, k) => Array.from({ length: k }, (_, i) => n * (i + 1));
  const near = (n, lo, hi, not) => { const out = new Set(); while (out.size < 5) { const v = ri(lo, hi); if (!not(v)) out.add(v); } return [...out]; };
  const pf = n => { const o = []; for (let p = 2; n > 1; p++) while (n % p === 0) { o.push(p); n /= p; } return o; };

  window.PRACTICE["y7-factors-multiples"] = {
    M752: [
      () => { const n = ri(3, 12), s = ri(2, 6), l = mults(n, s + 4).slice(s - 1);
        return { q: "Write the next two numbers in this list of multiples.", line: `${l.slice(0, 3).join(", ")}, □, □`, kind: "multi", parts: [{ label: "Next", ans: l[3] }, { label: "Then", ans: l[4] }], hint: `The numbers go up in ${n}s.`, w: [`Add ${n} each time.`, `**${l[3]}, ${l[4]}**`] }; },
      () => { const n = ri(3, 15), l = mults(n, 4);
        return { q: `Write down the first four multiples of ${n}.`, kind: "multi", parts: l.map((v, i) => ({ label: ord[i], ans: v })), hint: `Multiples of ${n} are the numbers in the ${n} times table, starting with ${n} itself.`, w: [`${n} × 1, ${n} × 2, ${n} × 3, ${n} × 4`, `**${l.join(", ")}**`] }; },
      () => { const n = ri(3, 15), k = ri(5, 12);
        return { q: `What is the ${ord[k - 1]} multiple of ${n}?`, kind: "num", ans: n * k, hint: `The ${ord[k - 1]} multiple is ${n} × ${k}.`, w: [`~${n} × ${k} = ${n * k}~`, `**${n * k}**`] }; },
      () => { const n = ri(3, 9), k = ri(2, 3), yes = shuffle(Array.from({ length: 12 }, (_, i) => n * (i + 2))).slice(0, k), no = shuffle(near(n, 10, 12 * n, v => v % n === 0)).slice(0, 6 - k);
        return { q: `Choose the ${k} numbers that are multiples of ${n}.`, kind: "pick", opts: shuffle(yes.concat(no).map(String)), ans: yes.map(String), pickN: k, hint: `A multiple of ${n} divides by ${n} with no remainder.`, w: yes.map(v => `~${v} = ${n} × ${v / n}~`).concat(`**${yes.join(", ")}**`) }; },
      () => { const n = ri(4, 9), lo = n * ri(3, 6) + ri(1, n - 1), hi = lo + n * ri(2, 3) + ri(0, n - 1), ans = []; for (let v = lo; v <= hi; v++) if (v % n === 0) ans.push(v);
        const opts = new Set(ans.map(String)); while (opts.size < ans.length + 3) { const v = ri(lo - n, hi + n); if (v % n || v < lo || v > hi) opts.add(String(v)); }
        return { q: `Choose all the multiples of ${n} between ${lo} and ${hi}. There are ${ans.length}.`, kind: "pick", opts: [...opts].sort((a, b) => a - b), ans: ans.map(String), pickN: ans.length, hint: `Find the first multiple of ${n} after ${lo}, then keep adding ${n}.`, w: [`**${ans.join(", ")}**`] }; }
    ],
    M227: [
      () => { const n = ri(4, 15), l = mults(n, 5);
        return { q: `List the first five multiples of ${n}.`, kind: "multi", parts: l.map((v, i) => ({ label: ord[i], ans: v })), hint: `Count up in ${n}s.`, w: [`**${l.join(", ")}**`] }; },
      () => { const n = ri(6, 25), k = ri(3, 10);
        return { q: `What is the ${ord[k - 1]} multiple of ${n}?`, kind: "num", ans: n * k, hint: `Work out ${n} × ${k}.`, w: [`~${n} × ${k} = ${n * k}~`, `**${n * k}**`] }; },
      () => { let a, b; do { a = ri(2, 12); b = ri(a + 1, 15); } while (lcm(a, b) === a * b && Math.random() < 0.5 || lcm(a, b) > 90 || b % a === 0 && Math.random() < 0.7); const L = lcm(a, b);
        return { q: `Find the lowest common multiple (LCM) of ${a} and ${b}.`, kind: "num", ans: L, hint: "List the multiples of each number. The LCM is the first number in both lists.", w: [`${a}: ${mults(a, L / a).join(", ")}`, `${b}: ${mults(b, L / b).join(", ")}`, `**${L}**`] }; },
      () => { let a, b, c, L; do { [a, b, c] = [ri(2, 6), ri(3, 8), ri(4, 12)]; L = lcm(lcm(a, b), c); } while (new Set([a, b, c]).size < 3 || L > 120); const s = [a, b, c].sort((x, y) => x - y);
        return { q: `Find the LCM of ${s.join(", ").replace(/, (\d+)$/, " and $1")}.`, kind: "num", ans: L, hint: "List the multiples of the biggest number, and check each one against the other two.", w: [`Multiples of ${s[2]}: ${mults(s[2], L / s[2]).join(", ")}`, `${L} is the first one that ${s[0]} and ${s[1]} also go into.`, `**${L}**`] }; },
      () => { let a, b; do { a = ri(4, 12); b = ri(4, 15); } while (a === b || lcm(a, b) === Math.max(a, b) || lcm(a, b) > 90); const L = lcm(a, b), [txt, u] = pick([[`A bus leaves every ${a} minutes and a tram leaves every ${b} minutes. They both leave together now. How many minutes until they next leave together?`, "minutes"], [`One light flashes every ${a} seconds and another flashes every ${b} seconds. They flash together now. How many seconds until they next flash together?`, "seconds"], [`Along a path there is a red flag every ${a} metres and a blue flag every ${b} metres, both starting at 0 m. How far along is the next place with a red flag and a blue flag together?`, "m"]]);
        return { q: txt, kind: "num", ans: L, unit: u, hint: "This is a lowest common multiple (LCM) question.", w: [`${a}: ${mults(a, L / a).join(", ")}`, `${b}: ${mults(b, L / b).join(", ")}`, `**${L} ${u}**`] }; }
    ],
    M823: [
      () => { const n = ri(4, 99) * 3 + pick([0, 0, 1, 2]), ds = String(n).split("").map(Number), s = ds.reduce((a, b) => a + b, 0), ans = n % 3 === 0 ? "Yes" : "No";
        return { q: `Is ${n} divisible by 3? Use the digit sum test.`, kind: "pick", opts: ["Yes", "No"], ans: [ans], hint: "Add up the digits. If the total is a multiple of 3, the number is divisible by 3.", w: [`~${ds.join(" + ")} = ${s}~`, ans === "Yes" ? `${s} is a multiple of 3.` : `${s} is not a multiple of 3.`, `**${ans}**`] }; },
      () => { const n = pick([6, 8, 10, 14, 15, 21, 22, 26, 27, 33, 34, 35, 38, 39, 46, 51, 55, 57, 58, 65, 69, 77, 85, 87, 91, 95]), f = facs(n);
        return { q: `${n} has four factors. Write ${n} as a product of a factor pair that does not use 1.`, kind: "multi", parts: [{ label: "Smaller factor", ans: f[1] }, { label: "Larger factor", ans: f[2] }], hint: "Try dividing by 2, 3, 5, 7... until one goes in exactly.", w: [`Factor pairs: 1 × ${n} and ${f[1]} × ${f[2]}`, `**${f[1]} × ${f[2]}**`] }; },
      () => { const n = pick([24, 30, 40, 42, 54, 56, 66, 70, 78, 88]), f = facs(n), not = near(n, 2, n - 1, v => n % v === 0).slice(0, 4);
        return { q: `${n} has eight factors. Choose all eight.`, kind: "pick", opts: shuffle(f.concat(not)).map(String).sort((a, b) => a - b), ans: f.map(String), pickN: 8, hint: "Work in pairs: 1 × " + n + ", then try 2, 3, 4... Stop when the pairs meet.", w: [Array.from({ length: 4 }, (_, i) => `${f[i]} × ${f[7 - i]}`).join(", "), `**${f.join(", ")}**`] }; },
      () => { const r = pick([4, 5, 6, 7, 8, 9, 10]), n = r * r, f = facs(n);
        return { q: `How many factors does ${n} have?`, kind: "num", ans: f.length, hint: "List the factor pairs. A square number has one pair where both numbers are the same, so count it once.", w: [`Factors: ${f.join(", ")}`, `${r} × ${r} only counts once.`, `**${f.length}**`] }; }
    ],
    M698: [
      () => { let a, b; do { a = ri(12, 48); b = ri(12, 48); } while (a === b || gcd(a, b) < 2); const fa = facs(a), fb = facs(b), H = gcd(a, b);
        return { q: `The factors of ${a} are ${fa.join(", ")}. The factors of ${b} are ${fb.join(", ")}. What is the highest common factor (HCF) of ${a} and ${b}?`, kind: "num", ans: H, hint: "Find the biggest number that is in both lists.", w: [`Common factors: ${fa.filter(v => fb.includes(v)).join(", ")}`, `**${H}**`] }; },
      () => { let a, b, p; do { p = pick([2, 3, 5, 7]); a = p * ri(2, 9); b = p * ri(2, 9); } while (a === b || gcd(a, b) !== p); const fa = facs(a), fb = facs(b);
        return { q: `Find the HCF of ${a} and ${b}.`, kind: "num", ans: p, hint: "List the factors of each number and find the biggest one in both lists.", w: [`${a}: ${fa.join(", ")}`, `${b}: ${fb.join(", ")}`, `**${p}**`] }; },
      () => { let a, b, H; do { H = pick([4, 6, 8, 9, 10, 12]); a = H * ri(2, 7); b = H * ri(2, 7); } while (a === b || gcd(a, b) !== H || a > 90 || b > 90); const c = facs(a).filter(v => b % v === 0);
        return { q: `Find the HCF of ${a} and ${b}.`, kind: "num", ans: H, hint: "There are several common factors. You need the highest one.", w: [`Common factors: ${c.join(", ")}`, `**${H}**`] }; },
      () => { let a, b, c, H; do { H = pick([2, 3, 4, 5, 6]); [a, b, c] = [H * ri(2, 9), H * ri(2, 9), H * ri(2, 9)]; } while (new Set([a, b, c]).size < 3 || gcd(gcd(a, b), c) !== H); const s = [a, b, c].sort((x, y) => x - y);
        return { q: `Find the HCF of ${s[0]}, ${s[1]} and ${s[2]}.`, kind: "num", ans: H, hint: "Start with the factors of the smallest number, biggest first. Check each one goes into the other two.", w: [`Factors of ${s[0]}: ${facs(s[0]).join(", ")}`, `${H} goes into all three.`, `**${H}**`] }; },
      () => { let a, b, H; do { H = ri(3, 12); a = H * ri(2, 6); b = H * ri(2, 6); } while (a === b || gcd(a, b) !== H); const [x, y] = pick([["red pens", "blue pens"], ["apples", "oranges"], ["boys", "girls"]]);
        return { q: `There are ${a} ${x} and ${b} ${y}. They are shared into identical groups with nothing left over. What is the largest number of groups?`, kind: "num", ans: H, hint: "This is a highest common factor (HCF) question.", w: [`HCF of ${a} and ${b} is ${H}`, `**${H}**`] }; }
    ]
  };

  window.PRACTICE["y7-primes"] = {
    M322: [
      () => { const n = Math.random() < 0.5 ? pick(PR.filter(p => p > 10)) : pick([21, 27, 33, 39, 49, 51, 57, 63, 69, 77, 81, 87, 91, 93, 15, 25, 35, 45, 55, 65, 85, 95, 1]), ans = isP(n) ? "Yes" : "No", f = facs(n);
        return { q: `Is ${n} a prime number?`, kind: "pick", opts: ["Yes", "No"], ans: [ans], hint: "A prime number has exactly two factors: 1 and itself. Try dividing by 2, 3, 5 and 7.", w: [n === 1 ? "1 only has one factor, so it is not prime." : ans === "Yes" ? `${n} only has factors 1 and ${n}.` : `~${n} = ${f[1]} × ${n / f[1]}~, so it has more than two factors.`, `**${ans}**`] }; },
      () => { const lo = ri(1, 6) * 10, k = ri(2, 3), yes = shuffle(PR.filter(p => p >= lo && p < lo + 40)).slice(0, k), no = shuffle(Array.from({ length: 40 }, (_, i) => lo + i).filter(v => !isP(v) && v % 2 && v % 5)).slice(0, 6 - k);
        return { q: `Choose the ${k} prime numbers.`, kind: "pick", opts: shuffle(yes.concat(no)).map(String), ans: yes.map(String), pickN: k, hint: "Check each number for factors: try 3 and 7 especially.", w: no.map(v => `~${v} = ${facs(v)[1]} × ${v / facs(v)[1]}~`).concat(`**${yes.join(", ")}**`) }; }
    ],
    M108: [
      () => { let a, b; do { a = pick(PR.slice(0, 8)); b = pick(PR.slice(0, 10)); } while (a === b || a * b > 99); const n = a * b, s = [a, b].sort((x, y) => x - y);
        return { q: `Write ${n} as a product of two prime numbers.`, kind: "primes", ans: s, hint: "Find a prime that divides it. Is what's left prime too?", w: [`~${n} = ${s[0]} × ${s[1]}~`, `**${s[0]} × ${s[1]}**`] }; },
      () => { let f; do f = [pick([2, 3, 5]), pick([2, 3, 5, 7]), pick([3, 5, 7, 11])].sort((a, b) => a - b); while (new Set(f).size < 3 && Math.random() < 0.6 || f[0] * f[1] * f[2] > 200); const n = f.reduce((a, b) => a * b);
        return { q: `Write ${n} as a product of its prime factors.`, kind: "primes", ans: f, hint: "Split it into two factors, then keep splitting until every branch ends in a prime.", w: [`~${n} = ${f.join(" × ")}~`, `**${f.join(" × ")}**`], wsvg: D().ftree(n, `Factor tree for ${n}`) }; },
      () => { let f; do f = [pick([2, 3]), pick([2, 3, 5]), pick([2, 3, 5, 7]), pick([3, 5, 7])].sort((a, b) => a - b); while (f.reduce((a, b) => a * b) > 400); const n = f.reduce((a, b) => a * b);
        return { q: `Write ${n} as a product of its prime factors.`, kind: "primes", ans: f, hint: "Use a factor tree. Keep splitting until every branch ends in a prime.", w: [`~${n} = ${f.join(" × ")}~`, `**${f.join(" × ")}**`], wsvg: D().ftree(n, `Factor tree for ${n}`) }; },
      () => { const n = pick([8, 12, 16, 18, 20, 24, 27, 28, 32, 36, 40, 44, 45, 48, 50, 54, 56, 63, 72, 75, 80, 90, 98, 100, 108, 112, 120, 135, 144]), f = pf(n), sh = window.PRC.show({ kind: "primes", ans: f, index: true });
        return { q: `Write ${n} as a product of its prime factors. Give your answer in index form.`, kind: "primes", index: true, ans: f, hint: "Use a factor tree. Then write repeated primes as powers, like 2 × 2 × 2 = 2³.", w: [`~${n} = ${f.join(" × ")}~`, `**${sh}**`], wsvg: D().ftree(n, `Factor tree for ${n}`) }; },
      () => { const f = pf(pick([12, 18, 20, 24, 28, 36, 40, 45, 48, 60, 72, 84, 90, 100, 126, 150])), n = f.reduce((a, b) => a * b), sh = window.PRC.show({ kind: "primes", ans: f, index: true });
        return { q: `A number written as a product of its prime factors is ~${sh}~. What is the number?`, kind: "num", ans: n, hint: "Multiply the primes together. Work out any powers first.", w: [`~${f.join(" × ")} = ${n}~`, `**${n}**`] }; }
    ]
  };
})();
