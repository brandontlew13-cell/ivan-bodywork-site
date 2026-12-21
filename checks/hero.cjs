// Usage: node hero.cjs <baseUrl> <outDir>  — the first screen of the home page at a few landscape and portrait sizes.
const { chromium } = require("playwright");
const fs = require("fs"); const path = require("path");
const [base, outDir] = process.argv.slice(2);
(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch();
  for (const [w, h] of [[844, 390], [932, 430], [1000, 700], [667, 375], [390, 844], [768, 1024], [820, 1180], [1024, 768]]) {
    for (const motion of ["reduce", "no-preference"]) {
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, reducedMotion: motion });
      const page = await ctx.newPage();
      await page.goto(base + "/", { waitUntil: "networkidle" });
      await page.waitForTimeout(400);
      const pos = await page.evaluate(() => getComputedStyle(document.querySelector("section img")).objectPosition);
      await page.screenshot({ path: path.join(outDir, `hero-${w}x${h}-${motion === "reduce" ? "still" : "motion"}.jpg`), type: "jpeg", quality: 80 });
      console.log(`${w}x${h} ${motion}: object-position ${pos}`);
      await ctx.close();
    }
  }
  await browser.close();
})();
