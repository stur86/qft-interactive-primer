<!--
Glossary. One block per term:

:::define{#id term="Display name" aliases="other name, plural" see="/chapter/slug#section-id"}
Definition (Markdown + math). Keep it to two or three sentences.
:::

In the text, write :term[Display name] or :term[any alias], or :term[shown text]{#id}.
-->

:::define{#natural-units term="Natural units" see="/chapter/units-spacetime-oscillators#natural-units"}
Units with $\hbar = c = 1$. Every quantity becomes a power of energy: mass and momentum have dimension 1, length and time dimension $-1$. Convert back with $\hbar c \approx 197.3$ MeV·fm.
:::

:::define{#compton-wavelength term="Compton wavelength" see="/chapter/units-spacetime-oscillators#a-mass-is-a-length"}
The length $\hbar/mc$ (just $1/m$ in natural units) attached to a particle of mass $m$. Below this distance, localising the particle costs enough energy to create new particles.
:::

:::define{#interval term="Interval" aliases="invariant interval, spacetime interval" see="/chapter/units-spacetime-oscillators#the-invariant-interval"}
The combination $s^2 = \Delta t^2 - \Delta\mathbf x^2$ between two events. All inertial observers agree on it, as all rotated observers agree on a length.
:::

:::define{#timelike term="Timelike" aliases="timelike separation" see="/chapter/units-spacetime-oscillators#the-invariant-interval"}
Two events with $s^2 > 0$. A slower-than-light signal can connect them, and all observers agree on their order.
:::

:::define{#spacelike term="Spacelike" aliases="spacelike separation, spacelike separated" see="/chapter/units-spacetime-oscillators#the-invariant-interval"}
Two events with $s^2 < 0$. No signal can connect them, and different observers disagree about which came first. Observables at spacelike separation must commute.
:::

:::define{#four-vector term="4-vector" aliases="four-vector, 4-vectors, four-vectors" see="/chapter/units-spacetime-oscillators#4-vectors-and-the-metric"}
A set of four components $a^\mu = (a^0, \mathbf a)$ that changes under Lorentz transformations like the coordinates $x^\mu = (t,\mathbf x)$. Examples: position, 4-momentum $p^\mu = (E,\mathbf p)$.
:::

:::define{#metric term="Metric" aliases="metric tensor, Minkowski metric" see="/chapter/units-spacetime-oscillators#4-vectors-and-the-metric"}
$\eta_{\mu\nu} = \operatorname{diag}(+1,-1,-1,-1)$ in this book. It defines the dot product $a\cdot b = a^0b^0 - \mathbf a\cdot\mathbf b$ and lowers indices, $a_\mu = \eta_{\mu\nu}a^\nu$.
:::

:::define{#einstein-summation term="Einstein summation convention" aliases="summation convention" see="/chapter/units-spacetime-oscillators#4-vectors-and-the-metric"}
A repeated index, once up and once down, is summed over: $a^\mu b_\mu \equiv \sum_{\mu=0}^{3} a^\mu b_\mu$.
:::

:::define{#lorentz-scalar term="Lorentz scalar" aliases="Lorentz invariant, scalar" see="/chapter/units-spacetime-oscillators#4-vectors-and-the-metric"}
A quantity with the same value in every inertial frame. Any expression in which every index is contracted (one up, one down) is a Lorentz scalar, for example $p^2 = p^\mu p_\mu = m^2$.
:::

:::define{#lorentz-transformation term="Lorentz transformation" aliases="Lorentz transformations, boost, boosts" see="/chapter/units-spacetime-oscillators#boosts-are-hyperbolic-rotations"}
A linear map $x'^\mu = \Lambda^\mu{}_\nu x^\nu$ that keeps the interval fixed: $\Lambda^{\mathsf T}\eta\Lambda = \eta$. Rotations, boosts and their combinations.
:::

:::define{#rapidity term="Rapidity" see="/chapter/units-spacetime-oscillators#boosts-are-hyperbolic-rotations"}
The "hyperbolic angle" $\eta$ of a boost, with $v = \tanh\eta$ and $\gamma = \cosh\eta$. Rapidities of boosts along one axis simply add.
:::

:::define{#klein-gordon term="Klein–Gordon equation" aliases="Klein-Gordon equation, Klein–Gordon, KG equation" see="/chapter/classical-fields#deriving-it"}
$(\Box + m^2)\varphi = 0$, i.e. $\ddot\varphi - \nabla^2\varphi + m^2\varphi = 0$. The simplest Lorentz-invariant wave equation; its plane waves obey $\omega^2 = \mathbf k^2 + m^2$.
:::

:::define{#dispersion-relation term="Dispersion relation" see="/chapter/units-spacetime-oscillators#normal-modes-the-right-variables"}
Frequency as a function of wavenumber, $\omega(k)$. For a relativistic particle it is $\omega^2 = k^2 + m^2$, the same as $E^2 = p^2 + m^2$.
:::

:::define{#zero-point-energy term="Zero-point energy" see="/chapter/units-spacetime-oscillators#quantising-where-the-commutator-and-the--come-from"}
The ground-state energy $\omega/2$ of a quantum oscillator. It exists because $\hat x$ and $\hat p$ cannot both be zero. For a field, the sum over all modes diverges.
:::

:::define{#boson term="Boson" aliases="bosons, Bose statistics" see="/chapter/units-spacetime-oscillators#the-spectrum-from-algebra-alone"}
A particle whose multi-particle states do not change when two particles are swapped. Quanta of commuting creation operators are bosons automatically. Any number of bosons can share one mode.
:::

:::define{#heisenberg-picture term="Heisenberg picture" see="/chapter/units-spacetime-oscillators#number-states-do-not-oscillate"}
The description in which states are fixed and operators evolve, $\hat O(t) = e^{iHt}\hat O e^{-iHt}$. Operators then obey the classical equations of motion (for linear systems, exactly).
:::

:::define{#coherent-state term="Coherent state" aliases="coherent states" see="/chapter/units-spacetime-oscillators#number-states-do-not-oscillate"}
An eigenstate of the lowering operator, $\hat a|\alpha\rangle = \alpha|\alpha\rangle$. It oscillates like a classical oscillator with complex amplitude $\alpha$; its number of quanta is Poisson-distributed with mean $|\alpha|^2$.
:::

:::define{#normal-mode term="Normal mode" aliases="normal modes, mode, modes" see="/chapter/units-spacetime-oscillators#normal-modes-the-right-variables"}
A collective motion in which every part of a system oscillates at the same frequency with a fixed pattern. Normal modes are the eigenvectors of the coupling matrix; in their coordinates, coupled oscillators become independent.
:::

:::define{#phonon term="Phonon" aliases="phonons" see="/chapter/units-spacetime-oscillators#quantising-the-chain-where-particles-come-from"}
One quantum of a normal mode of a crystal lattice: a "particle" of sound with definite energy and (crystal) momentum.
:::

:::define{#fock-space term="Fock space" aliases="Fock state, Fock states" see="/chapter/canonical-quantisation#many-particles-and-fock-space"}
The space of states with any number of particles, spanned by occupation-number states: the vacuum, one-particle states, two-particle states, and so on.
:::

:::define{#lagrangian-density term="Lagrangian density" aliases="Lagrangian densities" see="/chapter/classical-fields#what-to-hold-fixed-as-the-spacing-shrinks"}
$\mathcal L$, with $L = \int d^3x\,\mathcal L$ and $S = \int d^4x\,\mathcal L$. For a free scalar field, $\mathcal L = \tfrac12\partial_\mu\varphi\partial^\mu\varphi - \tfrac12m^2\varphi^2$.
:::

:::define{#action term="Action" see="/chapter/classical-fields#the-action-and-what-is-allowed-in-it"}
$S = \int dt\,L = \int d^4x\,\mathcal L$. The equations of motion are the conditions for $S$ to be stationary. With $\hbar = 1$ it is dimensionless.
:::

:::define{#locality term="Locality" aliases="local" see="/chapter/classical-fields#the-action-and-what-is-allowed-in-it"}
The Lagrangian density at a point depends only on the fields and their derivatives at that point. Distant points interact only through the field in between.
:::

:::define{#brillouin-zone term="Brillouin zone" aliases="zone edge" see="/chapter/classical-fields#what-the-limit-throws-away"}
The range of distinct wavenumbers on a lattice with spacing $a$: $|k| \le \pi/a$. Wavenumbers outside it are the same as ones inside (aliasing).
:::

:::define{#aliasing term="Aliasing" see="/chapter/classical-fields#what-the-limit-throws-away"}
On a lattice, wavenumbers $k$ and $k + 2\pi/a$ give identical values at every site, so a wave shorter than two sites looks like a longer one.
:::

:::define{#cutoff term="Cutoff" aliases="UV cutoff, momentum cutoff" see="/chapter/canonical-quantisation#two-infinities-in-one-term"}
A largest momentum $\Lambda$ (or smallest length, like a lattice spacing) put in by hand to make divergent sums finite. Physical results must not depend on it in the end (Chapter 7).
:::

:::define{#hamiltonian-density term="Hamiltonian density" see="/chapter/classical-fields#the-hamiltonian"}
$\mathcal H = \pi\dot\varphi - \mathcal L$, the energy per unit volume. For a free scalar, $\mathcal H = \tfrac12\pi^2 + \tfrac12(\nabla\varphi)^2 + \tfrac12m^2\varphi^2$.
:::

:::define{#phase-velocity term="Phase velocity" see="/chapter/classical-fields#two-velocities"}
$v_p = \omega/k$, the speed of the crests of one plane wave. It can exceed the speed of light without carrying information.
:::

:::define{#group-velocity term="Group velocity" see="/chapter/classical-fields#two-velocities"}
$v_g = d\omega/dk$, the speed of the envelope of a wave packet (and of the energy it carries). For Klein–Gordon, $v_g = k/\omega = p/E$, the velocity of a relativistic particle.
:::

:::define{#noether term="Noether's theorem" aliases="Noether theorem, Noether" see="/chapter/classical-fields#the-field-version-statement-and-recipe"}
Every continuous symmetry of the action gives a current $j^\mu$ with $\partial_\mu j^\mu = 0$ on solutions, and so a conserved charge $Q = \int d^3x\,j^0$.
:::

:::define{#conserved-current term="Conserved current" aliases="Noether current, current" see="/chapter/classical-fields#from-a-current-to-a-conservation-law"}
A 4-vector field $j^\mu = (\rho, \mathbf j)$ with $\partial_\mu j^\mu = 0$: a density and a flux obeying a continuity equation, so that charge in a region changes only by flow through its boundary.
:::

:::define{#internal-symmetry term="Internal symmetry" aliases="internal symmetries" see="/chapter/classical-fields#worked-example-an-internal-rotation-gives-a-charge"}
A symmetry that mixes fields at the same point without moving points of spacetime, such as a phase rotation $\psi\to e^{i\alpha}\psi$. Its Noether charges are quantities like electric charge.
:::

:::define{#energy-momentum-tensor term="Energy–momentum tensor" aliases="energy-momentum tensor, stress-energy tensor" see="/chapter/classical-fields#worked-example-translations-give-energy-and-momentum"}
$T^{\mu\nu}$, the four Noether currents of spacetime translations. $T^{00}$ is energy density, $T^{0i}$ momentum density, $T^{ij}$ stress. For a free scalar, $T^{\mu\nu} = \partial^\mu\varphi\,\partial^\nu\varphi - \eta^{\mu\nu}\mathcal L$.
:::

:::define{#crystal-momentum term="Crystal momentum" see="/chapter/classical-fields#discrete-symmetries-and-what-the-lattice-keeps"}
The conserved quantity of a lattice's discrete translation symmetry. Like momentum, but defined only up to multiples of $2\pi/a$.
:::

:::define{#canonical-quantisation term="Canonical quantisation" see="/chapter/canonical-quantisation#the-recipe"}
Quantising by promoting coordinates and their conjugate momenta to operators with $[q_i, p_j] = i\delta_{ij}$. For a field: $[\varphi(\mathbf x), \pi(\mathbf y)] = i\delta^3(\mathbf x - \mathbf y)$.
:::

:::define{#conjugate-momentum term="Conjugate momentum" aliases="conjugate momenta, canonical momentum" see="/chapter/canonical-quantisation#the-recipe"}
$p = \partial L/\partial\dot q$. For a field, $\pi(\mathbf x) = \partial\mathcal L/\partial\dot\varphi(\mathbf x)$, which is $\dot\varphi$ for a free scalar.
:::

:::define{#equal-time-commutator term="Equal-time commutator" aliases="equal-time commutators" see="/chapter/canonical-quantisation#the-recipe"}
A commutator of field operators taken at the same time, like $[\varphi(t,\mathbf x), \pi(t,\mathbf y)] = i\delta^3(\mathbf x-\mathbf y)$. The starting point of canonical quantisation.
:::

:::define{#mode-expansion term="Mode expansion" see="/chapter/canonical-quantisation#define-the-ladder-operators"}
The field written as a sum over normal modes: $\varphi(x) = \int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E_{\mathbf p}}}\big(a_{\mathbf p}e^{-ip\cdot x} + a^\dagger_{\mathbf p}e^{ip\cdot x}\big)$.
:::

:::define{#vacuum term="Vacuum" aliases="vacuum state" see="/chapter/canonical-quantisation#the-vacuum-and-one-particle"}
The state $|0\rangle$ with $a_{\mathbf p}|0\rangle = 0$ for every mode: the ground state of all field oscillators at once. It still has zero-point fluctuations.
:::

:::define{#normal-ordering term="Normal ordering" aliases="normal-ordered" see="/chapter/canonical-quantisation#normal-ordering"}
Rewriting a product of ladder operators with all $a^\dagger$ to the left of all $a$, written $:\!\cdots\!:$. It removes the infinite zero-point constant from $H$, so that $H|0\rangle = 0$.
:::

:::define{#casimir-effect term="Casimir effect" see="/chapter/canonical-quantisation#normal-ordering"}
The attraction between two parallel conducting plates caused by the change in vacuum energy when the plates restrict which field modes fit between them. A measurable effect of zero-point energy differences.
:::

:::define{#cosmological-constant-problem term="Cosmological constant problem" see="/chapter/canonical-quantisation#check-your-understanding"}
The naive estimate of the vacuum energy density, with a Planck-scale cutoff, is about $10^{120}$ times bigger than the dark-energy density we observe. Why it is so small is unknown.
:::

:::define{#mass-renormalisation term="Mass renormalisation" see="/chapter/canonical-quantisation#seeing-particles-in-a-spectrum"}
With interactions, the measured mass of a particle (the energy gap at zero momentum) differs from the mass parameter in the Lagrangian. Renormalisation expresses predictions in terms of the measured mass.
:::

:::define{#on-shell term="On shell" aliases="on-shell, mass shell" see="/chapter/canonical-quantisation#time-evolution-where-the-negative-frequencies-went"}
A 4-momentum with $p^2 = m^2$ (and $p^0 > 0$): it lies on the "mass shell", the hyperboloid $E = \sqrt{\mathbf p^2 + m^2}$. Real, freely moving particles are on shell.
:::

:::define{#invariant-measure term="Invariant measure" aliases="Lorentz-invariant measure" see="/chapter/canonical-quantisation#the-invariant-measure"}
$d^3p/2E_{\mathbf p}$, the Lorentz-invariant way to integrate over on-shell momenta. It equals $d^4p\,\delta(p^2-m^2)\theta(p^0)$.
:::

:::define{#relativistic-normalisation term="Relativistic normalisation" see="/chapter/canonical-quantisation#relativistically-normalised-states"}
One-particle states $|p\rangle = \sqrt{2E_{\mathbf p}}\,a^\dagger_{\mathbf p}|0\rangle$, with $\langle p|q\rangle = 2E_{\mathbf p}(2\pi)^3\delta^3(\mathbf p - \mathbf q)$: the same in every frame.
:::

:::define{#antiparticle term="Antiparticle" aliases="antiparticles" see="/chapter/canonical-quantisation#complex-fields-and-antiparticles"}
The second kind of quantum of a complex field. It has the same mass and spin as the particle and the opposite charge. A real field's quanta are their own antiparticles.
:::

:::define{#light-cone term="Light cone" aliases="lightcone" see="/chapter/causality-propagators#what-causal-must-mean"}
The set of events at zero interval from a given event, $x^2 = t^2 - \mathbf x^2 = 0$: the paths of light signals through it. Inside are its future and past (timelike); outside are the events no signal can connect to it (spacelike).
:::

:::define{#propagator term="Propagator" aliases="propagators" see="/chapter/causality-propagators#the-amplitude-to-propagate"}
A two-point function of a field, such as $D(x-y) = \langle0|\varphi(x)\varphi(y)|0\rangle$: the amplitude for a quantum created at $y$ to be found at $x$. The different propagators (retarded, Feynman, …) are Green's functions of the field equation with different boundary conditions.
:::

:::define{#microcausality term="Microcausality" see="/chapter/causality-propagators#microcausality"}
The property that local observables at spacelike separation commute, $[\varphi(x),\varphi(y)] = 0$ for $(x-y)^2<0$. It guarantees that no measurement can send a signal faster than light, even though propagation amplitudes are nonzero outside the light cone.
:::

:::define{#greens-function term="Green's function" aliases="Green function, Green's functions, Green functions" see="/chapter/causality-propagators#greens-functions"}
The response of a linear equation to a point source: $(\Box+m^2)G(x) = \delta^4(x)$. The response to any source is the convolution $\int G(x-y)J(y)\,d^4y$. The equation alone does not fix $G$: a boundary condition (a contour around the poles) must be chosen.
:::

:::define{#retarded-propagator term="Retarded propagator" aliases="retarded Green's function, retarded Green function" see="/chapter/causality-propagators#the-retarded-propagator"}
$D_R(x-y) = \theta(x^0-y^0)\langle0|[\varphi(x),\varphi(y)]|0\rangle$, the Green's function that vanishes before the source acts. It gives the causal response of a field to a source, confined to the source's future light cone.
:::

:::define{#time-ordering term="Time ordering" aliases="time-ordered product, time-ordered products, time-ordered, T-product" see="/chapter/causality-propagators#why-another-propagator"}
The operation $T$ that sorts a product of fields so that later times stand to the left: $T\varphi(x)\varphi(y) = \theta(x^0-y^0)\varphi(x)\varphi(y) + \theta(y^0-x^0)\varphi(y)\varphi(x)$. Perturbation theory produces time-ordered products, because interactions act in time order.
:::

:::define{#feynman-propagator term="Feynman propagator" see="/chapter/causality-propagators#why-another-propagator"}
$D_F(x-y) = \langle0|T\varphi(x)\varphi(y)|0\rangle$; in momentum space $i/(p^2-m^2+i\epsilon)$. Positive frequencies propagate forward in time and negative frequencies backward. It is the internal line of every Feynman diagram.
:::

:::define{#i-epsilon-prescription term="iε prescription" aliases="i epsilon prescription, i-epsilon prescription" see="/chapter/causality-propagators#the-iε-prescription"}
The small imaginary shift in a propagator's denominator, such as $p^2-m^2+i\epsilon$ with $\epsilon\to0^+$. It moves the poles off the real axis and so chooses the integration contour, that is, the boundary condition.
:::

:::define{#off-shell term="Off shell" aliases="off-shell, virtual particle, virtual particles" see="/chapter/causality-propagators#off-shell"}
A 4-momentum with $p^2\neq m^2$. Real particles are on shell; the momenta on internal lines of Feynman diagrams (the "virtual particles") generally are not. The static field between two sources is made of quanta with momentum but no energy, far off shell.
:::

:::define{#wick-rotation term="Wick rotation" see="/chapter/causality-propagators#wick-rotation-a-first-look"}
Rotating the energy integration contour from the real axis to the imaginary axis, $p^0 = ip^4$ (and time $t = -i\tau$). The Feynman propagator becomes $1/(p_E^2+m^2)$ in Euclidean space, with no poles; this links QFT to statistical mechanics.
:::

:::define{#yukawa-potential term="Yukawa potential" aliases="Yukawa force" see="/chapter/causality-propagators#forces-from-exchange"}
The potential $V(r) = -\frac{g^2}{4\pi r}e^{-mr}$ between two static sources that exchange a scalar of mass $m$. Its range is the Compton wavelength $1/m$ of the exchanged particle; for $m=0$ it becomes a $1/r$ potential.
:::

:::define{#coupling-constant term="Coupling constant" aliases="coupling, couplings" see="/chapter/feynman-diagrams#two-model-interactions"}
The number in front of an interaction term in the Lagrangian, such as $\lambda$ in $\frac{\lambda}{4!}\varphi^4$. It sets how strongly fields interact; perturbation theory expands in powers of it.
:::

:::define{#asymptotic-series term="Asymptotic series" see="/chapter/feynman-diagrams#a-series-that-does-not-converge"}
A series whose partial sums approach the true value as the expansion parameter goes to zero, at any fixed order, but which diverges if summed to infinite order. Perturbation series in quantum field theory are of this kind: truncated near the best order, they are very accurate at weak coupling.
:::

:::define{#interaction-picture term="Interaction picture" aliases="interaction-picture" see="/chapter/feynman-diagrams#free-fields-as-the-starting-point"}
A description halfway between the Schrödinger and Heisenberg pictures: operators evolve with the free Hamiltonian $H_0$, so fields are free fields, and states evolve with the interaction $H_I(t)$ alone.
:::

:::define{#dyson-series term="Dyson series" aliases="time-ordered exponential" see="/chapter/feynman-diagrams#the-dyson-series"}
The solution of $i\partial_tU = H_I(t)U$ as a time-ordered exponential, $U = T\exp\big(-i\int H_I\,dt\big)$. Expanding it in powers of $H_I$ gives the terms of perturbation theory.
:::

:::define{#wick-contraction term="Wick contraction" aliases="contraction, contractions, Wick's theorem, Wick contractions" see="/chapter/feynman-diagrams#wicks-theorem"}
The replacement of a pair of free fields in a time-ordered product by the Feynman propagator between them. Wick's theorem says that the vacuum expectation value of a time-ordered product is the sum over all ways of contracting the fields in pairs.
:::

:::define{#feynman-diagram term="Feynman diagram" aliases="Feynman diagrams, diagram, diagrams" see="/chapter/feynman-diagrams#first-order-in-position-space"}
A picture of one term in perturbation theory: each contraction is a line (a propagator), each interaction is a vertex where lines meet. Feynman rules turn each picture into a formula.
:::

:::define{#vertex term="Vertex" aliases="vertices" see="/chapter/feynman-diagrams#first-order-in-position-space"}
A point in a Feynman diagram where an interaction acts and lines meet: four lines in $\varphi^4$ theory, three in $\varphi^3$. In momentum space it carries a factor such as $-i\lambda$ and conserves momentum.
:::

:::define{#symmetry-factor term="Symmetry factor" aliases="symmetry factors" see="/chapter/feynman-diagrams#symmetry-factors"}
The number $S$ of permutations of a diagram's vertices and internal lines that leave it unchanged (external points held fixed). The diagram is divided by $S$; equivalently, it counts how many permutations fail to give new Wick contractions.
:::

:::define{#loop term="Loop" aliases="loops, loop diagram, loop diagrams" see="/chapter/feynman-diagrams#the-rules"}
A closed path of lines in a Feynman diagram. Each loop leaves one momentum unfixed by conservation, to be integrated over; a connected diagram has $L = I - V + 1$ loops.
:::

:::define{#tree-level term="Tree level" aliases="tree diagram, tree diagrams" see="/chapter/feynman-diagrams#the-rules"}
Diagrams with no loops, in which every internal momentum is fixed by the external ones. Tree-level amplitudes are algebraic expressions; they are the leading order of perturbation theory.
:::

:::define{#vacuum-bubble term="Vacuum bubble" aliases="vacuum bubbles, bubble, bubbles" see="/chapter/feynman-diagrams#bubbles-cancel"}
A piece of a diagram connected to no external point. Bubbles add up to an exponential that cancels in correlation functions; they describe the shift of the vacuum energy.
:::

:::define{#connected-diagram term="Connected diagram" aliases="connected diagrams" see="/chapter/feynman-diagrams#connected-diagrams"}
A diagram in which every point is linked to every other by lines. Scattering is described by connected diagrams; disconnected ones describe particles that pass without interacting.
:::

:::define{#amputation term="Amputation" aliases="amputated" see="/chapter/feynman-diagrams#the-rules"}
Removing the propagators on the external lines of a diagram. Scattering amplitudes are built from amputated diagrams (Chapter 5).
:::
