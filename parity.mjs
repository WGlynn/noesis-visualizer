// Compares the page's two rules with the answers printed by the real Rust node (truth.json).
import { readFileSync } from "node:fs";
const dir = process.argv[2] ?? ".", html = readFileSync(dir + "/index.html", "utf8"), truth = JSON.parse(readFileSync(dir + "/truth.json", "utf8"));
const rule = html.match(/<script id="rule">([\s\S]*?)<\/script>/)[1];
const { scoreWork, isFinal, earned, THETA_Q16, THRESHOLD_BPS } = new Function(rule + ";return {scoreWork,isFinal,earned,THETA_Q16,THRESHOLD_BPS}")();
let cells = 0, bad = 0, zeros = 0, votes = 0, vbad = 0, finals = 0;
for (const c of truth.novelty) { const seen = new Set();
  c.cells.forEach((h, i) => { const r = scoreWork(Buffer.from(h, "hex"), seen); r.pieces.forEach(x => seen.add(x)); cells++; if (!c.out[i]) zeros++; if (r.score !== c.out[i]) bad++; }); }
for (const [a, b, want] of truth.vote) { votes++; finals += want; if (+isFinal(a / 100, b / 100) !== want) { vbad++; if (vbad < 5) console.log("vote differs", a, b, want); } }
console.log({ constants: THETA_Q16 === truth.theta && THRESHOLD_BPS === truth.threshold, cells, zeros, bad, votes, finals, vbad });
const use = JSON.parse(readFileSync(dir + "/truth-use.json", "utf8")); let ucells = 0, ubad = 0, paid = 0;
for (const g of use) earned(g.cells.map(([who, t, parent]) => ({ who, parent, bytes: Buffer.from(t) })), g.standing).forEach((x, i) => { ucells++; if (g.out[i] > 0) paid++; if (Math.abs(x - g.out[i]) > 1e-9) ubad++; });
console.log({ ucells, paid, ubad });
process.exit(bad || vbad || ubad ? 1 : 0);
