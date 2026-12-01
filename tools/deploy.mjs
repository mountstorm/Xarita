// @ts-check
// One command from a clean tree to a checked production deploy:
//   npm run deploy
// 1. npm run verify (lint, types, tests, size budget, static pages up to date)
// 2. vercel deploy --prod
// 3. warm the CDN with the zoom 0–3 border tiles (its cache is per deployment)
// 4. Lighthouse on production: every category must score 90 or more
import { execFileSync } from "node:child_process";

const SITE = "https://www.xarita-learn.online";
/** @param {string} cmd @param {string[]} args */
const run = (cmd, args) => execFileSync(cmd, args, { stdio: "inherit" });

run("npm", ["run", "verify"]);
run("npx", ["vercel", "deploy", "--prod"]);

const tiles = [];
for (let z = 0; z <= 3; z++)
  for (let x = 0; x < 2 ** z; x++) for (let y = 0; y < 2 ** z; y++) tiles.push(`${SITE}/tiles/ohm/${z}/${x}/${y}.pbf`);
let warmed = 0;
for (let i = 0; i < tiles.length; i += 6) {
  const res = await Promise.all(
    tiles.slice(i, i + 6).map((u) =>
      fetch(u).then(
        (r) => r.ok,
        () => false,
      ),
    ),
  );
  warmed += res.filter(Boolean).length;
}
console.log(`warmed ${warmed}/${tiles.length} border tiles`);

run("node", ["tools/lighthouse.mjs", SITE]);
