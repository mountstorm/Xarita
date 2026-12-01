// @ts-check
// Builds data/names-v1.json: Uzbek and Russian names for the English labels in
// the border snapshots, taken from Wikipedia's interlanguage links. A name is
// only translated when an English article with exactly that title (or a
// redirect to one) exists and isn't a disambiguation page; everything else
// stays in English on the map rather than risk a wrong guess.
//   node tools/build-names.mjs
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const dir = new URL("../data/v2/", import.meta.url);
const out = new URL("../data/names-v1.json", import.meta.url);
const UA = "XaritaDataBuild/1.0 (https://github.com/mountstorm/Xarita)";

/** @type {Set<string>} */
const names = new Set();
for (const f of readdirSync(dir).filter((f) => f.startsWith("world_"))) {
  const d = JSON.parse(readFileSync(new URL(f, dir), "utf8"));
  for (const l of d.labels.features) if (l.properties.name) names.add(l.properties.name);
  for (const p of d.polys.features) if (p.properties.NAME) names.add(p.properties.NAME);
}
// Checked by hand: redirects that land on a different subject, and historical
// names that redirect to the modern country (a map of 1850 should say Persia, not Iran).
const DENY = new Set(
  [
    "Islamic states, Nasa, Air, Ambaló, Chiapaneco, Pagan, Pewa, Waka Waka, Tilian, Sura, Kanas, Shigom",
    "Swedes and Goths, Achí, Lavo, Ibadites, Prussians, Persia, Siam, Burma, Ceylon, Swaziland, Danzig",
    "Trebizond, Madras, Orissa, Cochin, Delagoa Bay, Oxus, Rapa Nui",
  ].flatMap((l) => l.split(", ")),
);
// A redirect to a town, county, river, list or history article isn't the people or state on the map.
const WRONG_KIND = /,|^(List|History) of |\b(County|River|Lake|Mountains|Canton|Reservation|Shire)\b|^Lake /;
const all = [...names].filter((n) => /\p{L}{2}/u.test(n) && !DENY.has(n)).sort();
console.log(`${all.length} names`);

/** "Грузия (государство)" → "Грузия" */
const tidy = (/** @type {string} */ s) => s.replace(/\s*\([^)]*\)\s*$/, "").trim();
const sleep = (/** @type {number} */ ms) => new Promise((r) => setTimeout(r, ms));

/** @type {Record<string, { uz?: string, ru?: string }>} */
const table = {};
/** @type {string[]} */
const redirected = [];
for (let i = 0; i < all.length; i += 50) {
  const batch = all.slice(i, i + 50);
  for (const lang of /** @type {const} */ (["uz", "ru"])) {
    const p = new URLSearchParams({
      action: "query",
      format: "json",
      formatversion: "2",
      redirects: "1",
      prop: "langlinks|pageprops",
      ppprop: "disambiguation",
      lllang: lang,
      lllimit: "max",
      titles: batch.join("|"),
    });
    const r = await fetch(`https://en.wikipedia.org/w/api.php?${p}`, { headers: { "User-Agent": UA } });
    if (!r.ok) throw new Error(`wikipedia ${r.status}`);
    const q = (await r.json()).query || {};
    // Follow the API's renames back to our original names.
    /** @type {Map<string, string>} */
    const back = new Map(batch.map((n) => [n, n]));
    for (const { from, to } of q.normalized || []) back.set(to, back.get(from) ?? from);
    for (const { from, to } of q.redirects || []) {
      // "Nasa" → "NASA": a redirect that only changes case points at an acronym or a namesake.
      if (from.toLowerCase() === to.toLowerCase() || WRONG_KIND.test(to)) continue;
      back.set(to, back.get(from) ?? from);
      if (lang === "ru") redirected.push(`${from} → ${to}`);
    }
    for (const page of q.pages || []) {
      if (page.missing || page.pageprops?.disambiguation !== undefined) continue;
      const link = page.langlinks?.[0]?.title;
      const name = back.get(page.title);
      if (!link || !name) continue;
      (table[name] ??= {})[lang] = tidy(link);
    }
    await sleep(150);
  }
  process.stdout.write(`\r${Math.min(i + 50, all.length)}/${all.length}`);
}
const sorted = Object.fromEntries(Object.entries(table).sort(([a], [b]) => a.localeCompare(b)));
if (process.argv.includes("--show-redirects")) console.log(`\n${redirected.join("\n")}`);
writeFileSync(out, `${JSON.stringify(sorted)}\n`);
const count = (/** @type {"uz" | "ru"} */ l) => Object.values(sorted).filter((v) => v[l]).length;
console.log(`\nwrote ${Object.keys(sorted).length} names (uz ${count("uz")}, ru ${count("ru")}) to data/names-v1.json`);
