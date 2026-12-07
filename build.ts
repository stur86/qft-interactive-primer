/**
 * Static production build into dist/.
 * The output is a single-page app. Every known route also gets its own copy of
 * index.html (chapter/<slug>/index.html, …), and 404.html catches the rest, so it
 * works on static hosts such as GitHub Pages.
 */
import tailwind from "bun-plugin-tailwind";
import mdText from "./scripts/md-text-plugin";
import { rm, copyFile, mkdir, readdir } from "node:fs/promises";
import type { BunPlugin } from "bun";
import path from "node:path";
import { chapters } from "./content";

const outdir = path.join(process.cwd(), "dist");
await rm(outdir, { recursive: true, force: true });

// Bun's CSS bundler would inline every font (all formats, all subsets) as a
// data URL, giving a ~3 MB stylesheet. Instead, keep fonts as static files in
// dist/fonts; the browser then downloads only the ones a page uses.
const fontDirs = [
  "node_modules/katex/dist/fonts",
  "node_modules/@fontsource-variable/source-serif-4/files",
  "node_modules/@fontsource/ibm-plex-sans/files",
  "node_modules/@fontsource/ibm-plex-mono/files",
];
const externalFonts: BunPlugin = {
  name: "external-fonts",
  setup(b) {
    b.onResolve({ filter: /\.(woff2?|ttf)$/ }, (args) => ({ path: `./fonts/${path.basename(args.path)}`, external: true }));
  },
};

const result = await Bun.build({
  entrypoints: ["src/index.html"],
  outdir,
  plugins: [mdText, externalFonts, tailwind],
  minify: true,
  // Absolute asset URLs, so deep links like /chapter/x load correctly.
  // Set BASE_PATH (e.g. "/qft/") when hosting under a sub-path.
  publicPath: process.env.BASE_PATH ?? "/",
  splitting: true, // applets and MathLive/compute-engine load on demand
  target: "browser",
  sourcemap: "linked",
  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
  },
});

if (!result.success) {
  for (const log of result.logs) console.error(log);
  process.exit(1);
}

// Tell the router where the site lives (see src/app/base.ts).
const indexPath = path.join(outdir, "index.html");
const basePath = process.env.BASE_PATH ?? "/";
const html = await Bun.file(indexPath).text();
if (!html.includes('<meta charset="UTF-8" />')) throw new Error("build.ts: cannot find <meta charset> in index.html");
await Bun.write(indexPath, html.replace('<meta charset="UTF-8" />', `<meta charset="UTF-8" />\n    <meta name="base-path" content="${basePath}" />`));
await copyFile(indexPath, path.join(outdir, "404.html"));
// A real page for every route, so static hosts answer deep links with 200
// rather than with the 404.html fallback (which renders, but reports 404).
for (const route of [...chapters.map((c) => `chapter/${c.slug}`), "glossary", "bibliography"]) {
  await mkdir(path.join(outdir, route), { recursive: true });
  await copyFile(indexPath, path.join(outdir, route, "index.html"));
}
// GitHub Pages: serve files as they are (no Jekyll processing).
await Bun.write(path.join(outdir, ".nojekyll"), "");
await mkdir(path.join(outdir, "fonts"), { recursive: true });
for (const dir of fontDirs) {
  for (const f of await readdir(dir)) if (/\.(woff2?|ttf)$/.test(f)) await copyFile(path.join(dir, f), path.join(outdir, "fonts", f));
}

let total = 0;
for (const output of result.outputs) {
  total += output.size;
  if (output.size > 50 * 1024) console.log(` ${path.relative(process.cwd(), output.path)}  ${(output.size / 1024).toFixed(1)} KB`);
}
console.log(`${result.outputs.length} files, ${(total / 1024 / 1024).toFixed(1)} MB total (files under 50 KB not listed)`);
