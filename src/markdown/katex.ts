/** Shared KaTeX settings, so Markdown math and exercise answers look the same. */
import katex from "katex";

export const katexMacros: Record<string, string> = {
  "\\bp": "\\mathbf p",
  "\\bk": "\\mathbf k",
  "\\bx": "\\mathbf x",
  "\\by": "\\mathbf y",
  "\\bq": "\\mathbf q",
  "\\Lag": "\\mathcal L",
  "\\Ham": "\\mathcal H",
  "\\ad": "\\hat a^\\dagger",
  "\\dd": "\\mathrm{d}",
};

export const katexOptions = {
  macros: katexMacros,
  throwOnError: false,
  strict: false as const,
  trust: false,
};

export function renderTex(tex: string, displayMode = false): string {
  return katex.renderToString(tex, { ...katexOptions, macros: { ...katexMacros }, displayMode });
}
