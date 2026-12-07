/**
 * Where the site is hosted, without a trailing slash: "" at a domain root,
 * "/qft-interactive-primer" on GitHub Pages. build.ts writes it into
 * <meta name="base-path"> from BASE_PATH; the dev server has no tag and uses the root.
 */
export const basePath = (document.querySelector<HTMLMetaElement>('meta[name="base-path"]')?.content ?? "/").replace(/\/+$/, "");
