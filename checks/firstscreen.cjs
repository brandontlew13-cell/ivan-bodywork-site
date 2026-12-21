// Usage: node firstscreen.cjs <baseUrl> <outDir> <prefix> <page> <WxH ...>
// The first screen of one page at each size, motion reduced, as served. Localhost only.
const { chromium } = require("playwright");
const fs = require("fs"); const path = require("path");
const [base, outDir, prefix, p, ...sizeArgs] = process.argv.slice(2);
(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch();
  for (const s of sizeArgs) {
    const [width, height] = s.split("x").map(Number);
    const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1, isMobile: width < 768, hasTouch: width < 768, reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.route((url) => !/^http:\/\/localhost:/.test(url.toString()), (route) => route.abort());
    await page.goto(base + p, { waitUntil: "load" });
    await page.waitForTimeout(300);
    const file = path.join(outDir, `${prefix}-${width}x${height}.png`);
    await page.screenshot({ path: file });
    console.log(file);
    await context.close();
  }
  await browser.close();
})();
