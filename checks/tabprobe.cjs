// Usage: [ENGINE=chromium|webkit] node tabprobe.cjs <baseUrl> [mode ...]   (default mode: asbuilt)
// Tabs forward through every stop on a page and then back up with Shift+Tab, and reports
//   hidden: stops whose focused control has no part showing (covered by the header or the dock)
//   jumps:  moves of focus INTO a pinned bar (header or dock) that scrolled the page behind it
// for the page as served (asbuilt) or with candidate CSS injected. Cal.com is blocked; nothing
// is clicked. Prints how many Tab stops it checked; zero stops overall, or a page view with
// no stops, is a fail, and so is any hidden stop or jump.
const ENGINE = process.env.ENGINE || "chromium";
const chromium = require("playwright")[ENGINE]; // the engine named in ENGINE; Chromium by default
const base = process.argv[2];
const CSS = {
  asbuilt: "",
  c01: `html { scroll-padding-top: 5.5rem; scroll-padding-bottom: calc(4.25rem + 1px + env(safe-area-inset-bottom)); }
        @media (width >= 48rem) { html { scroll-padding-bottom: 0.5rem; } }
        [id] { scroll-margin-top: 0 !important; }`,
};
const modes = process.argv.slice(3).length ? process.argv.slice(3) : ["asbuilt"];
const PAGES = ["/", "/services/", "/about/", "/book/", "/faq/"];
const SIZES = [
  { name: "390x844", width: 390, height: 844, mobile: true },
  { name: "720x450", width: 720, height: 450, mobile: false },
  { name: "820x1180", width: 820, height: 1180, mobile: false },
  { name: "1440x900", width: 1440, height: 900, mobile: false },
];
const probe = () => {
  const el = document.activeElement;
  if (!el || el === document.body) return null;
  const r = el.getBoundingClientRect();
  const pts = [];
  for (const fx of [0.1, 0.5, 0.9]) for (const fy of [0.15, 0.5, 0.85]) pts.push([r.left + r.width * fx, r.top + r.height * fy]);
  let shown = 0;
  for (const [x, y] of pts) {
    if (x < 0 || y < 0 || x >= innerWidth || y >= innerHeight) continue;
    const top = document.elementFromPoint(x, y);
    if (top && (top === el || el.contains(top) || top.contains(el) && top.closest("a,summary,button") === el)) shown++;
  }
  const bar = el.closest("header") ? "header" : el.closest('nav[aria-label="Book or get in touch"]') ? "dock" : el.closest("iframe") ? "frame" : "";
  return { text: (el.textContent || el.getAttribute("title") || el.tagName).trim().replace(/\s+/g, " ").slice(0, 34), tag: el.tagName, top: Math.round(r.top), bottom: Math.round(r.bottom), shown, bar, y: Math.round(scrollY) };
};
(async () => {
  const browser = await chromium.launch();
  let failed = false;
  for (const mode of modes) {
    let hiddenTotal = 0, jumpTotal = 0, stops = 0, views = 0, empty = 0;
    const lines = [];
    for (const size of SIZES) {
      for (const p of PAGES) {
        const context = await browser.newContext({ viewport: { width: size.width, height: size.height }, hasTouch: size.mobile, isMobile: false, reducedMotion: "reduce" });
        const page = await context.newPage();
        await page.route(/cal\.com/, (route) => route.abort());
        await page.goto(base + p, { waitUntil: "load" });
        if (CSS[mode]) await page.addStyleTag({ content: CSS[mode] });
        await page.waitForTimeout(200);
        views += 1;
        let here = 0;
        for (const dir of (ENGINE === "webkit" ? ["Alt+Tab", "Alt+Shift+Tab"] : ["Tab", "Shift+Tab"])) { // Safari reaches links with Option+Tab
          const seen = [];
          let prevY = await page.evaluate(() => Math.round(scrollY));
          for (let i = 0; i < 70; i++) {
            await page.keyboard.press(dir);
            await page.waitForTimeout(60);
            const s = await page.evaluate(probe);
            if (!s) break;
            if (s.tag === "IFRAME") { prevY = s.y; continue; }
            const key = `${s.text}|${s.bar}|${s.tag}`;
            if (seen.includes(key) && i > 3) break;
            seen.push(key);
            stops += 1; here += 1;
            if (s.shown === 0) { hiddenTotal++; lines.push(`  hidden  ${size.name} ${p} ${dir}: "${s.text}" at ${s.top}-${s.bottom}`); }
            if (s.bar && Math.abs(s.y - prevY) > 2) { jumpTotal++; lines.push(`  jump    ${size.name} ${p} ${dir}: focus on ${s.bar} "${s.text}" moved the page ${prevY} -> ${s.y}`); }
            prevY = s.y;
          }
        }
        if (!here) { empty += 1; lines.push(`  empty   ${size.name} ${p}: no Tab stop reached`); }
        await context.close();
      }
    }
    console.log(`\n=== ${ENGINE} ${base} ${mode}: checked ${stops} Tab stops on ${views} page views; ${hiddenTotal} hidden stop(s), ${jumpTotal} jump(s) into a pinned bar, ${empty} page view(s) with no stops`);
    console.log(lines.slice(0, 200).join("\n"));
    if (lines.length > 200) console.log(`  ... ${lines.length - 200} more`);
    if (!stops) { console.log("FAIL: nothing was checked"); failed = true; }
    else if (hiddenTotal || jumpTotal || empty) { console.log("FAIL"); failed = true; }
    else console.log("pass");
  }
  await browser.close();
  process.exit(failed ? 1 : 0);
})();
