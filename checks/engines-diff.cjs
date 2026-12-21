// Usage: node engines-diff.cjs <outDir> <engineA> <engineB> [tolerancePx]
// Prints the blocks whose size differs between two engines by more than the tolerance.
const fs = require("fs");
const [dir, a, b, tolArg] = process.argv.slice(2);
const tol = Number(tolArg || 4);
const A = JSON.parse(fs.readFileSync(`${dir}/metrics-${a}.json`, "utf8"));
const B = JSON.parse(fs.readFileSync(`${dir}/metrics-${b}.json`, "utf8"));
let total = 0;
for (const key of Object.keys(A)) {
  if (!B[key]) { console.log(`${key}: missing in ${b}`); continue; }
  const mb = new Map(B[key].blocks.map((r) => [r[0], r]));
  const lines = [];
  for (const r of A[key].blocks) {
    const o = mb.get(r[0]);
    if (!o) { lines.push(`  only in ${a}: ${r[0]}`); continue; }
    const dw = o[3] - r[3], dh = o[4] - r[4], dx = o[1] - r[1];
    if (Math.abs(dw) > tol || Math.abs(dh) > tol || Math.abs(dx) > tol) lines.push(`  ${r[0]}: ${a} x=${r[1]} ${r[3]}x${r[4]} | ${b} x=${o[1]} ${o[3]}x${o[4]}`);
  }
  const dH = B[key].docHeight - A[key].docHeight;
  if (lines.length || Math.abs(dH) > tol) {
    total += lines.length;
    console.log(`${key}: page height ${a} ${A[key].docHeight}, ${b} ${B[key].docHeight} (${dH >= 0 ? "+" : ""}${dH})`);
    console.log(lines.slice(0, 14).join("\n"));
    if (lines.length > 14) console.log(`  ... ${lines.length - 14} more`);
  }
}
console.log(total ? `${total} block(s) differ by more than ${tol}px` : `no block differs by more than ${tol}px`);
