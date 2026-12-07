/**
 * Bundler plugin: compiles the book's Markdown at build time (and in the dev
 * server), so the browser gets ready-made trees instead of Markdown to parse.
 * Used by bunfig.toml ([serve.static]) and build.ts. Tests and build.ts itself
 * read the raw text through `content/index.ts` instead.
 *
 *  - `chapters/*.md` → { meta, exercises, load }. `load()` imports the
 *    chapter's tree, a separate chunk, from `<file>.md?tree=<hash>`. The hash
 *    changes with the file, so the dev server never serves a stale tree.
 *  - `glossary.md`   → the entries, each with its tree.
 *  - any other .md   → its tree.
 * Trees are shipped as JSON strings: JSON.parse is faster than JS object literals.
 */
import type { BunPlugin } from "bun";
import path from "node:path";
import { compileMarkdown, exercisesOf } from "../src/markdown/compile";
import { splitFrontMatter, parseGlossary } from "../content/parse";

const TREE = /\.md\?tree=\w+$/;
const PAGE_PREFIX: Record<string, string> = { home: "home", bibliography: "bib", constants: "constants", changelog: "changelog" };

const json = (value: unknown) => `JSON.parse(${JSON.stringify(JSON.stringify(value))})`;
// In the dev server, an edited .md reloads the page: its trees are cached in
// module state and React state, which hot-swapping the module would not reset.
const RELOAD = `\nif (import.meta.hot) import.meta.hot.accept(() => location.reload());`;
const js = (contents: string) => ({ contents: contents + RELOAD, loader: "js" as const });

const mdPlugin: BunPlugin = {
  name: "book-markdown",
  setup(build) {
    build.onResolve({ filter: TREE }, (args) => ({ path: path.resolve(args.resolveDir, args.path) }));

    build.onLoad({ filter: TREE }, async (args) => {
      const file = args.path.replace(/\?tree=\w+$/, "");
      const { meta, body } = splitFrontMatter(await Bun.file(file).text());
      return js(`export default ${json(compileMarkdown(body, { idPrefix: String(meta.slug), slugs: true }))};`);
    });

    build.onLoad({ filter: /\.md$/ }, async (args) => {
      const raw = await Bun.file(args.path).text();
      const name = path.basename(args.path, ".md");
      if (path.basename(path.dirname(args.path)) === "chapters") {
        const { meta, body } = splitFrontMatter(raw);
        const exercises = exercisesOf(compileMarkdown(body, { idPrefix: String(meta.slug), slugs: true }));
        const hash = Bun.hash(raw).toString(36);
        return js(
          `export default { meta: ${json(meta)}, exercises: ${json(exercises)}, ` +
            `load: () => import(${JSON.stringify(`./${path.basename(args.path)}?tree=${hash}`)}).then((m) => m.default) };`,
        );
      }
      if (name === "glossary") {
        const entries = parseGlossary(raw).map((e) => ({ ...e, tree: compileMarkdown(e.body, { idPrefix: `gl-${e.id}` }) }));
        return js(`export default ${json(entries)};`);
      }
      return js(`export default ${json(compileMarkdown(raw, { idPrefix: PAGE_PREFIX[name] ?? name }))};`);
    });
  },
};

export default mdPlugin;
