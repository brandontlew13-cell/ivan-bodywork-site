// Usage: node menu.cjs <baseUrl> <outDir>
// Opens the phone menu on a few pages and saves a picture of each, plus what the menu holds.
const ENGINE = process.env.ENGINE || "chromium";
const chromium = require("playwright")[ENGINE]; // the engine named in ENGINE; Chromium by default
const fs = require("fs");
const path = require("path");
const [base, outDir] = process.argv.slice(2);
(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch();
  for (const size of [{ name: "phone", width: 390, height: 844, scale: 2 }, { name: "small", width: 360, height: 640, scale: 2 }, { name: "tablet", width: 820, height: 1180, scale: 1 }]) {
    const context = await browser.newContext({ viewport: { width: size.width, height: size.height }, deviceScaleFactor: size.scale, isMobile: true, hasTouch: true, reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.route(/cal\.com/, (route) => route.abort());
    for (const p of ["/", "/services/", "/book/", "/policies/"]) {
      await page.goto(base + p, { waitUntil: "load" });
      await page.locator("header details > summary").first().click();
      await page.waitForTimeout(250);
      const slug = p === "/" ? "home" : p.replace(/\//g, "");
      await page.screenshot({ path: path.join(outDir, `menu-${slug}-${size.name}.jpg`), type: "jpeg", quality: 82 });
      const items = await page.evaluate(() => [...document.querySelectorAll("header details .menu-panel a, header details .menu-panel span")].map((e) => `${e.tagName.toLowerCase()}${e.getAttribute("aria-current") ? "[current]" : ""}:${e.textContent.trim()}:${getComputedStyle(e).color}:${Math.round(e.getBoundingClientRect().height)}px`));
      console.log(`${p} @ ${size.name}: ${items.join(" | ")}`);
    }
    await context.close();
  }
  await browser.close();
})();
