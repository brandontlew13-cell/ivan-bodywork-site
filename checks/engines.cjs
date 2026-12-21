// Usage: ENGINE=chromium|webkit|firefox node engines.cjs <baseUrl> <outDir>
// Loads every page at three sizes in the named engine and writes
//   <outDir>/metrics-<engine>.json   where the main blocks of each page sit
//   <outDir>/<engine>-<page>-<size>.jpg   a full-page picture
// and prints console errors, sideways overflow, broken images and heading counts.
// Nothing outside localhost is requested.
const ENGINE = process.env.ENGINE || "chromium";
const engine = require("playwright")[ENGINE];
const fs = require("fs");
const path = require("path");
const [base, outDir] = process.argv.slice(2);
const pages = (process.env.PAGES || "/,/services/,/about/,/book/,/gift-certificates/,/faq/,/policies/,/privacy/,/404.html").split(",");
const sizes = [
  { name: "phone", width: 390, height: 844, mobile: true, scale: 2 },
  { name: "ipad", width: 768, height: 1024, mobile: true, scale: 1 },
  { name: "desktop", width: 1440, height: 900, mobile: false, scale: 1 },
];
const SHOTS = (process.env.SHOTS || "1") !== "0";
(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await engine.launch();
  const metrics = {};
  let problems = 0;
  for (const size of sizes) {
    const context = await browser.newContext({
      viewport: { width: size.width, height: size.height },
      deviceScaleFactor: size.scale,
      ...(ENGINE === "firefox" ? {} : { isMobile: size.mobile }),
      hasTouch: size.mobile,
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    const errors = [];
    page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
    page.on("pageerror", (e) => errors.push(String(e)));
    await page.route((url) => !/^http:\/\/localhost:/.test(url.toString()), (route) => route.abort());
    for (const p of pages) {
      const slug = p === "/" ? "home" : p === "/404.html" ? "notfound" : p.replace(/\//g, "");
      errors.length = 0;
      await page.goto(base + p, { waitUntil: "load" });
      await page.evaluate(() => document.fonts.ready);
      const total = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < total; y += size.height / 2) {
        await page.evaluate((v) => window.scrollTo({ top: v, behavior: "instant" }), y);
        await page.waitForTimeout(50);
      }
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
      await page.waitForTimeout(250);
      const info = await page.evaluate(() => {
        const rect = (e) => { const r = e.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top + scrollY), Math.round(r.width), Math.round(r.height)]; };
        const label = (e) => e.tagName.toLowerCase() + (e.id ? "#" + e.id : "") + (e.getAttribute("aria-label") ? `[${e.getAttribute("aria-label")}]` : "");
        const out = [];
        const add = (e, name) => { const r = rect(e); if (r[2] > 0 && r[3] > 0) out.push([name, ...r]); };
        const header = document.querySelector("header"); if (header) add(header, "header");
        const walk = (e, name, depth) => {
          add(e, name);
          if (depth >= 3) return;
          [...e.children].forEach((c, i) => { if (!/^(SCRIPT|STYLE|BR)$/.test(c.tagName)) walk(c, `${name} > ${label(c)}:${i}`, depth + 1); });
        };
        const main = document.querySelector("main"); if (main) walk(main, "main", 0);
        const footer = document.querySelector("footer"); if (footer) walk(footer, "footer", 1);
        document.querySelectorAll("h1,h2,h3,p,li,dt,dd,a.btn,img").forEach((e, i) => { if (e.closest("main,footer")) add(e, `${e.tagName.toLowerCase()}:${i}:${(e.textContent || e.getAttribute("alt") || "").trim().slice(0, 28)}`); });
        return {
          blocks: out,
          docHeight: document.documentElement.scrollHeight,
          overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
          broken: [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.currentSrc || i.src),
          h1: document.querySelectorAll("h1").length,
          fonts: [...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family.replace(/"/g, "")).filter((v, i, a) => a.indexOf(v) === i),
        };
      });
      metrics[`${slug}@${size.name}`] = info;
      const real = errors.filter((e) => !/cal\.com|ERR_FAILED|net::ERR|Failed to load resource|blocked|NS_ERROR|access control checks/i.test(e));
      const notes = [];
      if (info.overflow > 0) notes.push(`${info.overflow}px wider than the screen`);
      if (info.broken.length) notes.push(`broken images: ${info.broken.join(", ")}`);
      if (info.h1 !== 1) notes.push(`h1 count ${info.h1}`);
      if (real.length) notes.push(`console: ${real.join(" || ")}`);
      if (!info.fonts.length) notes.push("no web font loaded");
      problems += notes.length;
      console.log(`${ENGINE} ${slug}@${size.name}: height ${info.docHeight}${notes.length ? "  PROBLEM: " + notes.join("; ") : ""}`);
      if (SHOTS) await page.screenshot({ path: path.join(outDir, `${ENGINE}-${slug}-${size.name}.jpg`), type: "jpeg", quality: 80, fullPage: true });
    }
    await context.close();
  }
  fs.writeFileSync(path.join(outDir, `metrics-${ENGINE}.json`), JSON.stringify(metrics));
  await browser.close();
  console.log(problems ? `${ENGINE}: ${problems} problem(s)` : `${ENGINE}: no problems`);
})();
