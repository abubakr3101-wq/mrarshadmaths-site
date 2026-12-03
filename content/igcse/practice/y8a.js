/* Year 8 Accelerated: IGCSE practice cut down to Mr Arshad's subtopics only.
   One hidden practice set per subtopic, id "y8a-<topic id>-<section letter>", using the same section letters
   as the topic page and the stretch sheet. Each set reuses existing IGCSE generators (gens: [topic, grade, index])
   and picks real past paper questions from IGPAST.topics (past: [topic, [indices]]).
   Loaded after every other practice file. Hidden, so not listed on the IGCSE practice page. */
(function () {
  const P = window.IGPRAC, PT = (window.IGPAST && window.IGPAST.topics) || {};
  const SETS = {
    quadratics: {
      a: { gens: [["quadratics", 5, 0], ["quadratics", 5, 2], ["quadratics", 6, 1], ["quadratics", 6, 2], ["quadratics", 6, 3], ["quadratics", 6, 4], ["quadratics", 7, 4], ["quadratics", 8, 3]], past: ["quadratics", [0, 2, 5, 6, 11, 12, 13]] },
      b: { gens: [["quadratics", 7, 0], ["expand", 7, 0]] },
      c: { gens: [["quadratics", 8, 0], ["quadratics", 9, 0]], past: ["quadratics", [15, 16, 18, 20, 22, 23, 25, 26, 27]] },
      d: { gens: [["quadratics", 7, 1], ["quadratics", 7, 3]], past: ["quadratics", [17]] },
      e: { past: ["quadratics", [19, 28]] }
    },
    proportion: {
      a: { gens: [["proportion", 7, 2]] },
      b: { gens: [["proportion", 6, 0], ["proportion", 6, 1], ["proportion", 6, 2], ["proportion", 7, 0], ["proportion", 7, 1], ["proportion", 7, 2], ["proportion", 8, 1], ["proportion", 8, 2], ["proportion", 9, 1]], past: ["proportion", [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13, 14, 15, 16]] },
      c: { gens: [["proportion", 8, 0], ["proportion", 9, 0], ["proportion", 9, 2]] },
      d: { past: ["proportion", [11]] }
    },
    "similarity-congruence": {
      a: { gens: [["congruence", 6, 0], ["congruence", 7, 0], ["congruence", 7, 1], ["congruence", 8, 0]] },
      b: { gens: [["similarity", 5, 0], ["similarity", 5, 2]], past: ["similarity", [1, 2, 3, 5, 6, 7]] },
      c: { gens: [["similarity", 6, 0], ["similarity", 6, 2], ["similarity", 7, 0], ["similarity", 7, 1], ["similarity", 7, 2], ["similarity", 8, 0], ["similarity", 9, 0], ["similarity", 9, 2]], past: ["similarity", [12, 13, 14, 16, 17, 20, 21, 22, 23, 24, 28, 30]] },
      d: { gens: [["similarity", 5, 1], ["similarity", 6, 1], ["similarity", 8, 1], ["similarity", 9, 1]], past: ["similarity", [9, 10]] },
      e: { gens: [["similarity", 8, 2]], past: ["similarity", [15, 19, 25, 29]] }
    },
    sequences: {
      b: { gens: [["sequences", 5, 0], ["sequences", 5, 1], ["sequences", 5, 3], ["sequences", 5, 4], ["sequences", 6, 0], ["sequences", 6, 3], ["sequences", 7, 4]], past: ["sequences", [0, 1, 2, 3, 4]] },
      c: { gens: [["sequences", 7, 2], ["sequences", 8, 0], ["sequences", 8, 2]] }
    },
    "equation-of-a-line": {
      a: { past: ["coords", [0, 6]] },
      b: { gens: [["lines", 5, 0], ["coords", 7, 1], ["coords", 8, 0]], past: ["coords", [16]] },
      c: { gens: [["lines", 5, 2], ["lines", 6, 4]], past: ["coords", [5, 9, 12, 15]] },
      d: { gens: [["lines", 5, 1]] },
      e: { gens: [["lines", 6, 0], ["lines", 6, 3]], past: ["coords", [11, 18]] },
      f: { gens: [["lines", 6, 1]], past: ["coords", [13]] },
      g: { gens: [["lines", 6, 2]], past: ["coords", [14, 17, 19, 20, 22, 23, 24, 27, 39]] },
      h: { gens: [["coords", 5, 0], ["coords", 6, 1], ["coords", 7, 0], ["coords", 8, 1]], past: ["coords", [2, 4, 10, 25, 28, 29, 30, 32, 34, 35, 37, 40]] }
    },
    averages: {
      a: { gens: [["averages", 5, 2]] },
      b: { gens: [["averages", 5, 0], ["averages", 6, 1]], past: ["averages", [21]] },
      c: { gens: [["averages", 6, 0], ["averages", 7, 0], ["averages", 9, 0]], past: ["averages", [15, 16, 17, 18, 19, 20, 22, 23, 24, 25, 26, 27, 28, 35, 42]] },
      d: { gens: [["averages", 5, 1]], past: ["averages", [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]] }
    }
  };
  const Y = window.Y8A || [];
  Object.keys(SETS).forEach(tid => {
    const T = Y.find(x => x.id === tid);
    Object.keys(SETS[tid]).forEach(k => {
      const s = SETS[tid][k], id = `y8a-${tid}-${k}`, sub = T && T.subs && T.subs["abcdefghij".indexOf(k)];
      const grades = {};
      (s.gens || []).forEach(([src, g, i]) => {
        if (!P[src] || !P[src].grades[g] || !P[src].grades[g][i]) { console.warn("y8a practice: missing", src, g, i); return; }
        (grades[g] = grades[g] || []).push(() => P[src].grades[g][i]());
      });
      P[id] = { cat: "algebra", hidden: true, name: sub ? sub[0] : id, grades, back: "#y8a-" + tid, backText: T ? T.title : "Year 8 Accelerated" };
      if (s.past) { const L = PT[s.past[0]] || []; PT[id] = s.past[1].map(i => L[i]).filter(Boolean); }
    });
  });
})();
