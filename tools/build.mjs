/* ==========================================================================
   BUILD — gera index.html, robots.txt e sitemap.xml a partir do config.
   Sem dependências: node tools/build.mjs
   ========================================================================== */

import { readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import path from "node:path";

const require = createRequire(import.meta.url);
const here = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(here, "..");

const config = require(path.join(projectRoot, "config/site.config.js"));
const render = require(path.join(projectRoot, "assets/js/render.js"));

const meta = render.renderMeta(config);
const main = render.renderSite(config);
const jsonLd = render.renderJsonLd(config);

const shell = await readFile(path.join(here, "shell.html"), "utf8");

const values = {
  LANG: meta.lang || "pt-BR",
  TITLE: meta.title,
  DESCRIPTION: meta.description,
  ROBOTS: meta.robots,
  CANONICAL: meta.canonical,
  THEME_COLOR: meta.themeColor,
  AUTHOR: config.meta.author || "",
  BRAND: config.brand.name,
  OG_IMAGE: meta.ogImage,
  OG_LOCALE: meta.locale,
  MAIN: main,
  JSONLD: jsonLd
};

const html = shell.replace(/\{\{([A-Z_]+)\}\}/g, (match, key) => {
  return Object.prototype.hasOwnProperty.call(values, key) ? String(values[key]) : match;
});

await writeFile(path.join(projectRoot, "index.html"), html, "utf8");

const indexable = !!(config.meta.robots && config.meta.robots.index);
const base = (config.meta.canonical || "").replace(/\/?$/, "/");

const robots = indexable
  ? `User-agent: *\nAllow: /\n\nSitemap: ${base}sitemap.xml\n`
  : "User-agent: *\nDisallow: /\n";

await writeFile(path.join(projectRoot, "robots.txt"), robots, "utf8");

if (indexable) {
  const today = new Date().toISOString().slice(0, 10);
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${base}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;
  await writeFile(path.join(projectRoot, "sitemap.xml"), sitemap, "utf8");
}

console.log(
  `[build] index.html gerado (${(html.length / 1024).toFixed(1)} KB) — robots: ${
    indexable ? "index" : "noindex"
  }`
);
