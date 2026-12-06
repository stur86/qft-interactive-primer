/**
 * Load .md files as raw text strings.
 * Bun's dev server otherwise uses its built-in Markdown→HTML loader on hot
 * reload (ignoring `with { type: "text" }`), which drops the front matter.
 * Used by bunfig.toml ([serve.static]) and build.ts.
 */
import type { BunPlugin } from "bun";

const mdText: BunPlugin = {
  name: "md-as-text",
  setup(build) {
    build.onLoad({ filter: /\.md$/ }, async (args) => ({
      contents: await Bun.file(args.path).text(),
      loader: "text",
    }));
  },
};

export default mdText;
