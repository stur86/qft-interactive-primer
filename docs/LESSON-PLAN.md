# Lesson plan

The plan for the whole book, written for this framework: each chapter lists its **sections**, its **interactive derivations** (fill-in or reveal), its **applets**, its **end-of-chapter exercises**, and the **glossary terms** it must define. The repository policy (`CLAUDE.md`) fixes the style, the conventions and the chapter structure; this file fixes the content.

**Starting point.** Classical mechanics (Lagrangian, Hamiltonian), basic quantum mechanics (Hilbert space, the harmonic oscillator), calculus, linear algebra, programming. Nothing else is assumed: special relativity is rebuilt in Chapter 0, Fourier analysis is used as a tool and explained where it first matters.

**Thread.** One picture runs through the whole book: *a field is a lattice of coupled oscillators in the continuum limit*. Particles are its quanta (Part I), interactions are anharmonic couplings between modes (Part II), and the lattice comes back as the tool that both simulates fields and tames their infinities (Chapters 6–7, 12).

**Status legend.** ✅ written · 🟡 next · ⬜ planned

| Part | Chapter | Status |
|---|---|---|
| I. Free scalar fields | 0 Units, spacetime, oscillators | ✅ |
| | 1 Classical field theory | ✅ |
| | 2 Canonical quantisation | ✅ |
| | 3 Causality and propagators | ✅ |
| II. Interactions | 4 Perturbation theory and Feynman diagrams | ✅ |
| | 5 Scattering | ✅ |
| | 6 Path integrals | ✅ |
| | 7 Loops and renormalisation | ✅ |
| | 8 Symmetries and their breaking | ✅ |
| III. Spin and gauge fields | 9 Fermions | 🟡 |
| | 10 Quantum electrodynamics | ⬜ |
| | 11 QED at one loop | ⬜ |
| IV. Outlook | 12 Beyond | ⬜ |

Pacing for a reader: about one chapter per week at a few hours a week. Chapters 4, 7 and 10 are the heaviest and may need two.

---

## Part I — Free scalar fields

Goal of Part I: by its end the reader knows what a quantum field *is*, why its quanta are particles, why antiparticles exist, and why the theory respects causality.

### 0. Units, spacetime and the harmonic oscillator ✅

- **Sections:** natural units and the Compton wavelength (why particle number cannot be fixed); interval, 4-vectors, metric, boosts as hyperbolic rotations, $p^2 = m^2$, $\Box$; the oscillator via its complex amplitude, $[a,a^\dagger]=1$, spectrum from algebra, number vs coherent states; the chain of masses, normal modes, quanta as particles, a local kick as a sum of modes.
- **Derivations:** boost preserves $\eta$; $\Box e^{-ip\cdot x}$; ladder operators and $H = \omega(\hat N+\tfrac12)$; chain dispersion relation and its long-wavelength limit.
- **Applets:** `minkowski`, `oscillator`, `chain`.
- **Milestone:** $H = \omega(a^\dagger a + \tfrac12)$ from $[x,p]=i$.

### 1. Classical field theory ✅

- **Sections:** continuum limit (what to hold fixed); Lagrangian density and Lorentz invariance; what the lattice throws away (zone edge, aliasing); field dimensions; action principle and field Euler–Lagrange; Klein–Gordon, dispersion, one oscillator per $\mathbf k$; Hamiltonian; why KG is not a wavefunction equation; phase/group velocity, packet spreading, front velocity; Noether (mechanics warm-up, recipe, proof, local-$\epsilon$ view), internal charge, $T^{\mu\nu}$, discrete symmetries and crystal momentum.
- **Derivations:** field Euler–Lagrange; KG from $\mathcal L$; dispersion relation and the gap; $v_g$ and $v_pv_g=1$; Noether current of a field-space rotation; Schrödinger limit.
- **Applets:** `continuum-limit`, `lattice-kg`.
- **Milestone:** KG from the action and $\omega^2 = k^2+m^2$.

### 2. Canonical quantisation ✅

- **Sections:** $[\varphi,\pi] = i\delta^3$ as the limit of the lattice rule; ladder operators per mode; $H$, the two infinities of the vacuum energy, normal ordering, Casimir and cosmological constant; Fock space, what a particle is, where it is; what a measurement of the whole field gives (vacuum, one particle, coherent state); exact spectrum of a six-site field; Heisenberg picture and negative frequencies; invariant measure and relativistic normalisation; complex field and antiparticles.
- **Derivations:** lattice limit of the commutator; $[a_{\mathbf p},a^\dagger_{\mathbf q}]$; energy of one- and two-particle states; $d^3p/2E$ from $\delta(p^2-m^2)$.
- **Applets:** `quantum-snapshot` (repeated measurements of the whole field on a ring, sampled exactly; detector size), `spectrum` (precomputed ED), `invariant-measure`.
- **Milestone:** $[a_{\mathbf p},a^\dagger_{\mathbf q}] = (2\pi)^3\delta^3(\mathbf p-\mathbf q)$ from $[\varphi,\pi] = i\delta^3$.

### 3. Causality and propagators ✅

Question of the chapter: we quantised on a time slice, so is the theory really relativistic? And what is the object that will become the line in a Feynman diagram?

- **Sections**
  1. Amplitude vs commutator: what "causal" must mean in QM (measurements commute) as opposed to "amplitudes vanish".
  2. $D(x-y) = \langle0|\varphi(x)\varphi(y)|0\rangle$: compute it; outside the cone $D = \frac{m}{4\pi^2\rho}K_1(m\rho)$, real, decaying like $e^{-m\rho}$; inside the cone, oscillating ($Y_1$, $J_1$).
  3. Microcausality: $[\varphi(x),\varphi(y)] = D(x-y) - D(y-x) = 2i\,\mathrm{Im}\,D$ vanishes at spacelike separation by Lorentz invariance.
  4. For a complex field: particle and antiparticle contributions to $[\psi,\psi^\dagger]$ cancel outside the cone. Antiparticles are *required* by causality.
  5. Classical Green's functions: the choice of pole contour is a choice of boundary condition. $D_R$ and linear response ("kick the field, watch it ring").
  6. Time ordering and the Feynman propagator $D_F$; the $i\epsilon$ prescription. Table of the four prescriptions (retarded, advanced, Feynman, anti-Feynman).
  7. Preview of Wick rotation: $D_F$ in Euclidean momentum space.
  8. Forces from exchange: static sources $J$, the Yukawa potential $-\frac{g^2}{4\pi r}e^{-mr}$; range $\sim 1/m$ (pion range, why the weak force is short-ranged, why massless exchange gives $1/r$).
- **Derivations:** $[\varphi(x),\varphi(y)] = 2i\,\mathrm{Im}\,D$ (choice + latex steps); residues of $\frac{1}{p^2-m^2+i\epsilon}$ at $p^0 = \pm(E - i\epsilon')$ (latex: the residue $\frac{1}{2E}$); $(\Box+m^2)D_F = -i\delta^4$ (choice steps); Fourier transform of $\frac{1}{\mathbf k^2+m^2}$ to the Yukawa potential (latex: the exponent, the prefactor).
- **Applets**
  - `propagator-map`: Re D and Im D as heat maps over $(x,t)$ with the light cone drawn, a log-scale slice along a chosen direction, mass slider including $m=0$ (Huygens: support only on the cone). Closed forms via Bessel functions (`src/applets/kit/bessel.ts`).
  - `contour`: complex $p^0$ plane with the two poles, draggable/selectable contour (retarded, advanced, Feynman, anti-Feynman), and the resulting $G(t)$ plotted for $t>0$ and $t<0$ from the residue formulas.
  - `yukawa` (small): potential and force for adjustable mediator mass, with the $1/r$ Coulomb curve for comparison and markers at the pion and W ranges.
- **Exercises:** $D$ outside the cone is real (choice); numerical range of the pion-exchange force in fm (number); which prescription vanishes for $t<0$ (choice); sign of $\mathrm{Im}\,D$ for timelike separations (choice); why $[\psi,\psi^\dagger]$ needs both $b$ and $c$ (conceptual choice); $m\to0$ limit of the Yukawa potential (latex).
- **Glossary:** microcausality, light cone, propagator, Green's function, retarded propagator, Feynman propagator, $i\epsilon$ prescription, time ordering, Wick rotation, Yukawa potential, off shell (virtual particle).
- **Milestone:** $D_F$ in momentum space and where its poles sit.

---

## Part II — Interactions

Goal of Part II: compute something measurable (a cross section, a decay rate) and understand why loops need renormalisation.

### 4. Perturbation theory and Feynman diagrams ✅

- **Sections:** $\varphi^4$ and $\varphi^3$ theories; what interactions do to modes (anharmonic coupling, the six-site spectrum with $\lambda\neq0$ revisited); interaction picture and the Dyson series; time-ordered correlators and why they are what we compute; Wick's theorem (contractions = $D_F$); Feynman rules in position space, then momentum space (vertices, propagators, momentum conservation, loop integrals); symmetry factors; vacuum bubbles and why they cancel; connected diagrams.
- **Teaching device:** the "baby problem" first — the zero-dimensional integral $Z(\lambda) = \int d\varphi\, e^{-\frac12\varphi^2 - \frac{\lambda}{4!}\varphi^4}$, whose perturbation series is counted by the same diagrams with the same symmetry factors.
- **Derivations:** $U_I(t,t_0)$ as a time-ordered exponential; Wick's theorem for four fields (choice: which pairings); the $\varphi^4$ vertex factor $-i\lambda$ (latex); symmetry factor of the figure-eight and the sunset (number).
- **Applets:**
  - `mode-collider`: $\varphi^4$ on a $3\times3$ lattice with at most four quanta and zero total momentum (61 states), diagonalised live; mode occupations, probabilities against time and against $\Delta E$, and the Dyson series to order $\lambda$ or $\lambda^2$ on top. Allowing six quanta changes the transfer time by about 2% or less.
  - `wick-counter`: pick $n$ fields and a vertex type; the applet enumerates all Wick contractions (in TS, small $n$), groups them into diagrams, and shows each diagram with its multiplicity and symmetry factor. Replaces the old "Python script" build.
  - `baby-integral`: the zero-dimensional $Z(\lambda)$ computed exactly by quadrature vs the perturbation series to order $N$; shows the series as asymptotic (best order, then divergence).
- **Exercises:** count contractions of $\langle\varphi^6\rangle$ (number: 15); symmetry factors of three diagrams (number); momentum-space amplitude of tree-level $2\to2$ in $\varphi^3$ with s, t, u channels (choice + latex); which diagrams are connected/amputated (choice).
- **Glossary:** interaction picture, Dyson series, time-ordered product, Wick contraction, Feynman diagram, vertex, symmetry factor, vacuum bubble, connected diagram, tree level, loop.
- **Milestone:** derive the $\varphi^4$ Feynman rules and a symmetry factor by hand, and check it with the applet.

### 5. Scattering ✅

- **Sections:** what an experiment measures; in/out states and the S-matrix; $S = 1 + iT$ and $\mathcal M$; LSZ reduction (stated with a careful motivation from $\langle0|\varphi|p\rangle = e^{-ip\cdot x}$, not proved in full generality); Mandelstam variables; phase space, decay rates and cross sections; $2\to2$ in $\varphi^4$ and $\varphi^3$; a heavy target and momentum transfer as resolution; a first look at what loops will do.
- **Derivations:** two-body phase space $\int d\Pi_2 = \frac{|\mathbf p|}{4\pi E_{\rm cm}}\int\frac{d\Omega}{4\pi}$ ($=1/8\pi$ for massless particles) (latex steps); $\Gamma$ for $\varphi\to\chi\chi$ (latex); $d\sigma/d\Omega = \frac{\lambda^2}{64\pi^2 s}$ (latex).
- **Applets:**
  - `phase-space-mc`: Monte Carlo integration of 2- and 3-body phase space in the browser; running estimate vs exact value, error bar shrinking like $1/\sqrt N$; histogram of an invariant mass (Dalitz-plot view for 3 bodies).
  - `mandelstam`: $2\to2$ kinematics; drag the scattering angle and energy, see $s,t,u$ with $s+t+u = \sum m^2$ and the physical region.
  - `scattering-lab`: a beam on a heavy target that exchanges a particle of mass $m$, $d\sigma/d\Omega = \kappa^2/(\mathbf q^2+m^2)^2$, sampled in closed form; $\sigma$ from counting, the angular distribution on a log scale, and a mystery target whose mass the reader infers (all with the same $\kappa/m^2$, so a slow beam cannot tell them apart).
- **Exercises:** $s+t+u$ (latex); decay rate units (choice); a numerical lifetime from a coupling (number); why the $\varphi^4$ tree-level cross section is isotropic (choice).
- **Glossary:** S-matrix, scattering amplitude, LSZ reduction, cross section, decay rate, phase space, Mandelstam variables.
- **Milestone:** tree-level $2\to2$ cross section in $\varphi^4$.

### 6. Path integrals ✅

- **Sections:** the QM path integral from time slicing; the classical limit (stationary phase); Euclidean time, $e^{-S_E}$ as a probability, and the link to statistical mechanics; the ground state from long Euclidean time; fields: the generating functional $Z[J]$, the free $Z[J] = Z[0]\,e^{-\frac12\int J D J}$, propagator from the Gaussian integral; correlators as derivatives of $Z[J]$; perturbation theory again, now from the path integral (same diagrams as Chapter 4).
- **Derivations:** Gaussian integral with a source (latex: completing the square); $\langle x(\tau)x(0)\rangle$ for the Euclidean oscillator, $\frac{1}{2\omega}e^{-\omega|\tau|}$ (latex); $\delta^2 Z/\delta J\delta J$ gives $D$ (choice).
- **Applets:**
  - `phase-paths` (movable detector, a bracket that sums any group of paths, optional phase of the straight path): a free particle with one intermediate position; the paths with their arrows $e^{iS/\hbar}$, the arrows end to end (Cornu spiral, exact Fresnel integrals), and the brightness on a screen behind a wall with one slit, two slits, or every cancelling path blocked.
  - `euclidean-oscillator`: Metropolis Monte Carlo of the Euclidean path integral (harmonic or double well): live paths, the histogram of $x$ against the exact thermal $|\psi|^2$, the correlator on a log scale and the gap read off it, the virial energy; all compared with exact diagonalisation (`eighTridiagonal`). Shows lattice artefacts at large $a$ and tunnelling.
  - `lattice-phi4-2d`: 64×64 lattice $\varphi^4$ ($\lambda = 6$) with an $m^2$ slider; the field heat map, the magnetisation trace and histogram show the transition near $m^2\approx-1.26$, and critical slowing down.
  - Both run on the main thread with a time budget per animation frame (about 7 ms of sweeps), which keeps the page responsive without a Web Worker.
- **Exercises:** dimension of the measure / why $i\epsilon$ ↔ Euclidean (choice); $E_0$ read from a correlator (number); stationary phase gives the classical path (choice).
- **Glossary:** time slicing, path integral, stationary phase, Euclidean time, Euclidean action, partition function, Metropolis algorithm, generating functional, functional derivative, phase transition, correlation length, critical point; Wick rotation linked back.
- **Milestone:** recover the propagator from the Gaussian path integral.

### 7. Loops and renormalisation ✅

- **Sections:** the one-loop correction to $2\to2$ in $\varphi^4$ and why it diverges; power counting and the superficial degree of divergence (back to field dimensions of Chapter 1); regularisation (cutoff, then dimensional regularisation, explained as a tool); counterterms and renormalised parameters; renormalisation conditions; the running coupling and the beta function $\beta = \frac{3\lambda^2}{16\pi^2}$; Wilson's picture: integrating out short scales, fixed points, relevant/irrelevant operators; renormalisable vs not (why $\varphi^6$ in $d=4$ is an effective theory); mass renormalisation (link to the six-site spectrum).
- **Derivations:** Feynman parameters for $\frac{1}{AB}$ (latex); the log divergence of the bubble with a cutoff (latex: coefficient of $\log\Lambda$); the beta function from $\mu\,d\lambda/d\mu$ (latex).
- **Applets:**
  - `loop-integral`: the Euclidean bubble with a hard cutoff, reduced to one radial integral (angular part exact); the contribution per $e$-fold of $k$ levelling off at $1/8\pi^2$, $B$ against $\Lambda$ with its Feynman-parameter form, and the difference between two momenta converging to $-\frac{1}{16\pi^2}\int dx\log(\Delta_1/\Delta_2)$.
  - `running-coupling`: one-loop running solved exactly, against the first correction only, with the Landau pole; $\varphi^4$ (adjustable $\lambda(\mu_0)$), QED with the electron only (and the measured $1/128$ at $m_Z$), and QCD with five quarks (asymptotic freedom).
  - `block-spin`: the Chapter 6 lattice ($64^2$, $\lambda = 6$) blocked $2\times2$ four times; the maps at each level, and the neighbour correlation $r_\ell$ as a stand-in for the effective coupling, flowing to 0, to 1, or staying near 0.7 at $m^2\approx-1.26$ (judged from $32^2$ to $8^2$ after $10^4$ sweeps; the $4^2$ level is too small to trust).
- **Exercises:** superficial degree of divergence for given diagrams (number); dimension of couplings and renormalisability (choice); sign of $\beta$ and what it means (choice); solve the one-loop running equation (latex).
- **Glossary:** divergence (UV, IR), regularisation, dimensional regularisation, counterterm, renormalisation condition, running coupling, beta function, Landau pole, fixed point, relevant/irrelevant operator, effective field theory, renormalisable.
- **Milestone:** one-loop $2\to2$ in $\varphi^4$ and its beta function.

### 8. Symmetries and their breaking ✅

- **Sections:** global U(1) and its charge (recap of Ch. 1–2); spontaneous symmetry breaking with the Mexican-hat potential; the vacuum manifold; Goldstone's theorem and the massless mode; the pion as an (approximate) Goldstone boson; gauging the U(1): covariant derivative, scalar QED; the Higgs mechanism (the Goldstone mode becomes the longitudinal polarisation of a massive vector); counting degrees of freedom before and after.
- **Derivations:** expand around the minimum, $m_h^2 = 2\mu^2$, Goldstone mass 0 (latex); covariant derivative makes $\mathcal L$ gauge invariant (choice); vector mass $m_A = ev$ (latex).
- **Applets:**
  - `ssb-lattice`: a complex field on a live $L^3$ Euclidean lattice ($L = 6, 12, 24$, $\lambda = 1$; Metropolis plus a reflection step), one slice drawn as arrows, and the average $M$ in field space. Order appears near $\mu^2\approx0.9$; the direction drifts like $1/\sqrt{V}$; a tilt $\epsilon$ picks it. Three dimensions, because a continuous symmetry does not order in two (Mermin–Wagner, stated in the text).
  - `hat-line` (planned as `mexican-hat`): a line of arrows, each in its own hat, that the reader drags. Stretch and twist evolve as exact mode sums: a massive wave that rings and spreads, a massless one that leaves at speed 1. Pull one place, a long wave, or all together; a tilt gives the twist a mass.
  - `gauge-links`: arrows on sites and angles on links. Turning an arrow costs energy without links and is only a change of description with them; loop sums are what is physical. "Make all arrows equal" is unitary gauge, and leads into the Higgs mechanism.
- **Exercises:** count degrees of freedom before/after Higgs (number: 4 = 4); Goldstone count for $O(N)\to O(N-1)$ (latex: $N-1$); explicit breaking gives the Goldstone a small mass (choice).
- **Glossary:** spontaneous symmetry breaking, vacuum manifold, order parameter, Goldstone boson, gauge symmetry, covariant derivative, Higgs mechanism, longitudinal polarisation.
- **Milestone:** degrees-of-freedom count before and after the Higgs mechanism.

---

## Part III — Spin and gauge fields

Goal of Part III: fermions and QED, ending with the most precise prediction in physics.

### 9. Fermions 🟡

- **Sections:** representations of the Lorentz group and why spinors exist (rotation by $2\pi$ gives $-1$); Weyl spinors; the Dirac equation and gamma matrices; plane-wave solutions and spin sums; quantising with commutators fails (energy unbounded below); anticommutators, Pauli exclusion, Fermi statistics; the spin–statistics connection (stated, with the causality argument from Ch. 3); Grassmann numbers as the path-integral language for fermions (short).
- **Derivations:** $\{\gamma^\mu,\gamma^\nu\} = 2\eta^{\mu\nu}$ implies $(i\gamma^\mu\partial_\mu - m)$ squares to KG (choice + latex); $H$ with commutators vs anticommutators (choice); $(b^\dagger)^2 = 0$ (latex).
- **Applets:**
  - `dirac-1d`: Dirac wave packet in 1D (two-component, split-operator FFT evolution): Zitterbewegung from interference of positive and negative energy parts; the Klein paradox at a high step.
  - `spinor-rotation`: a spinor and a vector rotated by angle $\theta$; at $2\pi$ the vector returns, the spinor changes sign (with the "belt trick" picture).
- **Exercises:** gamma-matrix identities via traces (latex/number); number of components of Weyl and Dirac spinors (number); Pauli exclusion from anticommutation (word: "anticommute"); why the electron needs Fermi statistics (choice).
- **Glossary:** spinor, Weyl spinor, Dirac equation, gamma matrices, helicity, chirality, anticommutator, fermion, Pauli exclusion principle, spin–statistics theorem, Grassmann number.
- **Milestone:** commutators for the Dirac field give energy unbounded below.

### 10. Quantum electrodynamics ⬜

- **Sections:** Maxwell as a field theory; gauge invariance and redundancy; gauge fixing (Lorenz/Feynman gauge) and photon quantisation (two physical polarisations, why no longitudinal photon); QED Lagrangian from the gauge principle (link to Ch. 1 aside and Ch. 8); QED Feynman rules; spin sums and trace technology; $e^+e^-\to\mu^+\mu^-$; Compton scattering and crossing (outline).
- **Derivations:** gauge transformation of $\bar\psi(i\gamma^\mu D_\mu - m)\psi$ (choice); trace of four gamma matrices (latex); $\frac{d\sigma}{d\Omega} = \frac{\alpha^2}{4s}(1+\cos^2\theta)$ (latex in steps); total cross section $\frac{4\pi\alpha^2}{3s}$ (latex).
- **Applets:**
  - `ee-mumu`: angular distribution $1+\cos^2\theta$ vs energy, with a toy event generator filling a histogram; optional $Z$-pole forward–backward asymmetry as a teaser.
  - `trace-checker`: symbolic gamma-trace evaluator (TS implementation of the standard trace identities) so readers can check their algebra; replaces the old sympy build.
- **Exercises:** physical photon polarisations (number: 2); traces (latex); $\sigma(e^+e^-\to\mu^+\mu^-)$ at a given energy in nb (number); $R$-ratio counting with quark charges and colours (number).
- **Glossary:** gauge invariance, gauge fixing, polarisation vector, QED, minimal coupling, spin sum, trace identities, crossing symmetry, fine-structure constant.
- **Milestone:** $e^+e^-\to\mu^+\mu^-$ and its $1+\cos^2\theta$ distribution.

### 11. QED at one loop ⬜

- **Sections:** vacuum polarisation and screening; the running of $\alpha$ ($\alpha(m_Z)\approx1/128$); the vertex correction and the anomalous magnetic moment; where $\alpha/2\pi$ comes from (form factors, $F_2(0)$); comparison with experiment order by order; what renormalisation means physically, revisited.
- **Derivations:** structure of the vertex $\Gamma^\mu = \gamma^\mu F_1 + \frac{i\sigma^{\mu\nu}q_\nu}{2m}F_2$ and $g = 2(1+F_2(0))$ (choice + latex); leading-log running $\alpha(Q)$ (latex).
- **Applets:**
  - `running-alpha`: $\alpha(Q^2)$ with lepton (and optionally hadron) thresholds; compare to measured points.
  - `g-minus-2`: theory vs experiment for $a_e$ order by order in $\alpha/\pi$, on a log scale of the difference.
- **Exercises:** $a_e$ at first order (number: 0.00116); sign of screening (choice); $\alpha$ at $m_Z$ from the one-loop formula (number).
- **Glossary:** vacuum polarisation, screening, form factor, anomalous magnetic moment, $g-2$.
- **Milestone:** sketch the vertex correction and explain $\alpha/2\pi$.

---

## Part IV — Outlook

### 12. Beyond ⬜

A shorter survey chapter; the reader chooses what to follow up.

- **Sections:** non-abelian gauge theory (Yang–Mills, self-interacting gluons); QCD, asymptotic freedom and confinement; electroweak theory and the structure of the Standard Model (field content table); lattice gauge theory (link variables, plaquettes, Wilson loops); effective field theory as a way of thinking (Fermi theory, chiral perturbation theory, gravity as an EFT).
- **Applets:**
  - `z2-gauge`: Z₂ (or U(1)) lattice gauge theory Monte Carlo in a Web Worker; Wilson loops, area vs perimeter law, confinement.
  - `sm-table`: interactive Standard Model field table (charges, representations, masses) linked to glossary entries.
- **Exercises:** count gluons from SU(3) (number: 8); sign of the QCD beta function and asymptotic freedom (choice); Fermi constant from $m_W$ (number).
- **Glossary:** Yang–Mills theory, non-abelian, gluon, asymptotic freedom, confinement, Wilson loop, Standard Model, electroweak theory, effective field theory.

---

## Cross-cutting work

- **Numerics:** numeric-2 throughout. Planned uses: `ifft` for mode sums (done in Ch. 1) and the split-operator Dirac evolution (Ch. 9); `eighTridiagonal`/`eigh` for lattice normal modes (done in Ch. 0) and small exact diagonalisations; `defaultRng` for all Monte Carlo (Ch. 5, 6, 8, 12), seeded so runs are reproducible; `ode.dopri` for classical field or particle trajectories where no closed form exists (e.g. kink solutions, Ch. 8); `interpolate.spline` for smooth curves from precomputed data.
- **Applet infrastructure for Part II:** Monte Carlo applets sweep on the main thread for a fixed time per animation frame (Ch. 6); move to a Web Worker only if a later simulation needs more than a few ms per frame. Special functions numeric-2 lacks live in the kit (`bessel.ts`: $J_1$, $Y_1$, $I_1$, $K_1$, done for Ch. 3).
- **Precomputed data:** generator scripts live in `scripts/data/`, a uv project (numpy, scipy). `six_site_spectrum.py` writes `src/applets/ch2/spectra.json`: energies, bare quanta ⟨N⟩ and spectral weights for every level.
- **Glossary growth:** about 10 new entries per chapter, each linked to its section.
- **Review pass after each Part:** reread the Part with *Fill in derivations* on to check that it reads as continuous text, and check that every forward reference ("Chapter N shows…") still matches the plan.
