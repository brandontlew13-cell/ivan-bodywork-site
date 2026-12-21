// Usage: node compare.cjs <beforeUrl> <afterUrl> <outDir> <sharpPath>
// One picture per page and size: the whole page as it is live today beside the whole reworked page.
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");
const [beforeUrl, afterUrl, outDir, sharpPath] = process.argv.slice(2);
const sharp = require(sharpPath);
const pages = (process.env.PAGES || "/,/services/,/about/,/book/,/gift-certificates/,/faq/,/policies/,/privacy/").split(",");
const sizes = [
  { name: "phone", width: 390, height: 844, mobile: true },
  { name: "desktop", width: 1440, height: 900, mobile: false },
];

async function whole(browser, base, p, size) {
  const context = await browser.newContext({ viewport: { width: size.width, height: size.height }, deviceScaleFactor: 1, isMobile: size.mobile, hasTouch: size.mobile, reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto(base + p, { waitUntil: "networkidle" }).catch(() => {});
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < total; y += size.height / 2) {
    await page.evaluate((v) => window.scrollTo({ top: v, behavior: "instant" }), y);
    await page.waitForTimeout(60);
  }
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  // Pinned bars would be drawn once in the middle of a whole-page picture: let them scroll with the page.
  await page.addStyleTag({ content: "header, nav, [class*='fixed'], [class*='sticky'] { position: static !important; }" });
  await page.waitForTimeout(300);
  const buf = await page.screenshot({ fullPage: true, type: "png" });
  await context.close();
  return buf;
}

(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch();
  for (const size of sizes) {
    for (const p of pages) {
      const slug = p === "/" ? "home" : p.replace(/\//g, "");
      const [a, b] = [await whole(browser, beforeUrl, p, size), await whole(browser, afterUrl, p, size)];
      const [ma, mb] = [await sharp(a).metadata(), await sharp(b).metadata()];
      const gap = 40, top = 56, w = ma.width + mb.width + gap, h = Math.max(ma.height, mb.height) + top;
      const label = (text, x) => `<text x="${x}" y="36" font-family="Helvetica, Arial, sans-serif" font-size="22" font-weight="700" fill="#D2C3AA">${text}</text>`;
      const svg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${top}">${label("Live today", 12)}${label("Reworked", ma.width + gap + 12)}</svg>`);
      const scale = size.name === "desktop" ? 0.5 : 1;
      let img = sharp({ create: { width: w, height: h, channels: 3, background: "#2a2320" } }).composite([
        { input: svg, left: 0, top: 0 },
        { input: a, left: 0, top },
        { input: b, left: ma.width + gap, top },
      ]).png();
      const out = path.join(outDir, `${slug}-${size.name}.jpg`);
      await sharp(await img.toBuffer()).resize({ width: Math.round(w * scale) }).jpeg({ quality: 80 }).toFile(out);
      console.log(`${slug} ${size.name}: before ${ma.height}px, after ${mb.height}px`);
    }
  }
  await browser.close();
})();
