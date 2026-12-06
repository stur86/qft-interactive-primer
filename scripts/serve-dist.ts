/** Serve the static build in dist/ with SPA fallback: `bun scripts/serve-dist.ts`. */
import path from "node:path";

const root = path.resolve(import.meta.dir, "../dist");
const server = Bun.serve({
  port: Number(process.env.PORT ?? 4173),
  async fetch(req) {
    const url = new URL(req.url);
    const file = Bun.file(path.join(root, path.normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[/\\])+/, "")));
    if (url.pathname !== "/" && (await file.exists())) return new Response(file);
    return new Response(Bun.file(path.join(root, "index.html")), { headers: { "content-type": "text/html" } });
  },
});
console.log(`Serving dist/ at ${server.url}`);
