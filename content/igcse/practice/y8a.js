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
    },
    // Spring
    "solving-equations": {
      a: { gens: [["linear", 5, 2]], past: ["linear", [1, 4, 10]] },
      b: { gens: [["linear", 5, 1], ["linear", 6, 1], ["linear", 6, 2]], past: ["linear", [0, 5, 6, 14]] },
      c: { gens: [["linear", 5, 0], ["linear", 6, 0]], past: ["linear", [15]] }
    },
    "algebraic-fractions": {
      b: { gens: [["algfrac", 7, 0], ["algfrac", 7, 2], ["algfrac", 8, 0]], past: ["algfrac", [9]] },
      c: { gens: [["algfrac", 7, 1], ["algfrac", 9, 1]], past: ["algfrac", [4, 6]] },
      d: { gens: [["algfrac", 8, 2]], past: ["algfrac", [11, 12, 15]] },
      e: { gens: [["algfrac", 9, 0]], past: ["algfrac", [16, 19, 20]] },
      f: { past: ["algfrac", [10, 14, 18]] },
      g: { gens: [["algfrac", 8, 1]], past: ["algfrac", [13, 17]] }
    },
    probability: {
      a: { gens: [["probability", 5, 0], ["probability", 5, 1], ["probability", 6, 2]], past: [["probability", [0, 1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 23]], ["trees", [0, 1]]] },
      b: { gens: [["probability", 5, 2], ["probability", 6, 0], ["probability", 6, 1], ["sets", 5, 0], ["sets", 5, 1], ["sets", 6, 0], ["sets", 6, 1], ["sets", 7, 0], ["sets", 7, 1], ["sets", 8, 0], ["sets", 8, 1], ["conditional", 8, 0]], past: ["sets", Array.from({ length: 32 }, (_, i) => i)] },
      d: { gens: [["trees", 5, 0], ["trees", 5, 1], ["trees", 6, 1], ["trees", 6, 2], ["trees", 7, 1]], past: [["probability", [20, 22]], ["trees", [20, 24]]] },
      e: { gens: [["trees", 6, 0], ["trees", 7, 0], ["trees", 7, 2], ["trees", 8, 0], ["trees", 8, 1]], past: [["probability", [24, 25]], ["trees", [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 16, 17, 18, 19, 22, 23, 25, 26, 27, 30, 38]]] },
      f: { gens: [["trees", 9, 0], ["trees", 9, 1], ["conditional", 8, 1], ["conditional", 9, 0], ["conditional", 9, 1]], past: ["trees", [15, 21, 28, 29, 31, 32, 33, 34, 35, 36, 37]] }
    },
    pythagoras: {
      a: { gens: [["pythagoras", 5, 0], ["pythagoras", 7, 1]], past: ["pythagoras", [0, 3, 14]] },
      b: { gens: [["pythagoras", 5, 0], ["pythagoras", 6, 0]], past: ["pythagoras", [1, 4, 5, 7, 8, 9]] },
      c: { gens: [["pythagoras", 5, 1], ["pythagoras", 6, 1], ["trig", 5, 2]], past: [["pythagoras", [2, 6, 10, 11, 13]], ["trig", [24]]] },
      d: { gens: [["threed", 7, 0], ["threed", 7, 1]], past: ["threed", [2, 3]] }
    },
    trigonometry: {
      a: { gens: [["trig", 5, 0]], past: ["trig", [0, 1, 2, 3, 6, 7, 13]] },
      b: { gens: [["trig", 5, 1], ["trig", 6, 1]], past: ["trig", [4, 8, 10]] },
      c: { gens: [["trig", 6, 0], ["trig", 6, 2], ["trig", 7, 1]], past: [["trig", [5, 9, 11, 12, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 25]], ["sinecos", [1]]] },
      d: { gens: [["threed", 8, 0], ["threed", 8, 1], ["threed", 9, 0]], past: ["threed", [1, 4, 5, 6, 9, 10, 11, 12, 13, 14, 15, 17, 18, 19]] }
    },
    "sine-rule": {
      a: { gens: [["sinecos", 7, 0]] },
      b: { gens: [["sinecos", 8, 1]] }
    },
    "cosine-rule": {
      a: { gens: [["sinecos", 7, 1], ["sinecos", 7, 2], ["sinecos", 8, 2]], past: ["sinecos", [2, 4, 10]] },
      b: { gens: [["sinecos", 8, 0]], past: ["sinecos", [11, 7, 9]] },
      // Mixed: right-angled and non-right-angled questions together, so students must choose the method.
      c: { gens: [["trig", 5, 0], ["trig", 5, 1], ["trig", 6, 0], ["sinecos", 7, 0], ["sinecos", 7, 1], ["sinecos", 8, 0], ["sinecos", 8, 1], ["sinecos", 9, 0], ["sinecos", 9, 2]], past: [["sinecos", [1, 4, 7, 9, 10]], ["trig", [5, 9, 12, 16, 20]]] }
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
      // past: [topic, [indices]] or a list of them, [[topic, [indices]], [topic, [indices]]]
      if (s.past) PT[id] = (Array.isArray(s.past[0]) ? s.past : [s.past]).flatMap(([src, idx]) => idx.map(i => (PT[src] || [])[i])).filter(Boolean);
    });
  });
})();
