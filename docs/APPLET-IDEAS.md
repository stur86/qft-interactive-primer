# Applet review and ideas

A review of the 19 applets in Chapters 0–7, and proposals for broader ones. This is a proposal, not the plan: when an idea is accepted, move it to `docs/LESSON-PLAN.md`.

## The diagnosis

The applets are accurate, and most explain one *result* well. Three things are missing.

1. **The central claims of the book are never shown in quantum form.** The thread is "a field is coupled oscillators, particles are its quanta, interactions couple the modes". `chain` and `lattice-kg` show the classical field, and `spectrum` shows static energy levels. Nowhere can the reader see what a quantum field looks like, or watch quanta turn into other quanta.
2. **Part II shows the bookkeeping, not the process.** Chapter 4 has a divergent series and a contraction counter. Chapter 5 has a kinematic plane and an integration method. Nothing interacts in Chapter 4, and nothing hits a target in Chapter 5.
3. **Most applets are a slider next to a plot.** They confirm what the text just said. Few let the reader do something to a system, be wrong, and find out why.

Two important sections have no applet at all: Noether's theorem (Chapter 1), and phases adding and cancelling in the path integral (Chapter 6, which only has the Euclidean version).

## What makes a good intuition pump

A proposal should pass most of these:

- **It shows a system, not a formula.** The reader pushes, drags, fires or breaks something. The plot is the measurement.
- **It answers a "what if" the reader would ask**, not only the one the derivation needs.
- **It is wrong-able.** The reader can predict the outcome before pressing play.
- **It explains more than one section**, and can be reopened in a later chapter with something added.
- **It survives without the notes.** Two minutes of play teach something even if "What to look for" is closed.

Narrow applets still have a place next to the derivation they check. They should not be the only applet of a chapter.

## Review of the existing applets

| Applet | Verdict | Suggestion |
|---|---|---|
| `minkowski` | Broad | Keep. |
| `oscillator` | Broad topic, passive | Let the reader drag the packet and release it (a coherent state), add one quantum, and mix number states. Mixing $\lvert0\rangle$ and $\lvert1\rangle$ shows where motion comes from. |
| `chain` | Broad | Keep. Let the reader drag any mass. |
| `continuum-limit` | Narrow: dispersion and aliasing | Keep as a small support applet. |
| `lattice-kg` | Broad | Keep. Its kernel can serve `symmetry-lab`. |
| `spectrum` | Deep but static | Keep. `mode-collider` below is its moving counterpart. |
| `invariant-measure` | Narrow: one change of variables | Keep as support. Chapter 2 needs a broader applet beside it. |
| `propagator-map` | Broad | Keep. |
| `contour` | Technical, but the reader needs it | Keep. Link each prescription to what a source does in `field-sources`. |
| `yukawa` | Narrow: plots $e^{-mr}/r$ | Fold into `field-sources`, with the particle ranges as presets. |
| `baby-integral` | Narrow, but the lesson is a deep one | Keep. |
| `wick-counter` | A tool, not intuition | Keep as a tool. It should not carry Chapter 4. |
| `mandelstam` | Narrow: kinematics | Keep as support. Move the angular distribution to `scattering-lab`. |
| `phase-space-mc` | Teaches Monte Carlo more than phase space | Lead with the event: draw the three momentum arrows of the selected Dalitz point. Lead message: every allowed outcome is equally likely unless the dynamics says otherwise. Demote the $1/\sqrt N$ plot. |
| `euclidean-oscillator` | Broad | Keep. |
| `lattice-phi4-2d` | Broad | Keep. |
| `loop-integral` | Narrow, tied to a derivation | Keep as support. |
| `running-coupling` | Medium: three curves | Keep. `theory-space` gives the general picture. |
| `block-spin` | Broad | Keep. |

## Proposals for written chapters

### First priority

#### `quantum-snapshot` — What does a quantum field look like? (Chapter 2)

- **Question:** if I measured the field everywhere at one instant, what would I see?
- **Do:** choose a state (vacuum, one particle in a packet, coherent state, thermal), and press *Measure*. Each press prepares the state again and draws one field configuration. The average and spread build up over many presses. A second slider sets the size of the detector, over which the field is averaged.
- **Lessons:** the vacuum is not zero, but noise with correlations of range $1/m$. One particle is *not* a bump in the average field: $\langle\varphi\rangle = 0$, and only the spread changes near the packet. A coherent state does have a classical wave as its average. Smaller detectors see larger fluctuations, which is the first sight of the infinities of Chapter 7.
- **Numerics:** exact, on a ring. The vacuum is an independent Gaussian of variance $1/2\omega_k$ per mode. A one-particle state is that Gaussian times $\lvert L(\varphi)\rvert^2$ with $L$ linear in the field, so it can be sampled directly.
- **Trap:** successive snapshots are not a film. Each is a fresh preparation. The layout must say so.
- **Reuse:** Chapter 3 (vacuum correlations outside the cone), Chapter 6 (the same samples from Monte Carlo).

#### `mode-collider` — What does an interaction do? (Chapter 4)

- **Question:** what does $\lambda\varphi^4$ do to particles?
- **Do:** put quanta into the momentum modes of a small two-dimensional lattice, turn on $\lambda$, and press play. Bars show the probability of each occupation state.
- **Lessons:** with $\lambda = 0$ nothing ever happens. With $\lambda > 0$, quanta along $\pm x$ become quanta along $\pm y$. Transitions that conserve energy build up; those that do not only flicker, with small amplitude, at a rate set by the energy mismatch. That is what a "virtual" state is. An overlay of the Dyson series at first and second order shows perturbation theory working, then failing at late times.
- **Numerics:** checked with a prototype. A $3\times3$ lattice at $m=1$, normal ordered, with total momentum zero and an even number of quanta up to 4, needs only 61 states, so exact diagonalisation in the browser is easy. At $\lambda=6$ the $\pm x\to\pm y$ probability reaches 0.99, while all states with four quanta together stay below 0.01. Allowing 6 quanta (400 states) changes little, except the time at which the maximum is reached.
- **Traps:** it must be two-dimensional. In one space dimension, energy and momentum conservation leave two equal-mass particles with the same pair of momenta, so nothing seems to scatter. In a finite box the probability also comes back, unlike in real scattering. The flicker is small, so its bars need a log scale.

#### `scattering-lab` — What can you learn by throwing things? (Chapter 5)

- **Question:** how do we learn about a force we cannot see?
- **Do:** fire particles at a heavy target and watch hits accumulate on a detector ring. Change the beam energy and the mediator mass. In *mystery target* mode the mass is hidden, and the reader infers it from the pattern.
- **Lessons:** a cross section is an effective area, estimated by counting. A heavy mediator scatters evenly at low energy; a light one scatters mostly forward. Momentum transfer is resolution: a slow beam cannot tell a short-range force from a contact interaction, which prepares Fermi's theory in Chapter 7. The massless limit is Rutherford scattering.
- **Numerics:** tree-level exchange with a heavy target, $d\sigma/d\Omega\propto1/(\mathbf q^2+m^2)^2$ with $\mathbf q^2 = 2\mathbf p^2(1-\cos\theta)$. The angle can be sampled in closed form.
- **Extension:** an energy scan across an $s$-channel resonance, linking the width of the peak to the lifetime.

#### `field-sources` — Push the field (Chapter 3)

- **Question:** where do waves and forces come from?
- **Do:** place sources on a two-dimensional field, drag them, and make them oscillate.
- **Lessons:** one linear response gives both forces and radiation. A static source wears a halo of size $1/m$. Two halos that overlap lower the energy, so like sources attract. A source shaken at $\omega>m$ emits waves; at $\omega<m$ the disturbance stays bound to it. That is on shell against off shell, seen directly. Move a source suddenly, and the news spreads no faster than light.
- **Numerics:** each Fourier mode is a driven oscillator, exact for a source held constant over a time step; one FFT per frame. Static check: the halo is $K_0(mr)/2\pi$ in two dimensions.
- **Trap:** the plane has two dimensions, so the static potential is $K_0$, not $e^{-mr}/r$, and even a massless field leaves a wake behind the front. State both. Keep the three-dimensional Yukawa curve and the pion and W presets as a second view.
- **Replaces:** `yukawa`. **Reuse:** Chapter 10, with like charges that repel.

#### `symmetry-lab` — Break a symmetry, lose a conservation law (Chapter 1)

- **Question:** why are energy, momentum and charge conserved, and when are they not?
- **Do:** launch a packet of a two-component field. Three switches damage the world: a bump in the mass at one place, a mass that varies in time, and a potential that favours one direction in field space. Before play, the reader predicts which of $E$, $P$ and $Q$ will change.
- **Lessons:** each switch breaks one symmetry, and one conserved total stops being constant: the bump breaks $P$, time dependence breaks $E$, the preferred direction breaks $Q$. The other two stay flat.
- **Numerics:** time-stepping is unavoidable here (the switches spoil the mode sum). Use a symplectic step, and test that all three totals are constant with the switches off.
- **Trap:** on a lattice $P$ is conserved only approximately. Use long wavelengths, and a bump that is smooth on the lattice scale.

#### `phase-paths` — Every path has an arrow (Chapter 6)

- **Question:** if every path counts, why does a ball follow one?
- **Do:** drag the middle of a path and see its arrow $e^{iS/\hbar}$ turn. *Add all paths* lays the arrows end to end. A slider changes $\hbar$, and the reader can block some paths with a wall or cut slits in it.
- **Lessons:** arrows from near the classical path line up; the others curl into spirals and cancel. Smaller $\hbar$ gives a narrower band of paths that matter. Blocking paths can make a point *brighter*, which no argument about probabilities allows. Two slits give interference.
- **Numerics:** one free intermediate point, displaced by $u$ at half time, gives $S - S_{\rm cl} = 2mu^2/T$, and the sum is a Cornu spiral.
- **Reuse:** real time here, Euclidean time in `euclidean-oscillator`: the same paths with oscillating weights, then with positive ones.

### Second priority

- **`theory-space`** (Chapter 7). Drop many microscopic theories on a plane of couplings and let them flow to long distances. Points starting far apart collapse onto one line (irrelevant couplings are forgotten), then run away along the relevant direction. This is universality and the reason nature looks renormalisable, in one picture. Use the one-loop flow with a sharp cutoff and an added $\varphi^6$ axis, in $d=4$ and $d=3$. In $d=3$ a nontrivial fixed point appears. Label it as qualitative.
- **`casimir`** (Chapter 2). Move two plates in a one-dimensional massless field. The modes between them change, and so does the sum of $\frac12\omega$. Change the cutoff: the total energy jumps, but the force does not ($E = -\pi/24a$). It is a first renormalisation, five chapters early.
- **`scale-ruler`** (Chapter 0). One slider moves through energy, and length, time and mass move with it, from the size of an atom to the $Z$ boson. Natural units become a habit instead of a conversion table. A second view squeezes a particle into a box: when the box is smaller than $1/m$, the momentum spread exceeds the mass, and one particle is no longer a safe description. Cheap to build.
- **`life-and-width`** (Chapter 5). Ring a damped mode, see its spectrum, and drag the lifetime: a short life gives a broad peak. Could be a mode of `scattering-lab`.

## Changes to the planned chapters

| Planned | Concern | Suggestion |
|---|---|---|
| `mexican-hat` (8) | A surface with a ball on it is familiar, but it hides the *field* | Show a line of arrows, one per point, each in its own hat. The reader twists them. A long-wavelength twist costs almost no energy (the Goldstone mode); a radial push always costs some (the massive mode). Add a tilt slider: with explicit breaking the Goldstone gets a mass, like the pion. |
| `ssb-lattice` (8) | **Physics problem.** A two-dimensional system with a continuous symmetry has no true order at $T>0$ (Mermin–Wagner). The magnetisation seen on a small lattice is a finite-size effect. The transition is also not at zero mass parameter, as Chapter 6 already showed. | Use a three-dimensional lattice and show a slice. Or keep two dimensions, say this openly, and make vortices the subject. |
| none (8) | Gauge symmetry has no applet | Add `gauge-links`: arrows on a lattice, and a brush that rotates each arrow separately. Without links, the energy changes. With links that rotate too, nothing measurable changes. Only the total angle around a loop is physical. Reuse in Chapters 10 and 12. |
| `dirac-1d` (9) | Zitterbewegung and the Klein paradox are special topics | Lead with `fill-the-levels`: add identical particles to a box and switch between bosons and fermions. Exclusion gives pressure, shells, and different joint probabilities for two particles. Keep `dirac-1d` as a second applet. |
| `spinor-rotation` (9) | Good, but the sign alone is invisible | Split a beam, rotate one half by $2\pi$, and recombine: the interference flips from bright to dark. |
| `ee-mumu` (10) | One angular distribution | Make it a small collider: scan the energy, collect events, and find the $Z$ peak and the thresholds in the $R$ ratio. It can extend `scattering-lab`. |
| `trace-checker` (10) | A tool, not intuition | Build it as an exercise helper, if at all. |
| `running-alpha` (11) | Repeats `running-coupling`, which already has QED | Replace with `charge-cloud`: move a probe towards a charge screened by the vacuum, and see more of the bare charge. Extend `running-coupling` with thresholds for the measured points. |
| `g-minus-2` (11) | A table drawn as a plot | Show a muon circling in a magnetic field, its spin turning slightly faster than its momentum. The spin gains $a\gamma$ extra turns per orbit. The reader adds loop orders until theory matches the measured angle. |
| `z2-gauge` (12) | Loop laws are abstract | Lead with pulling two charges apart: the flux tube, and an energy that grows with distance. The area law is then its measurement. |
| `sm-table` (12) | Reference table | Add "is this process allowed?": the reader picks particles in and out, and the applet says which conservation law forbids it. |

## Suggested order of work

1. `phase-paths` and `scattering-lab`: closed forms, cheap, and they fill clear gaps.
2. `mode-collider` and `quantum-snapshot`: the most valuable, because they show the thread of the book in quantum form. Their layout needs more care.
3. `field-sources`, then retire `yukawa`.
4. `symmetry-lab`.
5. The Chapter 8 changes, when that chapter is written. Settle the `ssb-lattice` question first.
