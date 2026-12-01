// Translations, tours and the shipped border data: checks that catch content mistakes.
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { I18N } from "../js/data/i18n.js";
import { TOURS } from "../js/data/tours.js";
import { SNAPSHOTS, snapFile } from "../js/lib/time.js";

const placeholders = (s) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

test("Uzbek and Russian have every English string, with the same {placeholders}", () => {
  for (const lang of ["uz", "ru"]) {
    for (const [key, en] of Object.entries(I18N.en)) {
      assert.ok(key in I18N[lang], `${lang} is missing ${key}`);
      assert.deepEqual(placeholders(I18N[lang][key]), placeholders(en), `${lang}.${key} placeholders differ`);
    }
  }
});

test("every tour stop is written in all three languages and points somewhere real", () => {
  for (const tour of TOURS) {
    for (const lang of ["en", "uz", "ru"]) assert.ok(tour.name[lang] && tour.blurb[lang], `${tour.id} name/blurb ${lang}`);
    for (const stop of tour.stops) {
      for (const lang of ["en", "uz", "ru"]) assert.ok(stop.title[lang] && stop.text[lang], `${tour.id} ${stop.title.en} ${lang}`);
      const [lon, lat] = stop.center;
      assert.ok(Math.abs(lon) <= 180 && Math.abs(lat) <= 85, `${stop.title.en} center`);
      assert.ok(stop.year >= -3000 && stop.year <= 2010 && stop.year !== 0, `${stop.title.en} year`);
    }
  }
});

test("there is a border file for every snapshot year, and each one is well formed", () => {
  const dir = new URL("../data/v2/", import.meta.url);
  const files = new Set(readdirSync(dir));
  for (const year of SNAPSHOTS) {
    const name = `${snapFile(year)}.json`;
    assert.ok(files.has(name), `missing ${name}`);
    const d = JSON.parse(readFileSync(new URL(name, dir), "utf8"));
    assert.equal(d.polys.type, "FeatureCollection", name);
    assert.ok(d.polys.features.length > 10, `${name} has too few shapes`);
    for (const l of d.labels.features) {
      const [x, y] = l.geometry.coordinates;
      assert.ok(Math.abs(x) <= 180 && Math.abs(y) <= 90, `${name}: label ${l.properties.name} off the map`);
    }
  }
});

test("the service worker precaches every module the page loads", () => {
  const sw = readFileSync(new URL("../sw.js", import.meta.url), "utf8");
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const listed = new Set([...sw.matchAll(/"(js\/[^"]+\.js)"/g)].map((m) => m[1]));
  const onDisk = readdirSync(new URL("../js/", import.meta.url), { recursive: true })
    .map(String)
    .filter((f) => f.endsWith(".js"))
    .map((f) => `js/${f}`);
  for (const f of onDisk) assert.ok(listed.has(f), `sw.js PRECACHE is missing ${f}`);
  const css = html.match(/styles\.css\?v=\d+/)[0];
  assert.ok(sw.includes(`"${css}"`), `sw.js should precache ${css}`);
});

test("every counted string has the plural forms its language needs", () => {
  const forms = { en: ["one", "other"], uz: ["one", "other"], ru: ["one", "few", "many", "other"] };
  const counted = Object.keys(I18N.en)
    .filter((k) => k.endsWith(".other"))
    .map((k) => k.slice(0, -".other".length));
  assert.ok(counted.includes("panel.maps"));
  for (const [lang, need] of Object.entries(forms))
    for (const key of counted) for (const f of need) assert.ok(`${key}.${f}` in I18N[lang], `${lang} is missing ${key}.${f}`);
});

test("the index page has no hard-coded English that skips translation", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  // aria-label and title on interactive elements must come from data-i18n-attr
  for (const m of html.matchAll(/<(button|select|input|a)\b[^>]*>/g)) {
    const tag = m[0];
    for (const attr of ["aria-label", "title", "placeholder"]) {
      if (!new RegExp(`\\s${attr}="`).test(tag) || /aria-label="Xarita"/.test(tag)) continue;
      if (/id="my-maps-btn"/.test(tag)) continue; // set from JS with the count
      assert.match(tag, new RegExp(`data-i18n-attr="[^"]*${attr}:`), `untranslated ${attr}: ${tag.slice(0, 90)}`);
    }
  }
});

test("the uz/ru snapshot names are a flat table of strings", () => {
  const names = JSON.parse(readFileSync(new URL("../data/names-v1.json", import.meta.url), "utf8"));
  assert.ok(Object.keys(names).length > 500);
  assert.equal(names["Russian Empire"].ru, "Российская империя");
  // Historical names stay historical: Persia must not become "Iran".
  assert.equal(names.Persia, undefined);
  for (const [en, tr] of Object.entries(names)) for (const v of Object.values(tr)) assert.equal(typeof v, "string", en);
});
