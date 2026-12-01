// @ts-check
// Lighthouse on the pages that matter, mobile profile, failing below the target score.
//   node tools/lighthouse.mjs https://www.xarita-learn.online      all four categories ≥ 90
//   node tools/lighthouse.mjs http://localhost:5173 --skip-perf    CI: a local server's
//     speed says little about the CDN, so performance is reported but not enforced
// Reports land in .cache/lighthouse/.
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync } from "node:fs";

const base = (process.argv[2] || "https://www.xarita-learn.online").replace(/\/$/, "");
const skipPerf = process.argv.includes("--skip-perf");
const MIN = 0.9;
const PAGES = ["/", "/maps#year=1880&pos=5.00/41.000/64.000&lang=en", "/tours/silk-road"];
const out = new URL("../.cache/lighthouse/", import.meta.url);
mkdirSync(out, { recursive: true });

let failed = false;
for (const [i, path] of PAGES.entries()) {
  const file = new URL(`page-${i}.json`, out).pathname;
  execFileSync(
    "npx",
    ["-y", "lighthouse@12.8.2", base + path, "--quiet", "--chrome-flags=--headless=new", "--output=json", `--output-path=${file}`],
    { stdio: ["ignore", "ignore", "inherit"] },
  );
  const report = JSON.parse(readFileSync(file, "utf8"));
  const scores = Object.entries(report.categories).map(([id, c]) => {
    const score = /** @type {{ score: number }} */ (c).score;
    const enforced = !(skipPerf && id === "performance");
    const ok = !enforced || score >= MIN;
    failed ||= !ok;
    return `${ok ? "✔" : "✖"} ${id} ${Math.round(score * 100)}${enforced ? "" : " (not enforced)"}`;
  });
  console.log(`${path}\n  ${scores.join("   ")}`);
  for (const a of Object.values(report.audits))
    if (a.score === 0 && a.scoreDisplayMode === "binary" && a.details?.type !== "debugdata")
      console.log(`    failing: ${a.id}: ${a.title}`);
}
process.exit(failed ? 1 : 0);
