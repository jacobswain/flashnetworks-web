#!/usr/bin/env node
// Builds the static site from tools/content.mjs with the Flash design system.
//
//   node tools/build.mjs [path/to/flash-design-system] [--base=/flashnetworks-web/]
//
// The design-system checkout must be built (`npm ci && npm run build`). This script:
//   1. bundles tools/render.jsx against that checkout's dist/ and its React,
//   2. renders every page to HTML,
//   3. copies dist/static/flash.css to assets/css/ (the vendored design-system file).
// --base is the site's root path, used only by 404.html (served at any depth). Use "/" on
// the custom domain and "/flashnetworks-web/" on the github.io preview URL.
import { build } from "esbuild";
import { mkdir, writeFile, copyFile, readFile, rm } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const ds = path.resolve(args.find((a) => !a.startsWith("--")) ?? path.join(root, "..", "flash-design-system"));
const base = (args.find((a) => a.startsWith("--base=")) ?? "--base=/flashnetworks-web/").slice(7);
const origin = "https://www.flashnetworks.net/";

const dsPkg = JSON.parse(await readFile(path.join(ds, "package.json"), "utf8"));
const version = dsPkg.version;
const cssName = `flash-${version}.css`;

const out = path.join(root, ".build", "render.mjs");
const req = createRequire(path.join(ds, "package.json"));
await build({
  entryPoints: [path.join(root, "tools", "render.jsx")],
  outfile: out,
  bundle: true,
  platform: "node",
  format: "esm",
  jsx: "automatic",
  logLevel: "warning",
  alias: {
    "@flashnetworks/design-system": path.join(ds, "dist", "react", "index.js"),
    react: path.dirname(req.resolve("react/package.json")),
    "react-dom": path.dirname(req.resolve("react-dom/package.json")),
  },
  nodePaths: [path.join(ds, "node_modules")],
  banner: { js: "import { createRequire as __cr } from 'node:module'; const require = __cr(import.meta.url);" },
});
const { pages, render } = await import(pathToFileURL(out).href);

// Short content hashes on site.css and site.js, so a new deploy never shows a stale cached copy.
const { createHash } = await import("node:crypto");
const hashOf = async (f) => createHash("sha256").update(await readFile(path.join(root, f))).digest("hex").slice(0, 8);
const cssV = await hashOf("assets/css/site.css");
const jsV = await hashOf("assets/js/site.js");

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

for (const page of pages) {
  const up = page.depth ? "../".repeat(page.depth) : "";
  const body = render(page.element);
  const canonical = page.path == null ? null : origin + page.path;
  const html = `<!doctype html>
<html lang="en-US" data-theme="light">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  ${page.notFound ? `<base href="${esc(base)}">\n  <meta name="robots" content="noindex">\n  ` : ""}<title>${esc(page.title)}</title>
  <meta name="description" content="${esc(page.description)}">
  ${canonical ? `<link rel="canonical" href="${canonical}">\n  ` : ""}<link rel="icon" href="${up}favicon.ico" sizes="48x48">
  <link rel="icon" type="image/svg+xml" href="${up}favicon.svg">
  <link rel="icon" type="image/png" sizes="32x32" href="${up}assets/img/favicon-32.png">
  <link rel="icon" type="image/png" sizes="16x16" href="${up}assets/img/favicon-16.png">
  <link rel="apple-touch-icon" href="${up}apple-touch-icon.png">
  <link rel="manifest" href="${up}site.webmanifest">
  <meta name="theme-color" content="#f6f5f3">
  <meta property="og:site_name" content="The Flash Networks">
  <meta property="og:title" content="${esc(page.title)}">
  <meta property="og:description" content="${esc(page.description)}">
  <meta property="og:type" content="website">
  <meta property="og:image" content="${origin}assets/img/logo.png">
  <meta name="twitter:card" content="summary">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="${up}assets/css/${cssName}">
  <link rel="stylesheet" href="${up}assets/css/site.css?v=${cssV}">
  <script>document.documentElement.classList.add("js")</script>
  <script src="${up}assets/js/site.js?v=${jsV}" defer></script>
</head>
<body>
${body}
</body>
</html>
`;
  const file = path.join(root, page.file);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, html);
  console.log("wrote", page.file);
}

await mkdir(path.join(root, "assets", "css"), { recursive: true });
await copyFile(path.join(ds, "dist", "static", "flash.css"), path.join(root, "assets", "css", cssName));
console.log(`copied design system ${version} -> assets/css/${cssName}`);
await rm(path.join(root, ".build"), { recursive: true, force: true });
