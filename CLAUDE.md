# QFT: an interactive primer — repository policy

This repo is an interactive quantum field theory book. The **content** (Markdown in `content/`) and the **framework** (TypeScript in `src/`) are kept separate. Read `docs/AUTHORING.md` for the Markdown dialect and `docs/LESSON-PLAN.md` for what each chapter must cover.

## 1. Audience and voice

- **Reader:** knows some physics (Lagrangian mechanics, basic QM), calculus, linear algebra, and programming. Does not know every detail: define every specialised term where it first appears, and mark it with `:term[...]`.
- **Simple and practical.** Short sentences, one idea per sentence, active voice. Prefer a concrete picture (the chain of masses, a plane wave, a code analogy) to an abstract statement.
- **Explain → derive → interpret.** Say why a step is taken, show it, then say what the result means physically and where it is used later. Never replace a derivation with "do it yourself".
- **Code analogies** go in `:::aside{title="In code"}` blocks (numpy/scipy, data structures). Keep them to 1–3 lines.
- **Self-contained.** Never send the reader to another book ("see Zee §…", "read Tong ch. 2"). Outside works appear only on the bibliography page. Cross-references inside the book are links: `[Chapter 1](/chapter/classical-fields#two-velocities)`.
- **Spelling:** British (quantisation, normalisation, behaviour). Name chapters "Chapter N", never "Module" or "Lesson".

## 2. Physics conventions (fixed for the whole book)

| Item | Convention |
|---|---|
| Units | $\hbar = c = 1$; dimensions quoted as powers of energy |
| Metric | $\eta = \operatorname{diag}(+,-,-,-)$, so $p^2 = E^2 - \mathbf p^2 = m^2$ |
| Rapidity | $\zeta$, with $v = \tanh\zeta$, $E = m\cosh\zeta$, $p = m\sinh\zeta$ (never $\eta$, which is the metric) |
| Fourier | $\varphi(\mathbf x) = \int\frac{d^3p}{(2\pi)^3}e^{i\mathbf p\cdot\mathbf x}\tilde\varphi(\mathbf p)$ |
| Mode expansion | $\varphi = \int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E_{\mathbf p}}}\big(a_{\mathbf p}e^{-ip\cdot x} + a^\dagger_{\mathbf p}e^{ip\cdot x}\big)$ |
| Commutators | $[\varphi(\mathbf x),\pi(\mathbf y)] = i\delta^3$; $[a_{\mathbf p},a^\dagger_{\mathbf q}] = (2\pi)^3\delta^3(\mathbf p-\mathbf q)$ |
| States | $\lvert p\rangle = \sqrt{2E_{\mathbf p}}\,a^\dagger_{\mathbf p}\lvert0\rangle$, $\langle p\vert q\rangle = 2E(2\pi)^3\delta^3$ |
| Complex field | $\psi$ has $b$ (particle) and $c$ (antiparticle); $j^\mu = i(\psi^*\partial^\mu\psi - \psi\partial^\mu\psi^*)$, positive for positive frequency |
| Propagators | $D(x-y) = \langle0\vert\varphi(x)\varphi(y)\vert0\rangle$; $D_F = \int\frac{d^4p}{(2\pi)^4}\frac{i\,e^{-ip\cdot x}}{p^2-m^2+i\epsilon}$, $(\Box+m^2)D_F = -i\delta^4$; $D_R = \theta(x^0)\langle[\varphi(x),\varphi(0)]\rangle$ |
| Wick rotation | $p^0 = ip^4_E$, $t = -i\tau$, so $p^2 = -p_E^2$ and $\int\frac{d^4p}{(2\pi)^4}\frac{i}{p^2-m^2+i\epsilon} \to \int\frac{d^4p_E}{(2\pi)^4}\frac{1}{p_E^2+m^2}$ |
| Interactions | $\mathcal L \supset -\frac{\lambda}{4!}\varphi^4$, $-\frac{g}{3!}\varphi^3$; source coupling $\mathcal L \supset J\varphi$ |
| S-matrix (Ch. 5+) | $S = 1 + iT$, $\langle f\vert iT\vert i\rangle = (2\pi)^4\delta^4(P_i-P_f)\,i\mathcal M$; $s = (p_1+p_2)^2$, $t = (p_1-p_3)^2$, $u = (p_1-p_4)^2$ for $p_1p_2\to p_3p_4$ |
| Path integral (Ch. 6+) | $Z[J] = \int\mathcal D\varphi\,e^{iS + i\int J\varphi}$, $Z_E[J] = \int\mathcal D\varphi\,e^{-S_E + \int J\varphi}$ with $t = -i\tau$; free: $Z[J] = Z[0]e^{-\frac12\int JD_FJ}$, $Z_E[J] = Z_E[0]e^{\frac12\int JD_EJ}$, $\tilde D_E = 1/(p_E^2+m^2)$; $W = \log Z$ |
| Renormalisation (Ch. 7+) | $\log$ is the natural logarithm; Euclidean bubble $B(P) = \int\frac{d^4k}{(2\pi)^4}\frac{1}{(k^2+m^2)((P-k)^2+m^2)}$, so $\mathcal M = -\lambda + \frac{\lambda^2}{2}(B(s)+B(t)+B(u))$; bare $\lambda_0$, $m_0$; $\lambda(\mu) \equiv -\mathcal M$ at $s=t=u=-\mu^2$; $\beta(g) = \mu\,dg/d\mu$; dimensional regularisation in $d = 4-\varepsilon$ |
| Symmetry breaking (Ch. 8+) | $V = -\mu^2\lvert\psi\rvert^2 + \lambda\lvert\psi\rvert^4$, $\psi = \frac{1}{\sqrt2}(v+h)e^{i\chi/v}$, $v = \mu/\sqrt\lambda$, $m_h^2 = 2\mu^2$; $D_\mu = \partial_\mu + ieA_\mu$ with $\psi\to e^{i\alpha}\psi$, $A_\mu\to A_\mu - \frac1e\partial_\mu\alpha$; $m_A = ev$ |
| Fermions (Ch. 9+) | Weyl basis for $\gamma^\mu$, $\{\gamma^\mu,\gamma^\nu\} = 2\eta^{\mu\nu}$, $\bar\psi = \psi^\dagger\gamma^0$ |

If a chapter needs a new convention, add it to this table in the same change.

## 3. Chapter structure

Every chapter follows the same shape (see `docs/LESSON-PLAN.md` for the content of each):

1. Front matter (number, slug, title, short, part, summary). No `#` heading in the body.
2. A short opening: where the previous chapter left off, and a bullet list of what this chapter builds.
3. Numbered `##` sections (automatic numbering). No math in `##` headings.
4. Inside sections: text, `:::key` callouts for the central points (about one per section), derivations as `kind="derivation"` exercises, applets next to the text they illustrate.
5. `## Check your understanding`: 4–8 exercises, mixing mechanical (equation, number) and conceptual (choice, word) ones.
6. `## Summary`: a dictionary table where useful, "three ideas to carry forward", and a **Next** paragraph linking the following chapter.

## 4. Interactivity rules

- **Derivations.** Each important derivation is a `kind="derivation"` exercise of 2–5 steps. The prompts plus revealed answers must read as a complete derivation, because readers with *Fill in derivations* on see only that. Put commentary in `explain`.
- **Everything is skippable.** Never hide content needed later behind a step that cannot be revealed. The milestone result of a chapter must also appear in plain text or in an `explain`.
- **Checkable answers.** The LaTeX checker treats symbols as commuting numbers. Ask for scalars, values of commutators, or results in named combinations ($\hat N$, $E_1+E_2$); never for answers whose correctness depends on operator order. Use `choice` steps for structural questions ("which terms cancel?"). Give `display=` when a prefix/suffix makes the answer ambiguous.
- **Applets** only where playing with something teaches more than a figure would. Each has a "What to look for" list (3–6 bullets) of things to try and what they mean. Prefer exact solutions (mode sums, closed forms) to time-stepping. Heavy numerics (exact diagonalisation, Monte Carlo with many samples) are precomputed offline by Python scripts in `scripts/data/` (a uv project: `uv run --project scripts/data python scripts/data/<script>.py`); each writes its JSON next to the applet, and the script and JSON are committed together.
- **Presets.** End a notes bullet with `:preset[Try it]{key=value …}` when it describes a specific setting, so the reader can jump there. Keys must be in the applet's `params` in the registry.
- **Defaults show the effect.** An applet opens in a state that already shows something worth seeing. Space–time maps use $x$ across and $t$ up, show the whole window, and every heat map has a colour bar.
- **Glossary.** Every new term gets a `:::define` entry (2–3 sentences, with a `see` link to the section that teaches it) in the same change that introduces the term.

## 5. Code rules

- **Libraries first.** Before writing a component, check whether daisyUI, Mafs, Floating UI, KaTeX/MathLive, or another established library already does it. Add a dependency rather than reimplement one, but keep the stack small: discuss before adding a second library for something already covered (another UI kit, another plotting library).
- **Numerics:** use [numeric-2](https://stur86.github.io/numeric-2/) (`linalg.fft/ifft`, `eigh`, `eighTridiagonal`, `solve`, `sparse`, `ode.dopri`, `defaultRng`, `interpolate.spline`) for linear algebra, FFTs, ODEs and random numbers in applets. Keep numerical kernels in pure `.ts` modules next to the applet, with a unit test against an analytic result (see `ch1/kg.test.ts`, `ch0/chainModel.test.ts`). Do not give two files names that differ only by case (the working tree may be on a case-insensitive file system).
- **Bun only** (see the Bun section below). TypeScript strict; no `any` in new public APIs.
- **Where things go:** Markdown extensions in `src/markdown/directives.ts` + a component in `src/components/`; applets in `src/applets/chN/`, built only from `src/applets/kit`; answer checking in `src/exercises/`. Applets are lazy-loaded through `src/applets/registry.ts`. Markdown is compiled at build time (`scripts/md-plugin.ts` → `src/markdown/compile.ts`, formulas pre-rendered by KaTeX); the browser only turns trees into React elements, so keep parsing, KaTeX and other build-time work out of `src/components` and `content/site.ts`.
- **Theme.** Colours come from daisyUI theme variables (`useColors()` for canvas, CSS variables for Mafs). Never hard-code colours in components. Check new UI in light and dark.
- **Accessibility.** Keyboard-usable controls, `aria-label` on icon buttons, animations start paused when `prefers-reduced-motion` is set (`usePlaying()`), readable at 390 px width.
- **Overlays.** Popups opened from inside an applet overlay must render inside its `<dialog>` (top layer), as `Term.tsx` does.

## 6. Quality gates

Before considering any change done:

1. `bun check` — no type errors.
2. `bun test` — unit tests and content lint (glossary terms, `see` links, internal links, applet ids, exercise ids, every answer parses and accepts itself).
3. For framework, applet or layout changes: `bun dev`, then `bun run e2e http://localhost:3000`, and look at screenshots (`SHOTS=/tmp/shots`) in light, dark, and at phone width.
4. For a new chapter: read it once with *Fill in derivations* on, and once working through every step.

## 7. Git

- `main` is the main branch; work on a branch per chapter or feature and merge when the gates pass.
- One logical change per commit (e.g. "Chapter 3: text and exercises", "Applet: contour visualiser").
- Never commit `dist/`, `node_modules/` or `old_project/` (the original drafts, kept locally for reference).
- Every push to `main` is published to GitHub Pages (`.github/workflows/pages.yml`, after `bun check` and `bun test`). Only merge to `main` what is ready for readers.

### Versions

The version lives in `package.json` (`MAJOR.MINOR.PATCH`) and is shown in the header bar. `bun test` checks rules 1, 2 and 6.

1. **0.x until the book is complete.** While any chapter is still planned, MAJOR is 0.
2. **MINOR counts finished chapters.** Merging a new chapter to `main` sets MINOR to the number of chapters written (Chapters 0–3 → `0.4.0`) and resets PATCH to 0.
3. **PATCH for everything else readers can see:** corrections, rewrites, new or improved applets, framework and layout changes. Bump it once per merge to `main`. Changes readers cannot see (tests, CI, author docs) do not need a bump.
4. **1.0.0 when the book is complete:** all 13 chapters (0–12) written and the review pass after Part IV done. After that: MINOR for new material or features, PATCH for fixes, MAJOR only for changes that break links or saved progress.
5. Bump the version in the same merge as the change, then tag the merge commit: `git tag v0.4.0 && git push origin v0.4.0`.
6. **Changelog.** Every version bump adds an entry at the top of `content/changelog.md` (`## X.Y.Z — YYYY-MM-DD`, then bullets written for readers, not developers). It opens from the version badge in the header. `bun test` checks that the newest entry is the current version.

## Bun


Default to using Bun instead of Node.js.

- Use `bun <file>` instead of `node <file>` or `ts-node <file>`
- Use `bun test` instead of `jest` or `vitest`
- Use `bun check` instead of `tsc --noEmit`
- Use `bun build <file.html|file.ts|file.css>` instead of `webpack` or `esbuild`
- Use `bun install` instead of `npm install` or `yarn install` or `pnpm install`
- Use `bun run <script>` instead of `npm run <script>` or `yarn run <script>` or `pnpm run <script>`
- Use `bunx <package> <command>` instead of `npx <package> <command>`
- Bun automatically loads .env, so don't use dotenv.

### APIs

- `Bun.serve()` supports WebSockets, HTTPS, and routes. Don't use `express`.
- `bun:sqlite` for SQLite. Don't use `better-sqlite3`.
- `Bun.redis` for Redis. Don't use `ioredis`.
- `Bun.sql` for Postgres. Don't use `pg` or `postgres.js`.
- `WebSocket` is built-in. Don't use `ws`.
- Prefer `Bun.file` over `node:fs`'s readFile/writeFile
- Bun.$`ls` instead of execa.

### Testing

Use `bun test` to run tests.

```ts#index.test.ts
import { test, expect } from "bun:test";

test("hello world", () => {
  expect(1).toBe(1);
});
```

### Type checking

Use `bun check` to type check the project. It reads `tsconfig.json` and reports the same errors as `tsc`.

- `bun check src/index.ts` checks one file and what it imports
- `bun --check src/index.ts`, `bun test --check` and `bun build --check` type check first, and do nothing else if there is an error

### Frontend

Use HTML imports with `Bun.serve()`. Don't use `vite`. HTML imports fully support React, CSS, Tailwind.

Server:

```ts#index.ts
import index from "./index.html"

Bun.serve({
  routes: {
    "/": index,
    "/api/users/:id": {
      GET: (req) => {
        return new Response(JSON.stringify({ id: req.params.id }));
      },
    },
  },
  // optional websocket support
  websocket: {
    open: (ws) => {
      ws.send("Hello, world!");
    },
    message: (ws, message) => {
      ws.send(message);
    },
    close: (ws) => {
      // handle close
    }
  },
  development: {
    hmr: true,
    console: true,
  }
})
```

HTML files can import .tsx, .jsx or .js files directly and Bun's bundler will transpile & bundle automatically. `<link>` tags can point to stylesheets and Bun's CSS bundler will bundle.

```html#index.html
<html>
  <body>
    <h1>Hello, world!</h1>
    <script type="module" src="./frontend.tsx"></script>
  </body>
</html>
```

With the following `frontend.tsx`:

```tsx#frontend.tsx
import React from "react";
import { createRoot } from "react-dom/client";

// import .css files directly and it works
import './index.css';

const root = createRoot(document.body);

export default function Frontend() {
  return <h1>Hello, world!</h1>;
}

root.render(<Frontend />);
```

Then, run index.ts

```sh
bun --hot ./index.ts
```

For more information, read the Bun API docs in `node_modules/bun-types/docs/**.mdx`.
