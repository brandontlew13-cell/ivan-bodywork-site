// Usage: [ENGINE=chromium|webkit] node anchorprobe.cjs <baseUrl> [mode ...]   (default mode: built)
// Where do section links land, by mouse and by keyboard? A section must land 5.5rem below
// the top of the screen (within 2px), or lower only when the page cannot scroll further,
// and never under the header. A Tab inside the header must not move the page, the Tab after
// a jump must not move it either, and the skip link must lead into the page.
// Prints how many things it checked; zero is a fail, and so is any problem.
// Nothing outside localhost is requested; nothing in the calendar is clicked.
const ENGINE = process.env.ENGINE || "chromium";
const chromium = require("playwright")[ENGINE]; // the engine named in ENGINE; Chromium by default
const base = process.argv[2];
const C01 = `html{scroll-padding-top:5.5rem;scroll-padding-bottom:calc(4.25rem + 1px + env(safe-area-inset-bottom))}
    @media (width >= 48rem){html{scroll-padding-bottom:.5rem}}
    [id]{scroll-margin-top:0 !important}`;
const CSS = { built: "", c01: C01 };
const modes = process.argv.slice(3).length ? process.argv.slice(3) : ["built"];
const TAB = ENGINE === "webkit" ? "Alt+Tab" : "Tab"; // Safari reaches links with Option+Tab
let checked = 0, problems = 0;
const say = (ok, msg) => { checked += 1; if (!ok) problems += 1; console.log(`${ok ? "  ok     " : "  PROBLEM"} ${msg}`); };
const landing = (page, sel) => page.evaluate((s) => {
  const e = document.querySelector(s);
  if (!e) return null;
  const want = parseFloat(getComputedStyle(document.documentElement).fontSize) * 5.5;
  const top = Math.round(e.getBoundingClientRect().top);
  const atBottom = Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight - 1;
  const header = Math.round(document.querySelector("header").getBoundingClientRect().bottom);
  return { top, want, atBottom, header, y: Math.round(scrollY) };
}, sel);
const landedWell = (l) => !!l && l.top >= l.header && (Math.abs(l.top - l.want) <= 2 || (l.atBottom && l.top > l.want - 2));
const describe = (l) => l ? `top=${l.top} (wants ${l.want}${l.atBottom ? ", page at its end" : ""}) y=${l.y}` : "target missing";
const y = (page) => page.evaluate(() => Math.round(window.scrollY));
const centre = (page, sel) => page.evaluate((s) => {
  const e = [...document.querySelectorAll(s)].find((n) => n.getBoundingClientRect().width > 0);
  if (!e) return null; e.scrollIntoView({ block: "center", behavior: "instant" });
  const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
}, sel);
const active = (page) => page.evaluate(() => { const e = document.activeElement; const r = e.getBoundingClientRect(); return { text: (e.textContent || e.tagName).trim().replace(/\s+/g, " ").slice(0, 26), where: e.closest("header") ? "header" : e.closest("main") ? "main" : e.closest("footer") ? "footer" : "other", top: Math.round(r.top) }; });
const tabTo = async (page, sel, max) => { for (let i = 0; i < max; i++) { await page.keyboard.press(TAB); if (await page.evaluate((s) => document.activeElement.matches(s), sel)) return true; } return false; };
(async () => {
  const browser = await chromium.launch();
  for (const fix of modes) {
    const inject = async (page) => { if (CSS[fix]) await page.addStyleTag({ content: CSS[fix] }); await page.waitForTimeout(250); };
    for (const size of [{ width: 1440, height: 900 }, { width: 1024, height: 768 }, { width: 820, height: 1180 }, { width: 390, height: 844 }]) {
      const context = await browser.newContext({ viewport: size, reducedMotion: "reduce" });
      const page = await context.newPage();
      await page.route((url) => !/^http:\/\/localhost:/.test(url.toString()), (route) => route.abort());
      const tag = `${ENGINE} ${fix} ${size.width}x${size.height}`;
      console.log(tag);
      if (size.width >= 1024) {
        // 1. The header's "Pick a time" jump on /book/, by a mouse press at a raw screen point.
        await page.goto(base + "/book/", { waitUntil: "load" }); await inject(page);
        const p = await page.evaluate(() => { const e = [...document.querySelectorAll('header a[href="#calendar"]')].find((n) => n.getBoundingClientRect().width > 0); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
        const calendar = await page.evaluate(() => !!document.querySelector('a[href*="cal.com"]'));
        if (!calendar) console.log("  skipped 1 and 2: this build has no calendar link, so /book/ has no jump to #calendar");
        else if (!p) say(false, `/book/ has no header link to #calendar`);
        else {
          await page.mouse.click(p.x, p.y); await page.waitForTimeout(300);
          const l1 = await landing(page, "#calendar");
          say(landedWell(l1), `/book/ header "Pick a time" by mouse -> #calendar ${describe(l1)}`);
          // 2. The same link reached with the Tab key and pressed with Enter, then one more Tab.
          await page.goto(base + "/book/", { waitUntil: "load" }); await inject(page);
          const reached = await tabTo(page, 'header a[href="#calendar"]', 12);
          say(reached, `/book/ header "Pick a time" reached with the Tab key`);
          if (reached) {
            await page.keyboard.press("Enter"); await page.waitForTimeout(300);
            const l2 = await landing(page, "#calendar");
            say(landedWell(l2), `/book/ same link by Tab + Enter -> #calendar ${describe(l2)}`);
            await page.keyboard.press(TAB); await page.waitForTimeout(150);
            const a2 = await active(page); const y2b = await y(page);
            say(a2.where === "main" && Math.abs(y2b - l2.y) <= 2, `next Tab goes on "${a2.text}" in ${a2.where}; page ${l2.y} -> ${y2b}`);
          }
        }
      }
      // 3. /services/#mobile by hash.
      await page.goto(base + "/services/", { waitUntil: "load" }); await inject(page);
      await page.evaluate(() => { location.hash = "#mobile"; }); await page.waitForTimeout(300);
      const l3 = await landing(page, "#mobile");
      say(landedWell(l3), `/services/#mobile by hash -> ${describe(l3)}`);
      // 4. From the home page's link, by mouse (a client-side page change).
      await page.goto(base + "/", { waitUntil: "load" }); await inject(page);
      const p4 = await centre(page, 'main a[href="/services/#mobile"]');
      if (!p4) say(false, `home has no link to /services/#mobile`);
      else {
        await page.mouse.click(p4.x, p4.y); await page.waitForURL(/services\/#mobile/); await page.waitForTimeout(500);
        const l4 = await landing(page, "#mobile");
        say(landedWell(l4), `home "Travel fees and terms" by mouse -> ${describe(l4)}`);
      }
      // 5. The same link by keyboard: focus it with the Tab key, press Enter.
      await page.goto(base + "/", { waitUntil: "load" }); await inject(page);
      const reached5 = await tabTo(page, 'main a[href="/services/#mobile"]', 40);
      say(reached5, `home "Travel fees and terms" reached with the Tab key`);
      if (reached5) {
        await page.keyboard.press("Enter"); await page.waitForURL(/services\/#mobile/); await page.waitForTimeout(500);
        const l5 = await landing(page, "#mobile");
        say(landedWell(l5), `home "Travel fees and terms" by Tab + Enter -> ${describe(l5)}`);
      }
      // 6. One Tab inside the header with the page scrolled: the page stays where it is.
      await page.goto(base + "/", { waitUntil: "load" }); await inject(page);
      await page.evaluate(() => window.scrollTo({ top: 1200, behavior: "instant" }));
      const sel6 = size.width >= 1024 ? 'header nav[aria-label="Main"] a[href="/about/"]' : 'header a[href="/"]';
      await page.evaluate((s) => document.querySelector(s).focus({ preventScroll: true, focusVisible: true }), sel6);
      const before6 = await y(page);
      await page.keyboard.press(TAB); await page.waitForTimeout(150);
      const after6 = await y(page); const a6 = await active(page);
      say(a6.where === "header" && Math.abs(after6 - before6) <= 2, `one Tab inside the header with the page at ${before6} -> page at ${after6} (focus on "${a6.text}" in ${a6.where})`);
      // 7. The skip link on /faq/ leads into the page.
      await page.goto(base + "/faq/", { waitUntil: "load" }); await inject(page);
      await page.keyboard.press(TAB); await page.keyboard.press("Enter"); await page.waitForTimeout(200);
      const y7 = await y(page);
      await page.keyboard.press(TAB); await page.waitForTimeout(100);
      const a7 = await active(page);
      say(a7.where === "main", `/faq/ skip link -> y=${y7}; next Tab on "${a7.text}" in ${a7.where} top=${a7.top}`);
      await context.close();
    }
  }
  await browser.close();
  console.log(`\nanchorprobe ${ENGINE} ${base}: checked ${checked} landings and keyboard moves; ${problems} problem(s)`);
  if (!checked) { console.log("FAIL: nothing was checked"); process.exit(1); }
  console.log(problems ? "FAIL" : "pass");
  process.exit(problems ? 1 : 0);
})();
