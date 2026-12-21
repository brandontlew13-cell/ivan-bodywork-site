// Usage: node outline.cjs <baseUrl>
// For every page: the heading outline, the landmarks, the structured data types, and for the
// Questions page whether each question in the structured data is printed on the page word for word.
const { chromium } = require("playwright");
const base = process.argv[2];
const PAGES = ["/", "/services/", "/about/", "/book/", "/gift-certificates/", "/faq/", "/policies/", "/privacy/", "/404.html"];
(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.route(/cal\.com/, (route) => route.abort());
  for (const p of PAGES) {
    await page.goto(base + p, { waitUntil: "load" });
    const info = await page.evaluate(() => {
      const norm = (s) => s.replace(/\s+/g, " ").trim();
      const headings = [...document.querySelectorAll("h1,h2,h3,h4,h5,h6")].map((h) => `${h.tagName.toLowerCase()} ${norm(h.textContent)}${h.closest("header") ? " (header)" : ""}${h.closest("footer") ? " (footer)" : ""}`);
      const landmarks = [...document.querySelectorAll("header,nav,main,footer,section,aside,[role]")].map((e) => {
        const label = e.getAttribute("aria-label") || (e.getAttribute("aria-labelledby") ? "#" + e.getAttribute("aria-labelledby") : "");
        const role = e.getAttribute("role");
        return `${e.tagName.toLowerCase()}${role ? `[role=${role}]` : ""}${label ? `(${label})` : ""}`;
      });
      const labelledMissing = [...document.querySelectorAll("[aria-labelledby]")].filter((e) => e.getAttribute("aria-labelledby").split(/\s+/).some((id) => !document.getElementById(id))).map((e) => e.getAttribute("aria-labelledby"));
      const ids = [...document.querySelectorAll("[id]")].map((e) => e.id);
      const dupIds = ids.filter((id, i) => ids.indexOf(id) !== i);
      const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => { try { return JSON.parse(s.textContent); } catch (e) { return { error: String(e) }; } });
      const bodyText = norm(document.querySelector("main") ? document.querySelector("main").innerText : document.body.innerText);
      const skip = [...document.querySelectorAll("a")].slice(0, 3).map((a) => `${norm(a.textContent)} -> ${a.getAttribute("href")}`);
      const lang = document.documentElement.lang;
      return { headings, landmarks, labelledMissing, dupIds, ld, bodyText, skip, lang };
    });
    console.log(`\n===== ${p}  (lang=${info.lang})`);
    console.log("first links: " + info.skip.join(" | "));
    console.log("headings:\n  " + info.headings.join("\n  "));
    console.log("landmarks: " + info.landmarks.join(", "));
    if (info.labelledMissing.length) console.log("PROBLEM aria-labelledby points at a missing id: " + info.labelledMissing.join(", "));
    if (info.dupIds.length) console.log("PROBLEM duplicate ids: " + [...new Set(info.dupIds)].join(", "));
    // Heading levels must not jump down by more than one.
    let last = 0;
    for (const h of info.headings) {
      const level = Number(h[1]);
      if (last && level > last + 1) console.log(`PROBLEM heading level jumps from h${last} to h${level}: ${h}`);
      last = level;
    }
    const flat = (node, out = []) => { if (Array.isArray(node)) node.forEach((n) => flat(n, out)); else if (node && typeof node === "object") { out.push(node); if (node["@graph"]) flat(node["@graph"], out); } return out; };
    const nodes = flat(info.ld);
    console.log("structured data: " + nodes.map((n) => n["@type"] || (n.error ? "PARSE ERROR " + n.error : "(graph)")).join(", "));
    const norm = (s) => s.replace(/\s+/g, " ").trim();
    for (const n of nodes) {
      if (n["@type"] === "FAQPage") {
        const qs = n.mainEntity || [];
        let bad = 0;
        for (const q of qs) {
          const name = norm(q.name || "");
          const answer = norm((q.acceptedAnswer && q.acceptedAnswer.text) || "");
          const okQ = info.bodyText.includes(name);
          const okA = info.bodyText.includes(answer);
          if (!okQ || !okA) { bad++; console.log(`PROBLEM FAQ data not printed on the page: q=${okQ} a=${okA} :: ${name} :: ${answer}`); }
        }
        console.log(`FAQ data: ${qs.length} questions, ${qs.length - bad} printed on the page word for word`);
      }
      if (n.openingHoursSpecification || n.priceRange || n.makesOffer || n.hasOfferCatalog) {
        console.log("business data: " + JSON.stringify({ type: n["@type"], name: n.name, priceRange: n.priceRange, hours: n.openingHoursSpecification, address: n.address, telephone: n.telephone, areaServed: n.areaServed, offers: (n.makesOffer || (n.hasOfferCatalog && n.hasOfferCatalog.itemListElement) || []).map((o) => `${(o.itemOffered && o.itemOffered.name) || o.name}: ${o.price || (o.priceSpecification && o.priceSpecification.price)}`) }));
      }
    }
  }
  await browser.close();
})();
