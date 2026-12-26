import fs from "node:fs";
import path from "node:path";

const SITE_URL = "https://retro.adgzmn.biz.id";
const root = process.cwd();
const distDir = path.join(root, "dist");
const baseHtml = fs.readFileSync(path.join(distDir, "index.html"), "utf-8");

const catalogPath = path.join(root, "src/data/catalog.ts");
const ids = new Set();
if (fs.existsSync(catalogPath)) {
  const txt = fs.readFileSync(catalogPath, "utf-8");
  for (const m of txt.matchAll(/^\s+id:\s*"([^"]+)"/gm)) {
    ids.add(m[1]);
  }
}

const routes = [
  {
    path: "/",
    title: "AG UI Retro — Retro Web 2.0 React UI",
    description:
      "Retro Web 2.0 / Aqua Gloss React component library for SaaS dashboards, websites, and mobile apps.",
  },
  {
    path: "/docs",
    title: "Docs — AG UI Retro",
    description: "Installation, .npmrc setup, CSS tokens, and image optimization guide for @covid-82/ag-ui-retro.",
  },
  ...[...ids].sort().map((id) => ({
    path: `/components/${id}`,
    title: `${id} — AG UI Retro`,
    description: `Live retro preview, props table, and usage snippet for ${id} in @covid-82/ag-ui-retro.`,
  })),
];

const esc = (v) => v.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

for (const route of routes) {
  if (route.path === "/") continue;
  const url = `${SITE_URL}${route.path}`;
  const html = baseHtml
    .replace(/<title>.*?<\/title>/, `<title>${esc(route.title)}</title>`)
    .replace(
      /<meta name="description" content=".*?" \/>/,
      `<meta name="description" content="${esc(route.description)}" />`,
    )
    .replace(
      /<link rel="canonical" href=".*?" \/>/,
      `<link rel="canonical" href="${esc(url)}" />`,
    );
  const out = path.join(distDir, route.path.replace(/^\/+/, ""));
  fs.mkdirSync(out, { recursive: true });
  fs.writeFileSync(path.join(out, "index.html"), html, "utf-8");
}

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map((r) => `  <url>\n    <loc>${SITE_URL}${r.path}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`)
  .join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemap, "utf-8");
fs.writeFileSync(path.join(root, "public", "sitemap.xml"), sitemap, "utf-8");
console.log(`Prerendered ${routes.length} routes and generated sitemap.xml`);
