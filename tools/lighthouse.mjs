// @ts-check
// Lighthouse on the pages that matter, mobile profile, failing below the target score.
//   node tools/lighthouse.mjs https://www.xarita-learn.online      all four categories ≥ 90
//   node tools/lighthouse.mjs http://localhost:5173 --skip-perf    CI: a local server's
//     speed says little about the CDN, so performance is reported but not enforced
// Each page runs three times and the median score counts: one run swings by several
// points with network noise. Reports land in .cache/lighthouse/.
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync } from "node:fs";

const base = (process.argv[2] || "https://www.xarita-learn.online").replace(/\/$/, "");
const skipPerf = process.argv.includes("--skip-perf");
const MIN = 0.9;
const PAGES = ["/", "/maps#year=1880&pos=5.00/41.000/64.000&lang=en", "/tours/silk-road"];
const out = new URL("../.cache/lighthouse/", import.meta.url);
mkdirSync(out, { recursive: true });

let failed = false;
const RUNS = 3;
/** @param {number[]} xs */
const median = (xs) => [...xs].sort((a, b) => a - b)[xs.length >> 1];
for (const [i, path] of PAGES.entries()) {
  /** @type {any[]} */
  const reports = [];
  for (let r = 0; r < RUNS; r++) {
    const file = new URL(`page-${i}-${r}.json`, out).pathname;
    execFileSync(
      "npx",
      ["-y", "lighthouse@12.8.2", base + path, "--quiet", "--chrome-flags=--headless=new", "--output=json", `--output-path=${file}`],
      { stdio: ["ignore", "ignore", "inherit"] },
    );
    reports.push(JSON.parse(readFileSync(file, "utf8")));
  }
  const scores = Object.keys(reports[0].categories).map((id) => {
    const runs = reports.map((rep) => rep.categories[id].score ?? 0);
    const score = median(runs);
    const enforced = !(skipPerf && id === "performance");
    const ok = !enforced || score >= MIN;
    failed ||= !ok;
    const spread = new Set(runs).size > 1 ? ` (${runs.map((x) => Math.round(x * 100)).join("/")})` : "";
    return `${ok ? "✔" : "✖"} ${id} ${Math.round(score * 100)}${spread}${enforced ? "" : " not enforced"}`;
  });
  console.log(`${path}\n  ${scores.join("   ")}`);
  for (const a of Object.values(reports[0].audits))
    if (a.score === 0 && a.scoreDisplayMode === "binary" && a.details?.type !== "debugdata")
      console.log(`    failing: ${a.id}: ${a.title}`);
}
process.exit(failed ? 1 : 0);
