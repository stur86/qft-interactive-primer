# Authoring guide

All text lives in `content/` as Markdown. Code lives in `src/`. You can write a whole chapter without touching TypeScript, except to register a new applet.

## Files

| File | Purpose |
|---|---|
| `content/chapters/NN-slug.md` | One chapter. Import it in `content/index.ts` (`chapterSources`) **and** `content/site.ts` (`compiled`); `bun test` checks they match. |
| `content/glossary.md` | Glossary entries (`:::define` blocks). |
| `content/home.md`, `content/bibliography.md` | Fixed pages. |
| `content/constants.md` | The constants and conversions popup (sidebar and top bar). |
| `content/index.ts` | The content as raw Markdown, for tests and the build. |
| `content/site.ts` | The content as the browser gets it: compiled at build time by `scripts/md-plugin.ts` (parsing and KaTeX run there, not in the browser). Each chapter is its own chunk, loaded when opened. |
| `content/parse.ts` | Front matter, glossary parser, term lookup, planned chapters. |
| `src/applets/registry.ts` | Applet id → component. |

Run `bun test` after editing: it checks every glossary term, link, applet id and exercise answer (see `content/content.test.ts`).

## Chapter front matter

```yaml
---
number: 3
slug: causality-propagators        # URL: /chapter/causality-propagators
title: Causality and propagators
short: Propagators                 # sidebar label
part: I. Free scalar fields        # groups chapters on the home page
summary: One sentence for the course outline.
---
```

Do not put an `# h1` in the body: the title comes from the front matter. `##` sections are numbered automatically (1, 2, …; `###` gives 2.1, 2.2, …) and appear in the sidebar. Keep math out of `##` headings so their link ids stay simple (`## The invariant measure` → `#the-invariant-measure`).

## Markdown dialect

Standard GitHub Markdown, plus math and directives.

**Math.** `$...$` inline, `$$...$$` display (KaTeX). Shared macros (`src/markdown/katex.ts`): `\Lag` → $\mathcal L$, `\Ham` → $\mathcal H$, `\bp` → $\mathbf p$, `\bk`, `\bx`, `\by`, `\bq`, `\ad` → $\hat a^\dagger$.

**Links.** Internal links are paths: `[Chapter 1](/chapter/classical-fields#two-velocities)`. `bun test` checks that the page and the section exist. Superscripts are dropped from section ids: `### Scattering in φ⁴ theory` is `#scattering-in-φ-theory`.

**Glossary term.** `:term[Fock space]` looks up the entry by name or alias (case-insensitive, simple plurals). Use `:term[shown text]{#entry-id}` to point at an entry explicitly.

**Callouts.**

```markdown
:::key
The central point of the section.
:::

:::key{title="The recipe"}
...
:::

:::aside{title="In code"}
A side note.
:::
```

**Applet.** The body is the "What to look for" list shown next to the applet.

```markdown
:::applet{#lattice-kg title="Klein–Gordon on a lattice"}
- **Crests run through the packet.** ... :preset[Try it]{mode=packet m=1 k0=1.5}
:::
```

**Presets.** `:preset[label]{key=value …}` inside an applet's notes is a button that sets the applet's controls, so the reader lands on the case a bullet describes. Put it at the end of the bullet. Only the keys the applet lists in `params` in `src/applets/registry.ts` are allowed; `bun test` checks this.

**Feynman diagrams.** `::feynman` draws a diagram from a node list and an edge list. Nodes of degree 1 are external points, labelled by their id; the others are vertices (dots), labelled only through `labels`. Each node needs a position, `id:x,y` (units of about 46 px, y up). The text in brackets is the caption.

```markdown
::feynman[The loop on the line: $S = 2$]{nodes="x:-1,0 z:0,0 y:1,0" edges="x-z z-y z-z" labels="z:z"}
```

- `edges`: `a-b` is a line; `a-a` a loop; repeat an edge for parallel lines; `a>b:p` adds an arrow and a momentum label.
- `labels`: `id:text`; `_` hides a label.
- `height` (pixels) sets the drawing size.

Put several diagrams side by side in a `:::diagrams` row (with more colons than any block inside it):

```markdown
:::diagrams
::feynman[First]{...}
::feynman[Second]{...}
:::
```

### Exercises and derivations

Nesting rule of the directive syntax: an outer block needs **more colons** than the blocks inside it. Use 5 for the exercise, 4 for steps, 3 for blocks inside a step. One-line hints and explanations use 2 colons.

```markdown
:::::exercise{#ch0-ladder title="The ladder operators" kind="derivation"}
Optional intro text.

::::step{type="latex" prefix="[\hat a,\hat a^\dagger] =" answer="1"}
The question or instruction.
::hint[Use $[\hat x,\hat p]=i$.]
::explain[Shown after the step is answered or revealed.]
::::

::::step{type="choice"}
Which terms cancel?

- [x] the correct option
- [ ] a wrong option
:::explain
A longer explanation, with display math.
:::
::::

::::solution
Optional full worked solution (collapsible, always available).
::::
:::::
```

- `kind="derivation"` marks a derivation in the text. When the reader turns on *Fill in derivations*, these open already completed. Plain exercises (`kind` omitted) are never filled in automatically.
- Every exercise needs a unique `#id` (progress is stored under it). Prefix with the chapter: `#ch2-measure`.
- Steps unlock one at a time. Every step has **Show me**; every exercise has **Fill in**.

**Step types and attributes**

| `type` | Input | Answer attributes |
|---|---|---|
| `latex` (default) | MathLive equation editor | `answer="…"`; alternatives separated by `\|\|`, or one per line in a ```` ```answer ```` code block |
| `choice` | buttons | GFM task list: `- [x]` correct, `- [ ]` wrong. Add `multiple` if more than one is correct |
| `number` | text box | `answer="1.87"`, `tol="2%"` (relative) or `tol="0.01"` (absolute; `tol="0"` = exact; default 1%), `unit="fm"`. The tolerance is shown to the reader. Do not quote the answer as a format example. |
| `text` | text box | `answer="boson\|bosons"` (case, spaces and accents ignored) |

Optional on any step: `prefix` and `suffix` (LaTeX shown around the input), `display` (LaTeX shown as the answer when revealed, if `answer` is not the nicest form).

**How LaTeX answers are checked.** Both expressions are parsed with the Cortex Compute Engine and evaluated at several random points; equal values everywhere means equivalent. So `\omega n + \omega/2` matches `\omega(n+\tfrac12)`. Consequences for writing questions:

- `\log` is read as the natural logarithm, as in the text (`\ln` is accepted too).
- Symbols commute. Do not ask for an answer whose correctness depends on operator order (`\hat a\hat a^\dagger` vs `\hat a^\dagger\hat a`). Ask for a scalar (a commutator's value), or name the combination (`\hat N`).
- `\hat`, `\mathbf`, `\vec` are ignored; `x^\dagger` becomes a separate symbol `x_{dag}`. `\nabla`, `\partial`, `\Box` are treated as plain symbols.
- If the answer is an equation (`\omega^2 = k^2+m^2`), the reader must type an equivalent equation. If it is an expression, the reader may type either the expression or `anything = expression`.
- `bun test` fails if an answer does not parse or does not accept itself.

## Glossary entries

```markdown
:::define{#fock-space term="Fock space" aliases="Fock state, Fock states" see="/chapter/canonical-quantisation#many-particles-and-fock-space"}
Two or three sentences, Markdown and math allowed. No nested ::: blocks.
:::
```

`see` is the section that teaches the concept; the popup links to it. `bun test` checks that the section exists.

## Adding an applet

1. Create `src/applets/chN/MyApplet.tsx` with a default-exported component and no props.
2. Build it from the kit in `src/applets/kit` so it matches the others:
   - `AppletLayout` (plots left, controls right; stacks on phones), `View` (framed plot with label and `legend`), `ControlGroup`, `Slider`, `Segmented`, `PlayControls`, `Readouts`.
   - Plots: [Mafs](https://mafs.dev) (`Plot` wrapper or `<Mafs>` directly) for curves, points and draggable points; `useCanvas` for heat maps or thousands of points.
   - `useColors()` gives theme colours (light/dark aware) for canvas drawing; Mafs follows the theme by itself.
   - `useAnimationFrame(cb, active)` for animation; `usePlaying()` starts paused if the reader prefers reduced motion.
   - Numerics with [numeric-2](https://stur86.github.io/numeric-2/docs/) (FFT, eigensolvers, ODEs, random numbers). Put the physics in a pure `.ts` module with a unit test, and keep the `.tsx` file for drawing and controls.
3. Register it in `src/applets/registry.ts` with an id, a one-line blurb, and `params`: the keys its presets may set.
4. Accept presets with `usePreset((p) => …)` from the kit. Values arrive as strings; parse numbers with `presetNumber(p, key)` and ignore keys you do not recognise.
5. Use it in Markdown with `:::applet{#id title="…"}`.
6. Choose defaults that already show the effect the notes describe. A space–time map should show its whole window from the start (compute it up front and let Play move a "now" line), with $x$ across and $t$ up. Every heat map gets a colour bar.

**Precomputed data.** Heavy numerics (exact diagonalisation, large Monte Carlo runs) run offline. The generators live in `scripts/data/`, a [uv](https://docs.astral.sh/uv/) project with numpy and scipy. Run one from the repository root, for example `uv run --project scripts/data python scripts/data/six_site_spectrum.py`. Each writes its JSON next to the applet that reads it (here `src/applets/ch2/spectra.json`). Commit the script and the JSON together.

Applets load lazily, so they do not slow down the first page load.
