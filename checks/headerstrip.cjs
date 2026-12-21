// Usage: node headerstrip.cjs <baseUrl> <outFile> <sharpPath>
// The header bar on What I do and on Book at three widths, stacked, with where its links sit.
// Then the open menu on two short screens. Localhost only.
const { chromium } = require("playwright");
const [base, outFile, sharpPath] = process.argv.slice(2);
const sharp = require(sharpPath);
(async () => {
  const browser = await chromium.launch();
  const strips = [];
  for (const width of [1024, 1280, 1440]) {
    for (const p of ["/services/", "/book/", "/faq/"]) {
      const context = await browser.newContext({ viewport: { width, height: 700 }, reducedMotion: "reduce" });
      const page = await context.newPage();
      await page.route((url) => !/^http:\/\/localhost:/.test(url.toString()), (route) => route.abort());
      await page.goto(base + p, { waitUntil: "load" });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(200);
      const m = await page.evaluate(() => {
        const nav = document.querySelector('header nav[aria-label="Main"]');
        const links = [...nav.querySelectorAll("a")].map((a) => Math.round(a.getBoundingClientRect().left));
        const btn = [...document.querySelectorAll("header a.btn")].find((b) => b.getBoundingClientRect().width > 0);
        const r = btn.getBoundingClientRect();
        return { first: links[0], last: Math.round(nav.getBoundingClientRect().right), btn: `${btn.textContent.trim()} ${Math.round(r.left)}-${Math.round(r.right)} (${Math.round(r.width)}px)` };
      });
      console.log(`${width} ${p}: links ${m.first} to ${m.last}; button ${m.btn}`);
      strips.push(await sharp(await page.screenshot({ clip: { x: 0, y: 0, width, height: 76 }, type: "png" })).resize({ width: 1440 / (1440 / width) }).png().toBuffer());
      await context.close();
    }
  }
  let y = 0; const comps = [];
  for (const s of strips) { comps.push({ input: s, left: 0, top: y }); y += 80; }
  await sharp({ create: { width: 1440, height: y, channels: 3, background: "#444" } }).composite(comps).jpeg({ quality: 85 }).toFile(outFile);
  // The open menu on short screens, last entry focused.
  for (const [width, height] of [[720, 450], [667, 375], [844, 390]]) {
    const context = await browser.newContext({ viewport: { width, height }, reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.route((url) => !/^http:\/\/localhost:/.test(url.toString()), (route) => route.abort());
    await page.goto(base + "/about/", { waitUntil: "load" });
    await page.waitForTimeout(200);
    await page.evaluate(() => { document.querySelector("details.menu").open = true; });
    const links = await page.evaluate(() => [...document.querySelectorAll(".menu-panel a")].length);
    await page.evaluate(() => document.querySelector("details.menu > summary").focus());
    let hidden = 0;
    for (let i = 0; i < links; i++) {
      await page.keyboard.press("Tab"); await page.waitForTimeout(60);
      const ok = await page.evaluate(() => { const a = document.activeElement; const r = a.getBoundingClientRect(); let shown = 0; for (const fy of [0.15, 0.5, 0.85]) { const t = document.elementFromPoint(r.left + 20, r.top + r.height * fy); if (t === a) shown++; } return { shown, text: a.textContent.trim(), top: Math.round(r.top), bottom: Math.round(r.bottom) }; });
      if (ok.shown < 3) { hidden++; console.log(`  ${width}x${height}: "${ok.text}" at ${ok.top}-${ok.bottom} shows ${ok.shown} of 3 points`); }
    }
    const panel = await page.evaluate(() => { const r = document.querySelector(".menu-panel").getBoundingClientRect(); const d = document.querySelector('nav[aria-label="Book or get in touch"]'); const dr = getComputedStyle(d).display !== "none" ? Math.round(d.getBoundingClientRect().top) : null; return `${Math.round(r.top)}-${Math.round(r.bottom)}, dock ${dr === null ? "none" : "from " + dr}`; });
    console.log(`${width}x${height}: panel ${panel}; ${links} links tabbed, ${hidden} not wholly in view`);
    await page.screenshot({ path: outFile.replace(".jpg", `-menu-${width}x${height}.jpg`), type: "jpeg", quality: 82 });
    await context.close();
  }
  await browser.close();
})();
