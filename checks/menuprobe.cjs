// Usage: ENGINE=chromium|webkit node menuprobe.cjs <baseUrl>
// The header menu on the built site: does it open, and does it close when a visitor is done with it?
// Presses are made at raw screen points so the test tool does not scroll anything itself.
// Prints how many menu checks it made; zero is a fail, and so is any problem.
// Nothing outside localhost is requested.
const ENGINE = process.env.ENGINE || "chromium";
const engine = require("playwright")[ENGINE];
const base = process.argv[2];
const SIZES = [
  { name: "390x844", width: 390, height: 844, touch: true },
  { name: "720x450", width: 720, height: 450, touch: false },
  { name: "820x1180", width: 820, height: 1180, touch: true },
  { name: "960x600", width: 960, height: 600, touch: false },
];
const TAB = ENGINE === "webkit" ? "Alt+Tab" : "Tab";
let problems = 0, checked = 0;
const say = (ok, msg) => { checked += 1; if (!ok) problems += 1; console.log(`${ok ? "  ok     " : "  PROBLEM"} ${msg}`); };
const state = (page) => page.evaluate(() => {
  const d = document.querySelector("details.menu");
  const a = document.activeElement;
  return { open: d.open, y: Math.round(scrollY), path: location.pathname, focus: a ? (a.textContent || a.tagName).trim().slice(0, 24) : "", focusInHeader: !!(a && a.closest("header")) };
});
const summaryPoint = (page) => page.evaluate(() => { const r = document.querySelector("details.menu > summary").getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
const openMenu = async (page) => { const p = await summaryPoint(page); await page.mouse.click(p.x, p.y); await page.waitForTimeout(120); };
(async () => {
  const browser = await engine.launch();
  for (const size of SIZES) {
    console.log(`\n${ENGINE} ${size.name}`);
    const context = await browser.newContext({ viewport: { width: size.width, height: size.height }, hasTouch: size.touch, reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.route((url) => !/^http:\/\/localhost:/.test(url.toString()), (route) => route.abort());
    const fresh = async (p, y) => {
      await page.goto(base + p, { waitUntil: "load" });
      await page.waitForTimeout(250);
      if (y) { await page.evaluate((v) => window.scrollTo({ top: v, behavior: "instant" }), y); await page.waitForTimeout(100); }
    };

    // 1. Opens and closes on the Menu button.
    await fresh("/about/", 0);
    await openMenu(page); let s = await state(page); say(s.open, "Menu opens on a press");
    const panel = await page.evaluate(() => { const r = document.querySelector(".menu-panel").getBoundingClientRect(); const dock = document.querySelector('nav[aria-label="Book or get in touch"]'); const dr = dock && getComputedStyle(dock).display !== "none" ? dock.getBoundingClientRect() : null; return { top: Math.round(r.top), bottom: Math.round(r.bottom), dockTop: dr ? Math.round(dr.top) : null, h: innerHeight, links: document.querySelectorAll(".menu-panel a, .menu-panel span").length }; });
    say(panel.bottom <= (panel.dockTop ?? panel.h) + 1, `panel runs ${panel.top} to ${panel.bottom}; ${panel.dockTop === null ? `screen ends at ${panel.h}` : `dock starts at ${panel.dockTop}`}; ${panel.links} entries`);
    await openMenu(page); s = await state(page); say(!s.open, "Menu closes on a second press");

    // 2. A press on the page below the panel closes it and the address stays.
    await fresh("/about/", 0);
    await openMenu(page);
    {
      // A point on the page: under the panel and above the dock. On a short screen there may be none.
      const free = await page.evaluate(() => { const r = document.querySelector(".menu-panel").getBoundingClientRect(); const dock = document.querySelector('nav[aria-label="Book or get in touch"]'); const end = dock && getComputedStyle(dock).display !== "none" ? dock.getBoundingClientRect().top : innerHeight; return { from: Math.round(r.bottom), to: Math.round(end) }; });
      if (free.to - free.from >= 16) {
        await page.mouse.click(size.width / 2, (free.from + free.to) / 2); await page.waitForTimeout(150);
        s = await state(page); say(!s.open && s.path === "/about/", `a press on the page closes it (open=${s.open}, at ${s.path})`);
      } else console.log("         (the panel fills the screen here, so there is no page to press on)");
    }

    // 3. Escape closes it, focus goes to Menu, the page stays where it was.
    await fresh("/", 1200);
    await openMenu(page);
    const before = (await state(page)).y;
    await page.keyboard.press("Escape"); await page.waitForTimeout(150);
    s = await state(page); say(!s.open && s.focus === "Menu" && Math.abs(s.y - before) <= 1, `Escape closes it (open=${s.open}, focus on "${s.focus}", page ${before} -> ${s.y})`);

    // 4. The Tab key past the last entry closes it; the next stop is in the page and in view.
    await fresh("/about/", 0);
    await openMenu(page);
    let left = false;
    for (let i = 0; i < 14; i++) {
      await page.keyboard.press(TAB); await page.waitForTimeout(60);
      const t = await state(page);
      if (!t.focusInHeader) { left = true; break; }
    }
    s = await state(page);
    const shown = await page.evaluate(() => { const a = document.activeElement; const r = a.getBoundingClientRect(); const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !!top && (top === a || a.contains(top)); });
    say(left && !s.open && shown, `Tab past the last entry closes it (left header=${left}, open=${s.open}, next stop "${s.focus}" in view=${shown})`);

    // 5. Shift+Tab from Menu back into the header closes it. The menu is opened from the keyboard
    //    here, as a keyboard user would: after a mouse press the WebKit test browser does not move
    //    focus backwards at all, on the old build either.
    await fresh("/about/", 0);
    await page.evaluate(() => document.querySelector("details.menu > summary").focus({ preventScroll: true }));
    await page.keyboard.press("Enter"); await page.waitForTimeout(120);
    const opened = (await state(page)).open;
    await page.keyboard.press(ENGINE === "webkit" ? "Alt+Shift+Tab" : "Shift+Tab"); await page.waitForTimeout(120);
    s = await state(page); say(opened && !s.open && s.focusInHeader, `Enter opens it (${opened}); Shift+Tab back out of it closes it (open=${s.open}, focus on "${s.focus}")`);

    // 6. A wheel over the page closes it; a wheel over the panel leaves it open.
    if (!size.touch) {
      await fresh("/", 600);
      await openMenu(page);
      const pr = await page.evaluate(() => { const r = document.querySelector(".menu-panel").getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + 40 }; });
      await page.mouse.move(pr.x, pr.y); await page.mouse.wheel(0, 120); await page.waitForTimeout(150);
      s = await state(page); say(s.open, `a wheel over the panel leaves it open (open=${s.open})`);
      const below = await page.evaluate(() => Math.round(document.querySelector(".menu-panel").getBoundingClientRect().bottom));
      if (below + 12 < size.height) {
        await page.mouse.move(size.width / 2, Math.min(size.height - 6, below + 30)); await page.mouse.wheel(0, 300); await page.waitForTimeout(200);
        s = await state(page); say(!s.open, `a wheel over the page closes it (open=${s.open})`);
      } else console.log("         (the panel fills the screen here, so there is no page to wheel over)");
    }

    // 7. A menu entry opens its page, at the top, with the menu closed.
    await fresh("/", 900);
    await openMenu(page);
    const q = await page.evaluate(() => { const a = [...document.querySelectorAll(".menu-panel a")].find((n) => n.getAttribute("href") === "/faq/"); const r = a.getBoundingClientRect(); return { x: r.left + 30, y: r.top + r.height / 2 }; });
    await page.mouse.click(q.x, q.y); await page.waitForURL(/\/faq\/$/); await page.waitForTimeout(400);
    s = await state(page); say(!s.open && s.y === 0, `Questions in the menu opens ${s.path} at y=${s.y}, menu open=${s.open}`);

    // 8. The page you are on is a label in the menu, and pressing it does nothing.
    await openMenu(page);
    const cur = await page.evaluate(() => { const e = document.querySelector('.menu-panel [aria-current="page"]'); return e ? { tag: e.tagName, text: e.textContent.trim() } : null; });
    say(cur && cur.tag === "SPAN", `the open page is a label in the menu: ${JSON.stringify(cur)}`);
    await context.close();
  }

  // 9. With JavaScript off the menu still opens and closes on its button.
  const noJs = await browser.newContext({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
  const page = await noJs.newPage();
  await page.route((url) => !/^http:\/\/localhost:/.test(url.toString()), (route) => route.abort());
  await page.goto(base + "/about/", { waitUntil: "load" });
  const box = await page.locator("details.menu > summary").boundingBox();
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2); await page.waitForTimeout(150);
  const linkShown = await page.locator('.menu-panel a[href="/faq/"]').isVisible();
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2); await page.waitForTimeout(150);
  const linkHidden = !(await page.locator('.menu-panel a[href="/faq/"]').isVisible());
  console.log(`\n${ENGINE} JavaScript off`);
  say(linkShown && linkHidden, `the menu opens (${linkShown}) and closes (${linkHidden}) on its button`);
  await noJs.close();
  await browser.close();
  console.log(`\nmenuprobe ${ENGINE} ${base}: checked ${checked} menu checks; ${problems} problem(s)`);
  if (!checked) { console.log("FAIL: nothing was checked"); process.exit(1); }
  console.log(problems ? "FAIL" : "pass");
  process.exit(problems ? 1 : 0);
})();
