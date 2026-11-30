// Makes a downloadable PDF of every worksheet and answer sheet, using the site's own print style.
// Run from the repo root after adding or changing a worksheet:  node tools/make-pdfs.js
// Writes pdf/<Sparx code>-worksheet.pdf, pdf/<Sparx code>-answers.pdf and content/pdfs.js (the list the site reads).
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
  const shared = ["index.html", "app.js", "content/diagrams.js"].map(f => fs.statSync(path.join(root, f)).mtimeMs);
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
      await page.goto(url + j.hash + "/" + (kind === "worksheet" ? "sheet" : "answers"));
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(300);
      await page.pdf({ path: file, preferCSSPageSize: true, printBackground: true });
      made++;
    }
  }
  const codes = jobs.map(j => j.code).filter(c => fs.existsSync(path.join(out, `${c}-answers.pdf`)));
  fs.writeFileSync(path.join(root, "content", "pdfs.js"), "// Made by tools/make-pdfs.js. Worksheets that have a downloadable PDF.\nwindow.PDFS = " + JSON.stringify(codes) + ";\n");
  console.log(`${jobs.length} worksheets, ${made} PDFs made.`);
  await browser.close();
})();
