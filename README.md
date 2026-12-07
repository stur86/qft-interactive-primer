# QFT: an interactive primer

[![Deploy to GitHub Pages](https://github.com/stur86/qft-interactive-primer/actions/workflows/pages.yml/badge.svg)](https://github.com/stur86/qft-interactive-primer/actions/workflows/pages.yml)

**Read it at <https://stur86.github.io/qft-interactive-primer/>**

An interactive introduction to quantum field theory for readers who know some physics (Lagrangian mechanics, basic quantum mechanics), calculus, linear algebra and programming. It starts from a chain of masses on springs and builds up to particles, Feynman diagrams and QED. Every chapter mixes:

- **derivations you fill in** step by step (typed equations are checked for equivalence, or press *Show me*), which can also be read as plain text;
- **exercises** with equations, numbers, words or multiple choice;
- **simulations** that open full screen, with notes on what to look for;
- **glossary popups** for every new term.

Progress is saved in your browser. Nothing is sent anywhere.

## Status

The book is being written. Chapters 0–3 (Part I, free scalar fields) are finished; [`docs/LESSON-PLAN.md`](docs/LESSON-PLAN.md) lists all 13 chapters and what each will cover.

The version number in the header bar tracks progress: it stays at **0.x** until every chapter is written, and the minor number counts finished chapters (0.4 = Chapters 0–3). 1.0 is the complete book. The full rules are in [`CLAUDE.md`](CLAUDE.md) §7.

## Run

```bash
bun install
bun dev            # development server with hot reload (PORT=… to change the port)
bun test           # unit tests + content lint (terms, links, applets, exercise answers)
bun run build      # static site in dist/ (BASE_PATH=/sub/ when hosted under a sub-path)
bun run preview    # serve dist/ locally (with the same BASE_PATH, if the build used one)
bun run e2e http://localhost:3000   # headless-browser check against a running server
```

`dist/` is a single-page app: host it anywhere that falls back to `index.html` for unknown paths (`404.html` is a copy for GitHub Pages).

## Deployment

Every push to `main` runs [`.github/workflows/pages.yml`](.github/workflows/pages.yml): type check, unit tests and content lint, then `BASE_PATH=/qft-interactive-primer/ bun run build`, and the result is published to GitHub Pages. To check a Pages build locally:

```bash
BASE_PATH=/qft-interactive-primer/ bun run build
BASE_PATH=/qft-interactive-primer/ bun run preview   # then open http://localhost:4173/qft-interactive-primer/
```

## Contributing

Corrections and suggestions are welcome as issues or pull requests. Before writing content, read [`docs/AUTHORING.md`](docs/AUTHORING.md) (the Markdown dialect) and [`CLAUDE.md`](CLAUDE.md) (voice, physics conventions, chapter structure and quality gates).

## Layout

```
content/            the book: chapters, glossary, home, bibliography (Markdown)
src/markdown/       Markdown pipeline: directives → React components, KaTeX settings
src/components/     exercises, glossary popup, applet card + overlay, callouts
src/exercises/      answer checking (LaTeX equivalence, numbers, words)
src/applets/        simulations (kit/ = shared controls, hooks, plots)
src/app/            layout, routing, pages, persistent state, theme
scripts/            md loader plugin, e2e and screenshot scripts, dist server
.github/workflows/  GitHub Pages deployment
docs/AUTHORING.md   how to write chapters, exercises, glossary entries and applets
docs/LESSON-PLAN.md what each chapter covers (sections, derivations, applets, exercises)
CLAUDE.md           repository policy: voice, physics conventions, chapter structure, quality gates
```

## Libraries

React 19, Tailwind 4 + daisyUI 5 (themes, components) + Typography, react-markdown with remark-directive / remark-math / rehype-katex, KaTeX, MathLive (equation input), Cortex Compute Engine (equivalence checking), Mafs (plots), numeric-2 (FFT, eigensolvers, numerics), Floating UI (popups), zustand (saved progress), wouter (routing), lucide (icons), Fontsource (self-hosted fonts).
