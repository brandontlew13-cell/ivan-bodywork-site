// Usage: node probe-req.cjs <baseUrl> <path>
// Lists every request a desktop page load makes that is not an image, font, script or stylesheet,
// with how it ended. Used to see what Next's link prefetching asks a static host for.
const { chromium } = require("playwright");
const [base, p] = process.argv.slice(2);
(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  await page.route(/cal\.com/, (route) => route.abort());
  const rows = new Map();
  page.on("request", (r) => {
    if (["image", "font", "script", "stylesheet"].includes(r.resourceType())) return;
    const h = r.headers();
    rows.set(r, { url: r.url().replace(base, ""), type: r.resourceType(), method: r.method(), rsc: h["rsc"] || "", prefetch: h["next-router-prefetch"] || h["next-router-segment-prefetch"] || "", end: "pending" });
  });
  page.on("response", (r) => { const row = rows.get(r.request()); if (row) row.end = `http ${r.status()} ${(r.headers()["content-type"] || "").split(";")[0]}`; });
  page.on("requestfailed", (r) => { const row = rows.get(r); if (row) row.end += ` then FAILED ${r.failure() ? r.failure().errorText : ""}`; });
  page.on("requestfinished", (r) => { const row = rows.get(r); if (row) row.end += " finished"; });
  await page.goto(base + p, { waitUntil: "load" });
  await page.waitForTimeout(2500);
  for (const row of rows.values()) console.log(`${row.method} ${row.type.padEnd(8)} ${row.url.padEnd(60)} rsc=${row.rsc || "-"} prefetch=${row.prefetch || "-"}  ${row.end}`);
  await browser.close();
})();
