// Usage: node forearm-variants.cjs <baseUrl> <outDir> <sharpPath>
// The home page's forearm photo with motion on, in a few frame shapes and focus points, at the
// scroll positions where its drift is at its extremes. One contact sheet per screen size.
const { chromium } = require("playwright");
const path = require("path");
const fs = require("fs");
const [base, outDir, sharpPath] = process.argv.slice(2);
const sharp = require(sharpPath);
const VARIANTS = [
  { name: "A as built 4/5 @28", aspect: "4 / 5", y: 28 },
  { name: "B 4/5 @16", aspect: "4 / 5", y: 16 },
  { name: "C 3/4 @14", aspect: "3 / 4", y: 14 },
  { name: "D 2/3 @16", aspect: "2 / 3", y: 16 },
];
const SIZES = [
  { name: "desktop", width: 1440, height: 900, scale: 1, mobile: false, top: 72, bottom: 0 },
  { name: "phone", width: 390, height: 844, scale: 2, mobile: true, top: 64, bottom: 61 },
];
(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch();
  for (const size of SIZES) {
    const cells = [];
    for (const v of VARIANTS) {
      const context = await browser.newContext({ viewport: { width: size.width, height: size.height }, deviceScaleFactor: size.scale, isMobile: size.mobile, hasTouch: size.mobile });
      const page = await context.newPage();
      await page.goto(base + "/", { waitUntil: "load" });
      await page.addStyleTag({ content: `#about figure img { aspect-ratio: ${v.aspect} !important; object-position: 50% ${v.y}% !important; }` });
      await page.waitForTimeout(500);
      const frame = page.locator("#about figure .drift-frame").first();
      const measure = async () => frame.evaluate((el) => { const r = el.getBoundingClientRect(); return { top: r.top + window.scrollY, height: r.height, width: r.width, left: r.left }; });
      let m = await measure();
      // enter: the frame's top is 160px above the foot of the visible area. low: the frame has
      // just come fully into view. mid: centred. high: its top is just under the header.
      const visibleBottom = size.height - size.bottom;
      const positions = [
        { name: "enter", y: m.top - (visibleBottom - 160) },
        { name: "low", y: m.top + m.height - visibleBottom },
        { name: "mid", y: m.top + m.height / 2 - (size.top + visibleBottom) / 2 },
        { name: "high", y: m.top - size.top },
      ];
      for (const pos of positions) {
        await page.evaluate((yy) => window.scrollTo({ top: yy, behavior: "instant" }), Math.max(0, Math.round(pos.y)));
        await page.waitForTimeout(450);
        const box = await frame.boundingBox();
        const drift = await frame.evaluate((el) => el.style.getPropertyValue("--drift"));
        const clip = { x: Math.max(0, box.x), y: Math.max(0, box.y), width: Math.min(box.width, size.width - box.x), height: Math.min(box.height, size.height - Math.max(0, box.y)) };
        const buf = await page.screenshot({ clip, type: "png" });
        cells.push({ variant: v.name, pos: pos.name, drift, buf, h: Math.round(box.height), w: Math.round(box.width) });
      }
      await context.close();
    }
    // Contact sheet: one row per variant, one column per position, every cell scaled to 260px wide.
    const cw = 260, pad = 14, labelH = 30;
    const rows = [];
    for (const v of VARIANTS) {
      const row = cells.filter((c) => c.variant === v.name);
      const imgs = [];
      for (const c of row) {
        const resized = await sharp(c.buf).resize({ width: cw }).png().toBuffer();
        const meta = await sharp(resized).metadata();
        imgs.push({ ...c, resized, height: meta.height });
      }
      rows.push({ name: v.name, imgs, height: Math.max(...imgs.map((i) => i.height)) + labelH });
    }
    const W = pad + 4 * (cw + pad);
    const H = pad + rows.reduce((a, r) => a + r.height + pad, 0);
    const composites = [];
    let y = pad;
    for (const r of rows) {
      let x = pad;
      for (const i of r.imgs) {
        const label = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${cw}" height="${labelH}"><text x="0" y="20" font-family="Helvetica, Arial, sans-serif" font-size="14" fill="#d2c3aa">${r.name} | ${i.pos} | drift ${i.drift || "unset"} | ${i.w}x${i.h}</text></svg>`);
        composites.push({ input: label, left: x, top: y });
        composites.push({ input: i.resized, left: x, top: y + labelH });
        x += cw + pad;
      }
      y += r.height + pad;
    }
    const out = path.join(outDir, `forearm-${size.name}.jpg`);
    await sharp({ create: { width: W, height: H, channels: 3, background: "#1e1612" } }).composite(composites).jpeg({ quality: 86 }).toFile(out);
    console.log(out, `${W}x${H}`);
  }
  await browser.close();
})();
