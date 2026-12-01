// @ts-check
// Local dev server with no dependencies: serves the site and runs the tile
// function in-process, so `npm run dev` works without a Vercel account.

import { readFileSync } from "node:fs";
import { readFile, stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { brotliCompressSync } from "node:zlib";
import { tileResponse } from "../api/_ohm-slim.js";

const root = fileURLToPath(new URL("..", import.meta.url));
const port = Number(process.env.PORT || 5173);
/** @type {Record<string, string>} */
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".gif": "image/gif",
  ".webmanifest": "application/manifest+json",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
  ".ico": "image/x-icon",
};

// Mirror vercel.json: its headers (CSP included, so a blocked request shows up
// here first), clean URLs (/about → about.html), the /maps and /history rewrite,
// and 404.html for anything else.
const vercel = JSON.parse(readFileSync(join(root, "vercel.json"), "utf8"));
/** @type {{ re: RegExp, headers: { key: string, value: string }[] }[]} */
const headerRules = vercel.headers.map((/** @type {any} */ h) => ({ re: new RegExp(`^${h.source}$`), headers: h.headers }));
/** @param {string} path */
const headersFor = (path) => {
  const out = Object.fromEntries(headerRules.filter((r) => r.re.test(path)).flatMap((r) => r.headers.map((h) => [h.key, h.value])));
  // Plain http on localhost: these two would send the browser looking for https.
  delete out["Strict-Transport-Security"];
  if (out["Content-Security-Policy"])
    out["Content-Security-Policy"] = out["Content-Security-Policy"].replace(/;\s*upgrade-insecure-requests/, "");
  return out;
};
/** @param {string} p */
const isFile = async (p) => (await stat(p).catch(() => null))?.isFile() ?? false;

createServer(async (req, res) => {
  const url = new URL(req.url || "/", "http://localhost");
  const tile = url.pathname.match(/^\/tiles\/ohm\/(\d+)\/(\d+)\/(\d+)\.pbf$/);
  try {
    if (tile) {
      const { status, headers, body } = await tileResponse(tile[1], tile[2], tile[3]);
      res.writeHead(status, headers).end(body);
      return;
    }
    // Vercel Web Analytics only exists in production; an empty stub keeps the console clean here.
    if (url.pathname.startsWith("/_vercel/")) {
      res.writeHead(200, { "Content-Type": "text/javascript; charset=utf-8" }).end("");
      return;
    }
    let path = decodeURIComponent(url.pathname);
    if (/^\/(maps|history)\/?$/.test(path)) path = "/index.html";
    let file = normalize(join(root, path));
    if (!file.startsWith(root)) return res.writeHead(403).end();
    let status = 200;
    if (!(await isFile(file))) {
      if (await isFile(`${file}.html`)) file = `${file}.html`;
      else if (await isFile(join(file, "index.html"))) file = join(file, "index.html");
      else {
        status = 404;
        file = join(root, "404.html");
      }
    }
    const body = await readFile(file);
    const type = TYPES[extname(file)] || "application/octet-stream";
    // Compress text like Vercel does, so local measurements match production.
    const compress = /text|json|svg|xml/.test(type) && /br/.test(String(req.headers["accept-encoding"]));
    res
      .writeHead(status, {
        ...headersFor(url.pathname),
        "Content-Type": type,
        "Cache-Control": "no-cache",
        ...(compress && { "Content-Encoding": "br" }),
      })
      .end(compress ? brotliCompressSync(body) : body);
  } catch {
    res.writeHead(404, { "Content-Type": "text/plain" }).end("not found");
  }
}).listen(port, () => console.log(`Xarita on http://localhost:${port}`));
