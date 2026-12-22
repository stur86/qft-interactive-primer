## 0.9.0 — 2026-12-22

- New chapter: **Chapter 8, Symmetries and their breaking**. Why a vacuum can be less symmetric than the laws of physics, the massless Goldstone bosons that follow, the pion, gauge symmetry, and the Higgs mechanism.
- Three new applets. **A field chooses a direction**: watch a lattice of arrows line up, and see why a large system keeps its choice. **Stretch and twist**: pull on a line of arrows and see a massive and a massless wave separate. **Turn one arrow**: change the description of a gauge theory without changing anything measurable.

## 0.8.3 — 2026-12-22

- New applet in Chapter 2, **What does a quantum field look like?** Measure a whole field at one instant, again and again, in the vacuum, with one particle, or in a classical-looking wave. One particle turns out not to be a bump in the average field. It comes with a new section, *What a measurement of the field shows*.
- New applet in Chapter 4, **What an interaction does to quanta.** Watch two quanta scatter in a field small enough to solve exactly, and see where the Dyson series follows the exact answer and where it fails. It comes with a new section, *Watching quanta scatter*.
- New applet in Chapter 5, **What can you learn by throwing things?** Fire a beam at a target, measure its cross section by counting, and work out the mass of a hidden exchanged particle from where the hits land. It comes with a new section, *Scattering as a microscope*, on momentum transfer and resolution.
- New applet in Chapter 6, **Every path has an arrow.** Add up the phases of all the paths of a particle, make $\hbar$ smaller, and block some paths with a wall: sometimes that makes the detector brighter. Move the detector to see how the sum depends on the destination, bracket some of the paths to see what they contribute, and find the de Broglie wave. It comes with a new section, *Adding up the arrows*.
- A link from Chapter 4 to the cross section in Chapter 5 now goes to the right place.

## 0.8.2 — 2026-12-08

- Chapter 0 now explains why the normal-mode coordinates make the chain's Lagrangian diagonal: they are a fixed change of basis, and the kinetic and potential terms separate for two different reasons.
- Chapter 1 now says clearly that only the discrete mattress has a preferred rest frame, and how short wavelengths reveal it.

## 0.8.1 — 2026-12-08

- Chapter 0 has a new step-by-step derivation: the coherent state found from its eigenvalue equation $\hat a|\alpha\rangle = \alpha|\alpha\rangle$, including where its Poisson distribution of quanta comes from.

## 0.8.0 — 2026-12-08

- **Chapter 7: Loops and renormalisation.** The one-loop correction to scattering in $\varphi^4$ theory, computed with Feynman parameters; power counting and which diagrams diverge; regularisation with a cutoff and in $4 - \varepsilon$ dimensions; renormalised couplings, counterterms and mass renormalisation; the running coupling and its beta function, $\beta = 3\lambda^2/16\pi^2$; Wilson's renormalisation group; and effective field theories.
- Three new applets: **The bubble integral with a cutoff**, which shows the logarithmic divergence and the finite difference between two momenta; **Running couplings**, comparing $\varphi^4$, QED and QCD; and **Block-spin renormalisation**, which coarse-grains the live lattice field of Chapter 6 and shows the flow towards or away from the critical point.
- Chapters 1–6 now link forward to the sections of Chapter 7 they mention, including the derivation of the resonance width promised in Chapter 5.
- Twenty-one new glossary entries, from *Feynman parameter* to *effective field theory*; *mass renormalisation* now points to Chapter 7.

## 0.7.0 — 2026-12-08

- **Chapter 6: Path integrals.** Quantum mechanics and quantum fields as sums over histories: time slicing, the classical limit by stationary phase, Euclidean time and the link to statistical mechanics, the ground state and energy gaps from Euclidean correlators, the generating functional $Z[J]$, and the Feynman rules of Chapter 4 rederived from Gaussian integrals.
- Two new applets that run live Monte Carlo simulations: **Monte Carlo paths in Euclidean time**, which samples paths of a particle in a harmonic or double-well potential and reads off its wavefunction and energy gap, and **φ⁴ theory on a two-dimensional lattice**, which shows a quantum field ordering through a phase transition.
- Chapters 1, 3, 4 and 5 now link forward to the sections of Chapter 6 they mention.
- Twelve new glossary entries, from *path integral* to *critical point*.

## 0.6.1 — 2026-12-07

- Chapter 0 and the glossary write the Compton wavelength as $\hbar/(mc) = \hbar c/(mc^2)$, so it is clear which constants divide and how the number in fm comes out.
- The constants and changelog pop-ups now fit on a phone screen.
- Number answers on phones open the full keyboard, so scientific notation such as `6.6e-22` can be typed.
- Rapidity is now written $\zeta$ instead of $\eta$, which is the metric. The boost in the Chapter 2 invariant-measure applet is $\Delta\zeta$ instead of $\beta$, which usually means a velocity.
- Chapter 0, ladder-operator derivation: the second step now says to substitute into $\hat H$, instead of "square and add", which left out the factors $1/2m$ and $m\omega^2/2$.

## 0.6.0 — 2026-12-07

- **Chapter 5: Scattering.** From the S-matrix and the LSZ formula to the first numbers an experiment can check: a decay rate, and the tree-level cross section of $\varphi^4$ theory. It also covers the Mandelstam variables, phase space, the Dalitz plot, resonances and a first look at loops.
- Two new applets: **Mandelstam variables**, with the physical region and the angular dependence of the amplitude, and **three-body phase space by Monte Carlo**, with a Dalitz plot, a running error bar and an invariant-mass histogram.
- Chapters 2 and 4 now link forward to the sections of Chapter 5 they mention.
- Feynman diagrams are no longer cut off at the edges: curved lines, loops and labels all fit inside the figure.

## 0.5.0 — 2026-12-07

- **Chapter 4: Perturbation theory and Feynman diagrams**, the first chapter of Part II. It covers interacting fields, a zero-dimensional "baby" field theory, the interaction picture and the Dyson series, Wick's theorem, Feynman diagrams and their symmetry factors, vacuum bubbles, and the Feynman rules in momentum space.
- Two new applets: **the baby integral**, an exact integral against its perturbation series, and the **Wick counter**, which lists every contraction of a few fields as Feynman diagrams.
- The sidebar groups chapters by part, and the site has an icon.
- **Faster pages.** Formulas and text are now prepared when the site is built, not in your browser. The chapter you open loads first, and the rest download in the background, so moving between chapters is about three times faster.
- The baby integral's coupling slider is logarithmic, so small couplings are easy to reach.
- Long labels on applet buttons (such as "Anti-Feynman" in the contour applet) wrap inside the button instead of spilling out.

## 0.4.2 — 2026-12-07

- **Six-site spectrum:** clicking a level no longer draws a large ring over the plot. Levels at the same or nearly the same energy now share their bar side by side, so none is hidden. The two-particle circles are gone: the colours already show which levels hold two particles.

## 0.4.1 — 2026-12-07

- **"Try it" buttons** in every applet's *What to look for* list set the controls to the case the bullet describes.
- **Two observers, two meanings of now** (Chapter 0) replaces the boost diagram: observers A and B, a line of simultaneity that sweeps forward in each one's own time, and a strip showing the world at that instant.
- **Six-site spectrum** (Chapter 2): levels are coloured by how many free particles they contain, and tapping one shows its spectral weight. With interactions on, the particle turns out to be a cloud of free-field quanta, yet the field still creates it with weight $Z\approx1$.
- **Space–time maps** (coupled masses, Klein–Gordon on a lattice) show the whole time window from the start, with $x$ across and $t$ up, and a "now" line you can drag. Every heat map has a colour bar.
- *Why $d^3p/2E$* opens with a boost already applied.

## 0.4.0 — 2026-12-07

First public version: Part I, Chapters 0–3.

- Chapter 0: Units, spacetime and the harmonic oscillator
- Chapter 1: Classical field theory
- Chapter 2: Canonical quantisation
- Chapter 3: Causality and propagators
