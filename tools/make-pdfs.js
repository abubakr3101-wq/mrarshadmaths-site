// Makes a downloadable PDF of every worksheet and answer sheet, using the site's own print style.
// Run from the repo root after adding or changing a worksheet:  node tools/make-pdfs.js
// Writes pdf/<Sparx code>-worksheet.pdf, pdf/<Sparx code>-answers.pdf (and pdf/test-<lesson>-... for end of topic tests)
// and content/pdfs.js (the list the site reads).
// Only redoes a PDF when its notes file has changed, unless you pass --all.
const { chromium } = require("playwright");
const fs = require("fs"), path = require("path");
const root = path.resolve(__dirname, ".."), out = path.join(root, "pdf"), all = process.argv.includes("--all");
fs.mkdirSync(out, { recursive: true });

// The PDFs must use real Comic Sans, the same as the site. Stop if this machine doesn't have it.
try {
  const f = require("child_process").execSync('fc-match "Comic Sans MS"', { encoding: "utf8" });
  if (!/Comic Sans/i.test(f)) throw new Error(f);
} catch (e) {
  if (process.platform === "linux") { console.error("Comic Sans MS is not installed. Run: python3 tools/get-comic-sans.py"); process.exit(1); }
}

// Spacing nudges tried, in order, when a printed PDF is missing text.
const NUDGES = [".sheet section.sec { padding-top: 6px; }", ".sheet ol { gap: 24px !important; }", ".sheet section.sec { padding-top: 12px; }"];
// Headings / question numbers that are not in the PDF's text (needs pdftotext; skipped if it is not installed).
function missingText(file, want) {
  let txt;
  try { txt = require("child_process").execSync(`pdftotext "${file}" -`, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).replace(/\s+/g, " "); } catch (e) { return []; }
  return want.filter(w => !txt.includes(w));
}

// Print one page to a PDF (extra: CSS for print, or ""). Returns the headings and question numbers on the page.
let nudged = false;
async function printPage(page, url, hash, file, extra) {
  if (extra || nudged) await page.goto("about:blank"); // a fresh page, so a nudge never carries over
  nudged = !!extra;
  await page.evaluate(() => { document.documentElement.dataset.tidy = ""; }).catch(() => {});
  await page.goto(url + hash);
  if (extra) await page.addStyleTag({ content: `@media print { ${extra} }` });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => document.documentElement.dataset.tidy === "done");
  await page.waitForTimeout(300);
  await page.pdf({ path: file, preferCSSPageSize: true, printBackground: true });
  return page.evaluate(() => [...document.querySelectorAll("#app section h3, #app .sheet li > .no")].map(e => (e.tagName === "H3" ? e.innerText.split("\n")[0] : e.innerText).replace(/\s+/g, " ").trim()));
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const url = "file://" + path.join(root, "index.html");
  await page.goto(url);
  const jobs = await page.evaluate(() => {
    const list = [], N = window.NOTES || {};
    const add = (L, base) => L.topics.forEach((t, i) => { if (N[t.code] && N[t.code].sheet) list.push({ code: t.code, hash: `${base}/${i}` }); });
    [7, 8, 9].forEach(y => (window["Y" + y] || []).forEach(L => add(L, `#y${y}-${L.id}`)));
    (window.IGCSE || []).forEach(L => add(L, `#igcse-${L.id}`));
    // End of topic tests: pdf/test-<lesson>-worksheet.pdf and -answers.pdf
    Object.keys(window.TESTS || {}).forEach(id => list.push({ code: "test-" + id, hash: `#${id}/test` }));
    // Year 8 Accelerated stretch and challenge sheets: pdf/y8a-<topic>-worksheet.pdf and -answers.pdf
    Object.keys(window.STRETCH || {}).forEach(id => list.push({ code: "y8a-" + id, hash: `#y8a-${id}`, stretch: true }));
    return list;
  });
  // Which notes file defines each code, so unchanged worksheets are skipped.
  const notesDir = path.join(root, "content", "notes");
  const srcFor = {};
  const walk = d => fs.readdirSync(d, { withFileTypes: true }).forEach(e => {
    const p = path.join(d, e.name);
    if (e.isDirectory()) return walk(p);
    for (const m of fs.readFileSync(p, "utf8").matchAll(/NOTES\[?\.?["']?([A-Z]\d+)/g)) srcFor[m[1]] = p;
  });
  if (fs.existsSync(notesDir)) walk(notesDir);
  const testsDir = path.join(root, "content", "tests");
  if (fs.existsSync(testsDir)) fs.readdirSync(testsDir).forEach(f => {
    const p = path.join(testsDir, f);
    for (const m of fs.readFileSync(p, "utf8").matchAll(/TESTS\["([\w-]+)"\]/g)) srcFor["test-" + m[1]] = p;
  });
  const stretchDir = path.join(root, "content", "stretch");
  if (fs.existsSync(stretchDir)) fs.readdirSync(stretchDir).forEach(f => {
    const p = path.join(stretchDir, f);
    for (const m of fs.readFileSync(p, "utf8").matchAll(/STRETCH\["([\w-]+)"\]/g)) srcFor["y8a-" + m[1]] = p;
  });
  const shared = ["index.html", "app.js", "content/diagrams.js", "content/tidy-labels.js"].map(f => fs.statSync(path.join(root, f)).mtimeMs);
  await page.emulateMedia({ media: "print" });
  let made = 0;
  for (const j of jobs) {
    for (const kind of ["worksheet", "answers"]) {
      const file = path.join(out, `${j.code}-${kind}.pdf`);
      if (!all && fs.existsSync(file)) {
        const pdfTime = fs.statSync(file).mtimeMs;
        const src = srcFor[j.code] ? fs.statSync(srcFor[j.code]).mtimeMs : Infinity;
        if (src < pdfTime && shared.every(t => t < pdfTime)) continue;
      }
      const hash = j.hash + "/" + (kind === "worksheet" ? "sheet" : "answers");
      const want = await printPage(page, url, hash, file, "");
      // Chrome sometimes leaves a whole section blank at a page break. Check every heading and
      // question number made it into the PDF; if not, nudge the spacing slightly and print again.
      for (const nudge of NUDGES) {
        const missing = missingText(file, want);
        if (!missing.length) break;
        console.log(`${j.code} ${kind}: "${missing[0]}" did not print, trying again with a small spacing change`);
        await printPage(page, url, hash, file, nudge);
      }
      const still = missingText(file, want);
      if (still.length) console.log(`WARNING ${j.code} ${kind}: still missing ${still.join(", ")}`);
      made++;
    }
  }
  const codes = jobs.map(j => j.code).filter(c => fs.existsSync(path.join(out, `${c}-answers.pdf`)));
  fs.writeFileSync(path.join(root, "content", "pdfs.js"), "// Made by tools/make-pdfs.js. Worksheets that have a downloadable PDF.\nwindow.PDFS = " + JSON.stringify(codes) + ";\n");
  console.log(`${jobs.length} worksheets, ${made} PDFs made.`);
  await browser.close();
})();
