// Year 8 Accelerated (top set): Mr Arshad's accelerated Year 8 curriculum, term by term.
// Each topic page brings together what the site already has on it, then adds a new Stretch and challenge sheet:
//   learn:  KS3 lessons to read first, as [year, lesson id] (notes, worksheets, tests and practice live there)
//   igcse:  IGCSE grade practice topic ids (each has grade 5 to 9 questions and real past paper questions)
//   Stretch and challenge sheets live in content/stretch/*.js as STRETCH["<id>"], in the worksheet style.
window.Y8A = [
  // Autumn
  { term: "Autumn", id: "quadratics", title: "Quadratics", learn: [[8, "double-brackets"], [9, "quadratic-equations"], [9, "quadratic-graphs"]], igcse: ["expand", "quadratics", "graphs"] },
  { term: "Autumn", id: "proportion", title: "Proportion", learn: [[7, "proportion-y7"], [8, "ratio-y8"], [9, "proportion"]], igcse: ["proportion", "ratio"] },
  { term: "Autumn", id: "similarity-congruence", title: "Similarity and congruence", learn: [[9, "similarity"], [9, "congruence"]], igcse: ["similarity", "congruence"] },
  { term: "Autumn", id: "sequences", title: "Sequences", learn: [[8, "term-to-term"], [8, "position-to-term"]], igcse: ["sequences"] },
  { term: "Autumn", id: "equation-of-a-line", title: "Equation of a line", learn: [[8, "midpoints"], [8, "linear-graphs-y8"], [9, "linear-graphs"]], igcse: ["functions", "coords"] },
  { term: "Autumn", id: "averages", title: "Averages and range", learn: [[7, "averages-range"], [7, "collecting-data-y7"], [8, "statistical-diagrams"], [9, "grouped-data"]], igcse: ["averages", "grouped"] },
  // Spring
  { term: "Spring", id: "solving-equations", title: "Solving equations", learn: [[8, "solving-equations-y8"], [9, "rearranging-formulae"]], igcse: ["linear", "simultaneous", "rearrange"] },
  { term: "Spring", id: "algebraic-fractions", title: "Algebraic fractions", learn: [[8, "index-laws"], [8, "algebraic-fractions"]], igcse: ["algfrac"] },
  { term: "Spring", id: "probability", title: "Probability (conditional)", learn: [[7, "probability-y7"], [8, "venn-diagrams"], [9, "probability"]], igcse: ["probability", "sets", "trees", "conditional"] },
  { term: "Spring", id: "pythagoras-trig", title: "Pythagoras and right-angled trigonometry", learn: [[9, "pythagoras"]], igcse: ["pythagoras", "trig"] },
  { term: "Spring", id: "sine-cosine", title: "Sine rule and cosine rule", learn: [], igcse: ["sinecos", "triarea"] },
  // Summer
  { term: "Summer", id: "angles", title: "Angles", learn: [[8, "unknown-angles-y8"], [9, "angles"], [9, "bearings"]], igcse: ["angles", "bearings", "circles"] },
  { term: "Summer", id: "surds", title: "Surds", learn: [[8, "index-laws"]], igcse: ["surds", "indices"] },
  { term: "Summer", id: "surface-area-volume", title: "Surface area and volume", learn: [[8, "surface-area-y8"], [8, "volume-y8"], [9, "circles-cylinders"]], igcse: ["mensuration", "sectors"] },
  { term: "Summer", id: "inequalities", title: "Inequalities", learn: [[8, "inequalities-y8"], [9, "inequalities"]], igcse: ["inequalities"] },
  { term: "Summer", id: "transformations", title: "Transformations", learn: [[8, "transformations-y8"], [9, "transformations"]], igcse: ["transformations"] }
];
window.STRETCH = window.STRETCH || {};
