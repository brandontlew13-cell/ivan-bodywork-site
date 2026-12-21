// Widths at which a sentence's "I" ends a line, for /book/ lead or by-message line, phone widths 320-800 in 1px steps.
const { chromium } = require("playwright");
const base = process.argv[2];
const needle = process.argv[3];
(async () => {
  const b = await chromium.launch();
  const page = await (await b.newContext({ viewport: { width: 320, height: 900 }, reducedMotion: "reduce" })).newPage();
  await page.route((u) => !/^http:\/\/localhost:/.test(u.toString()), (r) => r.abort());
  await page.goto(base + "/book/", { waitUntil: "load" });
  const hits = [];
  let checked = 0;
  for (let w = 320; w <= 800; w++) {
    await page.setViewportSize({ width: w, height: 900 });
    const lone = await page.evaluate((needle) => {
      const walker = document.createTreeWalker(document.querySelector("main"), NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const n = walker.currentNode; const i = n.textContent.replace(/\u00a0/g, " ").indexOf(needle);
        if (i < 0) continue;
        const r1 = document.createRange(); r1.setStart(n, i); r1.setEnd(n, i + 1);
        const r2 = document.createRange(); r2.setStart(n, i + 2); r2.setEnd(n, i + 3);
        return r2.getClientRects()[0].top > r1.getClientRects()[0].top + 2;
      }
      return null;
    }, needle);
    if (lone === null) { console.log("needle not found"); process.exitCode = 1; break; }
    checked += 1;
    if (lone) hits.push(w);
  }
  console.log(`${base} "${needle}": checked ${checked} widths; lone at ${hits.length}: ${hits.join(",")}`);
  if (!checked) { console.log("FAIL: nothing was checked"); process.exitCode = 1; }
  await b.close();
})();
