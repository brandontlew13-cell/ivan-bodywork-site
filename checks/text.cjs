// Usage: node text.cjs <baseUrl> <path,path> [whole]
// Prints the visible text of <main> for each page; with "whole", of <body>.
const { chromium } = require("playwright");
const [base, list, whole] = process.argv.slice(2);
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  for (const p of list.split(",")) {
    await page.goto(base + p, { waitUntil: "domcontentloaded" });
    const head = await page.evaluate(() => ({
      title: document.title,
      desc: document.querySelector('meta[name="description"]')?.content || "",
    }));
    const text = await page.evaluate((sel) => document.querySelector(sel).innerText, whole ? "body" : "main");
    console.log(`\n===== ${p} =====\n[title] ${head.title}\n[description] ${head.desc}\n` + text.replace(/\n{2,}/g, "\n"));
  }
  await browser.close();
})();
