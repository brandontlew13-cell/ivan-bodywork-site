// Usage: [ENGINE=chromium|webkit] node menutab.cjs <baseUrl>
// Tab through the OPEN menu at several sizes, short screens most of all; at each stop record
// the page's scrollY and where the entry sits. The page behind must not move, and no entry may
// be cut off by the panel's edge or the dock. Prints how many Tab stops inside the open menu it
// checked; zero overall, or a run with no stop inside the menu, is a fail.
const ENGINE = process.env.ENGINE || "chromium";
const engine = require("playwright")[ENGINE];
const base = process.argv[2] || "http://localhost:4712";
const TAB = ENGINE === "webkit" ? "Alt+Tab" : "Tab";
const BACK = ENGINE === "webkit" ? "Alt+Shift+Tab" : "Shift+Tab";
const SIZES = [[844, 390], [667, 375], [720, 450], [568, 320], [390, 844], [360, 640], [1023, 600], [800, 500]];
const snap = () => {
  const a = document.activeElement;
  const d = document.querySelector("details.menu");
  const panel = document.querySelector(".menu-panel");
  const pr = panel.getBoundingClientRect();
  const dock = document.querySelector('nav[aria-label="Book or get in touch"]');
  const dockTop = dock && getComputedStyle(dock).display !== "none" ? dock.getBoundingClientRect().top : innerHeight;
  const r = a && a !== document.body ? a.getBoundingClientRect() : null;
  return {
    open: d.open, y: Math.round(scrollY), panelScroll: Math.round(panel.scrollTop),
    panelTop: Math.round(pr.top), panelBottom: Math.round(pr.bottom), dockTop: Math.round(dockTop),
    focus: a ? (a.textContent || a.tagName).trim().replace(/\s+/g, " ").slice(0, 22) : "",
    inMenu: !!(a && a.closest(".menu-panel")), inHeader: !!(a && a.closest("header")),
    top: r ? Math.round(r.top) : null, bottom: r ? Math.round(r.bottom) : null,
  };
};
(async () => {
  const browser = await engine.launch();
  let stops = 0, runs = 0, bad = 0;
  for (const [width, height] of SIZES) {
    for (const reduced of ["reduce", "no-preference"]) {
      for (const startY of [0, 700]) {
        const context = await browser.newContext({ viewport: { width, height }, reducedMotion: reduced });
        const page = await context.newPage();
        await page.route((url) => !/^http:\/\/localhost:/.test(url.toString()), (route) => route.abort());
        await page.goto(base + "/about/", { waitUntil: "load" });
        await page.waitForTimeout(300);
        if (startY) { await page.evaluate((v) => window.scrollTo({ top: v, behavior: "instant" }), startY); await page.waitForTimeout(150); }
        // Open from the keyboard: focus Menu without scrolling, press Enter.
        await page.evaluate(() => document.querySelector("details.menu > summary").focus({ preventScroll: true }));
        await page.keyboard.press("Enter"); await page.waitForTimeout(150);
        const y0 = (await page.evaluate(snap)).y;
        const out = [];
        let worst = 0, clippedAny = false, here = 0;
        for (const key of [TAB, TAB, TAB, TAB, TAB, TAB, TAB, BACK, BACK, BACK, BACK, BACK, BACK]) {
          await page.keyboard.press(key); await page.waitForTimeout(reduced === "reduce" ? 90 : 700);
          const s = await page.evaluate(snap);
          if (!s.inMenu) { out.push(`${key}->left menu on "${s.focus}" open=${s.open} y=${s.y}`); break; }
          here += 1;
          const clipped = s.top < s.panelTop - 1 || s.bottom > Math.min(s.panelBottom, s.dockTop) + 1;
          if (clipped) clippedAny = true;
          worst = Math.max(worst, Math.abs(s.y - y0));
          out.push(`${key === TAB ? "T" : "B"} "${s.focus}" ${s.top}-${s.bottom} y=${s.y}${s.y !== y0 ? " PAGE-MOVED" : ""}${clipped ? " CLIPPED" : ""} ps=${s.panelScroll}`);
        }
        runs += 1; stops += here;
        const failed = worst > 0 || clippedAny || here === 0;
        if (failed) bad += 1;
        const s = await page.evaluate(snap);
        console.log(`${failed ? "PROBLEM" : "ok     "} ${ENGINE} ${width}x${height} motion=${reduced} start=${startY} panel ${s.panelTop}-${s.panelBottom} dock/screen ${s.dockTop} | ${here} stops in the menu | page moved by up to ${worst}px`);
        if (failed) console.log("   " + out.join("\n   "));
        await context.close();
      }
    }
  }
  await browser.close();
  console.log(`\nmenutab ${ENGINE} ${base}: checked ${stops} Tab stops inside the open menu over ${runs} runs; ${bad} run(s) with a problem`);
  if (!stops) { console.log("FAIL: nothing was checked"); process.exit(1); }
  console.log(bad ? "FAIL" : "pass");
  process.exit(bad ? 1 : 0);
})();
