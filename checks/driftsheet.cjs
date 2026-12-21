// Usage: ENGINE=chromium|webkit node driftsheet.cjs <baseUrl> <outDir> <sharpPath> [page ...]
// Every drifting photo on a page, with motion on, at the scroll positions where its drift is at
// its extremes: entering at the foot of the screen, low, mid, high, and leaving at the top.
// One contact sheet per page and screen size. Nothing outside localhost is requested.
const ENGINE = process.env.ENGINE || "chromium";
const engine = require("playwright")[ENGINE];
const path = require("path");
const fs = require("fs");
const [base, outDir, sharpPath, ...pageArgs] = process.argv.slice(2);
const sharp = require(sharpPath);
const PAGES = pageArgs.length ? pageArgs : ["/"];
const SIZES = [
  { name: "desktop", width: 1440, height: 900, scale: 1, mobile: false, top: 72, bottom: 0 },
  { name: "tablet", width: 820, height: 1180, scale: 1, mobile: true, top: 72, bottom: 0 },
  { name: "phone", width: 390, height: 844, scale: 2, mobile: true, top: 64, bottom: 61 },
];
(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await engine.launch();
  for (const p of PAGES) {
    const slug = p === "/" ? "home" : p.replace(/\//g, "");
    for (const size of SIZES) {
      const context = await browser.newContext({ viewport: { width: size.width, height: size.height }, deviceScaleFactor: size.scale, isMobile: size.mobile, hasTouch: size.mobile });
      const page = await context.newPage();
      await page.route((url) => !/^http:\/\/localhost:/.test(url.toString()), (route) => route.abort());
      await page.goto(base + p, { waitUntil: "load" });
      // Walk the page once so lazy photos load.
      const total = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < total; y += size.height / 2) { await page.evaluate((v) => window.scrollTo({ top: v, behavior: "instant" }), y); await page.waitForTimeout(60); }
      const count = await page.locator(".drift-frame").count();
      const rows = [];
      for (let i = 0; i < count; i++) {
        const frame = page.locator(".drift-frame").nth(i);
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
        await page.waitForTimeout(200);
        const m = await frame.evaluate((el) => { const r = el.getBoundingClientRect(); const img = el.querySelector("img"); return { top: r.top + window.scrollY, height: r.height, alt: img ? img.getAttribute("alt") || "" : "" }; });
        const visibleBottom = size.height - size.bottom;
        const positions = [
          { name: "enter", y: m.top - (visibleBottom - 150) },
          { name: "low", y: m.top + m.height - visibleBottom },
          { name: "mid", y: m.top + m.height / 2 - (size.top + visibleBottom) / 2 },
          { name: "high", y: m.top - size.top },
          { name: "leave", y: m.top + m.height - size.top - 150 },
        ];
        const cells = [];
        for (const pos of positions) {
          const want = Math.max(0, Math.round(pos.y));
          await page.evaluate((yy) => window.scrollTo({ top: yy, behavior: "instant" }), want);
          await page.waitForTimeout(500);
          const box = await frame.boundingBox();
          const drift = await frame.evaluate((el) => el.style.getPropertyValue("--drift"));
          const y0 = Math.max(size.top, box.y), y1 = Math.min(visibleBottom, box.y + box.height);
          if (y1 - y0 < 8) { cells.push({ pos: pos.name, drift, buf: null }); continue; }
          const clip = { x: Math.max(0, box.x), y: y0, width: Math.min(box.width, size.width - box.x), height: y1 - y0 };
          const buf = await page.screenshot({ clip, type: "png" });
          cells.push({ pos: pos.name, drift, buf, w: Math.round(box.width), h: Math.round(box.height) });
        }
        rows.push({ name: `${i + 1}. ${m.alt.slice(0, 60)}`, cells });
      }
      await context.close();
      if (!rows.length) { console.log(`${ENGINE} ${slug} ${size.name}: no drifting photo`); continue; }
      const cw = 230, pad = 14, labelH = 44;
      const built = [];
      for (const r of rows) {
        const imgs = [];
        for (const c of r.cells) {
          if (!c.buf) { imgs.push({ ...c, resized: null, height: 0 }); continue; }
          const resized = await sharp(c.buf).resize({ width: cw }).png().toBuffer();
          imgs.push({ ...c, resized, height: (await sharp(resized).metadata()).height });
        }
        built.push({ name: r.name, imgs, height: Math.max(...imgs.map((i) => i.height)) + labelH });
      }
      const W = pad + 5 * (cw + pad);
      const H = pad + built.reduce((a, r) => a + r.height + pad, 0);
      const composites = [];
      let y = pad;
      const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");
      for (const r of built) {
        let x = pad;
        for (const i of r.imgs) {
          const label = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${cw}" height="${labelH}"><text x="0" y="16" font-family="Helvetica, Arial, sans-serif" font-size="12" fill="#d2c3aa">${esc(r.name.slice(0, 34))}</text><text x="0" y="34" font-family="Helvetica, Arial, sans-serif" font-size="12" fill="#d2c3aa">${i.pos} | drift ${i.drift || "unset"}${i.w ? ` | ${i.w}x${i.h}` : " | off screen"}</text></svg>`);
          composites.push({ input: label, left: x, top: y });
          if (i.resized) composites.push({ input: i.resized, left: x, top: y + labelH });
          x += cw + pad;
        }
        y += r.height + pad;
      }
      const out = path.join(outDir, `drift-${ENGINE}-${slug}-${size.name}.jpg`);
      await sharp({ create: { width: W, height: H, channels: 3, background: "#1e1612" } }).composite(composites).jpeg({ quality: 86 }).toFile(out);
      console.log(out, `${W}x${H}`, `${rows.length} photo(s)`);
    }
  }
  await browser.close();
})();
