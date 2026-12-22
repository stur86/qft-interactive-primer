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
The length $\hbar/(mc) = \hbar c/(mc^2)$ (just $1/m$ in natural units) attached to a particle of mass $m$. Below this distance, localising the particle costs enough energy to create new particles.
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
The "hyperbolic angle" $\zeta$ of a boost, with $v = \tanh\zeta$ and $\gamma = \cosh\zeta$. Rapidities of boosts along one axis simply add. This book writes $\zeta$ because $\eta$ is the metric. Particle physicists usually write rapidity as $y$, and use $\eta$ for a different quantity, the pseudorapidity $-\ln\tan(\theta/2)$.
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

:::define{#wave-functional term="Wave functional" see="/chapter/canonical-quantisation#what-a-measurement-of-the-field-shows"}
The amplitude $\Psi[\varphi]$ for finding the whole field in the configuration $\varphi(\mathbf x)$ at one instant: the wavefunction of a field. In the vacuum it is a Gaussian, with variance $1/2\omega_{\mathbf k}$ in each mode.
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
A largest momentum $\Lambda$ (or smallest length, like a lattice spacing) put in by hand to make divergent sums finite. Physical results must not depend on it in the end ([Chapter 7](/chapter/renormalisation#a-cutoff)).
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

:::define{#mass-renormalisation term="Mass renormalisation" see="/chapter/renormalisation#mass-renormalisation"}
With interactions, the measured mass of a particle (the energy gap at zero momentum) differs from the mass parameter in the Lagrangian. In $\varphi^4$ theory the first shift is $\delta m^2 = \frac{\lambda}{2}\langle\varphi^2\rangle$, of order $\lambda\Lambda^2/32\pi^2$. Renormalisation expresses predictions in terms of the measured mass.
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
Removing the propagators on the external lines of a diagram. By the LSZ formula, scattering amplitudes are the sum of connected, amputated diagrams ([Chapter 5](/chapter/scattering#the-formula)).
:::

:::define{#decay-rate term="Decay rate" aliases="decay rates, width, decay width, lifetime" see="/chapter/scattering#counting-events"}
The probability per unit time that an unstable particle decays, $\Gamma$; its lifetime is $\tau = 1/\Gamma$. It is an energy in natural units, and also the width of the particle's resonance peak. At rest, $\Gamma = \frac{1}{2M}\int d\Pi_n|\mathcal M|^2$.
:::

:::define{#cross-section term="Cross section" aliases="cross sections, differential cross section" see="/chapter/scattering#counting-events"}
The scattering probability expressed as an area: events per second = $\sigma$ × flux × number of targets. Measured in barns ($10^{-28}$ m²); $d\sigma/d\Omega$ gives the distribution in angle. Computed as $|\mathcal M|^2$ integrated over phase space, divided by the flux factor.
:::

:::define{#momentum-transfer term="Momentum transfer" aliases="momentum transfers" see="/chapter/scattering#scattering-as-a-microscope"}
The momentum $\mathbf q$ that a scattered particle gives to the target, $\mathbf q^2 = 2p^2(1-\cos\theta)$ for a heavy target ($t = -\mathbf q^2$). It sets the resolution: details smaller than about $1/|\mathbf q|$ stay invisible.
:::

:::define{#in-out-states term="In and out states" aliases="in state, out state, in-states, out-states, asymptotic states" see="/chapter/scattering#in-and-out"}
States that look like free particles with given momenta in the far past (in) or the far future (out), when the particles are far apart. Their overlap is the S-matrix element of a process.
:::

:::define{#s-matrix term="S-matrix" aliases="S matrix, scattering matrix, T-matrix" see="/chapter/scattering#in-and-out"}
The operator whose matrix elements $\langle f|S|i\rangle$ are the amplitudes for an initial state to become a final state; roughly the time evolution from $t=-\infty$ to $+\infty$. It is unitary. Writing $S = 1 + iT$ separates the part where nothing happens.
:::

:::define{#scattering-amplitude term="Scattering amplitude" aliases="amplitude, matrix element, invariant amplitude" see="/chapter/scattering#taking-out-the-trivial-part"}
$\mathcal M$, defined by $\langle f|iT|i\rangle = (2\pi)^4\delta^4(P_i-P_f)\,i\mathcal M$. A Lorentz-invariant function of the momenta that holds all the dynamics of a process; rates are $|\mathcal M|^2$ integrated over phase space.
:::

:::define{#field-strength-renormalisation term="Field-strength renormalisation" aliases="field strength renormalisation, wave-function renormalisation" see="/chapter/scattering#the-field-makes-one-particle"}
The factor $Z$ in $\langle\Omega|\varphi(x)|p\rangle = \sqrt Z\,e^{-ip\cdot x}$: the probability that the field, acting on the vacuum, makes exactly one particle. It is the residue of the two-point function's pole, $Z = 1$ for a free field, and $Z<1$ with interactions.
:::

:::define{#lsz-reduction term="LSZ reduction" aliases="LSZ formula, LSZ" see="/chapter/scattering#the-formula"}
The formula (Lehmann, Symanzik, Zimmermann) that extracts S-matrix elements from correlation functions: Fourier transform, and keep the coefficient of the poles of the external particles. In diagrams: sum the connected, amputated diagrams with on-shell external momenta.
:::

:::define{#mandelstam-variables term="Mandelstam variables" aliases="Mandelstam variable" see="/chapter/scattering#three-invariants"}
For $p_1+p_2\to p_3+p_4$: $s = (p_1+p_2)^2$, $t = (p_1-p_3)^2$, $u = (p_1-p_4)^2$. They are Lorentz invariant, $\sqrt s$ is the centre-of-mass energy, and $s+t+u$ equals the sum of the four masses squared.
:::

:::define{#centre-of-mass-frame term="Centre-of-mass frame" aliases="CM frame, centre of mass frame, center-of-mass frame" see="/chapter/scattering#three-invariants"}
The frame in which the total momentum of the colliding particles is zero. Its total energy is $\sqrt s$, and in $2\to2$ scattering all the particles have momenta of equal size there when the masses are equal.
:::

:::define{#resonance term="Resonance" aliases="resonances, Breit–Wigner, Breit-Wigner" see="/chapter/scattering#width-and-resonances"}
A peak in a cross section at the mass of an unstable particle that can be formed in the collision. Its propagator near the pole is $i/(s-M^2+iM\Gamma)$, so the peak has width $\Gamma$, the particle's decay rate.
:::

:::define{#phase-space term="Phase space" aliases="Lorentz-invariant phase space, phase-space integral" see="/chapter/scattering#from-amplitude-to-probability"}
The measure for summing over final states, $d\Pi_n = \prod\frac{d^3p_f}{(2\pi)^32E_f}(2\pi)^4\delta^4(P-\sum p_f)$: every momentum, with energy and momentum conserved. Lorentz invariant. For two bodies, $\int d\Pi_2 = \frac{|\mathbf p|}{4\pi\sqrt s}\int\frac{d\Omega}{4\pi}$.
:::

:::define{#invariant-mass term="Invariant mass" aliases="invariant masses" see="/chapter/scattering#three-bodies-and-the-dalitz-plot"}
The mass of a group of particles taken together, $m_{12}^2 = (p_1+p_2)^2$, the same in every frame. If the two came from the decay of one particle, $m_{12}$ equals that particle's mass, so resonances show up as peaks in invariant-mass histograms.
:::

:::define{#dalitz-plot term="Dalitz plot" aliases="Dalitz plots, Dalitz region" see="/chapter/scattering#three-bodies-and-the-dalitz-plot"}
A scatter plot of three-body decays in the invariant masses $m_{12}^2$ and $m_{23}^2$. Phase space is flat in these variables, so a constant $|\mathcal M|^2$ fills the allowed region uniformly, and any structure (such as a resonance band) is dynamics.
:::

:::define{#monte-carlo-integration term="Monte Carlo integration" aliases="Monte Carlo, MC integration" see="/chapter/scattering#three-bodies-and-the-dalitz-plot"}
Estimating an integral as the average of the integrand at random points. The statistical error falls like $1/\sqrt N$ in any number of dimensions, which makes it the standard tool for many-particle phase space.
:::

:::define{#time-slicing term="Time slicing" see="/chapter/path-integrals#time-slicing"}
Cutting a time evolution $e^{-iHT}$ into many short steps and inserting a complete set of position states between them. Each short step is easy to evaluate, and the integrals over the intermediate positions become the integral over paths.
:::

:::define{#path-integral term="Path integral" aliases="path integrals, sum over paths, sum over histories, functional integral" see="/chapter/path-integrals#time-slicing"}
The amplitude $\langle x_f|e^{-iHT}|x_i\rangle = \int\mathcal Dx\,e^{iS[x]}$, written as a sum over every path from $x_i$ to $x_f$, each with the phase $e^{iS}$ of its classical action. For fields, the integral runs over all field configurations in spacetime.
:::

:::define{#stationary-phase term="Stationary phase" aliases="stationary-phase approximation, method of stationary phase" see="/chapter/path-integrals#stationary-phase"}
An integral of a fast-oscillating phase $e^{if(x)/\hbar}$ is dominated by points where $f'(x) = 0$, because elsewhere neighbouring contributions cancel. Applied to the path integral, it picks out the classical paths, $\delta S = 0$.
:::

:::define{#de-broglie-wavelength term="de Broglie wavelength" aliases="de Broglie wavelengths, de Broglie wave" see="/chapter/path-integrals#adding-up-the-arrows"}
The wavelength of a particle of momentum $p$: $\lambda = 2\pi\hbar/p$. Over this distance the phase of its amplitude makes one full turn.
:::

:::define{#cornu-spiral term="Cornu spiral" aliases="Cornu spirals" see="/chapter/path-integrals#adding-up-the-arrows"}
The S-shaped curve, with a spiral at each end, made by laying arrows end to end when their angle grows as the square of the distance from the middle one. It gives the sum over paths of a free particle, and the diffraction of light at a slit.
:::

:::define{#euclidean-time term="Euclidean time" aliases="imaginary time" see="/chapter/path-integrals#rotating-time"}
Time rotated to the imaginary axis, $t = -i\tau$. The evolution $e^{-iHt}$ becomes the real exponential $e^{-H\tau}$, and the spacetime interval becomes a sum of four squares, as in Euclidean geometry.
:::

:::define{#euclidean-action term="Euclidean action" aliases="S_E" see="/chapter/path-integrals#rotating-time"}
The action after $t = -i\tau$, $S_E = \int d\tau\big(\frac m2\dot x^2 + V\big)$, with kinetic and potential energy added. Paths are weighted by the positive number $e^{-S_E}$ instead of the phase $e^{iS}$.
:::

:::define{#partition-function term="Partition function" aliases="partition functions" see="/chapter/path-integrals#a-link-to-statistical-mechanics"}
$Z = \operatorname{Tr}e^{-\beta H} = \sum_ne^{-\beta E_n}$, the normalisation of thermal probabilities at temperature $1/\beta$. As a path integral, it is the integral of $e^{-S_E}$ over closed paths of Euclidean length $\beta$.
:::

:::define{#metropolis-algorithm term="Metropolis algorithm" aliases="Metropolis, Metropolis Monte Carlo" see="/chapter/path-integrals#paths-on-a-computer"}
A way to draw configurations with probability proportional to $e^{-S}$: propose a small random change and accept it with probability $\min(1, e^{-\Delta S})$. After many steps the configurations follow the target distribution.
:::

:::define{#generating-functional term="Generating functional" aliases="Z[J], generating functionals" see="/chapter/path-integrals#sources-and-functional-derivatives"}
The path integral with a source, $Z[J] = \int\mathcal D\varphi\,e^{iS + i\int J\varphi}$. Its functional derivatives at $J = 0$ give every time-ordered correlation function, and $\log Z[J]$ gives the connected ones.
:::

:::define{#functional-derivative term="Functional derivative" aliases="functional derivatives" see="/chapter/path-integrals#sources-and-functional-derivatives"}
The derivative of a functional, a number that depends on a whole function, with respect to the value of that function at one point: $\delta J(y)/\delta J(x) = \delta^4(x-y)$. On a lattice it is an ordinary partial derivative with respect to one site, divided by the cell volume.
:::

:::define{#phase-transition term="Phase transition" aliases="phase transitions" see="/chapter/path-integrals#a-magnet-in-disguise"}
A sudden change in the large-scale behaviour of a system as a parameter crosses a critical value: for example, a lattice field that averages to zero on one side and picks a nonzero average $\langle\varphi\rangle$ on the other.
:::

:::define{#correlation-length term="Correlation length" see="/chapter/path-integrals#mass-is-an-inverse-length"}
The distance $\xi$ over which fluctuations are correlated, $\langle\varphi_x\varphi_0\rangle\sim e^{-|x|/\xi}$. In a Euclidean field theory it is the inverse of the particle mass, $m = 1/\xi$.
:::

:::define{#critical-point term="Critical point" aliases="critical slowing down" see="/chapter/path-integrals#mass-is-an-inverse-length"}
The point of a continuous phase transition, where the correlation length becomes infinite. Fluctuations appear on every scale, local Monte Carlo updates slow down, and the particle mass in lattice units goes to zero: the continuum limit of a lattice field theory.
:::

:::define{#feynman-parameter term="Feynman parameter" aliases="Feynman parameters" see="/chapter/renormalisation#feynman-parameters"}
A number $x$ between 0 and 1 used to merge two denominators into one: $\frac{1}{AB} = \int_0^1\frac{dx}{(xA + (1-x)B)^2}$. After a shift of the loop momentum, the loop integral depends only on its length.
:::

:::define{#superficial-degree-of-divergence term="Superficial degree of divergence" aliases="power counting, superficial degree" see="/chapter/renormalisation#power-counting"}
The power $D$ of the cutoff with which a diagram grows when all loop momenta grow together: $D = 4L - 2I$ for scalar loops in four dimensions. $D > 0$ means a power divergence, $D = 0$ a logarithm. In $\varphi^4$ theory, $D = 4 - E$ for a diagram with $E$ external lines.
:::

:::define{#renormalisable term="Renormalisable" aliases="renormalisability, non-renormalisable, super-renormalisable" see="/chapter/renormalisation#what-the-dimension-of-a-coupling-says"}
A theory whose couplings all have mass dimension zero or more. Its divergences occur in a finite set of amplitudes, and a finite number of measured parameters absorbs them at every order. A coupling of negative dimension makes the theory non-renormalisable: still useful, as an effective field theory.
:::

:::define{#ultraviolet-divergence term="Ultraviolet divergence" aliases="ultraviolet divergences, UV divergence, UV divergences" see="/chapter/renormalisation#infrared-divergences"}
A loop integral that grows without limit because of large loop momenta (short distances). It is handled by regularisation and absorbed into measured parameters by renormalisation.
:::

:::define{#infrared-divergence term="Infrared divergence" aliases="infrared divergences, IR divergence, IR divergences" see="/chapter/renormalisation#infrared-divergences"}
A divergence from small loop momenta (long distances), possible when a particle is massless. It signals a question no detector can answer, such as a process with no soft massless particles emitted at all, and cancels in properly asked ones.
:::

:::define{#regularisation term="Regularisation" aliases="regulator, regulators, regularise, regularised" see="/chapter/renormalisation#a-cutoff"}
Any temporary way of making a divergent integral finite, so it can be handled: a momentum cutoff, a lattice, or dimensional regularisation. Physical predictions, once expressed in terms of measured quantities, do not depend on the choice.
:::

:::define{#dimensional-regularisation term="Dimensional regularisation" aliases="dim reg" see="/chapter/renormalisation#dimensional-regularisation"}
Computing loop integrals in $d = 4 - \varepsilon$ dimensions, where they converge, as functions of $d$. Logarithmic divergences become poles $2/\varepsilon$. It keeps Lorentz and gauge symmetry intact, and is the standard tool for loop calculations.
:::

:::define{#bare-coupling term="Bare coupling" aliases="bare couplings, bare parameter, bare parameters, bare mass" see="/chapter/renormalisation#bare-and-measured-couplings"}
A parameter as written in the Lagrangian, such as $\lambda_0$ or $m_0$. With a cutoff it depends on $\Lambda$, and it is never measured directly: predictions are expressed in terms of renormalised parameters instead.
:::

:::define{#renormalisation-condition term="Renormalisation condition" aliases="renormalisation conditions, renormalised coupling, renormalised couplings" see="/chapter/renormalisation#bare-and-measured-couplings"}
The definition of a renormalised parameter by a measurement, for example $\lambda(\mu) = -\mathcal M$ at $s = t = u = -\mu^2$. It fixes what the counterterms must be.
:::

:::define{#renormalisation term="Renormalisation" aliases="renormalise, renormalised" see="/chapter/renormalisation#a-finite-prediction"}
Rewriting predictions in terms of measured parameters instead of the bare ones in the Lagrangian. The divergences of loop diagrams cancel in the process, and what is left is finite and independent of the regulator.
:::

:::define{#counterterm term="Counterterm" aliases="counterterms" see="/chapter/renormalisation#counterterms"}
The difference between a bare parameter and the renormalised one, such as $\delta_\lambda = \lambda_0 - \lambda$, written as an extra term in the Lagrangian and treated as an extra vertex. Its value is fixed by a renormalisation condition, and it cancels the divergences of loops.
:::

:::define{#beta-function term="Beta function" aliases="beta functions, β function" see="/chapter/renormalisation#the-beta-function"}
The rate at which a renormalised coupling changes with the scale where it is defined, $\beta(g) = \mu\,dg/d\mu$. In $\varphi^4$ theory, $\beta = 3\lambda^2/16\pi^2$ at one loop. Its sign tells whether the interaction strengthens or weakens at high energy.
:::

:::define{#running-coupling term="Running coupling" aliases="running couplings, running" see="/chapter/renormalisation#the-beta-function"}
A coupling defined at a scale $\mu$, which changes with $\mu$ according to its beta function. $\lambda(\mu)$ is the effective strength of the interaction in processes at energy $\mu$.
:::

:::define{#landau-pole term="Landau pole" see="/chapter/renormalisation#solving-the-flow"}
The scale where a coupling with a positive beta function becomes infinite at one loop, $\mu_0e^{1/bg}$ for $\mu\,dg/d\mu = bg^2$. Perturbation theory fails before it, but it shows that such a theory cannot hold to arbitrarily high energy.
:::

:::define{#asymptotic-freedom term="Asymptotic freedom" aliases="asymptotically free" see="/chapter/renormalisation#the-sign-of-the-beta-function"}
A negative beta function: the coupling weakens at high energy. In QCD, quarks hit hard behave almost as free particles, while at low energy the coupling grows and binds them into hadrons.
:::

:::define{#renormalisation-group term="Renormalisation group" aliases="RG, renormalisation group flow, RG flow" see="/chapter/renormalisation#integrating-out-short-distances"}
The change of a theory's couplings as short-distance modes are integrated out and the cutoff is lowered step by step. The running of couplings with the scale $\mu$ is the same flow.
:::

:::define{#block-spin term="Block spin" aliases="block spins, block-spin, block-spin transformation" see="/chapter/renormalisation#block-spins"}
A renormalisation-group step on a lattice: replace each block of sites, such as $2\times2$, by its average. The result is a coarser lattice describing the same long-distance physics, with new effective couplings.
:::

:::define{#fixed-point term="Fixed point" aliases="fixed points, critical fixed point" see="/chapter/renormalisation#fixed-points"}
A theory that the renormalisation group leaves unchanged. It looks the same at every scale, so its correlation length is zero or infinite. A critical point is a fixed point, and continuum field theories live close to one.
:::

:::define{#universality term="Universality" aliases="universal, universality class" see="/chapter/renormalisation#fixed-points"}
Different microscopic systems that flow to the same fixed point share the same long-distance behaviour near their critical points: a lattice field, a magnet and a liquid can have identical critical properties.
:::

:::define{#relevant-operator term="Relevant operator" aliases="relevant operators, relevant coupling, relevant couplings, irrelevant operator, irrelevant operators, irrelevant coupling, marginal coupling, marginal operator" see="/chapter/renormalisation#relevant-and-irrelevant"}
How a coupling behaves at long distances. Near a free theory it follows from the mass dimension: $[g] > 0$ grows (relevant), $[g] < 0$ fades like a power of $E/\Lambda$ (irrelevant), and $[g] = 0$ (marginal) is decided by the beta function.
:::

:::define{#effective-field-theory term="Effective field theory" aliases="effective field theories, EFT, effective theory, effective theories" see="/chapter/renormalisation#why-the-world-looks-renormalisable"}
A theory valid below some scale $M$, containing every interaction its symmetries allow, with irrelevant ones suppressed by powers of $1/M$. Fermi's theory of the weak interaction and gravity are examples.
:::

:::define{#global-symmetry term="Global symmetry" aliases="global symmetries" see="/chapter/symmetry-breaking#a-rotation-in-field-space"}
A symmetry whose transformation is the same at every point of space and time, such as $\psi\to e^{i\alpha}\psi$ with a constant $\alpha$. It relates different states with the same energy, and gives a conserved current.
:::

:::define{#mexican-hat term="Mexican hat" aliases="Mexican-hat potential, hat potential" see="/chapter/symmetry-breaking#the-hat"}
The potential $V = -\mu^2|\psi|^2 + \lambda|\psi|^4$ of a complex field. It has a maximum at $\psi = 0$ and a circle of equal minima at $|\psi| = v/\sqrt2$, with $v = \mu/\sqrt\lambda$.
:::

:::define{#vacuum-manifold term="Vacuum manifold" see="/chapter/symmetry-breaking#the-hat"}
The set of all field values with the lowest energy. For the Mexican hat it is a circle. The broken symmetries move the vacuum along it.
:::

:::define{#spontaneous-symmetry-breaking term="Spontaneous symmetry breaking" aliases="spontaneously broken, spontaneous breaking" see="/chapter/symmetry-breaking#the-hat"}
The situation in which the Lagrangian has a symmetry but the vacuum does not. The symmetry turns one vacuum into another with the same energy, and a large system stays in one of them. A magnet is the familiar example.
:::

:::define{#order-parameter term="Order parameter" see="/chapter/symmetry-breaking#the-hat"}
A quantity that is zero in the symmetric phase and nonzero in the broken phase, such as the average field $\langle\varphi\rangle$ or the magnetisation of a magnet.
:::

:::define{#goldstones-theorem term="Goldstone's theorem" aliases="Goldstone theorem" see="/chapter/symmetry-breaking#goldstones-theorem"}
In a relativistic theory, every independent continuous global symmetry that moves the vacuum gives one massless particle. It follows from the conservation of the current.
:::

:::define{#goldstone-boson term="Goldstone boson" aliases="Goldstone bosons, Nambu–Goldstone boson" see="/chapter/symmetry-breaking#goldstones-theorem"}
The massless particle that accompanies a spontaneously broken continuous symmetry. It is the oscillation of the field along the vacuum manifold. Its interactions vanish at low momentum.
:::

:::define{#mermin-wagner-theorem term="Mermin–Wagner theorem" aliases="Mermin-Wagner theorem" see="/chapter/symmetry-breaking#why-two-dimensions-are-not-enough"}
A continuous symmetry cannot be spontaneously broken in two Euclidean dimensions or fewer: the long Goldstone waves fluctuate so strongly that they destroy the order. Discrete symmetries can still break in two dimensions.
:::

:::define{#explicit-symmetry-breaking term="Explicit symmetry breaking" aliases="explicit breaking, explicitly broken" see="/chapter/symmetry-breaking#a-tilted-hat"}
A symmetry violated by a term in the Lagrangian itself. If the term is small, the symmetry is approximate, and a Goldstone boson gets a small mass.
:::

:::define{#pseudo-goldstone-boson term="Pseudo-Goldstone boson" aliases="pseudo-Goldstone bosons" see="/chapter/symmetry-breaking#a-tilted-hat"}
A particle that would be a massless Goldstone boson if a symmetry were exact, and is light because the symmetry is only slightly violated. The pions are the main example.
:::

:::define{#chiral-symmetry term="Chiral symmetry" see="/chapter/symmetry-breaking#the-lightest-hadron"}
The symmetry of massless quarks under separate rotations of their left-handed and right-handed versions. The vacuum of the strong interaction breaks it spontaneously, and the pions are its pseudo-Goldstone bosons.
:::

:::define{#gauge-field term="Gauge field" aliases="gauge fields" see="/chapter/symmetry-breaking#a-rotation-at-every-point"}
The field $A_\mu$ that makes it possible to compare phases at neighbouring points when each point is free to choose its own convention. The electromagnetic potential is a gauge field.
:::

:::define{#gauge-symmetry term="Gauge symmetry" aliases="local symmetry, gauge transformation, gauge transformations" see="/chapter/symmetry-breaking#a-rotation-at-every-point"}
A symmetry with a parameter that can be chosen freely at every point, such as $\psi\to e^{i\alpha(x)}\psi$ with $A_\mu\to A_\mu - \frac1e\partial_\mu\alpha$. It relates different descriptions of the same state, not different states.
:::

:::define{#covariant-derivative term="Covariant derivative" aliases="covariant derivatives" see="/chapter/symmetry-breaking#a-rotation-at-every-point"}
$D_\mu = \partial_\mu + ieA_\mu$. It takes the difference of neighbouring field values after correcting for their different phase conventions. $D_\mu\psi$ transforms in the same way as $\psi$ itself.
:::

:::define{#field-strength term="Field strength" see="/chapter/symmetry-breaking#scalar-electrodynamics"}
$F_{\mu\nu} = \partial_\mu A_\nu - \partial_\nu A_\mu$, unchanged by gauge transformations. Its components are the electric and magnetic fields. On a lattice it is the sum of the link angles around a small loop.
:::

:::define{#scalar-qed term="Scalar QED" aliases="scalar electrodynamics" see="/chapter/symmetry-breaking#scalar-electrodynamics"}
Electromagnetism coupled to a charged particle of spin 0, described by a complex scalar field. It is the simplest theory with a gauge symmetry and matter.
:::

:::define{#higgs-mechanism term="Higgs mechanism" see="/chapter/symmetry-breaking#the-gauge-field-becomes-massive"}
A gauge field moving through a charged scalar field with a nonzero vacuum value $v$ gets the mass $ev$. The would-be Goldstone boson becomes its third, longitudinal polarisation.
:::

:::define{#higgs-boson term="Higgs boson" see="/chapter/symmetry-breaking#the-gauge-field-becomes-massive"}
The particle of the oscillation in the length of a scalar field with a nonzero vacuum value. In the electroweak theory it has a mass of 125 GeV and couples to other particles in proportion to their masses.
:::

:::define{#unitary-gauge term="Unitary gauge" see="/chapter/symmetry-breaking#the-gauge-field-becomes-massive"}
The choice of phase conventions in which the scalar field has the same direction everywhere, so that the Goldstone field is zero. It shows directly which particles exist.
:::

:::define{#longitudinal-polarisation term="Longitudinal polarisation" aliases="longitudinal" see="/chapter/symmetry-breaking#counting-degrees-of-freedom"}
The polarisation of a massive vector particle along its direction of motion. Massless vector particles do not have it. In the Higgs mechanism it comes from the Goldstone boson.
:::
