// Usage: ENGINE=... node section.cjs <baseUrl> <outDir> <page> <selector> <name> [WxH ...]
// A picture of one section of a page at each size, motion reduced. Localhost only.
const ENGINE = process.env.ENGINE || "chromium";
const engine = require("playwright")[ENGINE];
const fs = require("fs"); const path = require("path");
const [base, outDir, p, selector, name, ...sizeArgs] = process.argv.slice(2);
const sizes = (sizeArgs.length ? sizeArgs : ["1440x900", "1024x768", "820x1180", "768x1024", "390x844"]).map((s) => s.split("x").map(Number));
(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await engine.launch();
  for (const [width, height] of sizes) {
    const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: width < 500 ? 2 : 1, reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.route((url) => !/^http:\/\/localhost:/.test(url.toString()), (route) => route.abort());
    await page.goto(base + p, { waitUntil: "load" });
    const total = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < total; y += height / 2) { await page.evaluate((v) => window.scrollTo({ top: v, behavior: "instant" }), y); await page.waitForTimeout(50); }
    await page.evaluate(() => document.fonts.ready);
    const el = page.locator(selector).first();
    await el.scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    const box = await el.boundingBox();
    const file = path.join(outDir, `${name}-${ENGINE}-${width}x${height}.jpg`);
    await el.screenshot({ path: file, type: "jpeg", quality: 84 });
    console.log(file, `${Math.round(box.width)}x${Math.round(box.height)}`);
    await context.close();
  }
  await browser.close();
})();
