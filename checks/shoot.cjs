// Usage: node shoot.cjs <baseUrl> <outDir> [motion]
// Scrolls each page one screen at a time and saves a picture of each screen.
const ENGINE = process.env.ENGINE || "chromium";
const chromium = require("playwright")[ENGINE]; // the engine named in ENGINE; Chromium by default
const fs = require("fs");
const path = require("path");

const [base, outDir, motionArg] = process.argv.slice(2);
const motion = motionArg === "motion";
const pages = (process.env.PAGES || "/,/services/,/about/,/book/,/gift-certificates/,/faq/,/policies/,/privacy/,/404.html").split(",");
const allSizes = [
  { name: "phone", width: 390, height: 844, scale: 2, mobile: true },
  { name: "desktop", width: 1440, height: 900, scale: 1, mobile: false },
  { name: "small", width: 360, height: 640, scale: 2, mobile: true },
  { name: "tablet", width: 820, height: 1180, scale: 1, mobile: true },
  { name: "edge", width: 1024, height: 768, scale: 1, mobile: false },
  { name: "laptop", width: 1280, height: 720, scale: 1, mobile: false },
  { name: "wide", width: 1920, height: 1080, scale: 1, mobile: false },
  { name: "w375", width: 375, height: 667, scale: 2, mobile: true },
  { name: "w430", width: 430, height: 932, scale: 2, mobile: true },
  { name: "w600", width: 600, height: 960, scale: 1, mobile: true },
  { name: "ipad", width: 768, height: 1024, scale: 1, mobile: true },
  { name: "land", width: 844, height: 390, scale: 1, mobile: true },
  { name: "w2560", width: 2560, height: 1440, scale: 1, mobile: false },
  { name: "w1023", width: 1023, height: 768, scale: 1, mobile: false },
  { name: "w912", width: 912, height: 1024, scale: 1, mobile: true },
];
const want = (process.env.SIZES || "phone,desktop").split(",");
const sizes = allSizes.filter((s) => want.includes(s.name));

(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch();
  for (const size of sizes) {
    const context = await browser.newContext({
      viewport: { width: size.width, height: size.height },
      deviceScaleFactor: size.scale,
      isMobile: size.mobile && ENGINE !== "firefox",
      hasTouch: size.mobile,
      reducedMotion: motion ? "no-preference" : "reduce",
    });
    const page = await context.newPage();
    // BLOCK_CAL=1 keeps the booking calendar (another site) out of the pictures.
    if (process.env.BLOCK_CAL === "1") await page.route(/cal\.com/, (route) => route.abort());
    for (const p of pages) {
      const slug = p === "/" ? "home" : p === "/404.html" ? "notfound" : p.replace(/\//g, "");
      await page.goto(base + p, { waitUntil: "networkidle" }).catch(() => {});
      // Walk the page once so lazy photos load.
      const total = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < total; y += size.height / 2) {
        await page.evaluate((v) => window.scrollTo({ top: v, behavior: "instant" }), y);
        await page.waitForTimeout(60);
      }
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
      await page.waitForTimeout(250);
      const full = await page.evaluate(() => document.documentElement.scrollHeight);
      const step = size.height - (size.mobile ? 140 : 100);
      let n = 0;
      for (let y = 0; y < full; y += step) {
        await page.evaluate((v) => window.scrollTo({ top: v, behavior: "instant" }), y);
        await page.waitForTimeout(180);
        n += 1;
        const file = path.join(outDir, `${slug}-${size.name}-${String(n).padStart(2, "0")}.jpg`);
        await page.screenshot({ path: file, type: "jpeg", quality: 82 });
        if (y + size.height >= full) break;
      }
      console.log(`${slug} ${size.name}: ${n} screens, ${full}px tall`);
    }
    await context.close();
  }
  await browser.close();
})();
