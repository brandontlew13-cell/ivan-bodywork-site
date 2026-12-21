// Usage: node check2.cjs <baseUrl>
// The first checker's tests (head tags, one h1, license number, structured
// data, links, images, sideways overflow, axe) plus the rules of the rework:
// the phone number is only ever a text link, the pinned Book control on
// /book/ acts instead of linking to itself, the home page still states its
// facts, the first phone screen of the home page and of /book/ says massage,
// the phone menu closes, and every page reads with JavaScript off.
// A build without a calendar link is checked for its text and message actions
// on /book/ instead of the calendar.
// Prints how many page views, assertions, links and axe rule results it checked;
// any of them at zero is a fail.
const { chromium } = require("playwright");
const { AxeBuilder } = require("@axe-core/playwright");

const base = process.argv[2];
const pages = (process.env.PAGES || "/,/services/,/about/,/book/,/gift-certificates/,/faq/,/policies/,/privacy/,/404.html").split(",");
const LICENSE = "227.034792";
const PHONE_DIGITS = "9297965855";
const BANNED = ["elevate", "seamless", "unparalleled", "peace of mind", "look no further", "rest assured", "top-notch", "state-of-the-art", "trusted partner", "oasis", "sanctuary", "journey", "melt away", "pamper", "indulge", "rejuvenate"];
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
  const note = (msg) => console.log("  note: " + msg);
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

        // What is on the first screen, before any scrolling.
        const first = await page.evaluate(() => {
          const vh = window.innerHeight;
          const header = document.querySelector("header");
          const top = header ? header.getBoundingClientRect().bottom : 0;
          const docks = [...document.querySelectorAll("nav")].filter((n) => getComputedStyle(n).position === "fixed" && n.getBoundingClientRect().height > 0);
          const bottom = docks.length ? Math.min(...docks.map((d) => d.getBoundingClientRect().top)) : vh;
          const main = document.querySelector("main");
          const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
          let text = "";
          while (walker.nextNode()) {
            const node = walker.currentNode;
            if (!node.textContent.trim()) continue;
            const range = document.createRange();
            range.selectNodeContents(node);
            const rects = [...range.getClientRects()];
            const style = getComputedStyle(node.parentElement);
            if (style.visibility === "hidden" || style.display === "none") continue;
            // A line counts when it is whole inside the band between header and dock.
            if (rects.some((r) => r.height > 0 && r.top >= top - 1 && r.bottom <= bottom + 1)) text += " " + node.textContent.trim();
          }
          const visibleLinks = [...document.querySelectorAll("a[href]")].filter((a) => {
            const r = a.getBoundingClientRect();
            const s = getComputedStyle(a);
            return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && r.top < vh && r.bottom > 0;
          }).map((a) => ({ href: a.getAttribute("href"), text: a.textContent.trim(), fixed: !!a.closest("header") || getComputedStyle(a.closest("nav") || a).position === "fixed" }));
          const frame = document.querySelector("iframe");
          const frameBox = frame ? frame.getBoundingClientRect() : null;
          return { text, visibleLinks, frameTop: frameBox && frameBox.height > 0 ? frameBox.top : null, vh, bandTop: top, bandBottom: bottom };
        });

        const total = await page.evaluate(() => document.documentElement.scrollHeight);
        for (let y = 0; y < total; y += size.height / 2) {
          await page.evaluate((v) => window.scrollTo({ top: v, behavior: "instant" }), y);
          await page.waitForTimeout(40);
        }
        await page.waitForTimeout(150);

        const info = await page.evaluate((digits) => {
          const q = (s) => document.querySelector(s);
          const lds = [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => s.textContent);
          // Text nodes that hold the phone number, and whether each sits in a text-message link.
          const bare = [];
          const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
          while (walker.nextNode()) {
            const node = walker.currentNode;
            if (node.parentElement.closest("script,style")) continue;
            if (node.textContent.replace(/\D/g, "").includes(digits)) {
              const link = node.parentElement.closest("a");
              if (!link || !(link.getAttribute("href") || "").startsWith("sms:")) bare.push(node.textContent.trim().slice(0, 80));
            }
          }
          const main = q("main");
          return {
            title: document.title,
            description: q('meta[name="description"]')?.content ?? null,
            canonical: q('link[rel="canonical"]')?.href ?? null,
            format: q('meta[name="format-detection"]')?.content ?? null,
            h1: [...document.querySelectorAll("h1")].map((h) => h.textContent.trim()),
            headings: [...document.querySelectorAll("h1,h2,h3,h4")].map((h) => h.tagName + ":" + h.textContent.trim()),
            text: document.body.innerText,
            mainText: main ? main.innerText : "",
            lds,
            overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
            brokenImages: [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.currentSrc || i.src),
            links: [...document.querySelectorAll("a[href]")].map((a) => a.getAttribute("href")),
            callLinks: [...document.querySelectorAll('a[href^="tel:"]')].length,
            bare,
            og: q('meta[property="og:image"]')?.content ?? null,
            orange: [...document.querySelectorAll(".btn-light")].filter((b) => b.getBoundingClientRect().width > 0).map((b) => b.textContent.trim()),
            ids: [...document.querySelectorAll("[id]")].map((e) => e.id),
          };
        }, PHONE_DIGITS);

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
          if (p === "/book/" || p === "/about/") expect(info.mainText.includes(LICENSE), "license number is not in the body of the page");
          for (const ld of info.lds) { let ok = true; try { JSON.parse(ld); } catch { ok = false; } expect(ok, "structured data does not parse"); }
          expect(!/\[NEEDS IVAN|\[FILL|lorem|TODO/i.test(info.text), "placeholder text");
          expect(!/[\u2014\u2013]/.test(info.text), () => "dash in visible text: " + (info.text.match(/.{0,30}[\u2014\u2013].{0,30}/) || [""])[0]);
          expect(!info.callLinks, () => `${info.callLinks} call link(s)`);
          expect(!info.bare.length, () => "phone number outside a text-message link: " + info.bare.join(" || "));
          expect(!!info.format && /telephone=no/.test(info.format), "telephone detection is not switched off");
          for (const h of info.headings) expect(!/!/.test(h), "exclamation mark in a heading: " + h);
          const lower = info.text.toLowerCase();
          const hits = BANNED.filter((w) => lower.includes(w));
          if (hits.length) note("banned-list words in view (his own About text is exempt): " + hits.join(", "));

          // Questions in the structured data must be on the page, with their answers.
          for (const ld of info.lds) {
            let data; try { data = JSON.parse(ld); } catch { continue; }
            const squash = (s) => s.replace(/\s+/g, " ").trim();
            if (data["@type"] === "FAQPage") {
              for (const item of data.mainEntity) {
                expect(squash(info.text).includes(squash(item.name)), "question in the data but not on the page: " + item.name);
                expect(squash(info.text).includes(squash(item.acceptedAnswer.text)), "answer in the data but not on the page: " + item.acceptedAnswer.text.slice(0, 60));
              }
            }
            if (data["@type"] === "HealthAndBeautyBusiness") {
              for (const offer of data.makesOffer || []) {
                expect(info.text.includes("$" + offer.price), "price in the data but not on the page: $" + offer.price);
              }
            }
          }

          if (size.name === "phone") {
            const t = first.text.trim();
            console.log(`  first screen text: ${t.slice(0, 400)}`);
            if (!/massage/i.test(t)) note("first phone screen does not say massage");
          }

          if (p === "/") {
            // The hours are set with non-breaking spaces so "8 AM" never splits over two lines.
            const plain = info.text.replace(/\u00a0/g, " ");
            for (const must of ["$120", "$170", "$200", "8 AM to 10 PM"]) {
              expect(plain.includes(must), "home page no longer shows: " + must);
            }
            expect(/8\u00a0AM to 10\u00a0PM/.test(info.text), "the hours on the home page can break between the number and AM or PM");
            expect(/by appointment only/i.test(info.text), 'home page no longer says "by appointment only"');
            if (size.name === "phone") {
              const t = first.text;
              expect(/massage/i.test(t), "first phone screen does not say massage");
              expect(/licensed/i.test(t), "first phone screen does not say licensed");
              expect(/(Edgewater|Chicago)/.test(t), "first phone screen does not say Edgewater or Chicago");
            }
          }

          if (p === "/book/") {
            const calendar = info.links.some((h) => /cal\.com/.test(h));
            console.log(`  this build ${calendar ? "has" : "has no"} calendar link`);
            const self = first.visibleLinks.filter((l) => l.fixed && /^\/book\/?$/.test(l.href || ""));
            expect(!self.length, () => "a pinned control on /book/ links to /book/: " + self.map((l) => l.text).join(", "));
            const action = first.visibleLinks.filter((l) => /cal\.com/.test(l.href || "") || /^#/.test(l.href || "") || /^sms:|instagram\.com/.test(l.href || ""));
            if (size.name === "phone") {
              expect(/massage/i.test(first.text), "first phone screen of /book/ does not say massage");
              if (calendar) expect(first.visibleLinks.some((l) => /cal\.com/.test(l.href || "")), "no way to open the calendar on the first phone screen of /book/");
              else expect(first.visibleLinks.some((l) => /^sms:|instagram\.com/.test(l.href || "")), "no way to text or message on the first phone screen of /book/");
            }
            if (size.name === "desktop") {
              if (calendar) {
                expect(first.frameTop !== null, "no calendar frame on desktop");
                if (first.frameTop !== null) {
                  expect(first.frameTop <= first.vh - 120, () => `calendar frame starts at ${Math.round(first.frameTop)}px, below the first screen`);
                  console.log(`  calendar frame starts at ${Math.round(first.frameTop)}px of ${first.vh}`);
                }
              } else expect(first.frameTop === null, "a calendar frame on a build without a calendar link");
            }
            console.log(`  first-screen actions on /book/: ${action.map((l) => l.text + " -> " + l.href).join(" | ")}`);
          }

          if (size.name === "phone") {
            console.log(`  title(${info.title.length}): ${info.title}`);
            console.log(`  desc(${info.description ? info.description.length : 0}): ${info.description}`);
            console.log(`  headings: ${info.headings.join(" | ")}`);
          }
          console.log(`  orange buttons shown: ${info.orange.length} (${info.orange.join(", ")})`);
          // Heading levels must not skip.
          let last = 0;
          for (const h of info.headings) {
            const level = Number(h[1]);
            if (last) expect(level <= last + 1, `heading level skips: ${h}`);
            last = level;
          }
          for (const href of info.links) {
            if (href.startsWith("/")) seenLinks.set(href, p);
            if (href.startsWith("#") && href.length > 1) expect(info.ids.includes(href.slice(1)), `link to ${href} but no such id on ${p}`);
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

  // Every internal link answers 200, and a link to a part of a page finds it.
  const ctx = await browser.newContext();
  const idPage = await ctx.newPage();
  await idPage.route(/cal\.com/, (route) => route.abort());
  for (const [href, from] of seenLinks) {
    const [pathOnly, hash] = href.split("#");
    const res = await ctx.request.get(base + pathOnly);
    count.links += 1;
    expect(res.status() === 200, `link ${href} (on ${from}) answers ${res.status()}`);
    if (res.status() === 200 && hash) {
      await idPage.goto(base + pathOnly, { waitUntil: "load" });
      const found = await idPage.evaluate((id) => !!document.getElementById(id), hash);
      expect(found, `link ${href} (on ${from}): no element with id "${hash}"`);
    }
  }
  for (const extra of ["/robots.txt", "/sitemap.xml", "/img/og.jpg"]) {
    const res = await ctx.request.get(base + extra);
    count.links += 1;
    expect(res.status() === 200, `${extra} answers ${res.status()}`);
  }
  console.log(`internal links checked: ${[...seenLinks.keys()].sort().join(" ")}`);
  await ctx.close();

  // The phone menu: opens, and is closed again on the page a tap leads to.
  {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    const page = await context.newPage();
    await page.route(/cal\.com/, (route) => route.abort());
    await page.goto(base + "/", { waitUntil: "load" });
    const summary = page.locator("header details > summary").first();
    const isDetails = !!(await summary.count());
    expect(isDetails, "the header menu is not a <details> element");
    if (isDetails) {
      await summary.click();
      const link = page.locator("header details a[href='/about/']").first();
      await link.click();
      await page.waitForURL("**/about/");
      await page.waitForTimeout(400);
      const open = await page.evaluate(() => document.querySelector("header details")?.open);
      expect(!open, "the phone menu is still open after a tap on one of its links");
      if (!open) console.log("phone menu closes after a tap");
    }
    await context.close();
  }

  // JavaScript off: every page still has its heading, its text and the license number.
  {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
    const page = await context.newPage();
    await page.route(/cal\.com/, (route) => route.abort());
    for (const p of pages) {
      await page.goto(base + p, { waitUntil: "load" });
      count.views += 1;
      const got = await page.evaluate(() => {
        const hidden = [...document.querySelectorAll("main p, main h1, main h2, main li, main dd")].filter((e) => {
          const s = getComputedStyle(e);
          return e.textContent.trim() && (s.opacity === "0" || s.visibility === "hidden");
        }).length;
        return { h1: document.querySelectorAll("h1").length, text: document.body.innerText, hidden };
      });
      expect(got.h1 === 1, `${p} with JavaScript off: h1 count ${got.h1}`);
      expect(got.text.includes("227.034792"), `${p} with JavaScript off: license number missing`);
      expect(!got.hidden, `${p} with JavaScript off: ${got.hidden} hidden text element(s)`);
    }
    // The menu opens with JavaScript off.
    await page.goto(base + "/", { waitUntil: "load" });
    await page.locator("header details > summary").first().click();
    const shown = await page.locator("header details a[href='/about/']").first().isVisible();
    expect(shown, "the phone menu does not open with JavaScript off");
    if (shown) console.log("phone menu opens with JavaScript off");
    await context.close();
  }

  await browser.close();
  console.log(`\ncheck2.cjs ${base}: checked ${count.views} page views, ${count.assertions} assertions, ${count.links} links, ${count.axe} axe rule results`);
  const zero = Object.entries(count).filter(([, n]) => n === 0).map(([k]) => k);
  if (zero.length) { console.log(`FAIL: nothing checked for ${zero.join(", ")}`); process.exit(1); }
  console.log(problems ? `FAIL: ${problems} problem(s)` : "All checks pass");
  process.exit(problems ? 1 : 0);
})();
