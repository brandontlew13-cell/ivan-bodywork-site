// Usage: [ENGINE=chromium|webkit] node lonei.cjs <baseUrl>
// Does any line end on a lone "I"? Resizes each page from 320 to 1920px in 8px steps and, for
// every word "I" in <main>, compares the line it sits on with the line of the next word.
// A problem only when the sentence comes from the terms source (it starts "I end" or
// "I don’t charge"); any other lone "I" is listed as a note. Prints how many (word x width)
// cases it checked; zero is a fail.
const ENGINE = process.env.ENGINE || "chromium";
const engine = require("playwright")[ENGINE];
const base = process.argv[2] || "http://localhost:4712";
const PAGES = ["/book/", "/policies/", "/faq/"];
const find = () => {
  const out = [];
  const walker = document.createTreeWalker(document.querySelector("main"), NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const t = node.textContent;
    const re = /(^|[\s.])I([\s\u00a0])(\S)/g;
    let m;
    while ((m = re.exec(t))) {
      const i = m.index + m[1].length;
      const next = i + 1 + m[2].length;
      const r1 = document.createRange(); r1.setStart(node, i); r1.setEnd(node, i + 1);
      const r2 = document.createRange(); r2.setStart(node, next); r2.setEnd(node, next + 1);
      const a = r1.getClientRects()[0], b = r2.getClientRects()[0];
      if (!a || !b) continue;
      out.push({ lone: b.top > a.top + 2, nbsp: m[2] === "\u00a0", terms: /^I.(end any session|don’t charge a cancellation)/.test(t.slice(i)), text: t.slice(Math.max(0, i - 30), i + 30).replace(/\u00a0/g, "~") });
      re.lastIndex = i + 1;
    }
  }
  return out;
};
(async () => {
  const browser = await engine.launch();
  let checked = 0, problems = 0;
  const notes = new Map();
  for (const p of PAGES) {
    const context = await browser.newContext({ viewport: { width: 320, height: 900 }, reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.route((url) => !/^http:\/\/localhost:/.test(url.toString()), (route) => route.abort());
    await page.goto(base + p, { waitUntil: "load" });
    let termsSeen = 0;
    for (let w = 320; w <= 1920; w += 8) {
      await page.setViewportSize({ width: w, height: 900 });
      await page.waitForTimeout(30);
      for (const c of await page.evaluate(find)) {
        checked += 1;
        if (c.terms) termsSeen += 1;
        if (!c.lone) continue;
        if (c.terms) { problems += 1; console.log(`PROBLEM ${p} at ${w}: lone I in the terms: "${c.text}"`); }
        else { const k = `${p} "${c.text}"`; notes.set(k, [...(notes.get(k) || []), w]); }
      }
    }
    console.log(`${p}: ${termsSeen} terms sentence x width cases`);
    if (!termsSeen) { problems += 1; console.log(`PROBLEM ${p}: no sentence from the terms found`); }
    await context.close();
  }
  for (const [k, ws] of notes) console.log(`note: lone I outside the terms, ${k} at ${ws.length} widths (${ws[0]}-${ws[ws.length - 1]})`);
  await browser.close();
  console.log(`\nlonei ${ENGINE} ${base}: checked ${checked} "I" x width cases; ${problems} problem(s)`);
  if (!checked) { console.log("FAIL: nothing was checked"); process.exit(1); }
  console.log(problems ? "FAIL" : "pass");
  process.exit(problems ? 1 : 0);
})();
