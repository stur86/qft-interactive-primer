/**
 * Serve the static build in dist/ with SPA fallback: `bun scripts/serve-dist.ts`.
 * If the build used BASE_PATH (e.g. /qft-interactive-primer/), pass the same
 * BASE_PATH here and open the site under that path, as on GitHub Pages.
 */
import path from "node:path";

const root = path.resolve(import.meta.dir, "../dist");
const base = (process.env.BASE_PATH ?? "/").replace(/\/+$/, "");
const server = Bun.serve({
  port: Number(process.env.PORT ?? 4173),
  async fetch(req) {
    const url = new URL(req.url);
    if (base && !url.pathname.startsWith(base)) return Response.redirect(base + "/", 302);
    const rel = url.pathname.slice(base.length) || "/";
    const file = Bun.file(path.join(root, path.normalize(decodeURIComponent(rel)).replace(/^(\.\.[/\\])+/, "")));
    if (rel !== "/" && (await file.exists())) return new Response(file);
    return new Response(Bun.file(path.join(root, "index.html")), { headers: { "content-type": "text/html" } });
  },
});
console.log(`Serving dist/ at ${new URL(base + "/", server.url)}`);
