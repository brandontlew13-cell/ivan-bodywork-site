// Usage: [ENGINE=chromium|webkit] node sizescheck.cjs <baseUrl>
// For every photo at every width: the width its `sizes` tells the browser to expect against
// the width its <img> is drawn at (a drifting photo is drawn 1.12 times its frame, and its
// `sizes` allows for that). Photo.tsx puts `sizes` on the <source> elements of each
// <picture>, not on the <img>, so that is where it is read. A gap of more than 15% of the
// drawn width is a problem. The pages come from the sitemap; every page with a <picture>
// is measured. Prints how many photo x width pairs it checked; zero is a fail.
// Nothing outside localhost is requested.
const ENGINE = process.env.ENGINE || "chromium";
const engine = require("playwright")[ENGINE];
const base = process.argv[2] || "http://localhost:4712";
const WIDTHS = [360, 390, 600, 767, 768, 820, 1023, 1024, 1100, 1280, 1343, 1344, 1440, 1920];
const LIMIT = 0.15;

const measure = () => {
  const split = (s) => { const parts = []; let depth = 0, cur = ""; for (const ch of s) { if (ch === "(") depth++; if (ch === ")") depth--; if (ch === "," && depth === 0) { parts.push(cur.trim()); cur = ""; } else cur += ch; } if (cur.trim()) parts.push(cur.trim()); return parts; };
  const probe = document.createElement("div");
  probe.style.cssText = "position:absolute;left:0;top:0;visibility:hidden;height:0";
  document.body.appendChild(probe);
  const res = [];
  for (const pic of document.querySelectorAll("picture")) {
    const img = pic.querySelector("img");
    const name = ((img && img.getAttribute("src")) || "?").split("/").pop().replace(/\.(avif|webp|jpe?g)$/, "").replace(/-\d+$/, "");
    const sources = [...pic.querySelectorAll("source")];
    const sizes = sources.length ? sources.map((s) => s.getAttribute("sizes")) : [img && img.getAttribute("sizes")];
    if (!img || sizes.some((s) => !s) || new Set(sizes).size > 1) { res.push({ name, error: `sizes missing or different between sources: ${JSON.stringify(sizes)}` }); continue; }
    let slot = null;
    for (const part of split(sizes[0])) {
      const m = part.match(/^(\(.*\))\s+(.+)$/);
      const cond = m ? m[1] : null, len = m ? m[2] : part;
      if (!cond || matchMedia(cond).matches) { probe.style.width = len; slot = probe.getBoundingClientRect().width; break; }
    }
    const r = img.getBoundingClientRect();
    const src = (img.currentSrc || "").split("/").pop();
    res.push({ name, slot: slot === null ? null : Math.round(slot), drawn: Math.round(r.width), picked: (src.match(/-(\d+)\./) || [])[1] || "none yet" });
  }
  probe.remove();
  return res;
};

(async () => {
  const browser = await engine.launch();
  let problems = 0, checked = 0;
  const flag = (msg) => { problems += 1; console.log("  PROBLEM: " + msg); };

  // Every page in the sitemap; keep the ones that hold a photo.
  const ctx0 = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const xml = await (await ctx0.request.get(base + "/sitemap.xml")).text();
  const all = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  const pages = [];
  const p0 = await ctx0.newPage();
  await p0.route((url) => !/^http:\/\/localhost:/.test(url.toString()), (route) => route.abort());
  for (const p of all) {
    await p0.goto(base + p, { waitUntil: "load" });
    const n = await p0.evaluate(() => document.querySelectorAll("picture").length);
    if (n) pages.push(p);
  }
  await ctx0.close();
  console.log(`${ENGINE}: sitemap pages ${all.length}; pages with photos: ${pages.join(" ")}`);

  const rows = {};
  const photos = new Set();
  for (const w of WIDTHS) {
    for (const p of pages) {
      const context = await browser.newContext({ viewport: { width: w, height: 900 }, deviceScaleFactor: 1 });
      const page = await context.newPage();
      await page.route((url) => !/^http:\/\/localhost:/.test(url.toString()), (route) => route.abort());
      await page.goto(base + p, { waitUntil: "load" });
      const total = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < total; y += 450) { await page.evaluate((v) => window.scrollTo({ top: v, behavior: "instant" }), y); await page.waitForTimeout(40); }
      await page.waitForTimeout(100);
      for (const o of await page.evaluate(measure)) {
        const key = `${o.name} (${p})`;
        photos.add(key);
        if (o.error) { flag(`${key} at ${w}: ${o.error}`); continue; }
        if (o.drawn === 0) { (rows[key] ||= []).push(`${w}: not shown`); continue; }
        if (o.slot === null) { flag(`${key} at ${w}: no part of its sizes matches`); continue; }
        checked += 1;
        const gap = (o.slot - o.drawn) / o.drawn;
        const bad = Math.abs(gap) > LIMIT;
        if (bad) flag(`${key} at ${w}: told ${o.slot}, drawn ${o.drawn} (${Math.round(gap * 100)}%)`);
        (rows[key] ||= []).push(`${w}: told ${o.slot}, drawn ${o.drawn} (${gap >= 0 ? "+" : ""}${Math.round(gap * 100)}%), picked ${o.picked}w${bad ? "  PROBLEM" : ""}`);
      }
      await context.close();
    }
  }
  for (const [name, list] of Object.entries(rows)) console.log(name + "\n  " + list.join("\n  "));
  await browser.close();
  console.log(`\n${ENGINE} sizes: checked ${checked} photo x width pairs (${photos.size} photos, ${WIDTHS.length} widths)`);
  if (!checked) { console.log("FAIL: nothing was checked"); process.exit(1); }
  console.log(problems ? `FAIL: ${problems} problem(s)` : `all ${checked} within ${LIMIT * 100}%`);
  process.exit(problems ? 1 : 0);
})();
