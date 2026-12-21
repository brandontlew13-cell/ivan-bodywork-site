// Usage: node devcheck.cjs <baseUrl>
// Loads every page on a dev server (or any server) at a phone and a desktop size and reports
// what the browser console says: errors, warnings, page errors, failed requests. Then it walks
// the site by clicking header and footer links (a page change without a reload) and checks that
// each page arrives at the top with its own H1 and that the motion hooks are set again.
// The booking calendar is never loaded: every request to cal.com is aborted.
const ENGINE = process.env.ENGINE || "chromium";
const chromium = require("playwright")[ENGINE]; // the engine named in ENGINE; Chromium by default
const base = process.argv[2];
const PAGES = ["/", "/services/", "/about/", "/book/", "/gift-certificates/", "/faq/", "/policies/", "/privacy/", "/no-such-page/"];
const SIZES = [
  { name: "phone", width: 390, height: 844, scale: 2, mobile: true },
  { name: "desktop", width: 1440, height: 900, scale: 1, mobile: false },
];

(async () => {
  const browser = await chromium.launch();
  let problems = 0;
  const say = (line) => console.log(line);
  for (const size of SIZES) {
    const context = await browser.newContext({
      viewport: { width: size.width, height: size.height },
      deviceScaleFactor: size.scale,
      isMobile: size.mobile && ENGINE !== "firefox",
      hasTouch: size.mobile,
    });
    const page = await context.newPage();
    await page.route(/cal\.com/, (route) => route.abort());
    let log = [];
    page.on("console", (m) => {
      const t = m.type();
      if (t === "error" || t === "warning") log.push(`${t}: ${m.text().slice(0, 400)}`);
    });
    page.on("pageerror", (e) => log.push(`pageerror: ${String(e).slice(0, 400)}`));
    page.on("requestfailed", (r) => {
      // Next 16 sends a HEAD request to every link it can see (to learn about redirects on a static
      // host). It answers 200 and the browser then reports it as aborted, on the live build too.
      if (r.method() === "HEAD") return;
      if (!/cal\.com/.test(r.url())) log.push(`requestfailed: ${r.method()} ${r.url().slice(0, 200)} ${r.failure() ? r.failure().errorText : ""}`);
    });
    page.on("response", (r) => {
      const s = r.status();
      const u = r.url();
      if (s >= 400 && !/no-such-page/.test(u)) log.push(`http ${s}: ${u.slice(0, 200)}`);
    });

    // 1. A fresh load of every page.
    for (const p of PAGES) {
      log = [];
      await page.goto(base + p, { waitUntil: "load" });
      await page.waitForTimeout(900);
      // Scroll through the page so anything that runs on scroll gets its chance to fail.
      const h = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < h; y += Math.round(size.height * 0.8)) {
        await page.evaluate((yy) => window.scrollTo(0, yy), y);
        await page.waitForTimeout(120);
      }
      const h1 = await page.evaluate(() => [...document.querySelectorAll("h1")].map((e) => e.textContent.trim()));
      const lit = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--lit").trim());
      // The calendar is blocked on purpose, so its failure is not news.
      const real = log.filter((l) => !/cal\.com|ERR_FAILED.*cal/.test(l)).filter((l) => !(p === "/no-such-page/" && /status of 404/.test(l)));
      if (h1.length !== 1) { problems++; say(`PROBLEM ${size.name} ${p}: ${h1.length} h1`); }
      if (real.length) { problems += real.length; say(`PROBLEM ${size.name} ${p}:\n   ${real.join("\n   ")}`); }
      else say(`ok ${size.name} ${p}  h1="${h1[0]}"  --lit=${lit || "(unset)"}`);
    }

    // 2. Page changes without a reload: click through the footer links from a scrolled position.
    log = [];
    await page.goto(base + "/", { waitUntil: "load" });
    await page.waitForTimeout(600);
    const order = ["/services/", "/about/", "/faq/", "/gift-certificates/", "/policies/", "/privacy/", "/book/", "/"];
    for (const target of order) {
      await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
      await page.waitForTimeout(200);
      const link = page.locator(`footer a[href="${target}"]`).first();
      if (!(await link.count())) { problems++; say(`PROBLEM ${size.name}: footer has no link to ${target}`); continue; }
      let reloaded = false;
      const onNav = (frame) => { if (frame === page.mainFrame()) reloaded = true; };
      page.on("framenavigated", onNav);
      await page.evaluate(() => { window.__sameDocument = true; });
      await link.click();
      await page.waitForURL((u) => new URL(u).pathname === target, { timeout: 15000 });
      await page.waitForTimeout(1200);
      page.off("framenavigated", onNav);
      const state = await page.evaluate(() => ({
        y: Math.round(window.scrollY),
        same: window.__sameDocument === true,
        h1: [...document.querySelectorAll("h1")].map((e) => e.textContent.trim()),
        title: document.title,
        lit: getComputedStyle(document.documentElement).getPropertyValue("--lit").trim(),
        drift: [...document.querySelectorAll(".drift-frame")].map((e) => getComputedStyle(e).getPropertyValue("--drift").trim()),
      }));
      const bad = [];
      if (!state.same) bad.push("the page reloaded (no client-side page change)");
      if (state.y !== 0) bad.push(`arrived at scrollY ${state.y}, not the top`);
      if (state.h1.length !== 1) bad.push(`${state.h1.length} h1`);
      if (bad.length) { problems += bad.length; say(`PROBLEM ${size.name} -> ${target}: ${bad.join("; ")}`); }
      else say(`ok ${size.name} -> ${target}  h1="${state.h1[0]}"  title="${state.title}"  --lit=${state.lit || "(unset)"}  drift=[${state.drift.join(",")}]`);
    }
    const real = log.filter((l) => !/cal\.com|ERR_FAILED.*cal/.test(l));
    if (real.length) { problems += real.length; say(`PROBLEM ${size.name} during page changes:\n   ${[...new Set(real)].join("\n   ")}`); }
    await context.close();
  }
  await browser.close();
  say(problems ? `\n${problems} problem(s)` : "\nNo console errors, no failed requests, page changes arrive at the top.");
  process.exit(problems ? 1 : 0);
})();
