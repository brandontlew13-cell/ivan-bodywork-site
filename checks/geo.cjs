// Geometry probe for the wide lens. Localhost only. Read only.
// Usage: NODE_PATH=<shots-tool>/node_modules ENGINE=chromium|webkit node geo.cjs <baseUrl> <what>
const ENGINE = process.env.ENGINE || "chromium";
const engine = require("playwright")[ENGINE];
const [base, what] = process.argv.slice(2);
const r = (n) => Math.round(n * 10) / 10;
async function open(browser, width, height, p, motion) {
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1, reducedMotion: motion ? "no-preference" : "reduce" });
  const page = await context.newPage();
  await page.route((url) => !/^http:\/\/localhost:/.test(url.toString()), (route) => route.abort());
  await page.goto(base + p, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < total; y += height / 2) { await page.evaluate((v) => window.scrollTo({ top: v, behavior: "instant" }), y); await page.waitForTimeout(30); }
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForTimeout(150);
  return { context, page };
}
(async () => {
  const browser = await engine.launch();
  if (what === "services") {
    const sizes = [[768,1024],[800,1280],[820,1180],[834,1194],[900,1024],[912,1024],[920,1024],[960,720],[1000,700],[1023,768],[1024,768],[1100,800],[1180,820],[1280,720],[1366,768],[1440,900],[1536,864],[1920,1080],[2560,1440]];
    for (const [w, h] of sizes) {
      const { context, page } = await open(browser, w, h, "/services/");
      const d = await page.evaluate(() => {
        const q = (s) => document.querySelector(s);
        const b = (el) => { const x = el.getBoundingClientRect(); return { l: x.left, r: x.right, t: x.top + scrollY, b: x.bottom + scrollY, w: x.width, h: x.height }; };
        const h1 = q("main h1");
        const range = document.createRange(); range.selectNodeContents(h1); const ht = range.getBoundingClientRect();
        const head = h1.parentElement;
        const lead = head.querySelector("p");
        const tech = q("main ul").parentElement;
        const prices = q('section[aria-labelledby="prices-title"]');
        const dl = prices.querySelector("dl");
        const btn = prices.querySelector("a.btn");
        const fig = q("main figure");
        const img = fig.querySelector("img");
        const pp = prices.querySelector("p");
        const pr = document.createRange(); pr.selectNodeContents(pp); const prr = pr.getBoundingClientRect();
        const mobile = q("#mobile");
        return { h1lines: Math.round(b(h1).h / parseFloat(getComputedStyle(h1).lineHeight)), h1TextR: ht.right, headR: b(head).r, headL: b(head).l, leadB: b(lead).b, techB: b(tech).b, pricesT: b(prices).t, h1T: b(h1).t, dlL: b(dl).l, dlR: b(dl).r, pTextR: prr.right, btnB: btn ? b(btn).b : null, btnShown: btn ? getComputedStyle(btn).display : null, figL: b(fig).l, figR: b(fig).r, figT: b(fig).t, figB: b(fig).b, imgW: b(img).w, imgH: b(img).h, mobileT: b(mobile).t, sw: document.documentElement.scrollWidth };
      });
      console.log(`${ENGINE} services ${w}x${h}: h1 lines=${d.h1lines} textRight=${r(d.h1TextR)} colRight=${r(d.headR)} spare=${r(d.headR - d.h1TextR)} | h1Top=${r(d.h1T)} pricesTop=${r(d.pricesT)} | dl ${r(d.dlL)}..${r(d.dlR)} fig ${r(d.figL)}..${r(d.figR)} (dR=${r(d.figR - d.dlR)}) | btnBottom=${r(d.btnB)} (${d.btnShown}) fold=${h} | photo ${r(d.imgW)}x${r(d.imgH)} | leftEnd=${r(d.techB)} rightEnd=${r(d.figB)} diff=${r(d.figB - d.techB)} bandTop=${r(d.mobileT)} | sw=${d.sw}`);
      await context.close();
    }
  }
  if (what === "about-home") {
    const sizes = [[768,1024],[800,1280],[820,1180],[912,1024],[1023,768],[1024,768],[1100,800],[1280,720],[1366,768],[1440,900],[1536,864],[1920,1080],[2560,1440]];
    for (const [w, h] of sizes) {
      const { context, page } = await open(browser, w, h, "/");
      const d = await page.evaluate(() => {
        const s = document.querySelector("#about");
        const b = (el) => { const x = el.getBoundingClientRect(); return { l: x.left, r: x.right, t: x.top + scrollY, b: x.bottom + scrollY, w: x.width, h: x.height }; };
        const fig = s.querySelector("figure"); const img = fig.querySelector("img");
        const p = s.querySelector("p"); const a = s.querySelector("a");
        const pr = document.createRange(); pr.selectNodeContents(p); const prr = pr.getBoundingClientRect();
        return { sec: b(s), fig: b(fig), img: b(img), p: b(p), a: b(a), ptext: { r: prr.right, w: prr.width }, lines: Math.round(b(p).h / parseFloat(getComputedStyle(p).lineHeight)), fs: getComputedStyle(p).fontSize };
      });
      console.log(`${ENGINE} home#about ${w}x${h}: section h=${r(d.sec.h)} | photo ${r(d.img.w)}x${r(d.img.h)} at x ${r(d.fig.l)}..${r(d.fig.r)} | text x ${r(d.p.l)}..${r(d.ptext.r)} lines=${d.lines} (${d.fs}) textBlock h=${r(d.a.b - d.p.t)} | photo/text height ratio=${r(d.img.h / (d.a.b - d.p.t))} | photo vs viewport-less-header=${r(d.img.h / (h - 72))}`);
      await context.close();
    }
  }
  if (what === "header") {
    const sizes = [[1024,768],[1100,800],[1280,720],[1440,900],[1920,1080],[2560,1440]];
    const pages = ["/", "/services/", "/about/", "/book/", "/faq/", "/gift-certificates/", "/policies/", "/privacy/", "/404.html"];
    for (const [w, h] of sizes) {
      const rows = [];
      for (const p of pages) {
        const { context, page } = await open(browser, w, h, p);
        const d = await page.evaluate(() => {
          const links = [...document.querySelectorAll('header nav[aria-label="Main"] a')].map((a) => Math.round(a.getBoundingClientRect().left * 10) / 10);
          const btn = [...document.querySelectorAll("header a.btn")].find((a) => getComputedStyle(a).display !== "none");
          const x = btn ? btn.getBoundingClientRect() : null;
          return { links, btn: x ? [Math.round(x.left * 10) / 10, Math.round(x.width * 10) / 10, btn.textContent.trim()] : null };
        });
        rows.push(`${p} links=${d.links.join(",")} btn=${d.btn ? d.btn.join("/") : "none"}`);
        await context.close();
      }
      console.log(`${ENGINE} header ${w}:\n  ` + rows.join("\n  "));
    }
  }
  if (what === "book") {
    const sizes = [[1024,768],[1100,800],[1180,820],[1280,720],[1366,768],[1440,900],[1536,864],[1920,1080],[2560,1440]];
    for (const [w, h] of sizes) {
      const { context, page } = await open(browser, w, h, "/book/");
      const d = await page.evaluate(() => {
        const b = (el) => { const x = el.getBoundingClientRect(); return { l: x.left, r: x.right, t: x.top + scrollY, b: x.bottom + scrollY, w: x.width, h: x.height }; };
        const main = document.querySelector("main");
        const ifr = document.querySelector("#calendar iframe");
        const before = document.querySelector('section[aria-labelledby="before-title"]');
        const dl = main.querySelector("dl"); const note = dl.nextElementSibling;
        const arrive = document.querySelector('section[aria-labelledby="arrive-title"]');
        const lic = [...main.querySelectorAll("p")].find((p) => /227\.034792/.test(p.textContent));
        const else_ = [...main.querySelectorAll("div")].find((x) => x.className.includes("lg:order-3"));
        const fallback = document.querySelector("#calendar p");
        const footer = document.querySelector("footer");
        const lead = main.querySelector("h1").nextElementSibling;
        const lr = document.createRange(); lr.selectNodeContents(lic); const lrr = lr.getBoundingClientRect();
        const leadLines = Math.round(b(lead).h / parseFloat(getComputedStyle(lead).lineHeight));
        return { ifr: b(ifr), before: b(before), dl: b(dl), note: b(note), arrive: arrive ? b(arrive) : null, lic: b(lic), licTextW: lrr.width, licLines: Math.round(b(lic).h / parseFloat(getComputedStyle(lic).lineHeight)), else_: b(else_), fallback: b(fallback), footerT: b(footer).t, leadLines };
      });
      console.log(`${ENGINE} book ${w}x${h}: leadLines=${d.leadLines} terms ${r(d.before.t)}..${r(d.before.b)} prices ${r(d.dl.t)}..${r(d.note.b)} | iframe top=${r(d.ifr.t)} bottom=${r(d.ifr.b)} visible on first screen=${r(h - d.ifr.t)}px | fallback b=${r(d.fallback.b)} | arrive ${r(d.arrive.l)}..${r(d.arrive.r)} y ${r(d.arrive.t)}..${r(d.arrive.b)} | elsewhere x ${r(d.else_.l)}..${r(d.else_.r)} y ${r(d.else_.t)}..${r(d.else_.b)} | license y ${r(d.lic.t)}..${r(d.lic.b)} lines=${d.licLines} textW=${r(d.licTextW)} | footerTop=${r(d.footerT)}`);
      await context.close();
    }
  }
  await browser.close();
})();
