// Usage: node check.cjs <baseUrl>
// Checks every page of a served build: head tags, one h1, license number,
// structured data, links, images, sideways overflow, and axe.
// Prints how many page views, assertions, links and axe rule results it checked;
// any of them at zero is a fail.
const { chromium } = require("playwright");
const { AxeBuilder } = require("@axe-core/playwright");

const base = process.argv[2];
const pages = (process.env.PAGES || "/,/services/,/about/,/book/,/gift-certificates/,/faq/,/policies/,/privacy/,/404.html").split(",");
const LICENSE = "227.034792";
const sizes = [
  { name: "phone", width: 390, height: 844, mobile: true },
  { name: "desktop", width: 1440, height: 900, mobile: false },
];

(async () => {
  const browser = await chromium.launch();
  let problems = 0;
  const count = { views: 0, assertions: 0, links: 0, axe: 0 };
  const flag = (msg) => { problems += 1; console.log("  PROBLEM: " + msg); };
  const expect = (ok, msg) => { count.assertions += 1; if (!ok) flag(typeof msg === "function" ? msg() : msg); };
  const seenLinks = new Map();

  for (const size of sizes) {
    for (const motion of ["reduce", "no-preference"]) {
      const context = await browser.newContext({
        viewport: { width: size.width, height: size.height },
        isMobile: size.mobile, hasTouch: size.mobile, reducedMotion: motion,
      });
      const page = await context.newPage();
      const consoleErrors = [];
      page.on("console", (m) => { if (m.type() === "error") consoleErrors.push(m.text()); });
      page.on("pageerror", (e) => consoleErrors.push(String(e)));
      // Keep the booking calendar out of the checks: it is another site.
      await page.route(/cal\.com/, (route) => route.abort());

      for (const p of pages) {
        console.log(`${p} @ ${size.name}, motion ${motion}`);
        consoleErrors.length = 0;
        await page.goto(base + p, { waitUntil: "load" });
        count.views += 1;
        const total = await page.evaluate(() => document.documentElement.scrollHeight);
        for (let y = 0; y < total; y += size.height / 2) {
          await page.evaluate((v) => window.scrollTo({ top: v, behavior: "instant" }), y);
          await page.waitForTimeout(40);
        }
        await page.waitForTimeout(150);

        const info = await page.evaluate(() => {
          const q = (s) => document.querySelector(s);
          const lds = [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => s.textContent);
          return {
            title: document.title,
            description: q('meta[name="description"]')?.content ?? null,
            canonical: q('link[rel="canonical"]')?.href ?? null,
            robots: q('meta[name="robots"]')?.content ?? null,
            h1: [...document.querySelectorAll("h1")].map((h) => h.textContent.trim()),
            headings: [...document.querySelectorAll("h1,h2,h3,h4")].map((h) => h.tagName + ":" + h.textContent.trim()),
            text: document.body.innerText,
            lds,
            overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
            brokenImages: [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.currentSrc || i.src),
            links: [...document.querySelectorAll("a[href]")].map((a) => a.getAttribute("href")),
            og: q('meta[property="og:image"]')?.content ?? null,
          };
        });

        if (motion === "reduce") {
          const is404 = p.includes("404");
          expect(!!info.title, "no title");
          expect(info.title.length <= 60, () => `title is ${info.title.length} chars: ${info.title}`);
          if (!is404) {
            expect(!!info.description, "no description");
            if (info.description) expect(info.description.length <= 155, () => `description is ${info.description.length} chars`);
            expect(!!info.canonical, "no canonical");
            expect(!!info.og, "no share image");
          }
          expect(info.h1.length === 1, () => `h1 count is ${info.h1.length}: ${JSON.stringify(info.h1)}`);
          expect(info.text.includes(LICENSE), "license number missing");
          for (const ld of info.lds) { let ok = true; try { JSON.parse(ld); } catch { ok = false; } expect(ok, "structured data does not parse"); }
          expect(!/\[NEEDS IVAN\]|\[FILL|lorem|TODO/i.test(info.text), "placeholder text");
          expect(!/[\u2014\u2013]/.test(info.text), () => "dash in visible text: " + (info.text.match(/.{0,30}[\u2014\u2013].{0,30}/) || [""])[0]);
          if (size.name === "phone") {
            console.log(`  title(${info.title.length}): ${info.title}`);
            console.log(`  desc(${info.description ? info.description.length : 0}): ${info.description}`);
            console.log(`  headings: ${info.headings.join(" | ")}`);
          }
          // Heading levels must not skip.
          let last = 0;
          for (const h of info.headings) {
            const level = Number(h[1]);
            if (last) expect(level <= last + 1, `heading level skips: ${h}`);
            last = level;
          }
          for (const href of info.links) {
            if (href.startsWith("/")) seenLinks.set(href, p);
          }
        }
        expect(info.overflow <= 0, () => `page is ${info.overflow}px wider than the screen`);
        expect(!info.brokenImages.length, () => "broken images: " + info.brokenImages.join(", "));
        const realErrors = consoleErrors.filter((e) => !/cal\.com|ERR_FAILED|net::ERR/i.test(e));
        expect(!realErrors.length, () => "console: " + realErrors.join(" || "));

        const axe = await new AxeBuilder({ page }).analyze();
        count.axe += axe.passes.length + axe.violations.length;
        for (const v of axe.violations) {
          flag(`axe ${v.id} (${v.impact}): ${v.nodes.length} node(s), e.g. ${v.nodes[0].target.join(" ")} :: ${v.nodes[0].failureSummary?.split("\n").slice(0, 2).join(" ")}`);
        }
      }
      await context.close();
    }
  }

  // Every internal link answers 200.
  const ctx = await browser.newContext();
  for (const [href, from] of seenLinks) {
    const res = await ctx.request.get(base + href.split("#")[0]);
    count.links += 1;
    expect(res.status() === 200, `link ${href} (on ${from}) answers ${res.status()}`);
  }
  for (const extra of ["/robots.txt", "/sitemap.xml", "/img/og.jpg"]) {
    const res = await ctx.request.get(base + extra);
    count.links += 1;
    expect(res.status() === 200, `${extra} answers ${res.status()}`);
  }
  console.log(`internal links checked: ${[...seenLinks.keys()].sort().join(" ")}`);
  await browser.close();
  console.log(`\ncheck.cjs ${base}: checked ${count.views} page views, ${count.assertions} assertions, ${count.links} links, ${count.axe} axe rule results`);
  const zero = Object.entries(count).filter(([, n]) => n === 0).map(([k]) => k);
  if (zero.length) { console.log(`FAIL: nothing checked for ${zero.join(", ")}`); process.exit(1); }
  console.log(problems ? `FAIL: ${problems} problem(s)` : "All checks pass");
  process.exit(problems ? 1 : 0);
})();
