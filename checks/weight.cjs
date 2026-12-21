// Usage: node weight.cjs <label=baseUrl> [<label=baseUrl> ...]
// For each build: what a fresh visit downloads on each page before any scroll (first load) and
// after scrolling to the foot, by kind, at a phone and a desktop size. Cal.com is blocked.
const { chromium } = require("playwright");
const builds = process.argv.slice(2).map((a) => { const i = a.indexOf("="); return { label: a.slice(0, i), base: a.slice(i + 1) }; });
const PAGES = ["/", "/services/", "/about/", "/book/"];
const SIZES = [{ name: "phone", width: 390, height: 844, scale: 2, mobile: true }, { name: "desktop", width: 1440, height: 900, scale: 1, mobile: false }];
const kb = (n) => (n / 1024).toFixed(0).padStart(5) + " KB";
(async () => {
  const browser = await chromium.launch();
  for (const size of SIZES) {
    for (const p of PAGES) {
      for (const b of builds) {
        const context = await browser.newContext({ viewport: { width: size.width, height: size.height }, deviceScaleFactor: size.scale, isMobile: size.mobile, hasTouch: size.mobile });
        const page = await context.newPage();
        await page.route(/cal\.com/, (route) => route.abort());
        const got = [];
        page.on("response", async (r) => {
          try {
            const body = await r.body();
            got.push({ url: r.url(), type: r.request().resourceType(), bytes: body.length });
          } catch (e) { /* aborted or no body */ }
        });
        await page.goto(b.base + p, { waitUntil: "load" });
        await page.waitForTimeout(1500);
        const first = got.slice();
        const h = await page.evaluate(() => document.documentElement.scrollHeight);
        for (let y = 0; y < h; y += Math.round(size.height * 0.7)) { await page.evaluate((yy) => window.scrollTo(0, yy), y); await page.waitForTimeout(250); }
        await page.waitForTimeout(800);
        const sum = (rows, type) => rows.filter((r) => (type ? r.type === type : true)).reduce((a, r) => a + r.bytes, 0);
        const imgs = first.filter((r) => r.type === "image").map((r) => `${r.url.split("/").pop()} ${(r.bytes / 1024).toFixed(0)}KB`);
        console.log(`${size.name.padEnd(7)} ${p.padEnd(10)} ${b.label.padEnd(9)} first load: total ${kb(sum(first))}, images ${kb(sum(first, "image"))}, scripts ${kb(sum(first, "script"))}, css ${kb(sum(first, "stylesheet"))}, fonts ${kb(sum(first, "font"))} | whole page: total ${kb(sum(got))}, images ${kb(sum(got, "image"))}`);
        console.log(`           first-load images: ${imgs.join(", ") || "(none)"}`);
        await context.close();
      }
    }
  }
  await browser.close();
})();
