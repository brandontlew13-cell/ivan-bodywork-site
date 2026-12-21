// Usage: [ENGINE=chromium|webkit] node clickclose.cjs <baseUrl>
// Does following a link inside the open menu close the menu?
// 1) /book/: the menu's last entry, pressed with the mouse. With a calendar it goes to Cal.com:
//    the request is cancelled, so the page stays and details.open can be read. Without one it
//    is a page of the site, which must open with the menu shut.
// 2) /about/: the menu's "Questions" entry is a client-side page change; the next page must
//    open at the top with the menu shut.
// 3) /book/ by keyboard: Enter on the last entry, the same test as 1.
// Prints how many cases it checked; zero is a fail, and so is any problem.
const ENGINE = process.env.ENGINE || "chromium";
const engine = require("playwright")[ENGINE];
const base = process.argv[2] || "http://localhost:4712";
let checked = 0, problems = 0;
const say = (ok, msg) => { checked += 1; if (!ok) problems += 1; console.log(`${ok ? "ok      " : "PROBLEM "} ${msg}`); };
(async () => {
  const browser = await engine.launch();
  for (const [width, height] of [[390, 844], [820, 1180]]) {
    const context = await browser.newContext({ viewport: { width, height }, reducedMotion: "reduce" });
    const page = await context.newPage();
    let asked = 0;
    await page.route((url) => !/^http:\/\/localhost:/.test(url.toString()), (route) => { asked++; return route.abort("aborted"); });
    const box = async (sel) => page.evaluate((s) => { const r = document.querySelector(s).getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }, sel);
    // Did following the entry do what it should, with the menu shut afterwards?
    const followed = (entry, after) => /^https?:/.test(entry.href)
      ? asked > 0 && after.url === "/book/" && !after.open
      : after.url === entry.href && !after.open;

    await page.goto(base + "/book/", { waitUntil: "load" });
    await page.waitForTimeout(400);
    let p = await box("details.menu > summary");
    await page.mouse.click(p.x, p.y); await page.waitForTimeout(200);
    const before = await page.evaluate(() => document.querySelector("details.menu").open);
    const entry = await page.evaluate(() => { const a = [...document.querySelectorAll(".menu-panel a")].pop(); const r = a.getBoundingClientRect(); return { text: a.textContent.trim(), href: a.getAttribute("href"), x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
    asked = 0;
    await page.mouse.click(entry.x, entry.y);
    if (!/^https?:/.test(entry.href)) await page.waitForFunction((h) => location.pathname === h, entry.href, { timeout: 5000 }).catch(() => {});
    await page.waitForTimeout(500);
    const after = await page.evaluate(() => ({ open: document.querySelector("details.menu").open, url: location.pathname }));
    say(before && followed(entry, after), `${ENGINE} ${width}x${height} /book/: menu open=${before}; pressed "${entry.text}" (${entry.href}); outside requests asked=${asked}; menu open=${after.open} at ${after.url}`);

    await page.goto(base + "/about/", { waitUntil: "load" }); await page.waitForTimeout(400);
    await page.evaluate(() => window.scrollTo({ top: 600, behavior: "instant" })); await page.waitForTimeout(150);
    await page.evaluate(() => { window.__mark = 1; });
    p = await box("details.menu > summary");
    await page.mouse.click(p.x, p.y); await page.waitForTimeout(200);
    const q = await page.evaluate(() => { const a = [...document.querySelectorAll(".menu-panel a")].find((x) => x.textContent.trim() === "Questions"); const r = a.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
    await page.mouse.click(q.x, q.y);
    await page.waitForFunction(() => location.pathname === "/faq/", null, { timeout: 5000 }).catch(() => {});
    await page.waitForTimeout(500);
    const s = await page.evaluate(() => ({ url: location.pathname, y: Math.round(scrollY), open: document.querySelector("details.menu").open, noReload: window.__mark === 1 }));
    say(s.url === "/faq/" && s.y === 0 && !s.open && s.noReload, `${ENGINE} ${width}x${height} /about/ -> Questions: at ${s.url} y=${s.y} menu open=${s.open} without a reload=${s.noReload}`);

    // Keyboard: Enter on a focused menu link also closes it (a click is sent for the key).
    await page.goto(base + "/book/", { waitUntil: "load" }); await page.waitForTimeout(400);
    await page.evaluate(() => document.querySelector("details.menu > summary").focus({ preventScroll: true }));
    await page.keyboard.press("Enter"); await page.waitForTimeout(150);
    const kEntry = await page.evaluate(() => { const a = [...document.querySelectorAll(".menu-panel a")].pop(); a.focus({ preventScroll: true }); return { text: a.textContent.trim(), href: a.getAttribute("href") }; });
    asked = 0;
    await page.keyboard.press("Enter");
    if (!/^https?:/.test(kEntry.href)) await page.waitForFunction((h) => location.pathname === h, kEntry.href, { timeout: 5000 }).catch(() => {});
    await page.waitForTimeout(500);
    const k = await page.evaluate(() => ({ open: document.querySelector("details.menu").open, url: location.pathname }));
    say(followed(kEntry, k), `${ENGINE} ${width}x${height} /book/ by keyboard: Enter on "${kEntry.text}" (${kEntry.href}); outside requests asked=${asked}; menu open=${k.open} at ${k.url}`);
    await context.close();
  }
  await browser.close();
  console.log(`\nclickclose ${ENGINE} ${base}: checked ${checked} cases; ${problems} problem(s)`);
  if (!checked) { console.log("FAIL: nothing was checked"); process.exit(1); }
  console.log(problems ? "FAIL" : "pass");
  process.exit(problems ? 1 : 0);
})();
