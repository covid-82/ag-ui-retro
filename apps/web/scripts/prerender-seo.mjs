import fs from "node:fs";
import path from "node:path";

const SITE_URL = "https://retro.adgzmn.biz.id";
const root = process.cwd();
const distDir = path.join(root, "dist");
const baseHtml = fs.readFileSync(path.join(distDir, "index.html"), "utf-8");

// Extract component IDs directly from catalog source files (zero TS runtime needed)
const catalogFiles = [
  "src/data/catalog.ts",
  "src/data/extra-catalog.ts",
  "src/data/utility-catalog.ts",
];
const componentIds = new Set();
for (const rel of catalogFiles) {
  const full = path.join(root, rel);
  if (!fs.existsSync(full)) continue;
  const txt = fs.readFileSync(full, "utf-8");
  for (const m of txt.matchAll(/^\s+id:\s*"([^"]+)"/gm)) {
    componentIds.add(m[1]);
  }
}

const routes = [
  {
    path: "/",
    title: "AG UI Retro — Accessible React UI components",
    description:
      "61 modular React and TypeScript UI components driven by CSS tokens. Light and dark mode with WCAG AA/AAA contrast.",
  },
  {
    path: "/docs",
    title: "Documentation — AG UI Retro",
    description: "Installation, CSS tokens, theming, and accessibility guide for @covid-82/ag-ui.",
  },
  {
    path: "/audit",
    title: "Coverage Audit — AG UI Retro",
    description:
      "Component coverage matrix and intentional gaps across common web and mobile products.",
  },
  ...[...componentIds].sort().map((id) => ({
    path: `/components/${id}`,
    title: `${id} — AG UI Retro Components`,
    description: `Interactive preview, props, and usage example for the ${id} component in @covid-82/ag-ui.`,
  })),
];

function escapeHtml(value) {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

for (const route of routes) {
  if (route.path === "/") continue;
  const url = `${SITE_URL}${route.path}`;
  let html = baseHtml
    .replace(/<title>.*?<\/title>/, `<title>${escapeHtml(route.title)}</title>`)
    .replace(
      /<meta name="description" content=".*?" \/>/,
      `<meta name="description" content="${escapeHtml(route.description)}" />`,
    )
    .replace(
      /<link rel="canonical" href=".*?" \/>/,
      `<link rel="canonical" href="${escapeHtml(url)}" />`,
    )
    .replace(
      /<meta property="og:url" content=".*?" \/>/,
      `<meta property="og:url" content="${escapeHtml(url)}" />`,
    )
    .replace(
      /<meta property="og:title" content=".*?" \/>/,
      `<meta property="og:title" content="${escapeHtml(route.title)}" />`,
    )
    .replace(
      /<meta property="og:description" content=".*?" \/>/,
      `<meta property="og:description" content="${escapeHtml(route.description)}" />`,
    );

  const outDir = path.join(distDir, route.path.replace(/^\/+/, ""));
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "index.html"), html, "utf-8");
}

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) =>
      `  <url>\n    <loc>${SITE_URL}${r.path}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`,
  )
  .join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemap, "utf-8");
fs.writeFileSync(path.join(root, "public", "sitemap.xml"), sitemap, "utf-8");
console.log(`Prerendered ${routes.length} routes and generated sitemap.xml`);
