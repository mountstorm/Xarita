// @ts-check
// Writes the static, indexable pages: About, For teachers, Tours (and one page
// per tour), Privacy and Terms in English, Uzbek and Russian, plus 404.html,
// sitemap.xml and robots.txt. The text comes from the same data the app uses,
// so a tour edited in js/data/tours.js only needs a rebuild:
//   node tools/build-pages.mjs          write the pages
//   node tools/build-pages.mjs --check  fail if a page is out of date (npm run verify)
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { I18N } from "../js/data/i18n.js";
import { TOURS } from "../js/data/tours.js";
import { PAGE } from "./pages-content.mjs";

const SITE = "https://www.xarita-learn.online";
const ROOT = fileURLToPath(new URL("..", import.meta.url));
const LANGS = /** @type {const} */ (["en", "uz", "ru"]);
/** @typedef {typeof LANGS[number]} Lang */
const HTML_LANG = { en: "en", uz: "uz-Latn", ru: "ru" };
const OG_LOCALE = { en: "en_US", uz: "uz_UZ", ru: "ru_RU" };
const prefix = (/** @type {Lang} */ l) => (l === "en" ? "" : `/${l}`);
const withLang = (/** @type {string} */ path, /** @type {Lang} */ l) => (l === "en" ? path : `${path}?lang=${l}`);

const esc = (/** @type {unknown} */ s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) => /** @type {Record<string, string>} */ ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );
/** @param {Lang} l @param {string} key @param {Record<string, string | number>} [vars] */
function t(l, key, vars) {
  /** @type {Record<string, string>} */
  const dict = /** @type {any} */ (I18N)[l];
  let s = PAGE[l][key] ?? dict[key] ?? PAGE.en[key] ?? /** @type {any} */ (I18N.en)[key] ?? key;
  for (const [k, v] of Object.entries(vars || {})) s = s.replaceAll(`{${k}}`, String(v));
  return s;
}
const fmtYear = (/** @type {Lang} */ l, /** @type {number} */ y) => (y < 0 ? t(l, "year.bc", { y: -y }) : String(y));
/** @param {{ [k: string]: any }} obj @param {Lang} l */
const L = (obj, l) => obj[l] || obj.en;

/** @type {Map<string, string>} */
const files = new Map();
/** @type {{ path: string, alt: Record<string, string> }[]} */
const sitemap = [{ path: "/", alt: Object.fromEntries(LANGS.map((l) => [l, withLang("/", l)])) }];

/**
 * @param {object} o
 * @param {Lang} o.lang
 * @param {string} o.path page path without the language prefix, e.g. "/tours/silk-road"
 * @param {string} o.title
 * @param {string} o.desc
 * @param {string} o.body
 * @param {object} [o.jsonld]
 */
function page({ lang, path, title, desc, body, jsonld }) {
  const url = `${SITE}${prefix(lang)}${path}`;
  const alternates = LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${SITE}${prefix(l)}${path}" />`).join("\n  ");
  const langLinks = LANGS.map(
    (l) =>
      `<a href="${prefix(l)}${path}" hreflang="${l}" lang="${HTML_LANG[l]}"${l === lang ? ' aria-current="page"' : ""}>${l.toUpperCase()}</a>`,
  ).join("");
  const lp = prefix(lang);
  const html = `<!doctype html>
<html lang="${HTML_LANG[lang]}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(title)} · Xarita</title>
  <meta name="description" content="${esc(desc)}" />
  <meta name="theme-color" content="#f6f2ea" />
  <link rel="canonical" href="${url}" />
  ${alternates}
  <link rel="alternate" hreflang="x-default" href="${SITE}${path}" />
  <link rel="icon" href="/favicon.ico" sizes="32x32" />
  <link rel="icon" href="/assets/logo-mark.svg" type="image/svg+xml" />
  <link rel="apple-touch-icon" href="/assets/apple-touch-icon.png" />
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="Xarita" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(desc)}" />
  <meta property="og:url" content="${url}" />
  <meta property="og:image" content="${SITE}/assets/og-image.jpg" />
  <meta property="og:locale" content="${OG_LOCALE[lang]}" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="stylesheet" href="/pages.css?v=1" />
  <link href="https://fonts.googleapis.com/css2?family=Cabin:wght@400;600&family=Fraunces:opsz,wght@9..144,700&display=swap" rel="stylesheet" media="print" onload="this.media='all'" />
${jsonld ? `  <script type="application/ld+json">${JSON.stringify(jsonld)}</script>\n` : ""}</head>
<body>
  <a class="skip-link" href="#main">${esc(t(lang, "skip"))}</a>
  <header class="top">
    <a class="brand" href="${withLang("/", lang)}"><img src="/assets/logo-mark.svg" alt="" width="34" height="34" /><span><b>Xarita</b><small>${esc(t(lang, "brand.tagline"))}</small></span></a>
    <nav class="nav">
      <a href="${withLang("/maps", lang)}">${esc(t(lang, "nav.maps"))}</a>
      <a href="${lp}/tours"${path.startsWith("/tours") ? ' aria-current="page"' : ""}>${esc(t(lang, "nav.tours"))}</a>
      <a href="${lp}/teachers"${path === "/teachers" ? ' aria-current="page"' : ""}>${esc(t(lang, "foot.teachers"))}</a>
      <a href="${lp}/about"${path === "/about" ? ' aria-current="page"' : ""}>${esc(t(lang, "nav.about"))}</a>
    </nav>
    <nav class="langs" aria-label="${esc(t(lang, "lang"))}">${langLinks}</nav>
  </header>
  <main id="main" tabindex="-1">
${body}
  </main>
  <footer class="foot">
    <span>${esc(t(lang, "foot.copy"))}</span>
    <a href="${lp}/about">${esc(t(lang, "foot.about"))}</a>
    <a href="${lp}/teachers">${esc(t(lang, "foot.teachers"))}</a>
    <a href="${lp}/about#data">${esc(t(lang, "foot.data"))}</a>
    <a href="${lp}/privacy">${esc(t(lang, "foot.privacy"))}</a>
    <a href="${lp}/terms">${esc(t(lang, "foot.terms"))}</a>
    <a href="https://github.com/mountstorm/Xarita" rel="noopener">${esc(t(lang, "foot.github"))}</a>
    <a href="https://github.com/mountstorm/Xarita/issues/new" rel="noopener">${esc(t(lang, "foot.report"))}</a>
  </footer>
  <script defer src="/_vercel/insights/script.js"></script>
</body>
</html>
`;
  files.set(`${prefix(lang).slice(1)}${prefix(lang) ? "/" : ""}${path.slice(1)}.html`, html);
  if (lang === "en") sitemap.push({ path, alt: Object.fromEntries(LANGS.map((l) => [l, `${prefix(l)}${path}`])) });
}

const SITE_REF = { "@type": "WebSite", "@id": `${SITE}/#site`, name: "Xarita", url: `${SITE}/` };
/** @param {Lang} lang @param {[string, string][]} crumbs name, path */
const breadcrumbs = (lang, crumbs) => ({
  "@type": "BreadcrumbList",
  itemListElement: [["Xarita", withLang("/", lang)], ...crumbs].map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: `${SITE}${path}`,
  })),
});

/** @param {Lang} lang @param {typeof TOURS[number]} tour */
const tourLink = (lang, tour) =>
  `<li><a href="${prefix(lang)}/tours/${tour.id}"><b>${esc(L(tour.name, lang))}</b><span>${esc(L(tour.blurb, lang))} · ${esc(t(lang, "stops", { n: tour.stops.length }))}</span></a></li>`;

for (const lang of LANGS) {
  const lp = prefix(lang);
  const mapsUrl = (/** @type {string} */ hash) => `${withLang("/maps", lang)}#${hash}`;

  // ── Tours index
  page({
    lang,
    path: "/tours",
    title: t(lang, "toursTitle"),
    desc: t(lang, "toursIntro"),
    body: `    <h1>${esc(t(lang, "toursTitle"))}</h1>
    <p class="lead">${esc(t(lang, "toursIntro"))}</p>
    <ul class="tour-list">${TOURS.map((tour) => tourLink(lang, tour)).join("")}</ul>`,
    jsonld: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CollectionPage",
          name: t(lang, "toursTitle"),
          inLanguage: lang,
          isPartOf: SITE_REF,
          hasPart: TOURS.map((tour) => ({ "@type": "LearningResource", name: L(tour.name, lang), url: `${SITE}${lp}/tours/${tour.id}` })),
        },
        breadcrumbs(lang, [[t(lang, "toursTitle"), `${lp}/tours`]]),
      ],
    },
  });

  // ── One page per tour: every stop's text, readable without JavaScript
  for (const tour of TOURS) {
    const name = L(tour.name, lang);
    const stops = tour.stops
      .map((s, i) => {
        const hash = `year=${s.year}&pos=${s.zoom.toFixed(2)}/${s.center[1].toFixed(3)}/${s.center[0].toFixed(3)}`;
        return `      <li>
        <h2><span class="stop-n">${i + 1}</span> ${esc(L(s.title, lang))} <span class="stop-year">${esc(fmtYear(lang, s.year))}</span></h2>
        <p>${esc(L(s.text, lang))}</p>
        <a class="stop-link" href="${mapsUrl(hash)}">${esc(t(lang, "openStop"))}</a>
      </li>`;
      })
      .join("\n");
    const others = TOURS.filter((x) => x !== tour);
    page({
      lang,
      path: `/tours/${tour.id}`,
      title: name,
      desc: t(lang, "tourDesc", { blurb: L(tour.blurb, lang) }),
      body: `    <p class="crumbs"><a href="${lp}/tours">${esc(t(lang, "toursTitle"))}</a></p>
    <h1>${esc(name)}</h1>
    <p class="lead">${esc(L(tour.blurb, lang))}</p>
    <p><a class="btn" href="${mapsUrl(`tour=${tour.id}`)}">${esc(t(lang, "startTour"))}</a></p>
    <ol class="stops">
${stops}
    </ol>
    <p><a class="btn" href="${mapsUrl(`tour=${tour.id}`)}">${esc(t(lang, "startTour"))}</a></p>
${others.length ? `    <h2>${esc(t(lang, "otherTours"))}</h2>\n    <ul class="tour-list">${others.map((x) => tourLink(lang, x)).join("")}</ul>` : ""}`,
      jsonld: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "LearningResource",
            name,
            description: L(tour.blurb, lang),
            url: `${SITE}${lp}/tours/${tour.id}`,
            inLanguage: lang,
            learningResourceType: "guided tour",
            educationalUse: ["classroom", "self-study"],
            audience: { "@type": "EducationalAudience", educationalRole: ["student", "teacher"] },
            teaches: "history",
            isAccessibleForFree: true,
            isPartOf: SITE_REF,
            hasPart: tour.stops.map((s, i) => ({
              "@type": "CreativeWork",
              position: i + 1,
              name: L(s.title, lang),
              temporalCoverage: String(s.year),
            })),
          },
          breadcrumbs(lang, [
            [t(lang, "toursTitle"), `${lp}/tours`],
            [name, `${lp}/tours/${tour.id}`],
          ]),
        ],
      },
    });
  }

  // ── For teachers
  page({
    lang,
    path: "/teachers",
    title: t(lang, "teachersTitle"),
    desc: t(lang, "teachersDesc"),
    body: `    <h1>${esc(t(lang, "teachersTitle"))}</h1>
    <h2>${esc(t(lang, "teachersShare"))}</h2>
    ${t(lang, "teachersSteps")}
    ${t(lang, "about.teachers")
      .replace(/^<h3>[^<]*<\/h3>/, "")
      .replace(/<p>[\s\S]*?<\/p>/, "")
      .replace(/<p>[^<]*<a href="\/[a-z/]*tours">[^<]*<\/a><\/p>$/, "")
      .replace(/<p><b>([^<]*)<\/b><\/p>/, "<h2>$1</h2>")}
    <h2>${esc(t(lang, "teachersTours"))}</h2>
    <ul class="tour-list">${TOURS.map((tour) => tourLink(lang, tour)).join("")}</ul>`,
    jsonld: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          name: t(lang, "teachersTitle"),
          inLanguage: lang,
          audience: { "@type": "EducationalAudience", educationalRole: "teacher" },
          isPartOf: SITE_REF,
        },
        breadcrumbs(lang, [[t(lang, "teachersTitle"), `${lp}/teachers`]]),
      ],
    },
  });

  // ── About (the same text as the in-app dialog)
  page({
    lang,
    path: "/about",
    title: t(lang, "aboutTitle"),
    desc: t(lang, "aboutDesc"),
    body: `    <h1>${esc(t(lang, "aboutTitle"))}</h1>
    ${t(lang, "about.body").replaceAll("<h3", "<h2").replaceAll("</h3>", "</h2>")}
    <p><a class="btn" href="${withLang("/maps", lang)}">${esc(t(lang, "openMap"))} →</a> <a href="${lp}/teachers">${esc(t(lang, "foot.teachers"))}</a></p>`,
    jsonld: {
      "@context": "https://schema.org",
      "@graph": [
        { "@type": "AboutPage", name: t(lang, "aboutTitle"), inLanguage: lang, isPartOf: SITE_REF },
        breadcrumbs(lang, [[t(lang, "aboutTitle"), `${lp}/about`]]),
      ],
    },
  });

  for (const key of ["privacy", "terms"]) {
    page({
      lang,
      path: `/${key}`,
      title: t(lang, `${key}Title`),
      desc: t(lang, `${key}Desc`),
      body: `    <h1>${esc(t(lang, `${key}Title`))}</h1>\n    ${t(lang, key)}`,
    });
  }
}

// ── 404: English first, with the two other languages underneath
page({
  lang: "en",
  path: "/404",
  title: t("en", "notFoundTitle"),
  desc: t("en", "notFoundBody"),
  body: `    <h1>${esc(t("en", "notFoundTitle"))}</h1>
    <p class="lead">${esc(t("en", "notFoundBody"))}</p>
    <ul class="tour-list"><li><a href="/maps"><b>${esc(t("en", "openMap"))}</b><span>${esc(t("en", "hero.sub"))}</span></a></li>${TOURS.map((tour) => tourLink("en", tour)).join("")}</ul>
    <p lang="uz-Latn" class="muted">${esc(t("uz", "notFoundTitle"))}. <a href="/?lang=uz">${esc(t("uz", "openMap"))}</a></p>
    <p lang="ru" class="muted">${esc(t("ru", "notFoundTitle"))}. <a href="/?lang=ru">${esc(t("ru", "openMap"))}</a></p>`,
});
sitemap.pop(); // the 404 page isn't a page to index
for (const l of ["uz", "ru"]) files.delete(`${l}/404.html`);
files.set("404.html", /** @type {string} */ (files.get("404.html")).replace(/\s*<link rel="(canonical|alternate)"[^>]*>/g, ""));

// ── sitemap.xml and robots.txt
const urlEntry = (/** @type {{ path: string, alt: Record<string, string> }} */ e) =>
  LANGS.map(
    (l) => `  <url>
    <loc>${SITE}${e.alt[l]}</loc>
${LANGS.map((a) => `    <xhtml:link rel="alternate" hreflang="${a}" href="${SITE}${e.alt[a]}" />`).join("\n")}
  </url>`,
  ).join("\n");
files.set(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemap.map(urlEntry).join("\n")}
</urlset>
`,
);
files.set(
  "robots.txt",
  `User-agent: *
Allow: /
Disallow: /api/
Disallow: /tiles/

Sitemap: ${SITE}/sitemap.xml
`,
);

// ── write, or check
const check = process.argv.includes("--check");
const stale = [];
for (const [rel, content] of files) {
  const file = `${ROOT}${rel}`;
  const current = existsSync(file) ? readFileSync(file, "utf8") : null;
  if (current === content) continue;
  if (check) stale.push(rel);
  else {
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, content);
  }
}
if (check && stale.length) {
  console.error(`✖ out of date: ${stale.join(", ")}\n  run: node tools/build-pages.mjs`);
  process.exit(1);
}
console.log(check ? `✔ ${files.size} static pages are up to date` : `wrote ${files.size} static pages`);
