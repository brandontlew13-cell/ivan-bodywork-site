// First screen of the home page at given sizes, still and with motion; one labelled contact sheet.
// Usage: [ENGINE=webkit] node herosheet.cjs <baseUrl> <out.jpg> <sharpPath> WxH [WxH ...]
const ENGINE = process.env.ENGINE || "chromium";
const engine = require("playwright")[ENGINE];
const [base, out, sharpPath, ...sizes] = process.argv.slice(2);
const sharp = require(sharpPath);
(async () => {
  const browser = await engine.launch();
  const tiles = [];
  for (const s of sizes) {
    const [w, h] = s.split("x").map(Number);
    for (const motion of ["reduce", "no-preference"]) {
      const context = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, reducedMotion: motion });
      const page = await context.newPage();
      await page.route((url) => !/^http:\/\/localhost:/.test(url.toString()), (route) => route.abort());
      await page.goto(base + "/", { waitUntil: "load" });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(motion === "reduce" ? 300 : 1500);
      const buf = await page.screenshot({ type: "png" });
      const tw = 420, th = Math.round(h * tw / w);
      const label = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${tw}" height="28"><rect width="100%" height="100%" fill="#2a2320"/><text x="8" y="20" font-family="Helvetica" font-size="16" font-weight="700" fill="#D2C3AA">${ENGINE} ${s} ${motion === "reduce" ? "still" : "motion"}</text></svg>`);
      const img = await sharp(buf).resize({ width: tw }).png().toBuffer();
      tiles.push({ img, label, tw, th });
      await context.close();
    }
  }
  await browser.close();
  const cols = 4, gap = 10, cellW = 420;
  const rows = Math.ceil(tiles.length / cols);
  const rowH = [];
  for (let r = 0; r < rows; r++) rowH.push(Math.max(...tiles.slice(r * cols, r * cols + cols).map((t) => t.th + 28)));
  const W = cols * cellW + (cols + 1) * gap, H = rowH.reduce((a, b) => a + b + gap, gap);
  const comp = [];
  let y = gap;
  for (let r = 0; r < rows; r++) {
    tiles.slice(r * cols, r * cols + cols).forEach((t, i) => {
      const x = gap + i * (cellW + gap);
      comp.push({ input: t.label, left: x, top: y }, { input: t.img, left: x, top: y + 28 });
    });
    y += rowH[r] + gap;
  }
  await sharp({ create: { width: W, height: H, channels: 3, background: "#151110" } }).composite(comp).jpeg({ quality: 82 }).toFile(out);
  console.log("wrote", out, W + "x" + H);
})();
