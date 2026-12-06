# QFT: an interactive primer

An interactive introduction to quantum field theory for readers with some physics, calculus and programming. Chapters are Markdown with interactive derivations, exercises, full-screen simulations and glossary popups.

## Run

```bash
bun install
bun dev            # development server with hot reload (PORT=… to change the port)
bun test           # unit tests + content lint (terms, links, applets, exercise answers)
bun run build      # static site in dist/ (BASE_PATH=/sub/ when hosted under a sub-path)
bun run preview    # serve dist/ locally
bun run e2e http://localhost:3000   # headless-browser check against a running server
```

`dist/` is a single-page app: host it anywhere that falls back to `index.html` for unknown paths (`404.html` is a copy for GitHub Pages).

## Layout

```
content/            the book: chapters, glossary, home, bibliography (Markdown)
src/markdown/       Markdown pipeline: directives → React components, KaTeX settings
src/components/     exercises, glossary popup, applet card + overlay, callouts
src/exercises/      answer checking (LaTeX equivalence, numbers, words)
src/applets/        simulations (kit/ = shared controls, hooks, plots)
src/app/            layout, routing, pages, persistent state, theme
scripts/            md loader plugin, e2e and screenshot scripts, dist server
docs/AUTHORING.md   how to write chapters, exercises, glossary entries and applets
docs/LESSON-PLAN.md what each chapter covers (sections, derivations, applets, exercises)
CLAUDE.md           repository policy: voice, physics conventions, chapter structure, quality gates
```

## Libraries

React 19, Tailwind 4 + daisyUI 5 (themes, components) + Typography, react-markdown with remark-directive / remark-math / rehype-katex, KaTeX, MathLive (equation input), Cortex Compute Engine (equivalence checking), Mafs (plots), numeric-2 (FFT, eigensolvers, numerics), Floating UI (popups), zustand (saved progress), wouter (routing), lucide (icons), Fontsource (self-hosted fonts).
