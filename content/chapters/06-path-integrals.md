---
number: 6
slug: path-integrals
title: Path integrals
short: Path integrals
part: II. Interactions
summary: Sum over histories. The path integral from time slicing, the classical limit, Euclidean time and statistical mechanics, the generating functional, and fields on a computer.
---

Chapters 2–5 built quantum field theory from operators: fields that do not commute, states in Fock space, and a time-ordered exponential for the interactions. This chapter rebuilds the same theory from a different starting point. Instead of operators, it uses an integral over every possible history of the system. Nothing new is predicted, but much becomes easier:

- the **path integral** of quantum mechanics, derived by cutting time into thin slices;
- the **classical limit**: why a thrown ball follows one path when every path contributes;
- **Euclidean time**, where the path integral becomes a sum of positive weights, the **partition function** of statistical mechanics;
- the **ground state** and the **energy gap** read off long Euclidean times, with a Monte Carlo simulation that samples paths;
- the **generating functional** $Z[J]$ of a field, the free propagator as the inverse of a Gaussian, and the Feynman rules of Chapter 4 recovered with no operators at all;
- a quantum field on a **lattice**, simulated live, with a phase transition.

## Summing over paths

### Time slicing

Take one particle of mass $m$ in a potential, $\hat H = \frac{\hat p^2}{2m} + V(\hat x)$. The basic question of quantum mechanics is: if the particle starts at $x_i$, what is the amplitude to find it at $x_f$ a time $T$ later? It is

$$
K(x_f, x_i; T) = \langle x_f|\,e^{-i\hat HT}\,|x_i\rangle .
$$

The exponential is hard to evaluate because $\hat p$ and $\hat x$ do not commute. Over a very short time it is easy. So cut $T$ into $N$ slices of length $\epsilon = T/N$, write $e^{-i\hat HT} = \big(e^{-i\hat H\epsilon}\big)^N$, and insert a complete set of position states, $\int dx_k\,|x_k\rangle\langle x_k| = 1$, between every two factors:

$$
K = \int dx_1\cdots dx_{N-1}\;\prod_{k=0}^{N-1}\langle x_{k+1}|\,e^{-i\hat H\epsilon}\,|x_k\rangle, \qquad x_0 = x_i,\; x_N = x_f .
$$

This is called :term[time slicing]. Each factor is the amplitude for one short hop, and the integrals sum over every intermediate position at every intermediate time. A list $x_0, x_1, \ldots, x_N$ is a path, drawn as a zigzag through spacetime. The integral runs over all of them.

For a short hop, $e^{-i\hat H\epsilon} \approx e^{-i\epsilon\hat p^2/2m}\,e^{-i\epsilon V(\hat x)}$. The error is of order $\epsilon^2$, from the commutator of $\hat p^2$ and $V$. There are $N = T/\epsilon$ hops, so the total error is of order $\epsilon$ and vanishes as the slices get thinner.

:::::exercise{#ch6-short-time title="The amplitude of one short hop" kind="derivation"}
Write $\Delta = x_{k+1} - x_k$ for the length of the hop.

::::step{type="choice"}
What does $e^{-i\epsilon V(\hat x)}$ do to $|x_k\rangle$?

- [x] It multiplies it by the number $e^{-i\epsilon V(x_k)}$, because $|x_k\rangle$ is an eigenstate of $\hat x$
- [ ] It moves it to $|x_k + \epsilon\rangle$
- [ ] Nothing, because $\epsilon$ is small
::::

::::step{type="latex" prefix="\langle x_{k+1}|e^{-i\epsilon\hat p^2/2m}|x_k\rangle = \int\frac{dp}{2\pi}\,e^{ip\Delta - i\epsilon p^2/2m} = \sqrt{\frac{m}{2\pi i\epsilon}}\;e^{iX},\quad X =" answer="\frac{m\Delta^2}{2\epsilon}"}
The first equality inserts momentum states, with $\langle x|p\rangle = e^{ipx}$. Do the Gaussian integral over $p$. What is the phase $X$?
::hint[Complete the square: $p\Delta - \frac{\epsilon p^2}{2m} = -\frac{\epsilon}{2m}\Big(p - \frac{m\Delta}{\epsilon}\Big)^2 + \ldots$]
::explain[The leftover term is $\frac{m\Delta^2}{2\epsilon}$. The shifted Gaussian integral gives the prefactor $\sqrt{m/2\pi i\epsilon}$.]
::::

::::step{type="latex" prefix="\frac{m\Delta^2}{2\epsilon} = \epsilon\times" answer="\frac{m}{2}v^2"}
Write the phase in terms of the velocity of the hop, $v = \Delta/\epsilon$.
::explain[So one hop contributes the phase $\epsilon\big(\frac12mv^2 - V(x_k)\big) = \epsilon\,L$: the time step times the Lagrangian.]
::::

::::step{type="choice"}
Multiply the $N$ hops together. What does the total phase $\sum_k\epsilon\,L_k$ become as $\epsilon\to0$?

- [x] The action of the path, $S = \int_0^T dt\,L$
- [ ] The energy times the time, $ET$
- [ ] Zero, because each term is of order $\epsilon$
::explain[A sum of $\epsilon\times L$ over the slices is a Riemann sum for $\int dt\,L$, the classical action of the path.]
::::
:::::

Putting the pieces together gives the :term[path integral]:

$$
\langle x_f|\,e^{-i\hat HT}\,|x_i\rangle = \int\mathcal Dx\;e^{iS[x]}, \qquad S[x] = \int_0^T dt\,\Big(\frac m2\dot x^2 - V(x)\Big),
$$

where $\mathcal Dx = \lim_{N\to\infty}\big(\frac{m}{2\pi i\epsilon}\big)^{N/2}dx_1\cdots dx_{N-1}$ is the integral over all paths from $x_i$ to $x_f$.

:::key
The amplitude to go from $x_i$ to $x_f$ is a sum over **every** path between them. Each path contributes a pure phase, $e^{iS}$, where $S$ is its classical action. All paths contribute with the same magnitude.
:::

:::aside{title="In code"}
A path is an array, `x = np.r_[xi, inner, xf]`, and its action is a sum, `S = np.sum(eps * (0.5*m*np.diff(x)**2/eps**2 - V(x[:-1])))`. The path integral integrates `np.exp(1j*S)` over `inner`.
:::

### Two ways to quantise

No operator appears in the final formula, only numbers: positions at each time, and the classical action. Canonical quantisation and the path integral are two descriptions of the same theory. Each makes different things easy.

- **Symmetries are visible.** The action of a field is a Lorentz scalar ([Chapter 1](/chapter/classical-fields#the-action-and-what-is-allowed-in-it)), and the path integral uses nothing else. Canonical quantisation first picks a time slice and splits $\Lag$ into $\pi\dot\varphi - \Ham$, which hides Lorentz invariance until the end.
- **No operator ordering.** Perturbation theory becomes calculus on integrals, as this chapter shows. The bookkeeping of the interaction picture disappears.
- **Computers can do it.** After a rotation to imaginary time, the path integral becomes an average that a computer can estimate by sampling paths. This is how the masses of the proton and other hadrons are computed from first principles.

## The classical limit

### Stationary phase

If every path contributes, why does a thrown ball follow one? Put $\hbar$ back: the phase of a path is $S/\hbar$. For a ball, $S$ is enormous in units of $\hbar$. Change the path a little, and $S/\hbar$ changes by many multiples of $2\pi$. Neighbouring paths then have unrelated phases, and their contributions cancel.

The exception is a path where $S$ does not change to first order, $\delta S = 0$. Near it, neighbouring paths have nearly the same phase, and they add up instead of cancelling. This is the :term[stationary phase] idea. It is easiest to see in one variable first.

:::::exercise{#ch6-stationary-phase title="Stationary phase in one variable" kind="derivation"}
Take $I = \int dx\,e^{if(x)/\hbar}$, with $\hbar$ small.

::::step{type="choice"}
Which values of $x$ contribute most to $I$?

- [x] Those near a point $x_0$ where $f'(x_0) = 0$: there the phase changes slowly, and neighbouring contributions add up
- [ ] Those where $f(x)$ is largest
- [ ] All values equally, since $|e^{if/\hbar}| = 1$
::explain[Away from $x_0$ the phase turns by $f'(x)\,dx/\hbar$ across a small interval $dx$. With $\hbar$ small, the integrand goes round the unit circle many times and cancels itself.]
::::

::::step{type="latex" prefix="I \approx e^{if(x_0)/\hbar}\int du\,e^{iau^2/2\hbar} = e^{if(x_0)/\hbar}\times" answer="\sqrt{\frac{2\pi i\hbar}{a}}"}
Near $x_0$, expand $f(x) \approx f(x_0) + \frac12a(x-x_0)^2$ with $a = f''(x_0)$, and let $u = x - x_0$. Do the Gaussian integral.
::hint[$\int du\,e^{-cu^2/2} = \sqrt{2\pi/c}$, here with $c = -ia/\hbar$.]
::::

::::step{type="choice"}
How wide is the region of $x$ that contributes?

- [x] About $\sqrt{\hbar/|a|}$: it shrinks to the point $x_0$ as $\hbar\to0$
- [ ] About $\hbar$
- [ ] It does not depend on $\hbar$
::explain[The Gaussian $e^{iau^2/2\hbar}$ oscillates fast once $|u| \gtrsim \sqrt{\hbar/|a|}$. As $\hbar\to0$ only $x_0$ matters, and a small Gaussian spread around it.]
::::
:::::

For paths, the same argument picks out the paths with $\delta S = 0$. Those are the solutions of the Euler–Lagrange equations, as in the action principle of [Chapter 1](/chapter/classical-fields#deriving-the-field-equations). Paths that stray from the classical one by more than about $\sqrt{\hbar T/m}$ cancel. For a ball of 1 g thrown for 1 s, that is $10^{-15}$ m, far below anything visible. For an electron in an atom, it is the size of the atom: no single path dominates, and the particle is quantum.

:::key
Classical mechanics is the stationary-phase limit of the path integral. The principle of least action does not choose a path. All paths are taken, and those far from $\delta S = 0$ cancel each other out.
:::

### Adding up the arrows

You can watch the cancellation happen. The phase $e^{iS/\hbar} = \cos(S/\hbar) + i\sin(S/\hbar)$ is a complex number of length 1. Draw it as an arrow in the complex plane, with the real part across and the imaginary part up. Every path has an arrow of the same length, and its action sets the direction: the arrow is turned by the angle $S/\hbar$.

Adding complex numbers is adding arrows: put the start of each one at the tip of the one before. The arrow from the start of the chain to its end is the sum, the amplitude. The probability is the square of its length.

Take a free particle and only two time slices. It starts at $x = 0$, passes through $u$ at half time, and arrives at $x_f$. In units with $m = T = 1$,

$$
S = u^2 + (x_f - u)^2 = \tfrac12x_f^2 + 2\big(u - \tfrac12x_f\big)^2 .
$$

The first term is the action of the straight path. The second is the price of a detour. Two slices are enough here: for a free particle, the sum over all the wiggles before and after half time only gives a factor that is the same for every $u$.

The first term turns every arrow by the same angle, which does not change the length of the sum. So we leave it out for now, and come back to it below. The arrow of the straight path, $u = \frac12x_f$, then points along the real axis, and the others are turned by $2(u-\frac12x_f)^2/\hbar$.

What shape does the chain make? Go through the paths from left to right, from $u = -\infty$ to $u = +\infty$:

1. **Far to the left**, the angle changes fast from one path to the next. The arrows go round and round, and the chain curls up in a spiral. It makes almost no progress.
2. **Near the straight path**, the angle has its minimum, so it hardly changes. The arrows line up, and the chain makes a long stride.
3. **Far to the right**, the arrows turn fast again, and the chain winds into a second spiral.

The result is an S-shaped curve with a spiral at each end, called a :term[Cornu spiral]. The amplitude is the arrow from the centre of the first spiral to the centre of the second. The applet draws this curve in its second plot, in the complex plane. The scale is chosen so that, with no wall, the total has length 1. It then points at $45°$, because the paths on both sides of the straight one have their arrows turned the same way, anticlockwise.

One path per value of $u$ also makes it possible to *block* paths. Put a wall at half time, with holes in it, and add only the arrows that get through. On the second plot, this cuts pieces out of the curve and joins up what is left.

A sum can also be done in groups. Put a bracket round some of the paths and add their arrows first. The result is one arrow, $A_{\rm in}$, and the paths outside the bracket give another, $A_{\rm out}$. The total is $A_{\rm in} + A_{\rm out}$, so the probability is

$$
|A_{\rm in}+A_{\rm out}|^2 = |A_{\rm in}|^2 + |A_{\rm out}|^2 + 2|A_{\rm in}||A_{\rm out}|\cos\alpha,
$$

where $\alpha$ is the angle between the two arrows. The first two terms are what each group would give alone. The last term is the interference between them. With two slits, the natural groups are the paths through each slit. For example, at the first dark fringe of the applet's two-slit setting, the two arrows have lengths 0.23 and 0.26, and the angle between them is $183°$. Their sum has a length of only 0.04.

In the applet you choose the bracket. The bracketed paths are blue in every plot, and the blue arrow in the complex plane is their sum. Grey arrows are the sums of the paths to the left and to the right of the bracket. The blue curve on the detector screen shows the brightness if only the bracketed paths were open.

:::applet{#phase-paths title="Every path has an arrow"}
- **Follow one path at a time.** The chosen path sweeps from left to right, and its arrow is added to the chain. Far from the straight path the arrows turn quickly, and the chain curls into a tight spiral. Near the straight path they point the same way, and the chain makes its one long stride. The bracket marks the paths whose arrows are within a quarter turn of the straight one. Their sum has length 1.27, more than the total: the other paths together point backwards. :preset[Try it]{wall=none hbar=0.3 xf=0 u=0 phase=out bracket=near}
- **Make $\hbar$ small.** The bracketed band of paths near the straight one shrinks like $\sqrt\hbar$, and the spirals wind up tighter. This is the classical limit: only the straight path is left. :preset[Try it]{wall=none hbar=0.02 xf=1 u=0.5 phase=out bracket=near}
- **Less can be more.** Before pressing the button, guess: the wall lets through only the paths in a slit around the centre. Is the detector brighter or darker than with no wall? It is 1.8 times brighter, because the wall removes arrows that pointed backwards. :preset[Try it]{wall=one width=1.19 hbar=0.3 xf=0 phase=out bracket=near}
- **Wider is darker.** Now widen that slit from 1.2 to 1.8. More paths arrive, and the brightness falls to 0.6. If each path carried a *probability*, opening more of them could only add light. :preset[Try it]{wall=one width=1.8 hbar=0.3 xf=0 phase=out bracket=near}
- **Block every path that cancels.** Keep only the arrows with a component along the total. At $\hbar = 0.3$ the centre is more than 11 times brighter than with no wall. Optics uses the same trick to focus light without a lens (a zone plate). :preset[Try it]{wall=zones hbar=0.3 xf=0 phase=out bracket=near}
- **Two slits.** The bright and dark fringes come from two groups of arrows that agree or oppose. The dashed curve adds the *probabilities* of the two slits: no fringes. Move the detector to a dark fringe: each slit alone would light it, and together they do not. The bracket shows the arrow of the left slit; switch to *Right slit* and the arrow has almost the same length and the opposite direction. :preset[Try it]{wall=two width=0.2 gap=1.5 hbar=0.3 xf=0.31 phase=out bracket=left}
- **Bracket your own group.** Drag the ends of the bracket round the row of arrows, or drag its middle to move it. With no wall, the paths with $u$ between $-2.5$ and $-1.5$ make an arrow of length only 0.08, because they cancel each other. Move the same bracket over the straight path, and the length grows to 1.28. :preset[Try it]{wall=none hbar=0.3 xf=0 u=0 phase=out from=-2.5 to=-1.5}
- **A slit becomes a shadow.** With small $\hbar$, one wide slit gives a bright patch with fairly sharp edges, where straight lines from the source through the slit would land. With a narrow slit and larger $\hbar$, the particle spreads over the whole screen. :preset[Try it]{wall=one width=1 hbar=0.02 xf=0 phase=out bracket=near}
- **Move the detector.** Drag it along the top of the first plot. With no wall, the paths that matter move along with the straight path, but the curve keeps its shape: a free particle that starts at one point is equally likely to arrive anywhere. With two slits, the same move takes you through bright and dark fringes. :preset[Try it]{wall=two width=0.2 gap=1.5 hbar=0.3 xf=1 phase=out bracket=left}
- **Find the wave.** Keep the phase of the straight path, and drag the detector away from the centre. The whole curve now turns, faster and faster, and the total arrow draws a wave along the screen. Halve $\hbar$ and the wavelength halves. :preset[Try it]{wall=none hbar=0.3 xf=2 phase=kept bracket=near}
:::

Now back to the term we left out. The applet has a switch that restores it, *Phase of the straight path*. The straight path has the action $\frac12x_f^2$, so it turns the total by the angle $x_f^2/2\hbar$. This does not change the brightness, but it depends on the destination. Move the detector by a small distance $dx$, and the angle grows by $x_f\,dx/\hbar$. The total makes a full turn when this is $2\pi$, that is, over a distance

$$
\lambda = \frac{2\pi\hbar}{x_f} = \frac{2\pi\hbar}{p} .
$$

In the last step, $p = mx_f/T$ is the momentum of a particle that travels from $0$ to $x_f$ in the time $T$, and $m = T = 1$. This is the :term[de Broglie wavelength]. Nobody put a wave into the calculation: it comes from the actions of the paths. It gets shorter further out, because a particle that has arrived there must have moved faster.

The next section gets rid of the cancellations. They are what makes the real-time path integral hard to compute: the answer is a small remainder of a sum of many large, opposing terms.

## Euclidean time

### Rotating time

In the real-time path integral every path has weight 1 in magnitude, and the answer comes from cancellations between phases. That is elegant, but hard to compute: a computer cannot estimate an integral of wildly oscillating terms by sampling.

The fix is the rotation of [Chapter 3](/chapter/causality-propagators#wick-rotation-a-first-look), now applied to time: set $t = -i\tau$, with $\tau$ real. This is :term[Euclidean time]. The evolution operator becomes $e^{-i\hat HT} = e^{-\hat H\beta}$ for $T = -i\beta$: a real exponential, not a phase.

:::::exercise{#ch6-euclidean-action title="The Euclidean action" kind="derivation"}
Substitute $t = -i\tau$ into $iS = i\int dt\,\big(\frac m2\big(\frac{dx}{dt}\big)^2 - V\big)$, so $dt = -i\,d\tau$. Write $u = dx/d\tau$.

::::step{type="latex" prefix="\Big(\frac{dx}{dt}\Big)^2 =" answer="-u^2"}
What does the squared velocity become?
::explain[$\frac{dx}{dt} = \frac{dx}{-i\,d\tau} = iu$, and $(iu)^2 = -u^2$.]
::::

::::step{type="latex" prefix="iS = i\int(-i\,d\tau)\Big(-\frac m2u^2 - V\Big) = -\int d\tau\,L_E,\qquad L_E =" answer="\frac{m}{2}u^2+V"}
Collect the factors. What is the Euclidean Lagrangian $L_E$?
::explain[$i\cdot(-i) = 1$, so $iS = \int d\tau\,\big(-\frac m2u^2 - V\big) = -\int d\tau\,\big(\frac m2u^2 + V\big)$. The kinetic and potential terms now add, like an energy.]
::::
:::::

The path integral in Euclidean time is

$$
\langle x_f|\,e^{-\hat H\beta}\,|x_i\rangle = \int\mathcal Dx\;e^{-S_E[x]}, \qquad S_E[x] = \int_0^\beta d\tau\,\Big(\frac m2\Big(\frac{dx}{d\tau}\Big)^2 + V(x)\Big).
$$

$S_E$ is the :term[Euclidean action]. The name comes from fields. There, the Minkowski combination $t^2 - \mathbf x^2$ becomes $-(\tau^2 + \mathbf x^2)$, and time and space enter as the four directions of ordinary Euclidean geometry.

### Weights you can sample

If $V \ge 0$, then $S_E \ge 0$, and every path has a real, positive weight $e^{-S_E}$. Divided by the total, the weights form a probability distribution over paths. Smooth paths near the bottom of the potential have small $S_E$ and are likely. Paths that jump around, or climb high in $V$, are exponentially unlikely. There is nothing left to cancel, so averages over paths can be estimated by drawing random paths with this probability, by Monte Carlo as in [Chapter 5](/chapter/scattering#three-bodies-and-the-dalitz-plot).

On a lattice of $N$ time slices with spacing $a$, the Euclidean action of a path is

$$
S_E = \sum_j\Big(\frac{m\,(x_{j+1}-x_j)^2}{2a} + a\,V(x_j)\Big).
$$

Read it as a classical object: a ring of $N$ beads, each joined to its neighbours by a spring of stiffness $m/a$, and each sitting in the potential $aV$. The quantum particle has become a classical necklace.

### A link to statistical mechanics

Now take the trace: set $x_f = x_i$ and integrate over it. The trace of $e^{-\beta\hat H}$ is the :term[partition function] of statistical mechanics, at temperature $1/\beta$ (with $k_B = 1$):

$$
Z(\beta) = \operatorname{Tr}e^{-\beta\hat H} = \sum_n e^{-\beta E_n} = \oint\mathcal Dx\;e^{-S_E[x]} .
$$

The integral runs over closed paths, $x(\beta) = x(0)$. So a quantum particle at temperature $T$ is the same as a classical ring of length $\beta = 1/T$ in Euclidean time, and thermal averages are averages over such rings. This is how chemists simulate the quantum motion of light nuclei, such as protons in water.

The same holds for fields. A quantum field in $d$ space dimensions, in Euclidean time, is a classical statistical system in $d + 1$ dimensions. Every result of statistical mechanics about magnets and phase transitions has a translation into quantum field theory, and back. The last section of this chapter uses it.

:::key
After $t = -i\tau$, the path integral is a sum of positive weights $e^{-S_E}$, exactly like a Boltzmann sum $e^{-E/k_BT}$. Quantum mechanics in Euclidean time *is* classical statistical mechanics in one more dimension, and both can be sampled by computer.
:::

## The ground state from Euclidean time

### Long times pick the ground state

Expand the Euclidean evolution in energy eigenstates:

$$
e^{-\hat H\tau} = \sum_n e^{-E_n\tau}\,|n\rangle\langle n| .
$$

Every excited state is suppressed by $e^{-(E_n-E_0)\tau}$ relative to the ground state. After a long Euclidean time, $\tau \gg 1/(E_1 - E_0)$, only the ground state is left. This is the trick of [Chapter 4](/chapter/feynman-diagrams#finding-the-interacting-vacuum), where a small imaginary part of $T$ projected onto the interacting vacuum. Here the whole time is imaginary, and the projection is complete. In particular $Z(\beta)\to e^{-\beta E_0}$ at low temperature, so the ground-state energy is $E_0 = -\lim_{\beta\to\infty}\frac1\beta\log Z$.

### The energy gap from a correlator

The path integral computes averages such as

$$
\langle x(\tau)x(0)\rangle = \frac{1}{Z}\oint\mathcal Dx\;x(\tau)\,x(0)\;e^{-S_E[x]} ,
$$

the correlation between the position at one Euclidean time and at another. In operator language, $x(\tau) = e^{\hat H\tau}\hat x\,e^{-\hat H\tau}$, the Heisenberg picture with $t = -i\tau$.

:::::exercise{#ch6-correlator title="The Euclidean correlator of the oscillator" kind="derivation"}
Take $\beta\to\infty$, so the average is in the ground state: $\langle x(\tau)x(0)\rangle = \langle0|\hat x\,e^{-(\hat H-E_0)\tau}\,\hat x|0\rangle$ for $\tau>0$.

::::step{type="choice"}
Insert $\sum_n|n\rangle\langle n|$ next to the exponential. What do you get?

- [x] $\sum_n|\langle0|\hat x|n\rangle|^2\,e^{-(E_n-E_0)\tau}$
- [ ] $\sum_n|\langle0|\hat x|n\rangle|^2\,e^{-iE_n\tau}$
- [ ] $\langle0|\hat x^2|0\rangle\,e^{-E_0\tau}$
::explain[Each state $|n\rangle$ that $\hat x$ can reach from the ground state contributes a decaying exponential. At large $\tau$ the slowest one wins: the lowest state with $\langle0|\hat x|n\rangle \ne 0$.]
::::

::::step{type="latex" prefix="\langle x(\tau)x(0)\rangle =" answer="\frac{1}{2m\omega}e^{-\omega\tau}"}
For the harmonic oscillator, $\hat x = (\hat a + \hat a^\dagger)/\sqrt{2m\omega}$ ([Chapter 0](/chapter/units-spacetime-oscillators#the-spectrum-from-algebra-alone)). Only $|1\rangle$ is reached, with $\langle0|\hat x|1\rangle = 1/\sqrt{2m\omega}$ and $E_1 - E_0 = \omega$. What is the correlator?
::::

::::step{type="latex" prefix="E_0 = m\omega^2\langle x^2\rangle =" answer="\frac{\omega}{2}"}
At $\tau = 0$ the correlator is $\langle x^2\rangle$. For the oscillator the average kinetic and potential energies are equal, so $E_0 = 2\langle V\rangle = m\omega^2\langle x^2\rangle$. What is $E_0$?
::explain[The zero-point energy of Chapter 0, now from an average over random paths.]
::::
:::::

$$
\langle x(\tau)x(0)\rangle = \frac{1}{2m\omega}\,e^{-\omega|\tau|} .
$$

The decay rate of a Euclidean correlator is an energy gap. In a field theory the same holds for the field: $\langle\varphi(\tau,\mathbf x)\varphi(0,\mathbf 0)\rangle$, summed over $\mathbf x$, decays as $e^{-m\tau}$, where $m$ is the mass of the lightest particle the field creates. You have met this already: outside the light cone, the amplitude $D$ of [Chapter 3](/chapter/causality-propagators#outside-the-light-cone) decays like $e^{-m\rho}$. In Euclidean space, every separation behaves like a spacelike one.

:::key
Euclidean correlators decay exponentially, and the decay rate is the energy of the first state the operator can reach. For a field at zero momentum, that is the mass of the particle. Measuring masses this way is the daily work of lattice simulations.
:::

### Paths on a computer

How do you draw random paths with probability proportional to $e^{-S_E}$? The :term[Metropolis algorithm] does it one bead at a time:

1. Pick a time slice $j$. Propose a new position $x_j' = x_j + \delta\,r$, with $r$ uniform in $[-1, 1]$.
2. Compute the change of action $\Delta S$. Only the two springs to the neighbours and the potential at $x_j$ change, so this is cheap.
3. Accept the move with probability $\min(1, e^{-\Delta S})$. Otherwise keep the old position.

One pass over all slices is a *sweep*. Moves that lower $S_E$ are always accepted, and moves that raise it are sometimes accepted. The rule satisfies *detailed balance*: the rate of moving from path $A$ to path $B$, divided by the rate back, is $e^{-S_E(B)}/e^{-S_E(A)}$. After enough sweeps the paths forget where they started (they *thermalise*) and are distributed with weight $e^{-S_E}$. Averages over many sweeps then estimate path-integral averages. Successive paths are correlated, so the error bars come from averaging over blocks of sweeps.

:::aside{title="In code"}
`new = x[j] + delta*rng.uniform(-1, 1)`, then `dS = S_local(new) - S_local(x[j])` and `if rng.random() < np.exp(-dS): x[j] = new`.
:::

:::applet{#euclidean-oscillator title="Monte Carlo paths in Euclidean time"}
- **Rough paths.** The sampled paths are jagged at every scale: from one slice to the next a path moves by about $\sqrt{a/m}$, so its "velocity" grows without limit as $a\to0$. Typical paths are random walks, not smooth trajectories. :preset[Try it]{pot=harmonic a=0.1 beta=20}
- **The histogram is the wavefunction squared.** After a few thousand sweeps, the histogram of $x$ over all slices matches the ground-state density $|\psi_0(x)|^2 = e^{-x^2}/\sqrt\pi$ (here $m = \omega = 1$). Random paths sample the wavefunction. :preset[Try it]{pot=harmonic a=0.25 beta=20}
- **The gap is a slope.** On the log scale the correlator is a straight line of slope $-1 = -(E_1 - E_0)$, and $\langle x^2\rangle\to\frac12$. The energy readout is the virial estimate $\langle V + \frac12xV'\rangle$, which tends to $E_0 = \frac12$. At large $\tau$ the correlator becomes smaller than its statistical noise, and the error bars grow: in real lattice simulations this limits how far a mass can be read off.
- **High temperature.** With a short ring, $\beta = 1$, excited states are not suppressed. The distribution widens to the thermal $\langle x^2\rangle = \frac12\coth\frac\beta2$, and the energy rises above $E_0$. :preset[Try it]{pot=harmonic a=0.05 beta=1}
- **Coarse slices.** With $a = 1$ the lattice is too coarse: $\langle x^2\rangle$ comes out about 10% below $\frac12$, and the gap about 4% below 1, however many sweeps you wait. These are lattice artefacts, and they vanish as $a\to0$. :preset[Try it]{pot=harmonic a=1 beta=40}
- **Tunnelling.** In a double well, the path sits in one well and now and then hops across the barrier: a quantum tunnelling event, seen in Euclidean time. The histogram has two peaks, and the correlator decays slowly, because $E_1 - E_0$ is the small tunnelling splitting. :preset[Try it]{pot=double f=1.4 a=0.2 beta=40}
- **Stuck in one well.** With deeper wells, hops become rare. The splitting $E_1 - E_0$ is so small that even $\beta = 40$ is not a long time, and the sampler can stay in one well for thousands of sweeps, leaving the histogram lopsided. Local updates are slow to explore regions separated by high barriers. :preset[Try it]{pot=double f=1.8 a=0.2 beta=40}
:::

## Fields and the generating functional

### The path integral for a field

For a field, the coordinate $x(t)$ becomes a value $\varphi(\mathbf x, t)$ at every point of space. On a lattice, as for the chain of [Chapter 1](/chapter/classical-fields#from-a-chain-of-masses-to-a-field), there is one variable per site, and the path integral has one integral per site per time slice. In the continuum, $\mathcal D\varphi$ means an integral over all field configurations in spacetime, and

$$
\langle\varphi_f|\,e^{-i\hat HT}\,|\varphi_i\rangle = \int\mathcal D\varphi\;e^{iS[\varphi]}, \qquad S = \int d^4x\,\Lag .
$$

Time-ordered correlation functions in the interacting vacuum, the objects of Chapter 4, are averages over field configurations:

$$
\langle\Omega|\,T\varphi(x_1)\varphi(x_2)\,|\Omega\rangle = \frac{\int\mathcal D\varphi\;\varphi(x_1)\varphi(x_2)\,e^{iS[\varphi]}}{\int\mathcal D\varphi\;e^{iS[\varphi]}},
$$

with the time integral taken to $\pm\infty(1-i\epsilon)$ to project onto $|\Omega\rangle$, as in the previous section.

:::::exercise{#ch6-time-order title="Why the path integral time-orders"}
::::step{type="choice"}
Inside the path integral $\varphi(x_1)$ and $\varphi(x_2)$ are ordinary numbers, so their order in the integrand does not matter. Why is the result a **time-ordered** product of operators?

- [x] Translating back to operators, each field value is attached to its own time slice, and the slices are always multiplied in time order
- [ ] Because $e^{iS}$ is a time-ordered exponential
- [ ] It is not: the path integral computes $\langle\varphi(x_1)\varphi(x_2)\rangle$ without time ordering
::explain[The field value at $t_1$ is the eigenvalue of $\hat\varphi$ on the slice at $t_1$. Rebuilding operators from the slices puts $e^{-i\hat H\epsilon}$ factors between them in time order, whichever field is written first.]
::::
:::::

### Sources and functional derivatives

As for the baby integral of [Chapter 4](/chapter/feynman-diagrams#a-field-theory-in-zero-dimensions), add a source $J(x)$ coupled to the field, $\Lag\to\Lag + J\varphi$. The result is the :term[generating functional]

$$
Z[J] = \int\mathcal D\varphi\;\exp\Big(iS[\varphi] + i\int d^4x\,J(x)\varphi(x)\Big).
$$

It is a functional: a number that depends on a whole function $J(x)$. Its derivative with respect to $J$ at one point is a :term[functional derivative], defined by $\frac{\delta J(y)}{\delta J(x)} = \delta^4(x-y)$. On a lattice, it is the ordinary partial derivative $\partial/\partial J_x$ with respect to the source at one site, divided by the volume of a cell. Each derivative brings down one field:

$$
\langle\Omega|\,T\varphi(x_1)\varphi(x_2)\,|\Omega\rangle = \frac{1}{Z[0]}\Big(-i\frac{\delta}{\delta J(x_1)}\Big)\Big(-i\frac{\delta}{\delta J(x_2)}\Big)Z[J]\,\Big|_{J=0} ,
$$

and in the same way for any number of fields. $Z[J]$ contains every correlation function of the theory.

### The free field is a Gaussian

For a free field everything can be computed, because the integral is Gaussian. It is cleanest in Euclidean space, where the action is

$$
S_E = \int d^4x_E\,\Big(\frac12(\partial_\mu\varphi)^2 + \frac12m^2\varphi^2\Big) = \int d^4x_E\,\frac12\,\varphi\,\big(-\partial^2 + m^2\big)\,\varphi ,
$$

with $(\partial_\mu\varphi)^2$ the sum of four squares, and the second form found by integrating by parts. On a lattice, $\varphi$ is a long vector of site values $\varphi_i$, and $-\partial^2 + m^2$ is a large symmetric matrix $A$. The generating functional is $Z_E[J] = \int d^N\varphi\,e^{-\frac12\varphi^{\mathsf T}A\varphi + J^{\mathsf T}\varphi}$.

:::::exercise{#ch6-gaussian title="The propagator from a Gaussian integral" kind="derivation"}
::::step{type="latex" prefix="\int d\varphi\;e^{-\frac12a\varphi^2 + J\varphi} = \sqrt{\frac{2\pi}{a}}\;e^{X},\quad X =" answer="\frac{J^2}{2a}"}
Start with one variable and $a > 0$. Complete the square and shift $\varphi$.
::hint[$-\frac12a\varphi^2 + J\varphi = -\frac12a\Big(\varphi - \frac Ja\Big)^2 + \ldots$]
::::

::::step{type="choice"}
Now $N$ variables and a symmetric, positive matrix $A$. What is $\int d^N\varphi\;e^{-\frac12\varphi^{\mathsf T}A\varphi + J^{\mathsf T}\varphi}$?

- [x] $(2\pi)^{N/2}(\det A)^{-1/2}\,e^{\frac12J^{\mathsf T}A^{-1}J}$
- [ ] $(2\pi)^{N/2}(\det A)^{-1/2}\,e^{\frac12J^{\mathsf T}AJ}$
- [ ] $(2\pi)^{N/2}(\det A)^{1/2}\,e^{-\frac12J^{\mathsf T}A^{-1}J}$
::explain[Rotate to the eigenvectors of $A$. The integral splits into $N$ one-variable integrals, one per eigenvalue $a_k$, each giving $\sqrt{2\pi/a_k}\,e^{J_k^2/2a_k}$. The product of the eigenvalues is $\det A$, and $\sum_kJ_k^2/a_k = J^{\mathsf T}A^{-1}J$.]
::::

::::step{type="choice"}
Take two derivatives, $\frac{1}{Z_E[0]}\frac{\partial^2Z_E[J]}{\partial J_i\,\partial J_j}$ at $J = 0$. What is $\langle\varphi_i\varphi_j\rangle$?

- [x] $(A^{-1})_{ij}$: the inverse of the matrix in the action
- [ ] $A_{ij}$
- [ ] $(\det A)^{-1/2}$
::explain[The first derivative brings down $(A^{-1}J)_i$, which vanishes at $J = 0$ unless the second derivative hits it. The second derivative gives $(A^{-1})_{ij}$.]
::::

::::step{type="latex" prefix="\tilde D_E(p) =" answer="\frac{1}{p^2+m^2}"}
In the continuum, $A = -\partial^2 + m^2$. Acting on a plane wave $e^{ip\cdot x}$ (Euclidean, so $p^2 = p_1^2 + \cdots + p_4^2$), $-\partial^2$ becomes $p^2$. What is $A^{-1}$ in momentum space?
::explain[So $\langle\varphi(x)\varphi(y)\rangle = D_E(x-y) = \int\frac{d^4p}{(2\pi)^4}\frac{e^{ip\cdot(x-y)}}{p^2+m^2}$: exactly the Wick-rotated Feynman propagator of Chapter 3.]
::::
:::::

The free generating functional is therefore

$$
Z_E[J] = Z_E[0]\;\exp\Big(\frac12\int d^4x\,d^4y\;J(x)\,D_E(x-y)\,J(y)\Big),
$$

with $\big(-\partial^2 + m^2\big)D_E(x) = \delta^4(x)$. The propagator is the inverse of the operator in the action, the Green's function of [Chapter 3](/chapter/causality-propagators#greens-functions). In Minkowski space the same steps give

$$
Z[J] = Z[0]\;\exp\Big(-\frac12\int d^4x\,d^4y\;J(x)\,D_F(x-y)\,J(y)\Big).
$$

One question remains: why $D_F$, and not the retarded or advanced Green's function? In Minkowski space, the Gaussian $e^{iS}$ only oscillates and does not decay, so the integral is not defined as it stands. Replacing $m^2$ by $m^2 - i\epsilon$ adds a factor $e^{-\epsilon\int\varphi^2/2}$ that makes it converge. That is the $i\epsilon$ of the Feynman propagator. It is also a slight rotation towards Euclidean time, which is why only $D_F$ can be Wick-rotated.

:::key
The free path integral is a Gaussian, and the propagator is the inverse of the operator in the action: $\langle\varphi(x)\varphi(y)\rangle = D_E(x-y)$, with $\tilde D_E = 1/(p_E^2+m^2)$ in Euclidean space. In Minkowski space, $Z[J] = Z[0]\,e^{-\frac12\int JD_FJ}$, and the convergence of the integral selects the Feynman $i\epsilon$.
:::

### Wick's theorem for free

Four derivatives of $e^{\frac12\int JD_EJ}$, at $J = 0$, give the four-point function. Each derivative either brings down a new factor $\int D_EJ$, or removes a $J$ from a factor already brought down, which leaves one propagator. At $J = 0$ only terms in which every $J$ has been removed survive. Those are exactly the ways to group the four points into pairs:

$$
\langle\varphi_1\varphi_2\varphi_3\varphi_4\rangle = D_{12}D_{34} + D_{13}D_{24} + D_{14}D_{23}, \qquad D_{ij} = D_E(x_i - x_j).
$$

This is [Wick's theorem](/chapter/feynman-diagrams#wicks-theorem), now as a property of Gaussian integrals, with no operators and no normal ordering.

## Perturbation theory from the path integral

### Interactions as derivatives

Add the interaction, $S_E\to S_E + \int d^4x\,\frac{\lambda}{4!}\varphi^4$. Inside the integral, $\varphi(x)$ can be produced by $\delta/\delta J(x)$ acting on $e^{\int J\varphi}$. So the interaction can be pulled out of the integral as a derivative:

$$
Z_E[J] = \exp\Big(-\frac{\lambda}{4!}\int d^4x\,\Big(\frac{\delta}{\delta J(x)}\Big)^4\Big)\;Z_{E,0}[J] .
$$

Expand the first exponential in powers of $\lambda$. Each term is a set of derivatives acting on the Gaussian $e^{\frac12\int JD_EJ}$, and the result is a sum over pairings: the Feynman diagrams of Chapter 4. The factors $\frac{1}{k!}\big(\frac{1}{4!}\big)^k$ come from the Taylor expansion, and the symmetry factors follow from them as before. In Euclidean space the rules have no $i$'s: each vertex gives $-\lambda$ and each propagator $1/(p_E^2 + m^2)$.

The baby integral of Chapter 4 is this formula in zero dimensions: spacetime is a single point, $J$ is a number, and $D_E = 1$.

:::::exercise{#ch6-baby-again title="The baby integral as a path integral" kind="derivation"}
In zero dimensions, $Z(\lambda) = \exp\big(-\frac{\lambda}{4!}\frac{d^4}{dJ^4}\big)\,e^{J^2/2}\Big|_{J=0}$.

::::step{type="number" answer="3" tol="0" prefix="\frac{d^4}{dJ^4}e^{J^2/2}\Big|_{J=0} ="}
The $J^4$ term of $e^{J^2/2}$ is $\frac{J^4}{8}$. What is the fourth derivative at $J = 0$?
::::

::::step{type="latex" prefix="Z(\lambda) = 1 + \lambda\times" answer="-\frac{1}{8}" suffix="+ O(\lambda^2)"}
What is the coefficient of $\lambda$?
::explain[$-\frac{1}{4!}\times3 = -\frac18$: the figure-eight with symmetry factor 8, as in [Chapter 4](/chapter/feynman-diagrams#counting-with-pictures).]
::::
:::::

### Bubbles, and connected diagrams

The normalisation $Z[J]/Z[0]$ removes the vacuum bubbles: they appear in the numerator and the denominator alike, as in [Chapter 4](/chapter/feynman-diagrams#bubbles-cancel). Chapter 4 also claimed that connected diagrams are generated by a logarithm. The path integral makes it precise. Define

$$
W[J] = \log Z[J] .
$$

Then $W[J]$ is the sum of the **connected** diagrams only, and its derivatives are the connected correlation functions. For example, $\frac{\delta^2W}{\delta J_1\delta J_2} = \langle\varphi_1\varphi_2\rangle - \langle\varphi_1\rangle\langle\varphi_2\rangle$. The reason is counting. A diagram made of $k$ copies of the same connected piece $C$ comes with an extra $1/k!$, from swapping the copies, so all diagrams together add up to $\sum_k C^k/k! = e^C$. With several kinds of connected piece, $Z = e^{C_1 + C_2 + \cdots}$, and $\log Z$ is their sum. For the free field, $W = \frac12\int JD_EJ$ is a single propagator, the only connected diagram.

In statistical mechanics, $\log Z = -F/T$, where $F$ is the free energy. Connected diagrams compute the free energy.

:::key
$Z[J]$ generates all correlation functions; $W[J] = \log Z[J]$ generates the connected ones. Vacuum bubbles cancel in $Z[J]/Z[0]$. Expanding the interaction as derivatives acting on a Gaussian gives the Feynman rules of Chapter 4 with no operators at all.
:::

### What the path integral buys

So far the path integral has reproduced Chapter 4 with less work. It also reaches further:

- **Fermions** (Chapter 9) need anticommuting variables. In the path integral they become integrals over Grassmann numbers, with the same Gaussian formulas.
- **Gauge fields** (Chapters 10 and 12) have redundant degrees of freedom. The path integral handles the redundancy far more simply than canonical quantisation.
- **Beyond perturbation theory.** On a lattice the path integral can be computed by Monte Carlo at any coupling. Next is a field on a lattice.

## Fields on a lattice

### A magnet in disguise

Put a scalar field on a square lattice in two Euclidean dimensions: one space and one Euclidean time, both cut into sites of spacing $a$. Measure lengths in units of $a$. The Euclidean action of $\varphi^4$ theory becomes

$$
S_E = \sum_x\Big(\frac12\sum_{\mu}(\varphi_{x+\hat\mu} - \varphi_x)^2 + \frac12m^2\varphi_x^2 + \frac{\lambda}{4!}\varphi_x^4\Big),
$$

where $\hat\mu$ steps to the next site in one of the two directions. Read it as statistical mechanics. Each site carries a real number $\varphi_x$, like a magnetic moment that can point up ($\varphi>0$) or down ($\varphi<0$) by any amount. The gradient term rewards neighbours that agree. The other two terms are a potential at each site.

If $m^2 < 0$, the potential at each site is a double well with minima at $\pm v$, $v = \sqrt{-6m^2/\lambda}$. Two effects compete. The coupling between neighbours wants the whole lattice in the same well. The random fluctuations, which the weights $e^{-S_E}$ allow, want each region to choose for itself. When the wells are deep enough, the coupling wins: the field picks one well everywhere, and its average, the *magnetisation* $M$, is nonzero. When they are shallow, the fluctuations win, and $M$ averages to zero. The change from one behaviour to the other is a :term[phase transition]. In the limit of very deep, narrow wells, $\varphi_x$ can only be $\pm v$, and the model becomes the Ising model of a magnet.

Classically, the field would order as soon as $m^2 < 0$. Fluctuations shift the transition to a negative value: for $\lambda = 6$ on the lattice below, it happens near $m^2 \approx -1.26$. In quantum language, the ordered phase has a vacuum with $\langle\varphi\rangle \ne 0$, which breaks the symmetry $\varphi\to-\varphi$ of the action. [Chapter 8](/chapter/symmetry-breaking) is about that.

:::applet{#lattice-phi4-2d title="φ⁴ theory on a two-dimensional lattice"}
- **Order from noise.** Starting from a random field at $m^2 = -1.6$, patches of each sign form, grow and merge. Eventually one sign wins, and $M$ settles near one of the dashed lines, though below $v$. Sometimes two stripes that wrap around the periodic lattice survive for a long time. :preset[Try it]{m2=-1.6 start=hot}
- **Disorder.** At $m^2 = 0$ the field is speckled noise. $M$ jitters around zero, and its histogram is a single narrow peak. :preset[Try it]{m2=0 start=hot}
- **Fluctuations win.** At $m^2 = -0.5$ each site already has two wells, at $\pm0.71$. Start from an ordered field: the order melts within a few hundred sweeps, and $M$ falls to zero. The classical prediction, order for any $m^2<0$, is wrong. :preset[Try it]{m2=-0.5 start=cold}
- **Near the transition.** At $m^2 = -1.26$ there are patches of every size, from single sites to the whole lattice. $M$ wanders slowly between signs, its histogram is broad, and the susceptibility is large. Every sweep changes little, because large patches take a long time to flip: *critical slowing down*. :preset[Try it]{m2=-1.26 start=hot}
- **Deep in the ordered phase.** At $m^2 = -2.4$ the field stays in one well, with small ripples around it. $M$ is steady and its histogram is a narrow peak away from zero. :preset[Try it]{m2=-2.4 start=cold}
:::

### Mass is an inverse length

In the disordered phase the correlation between two sites decays with their distance, $\langle\varphi_x\varphi_0\rangle\sim e^{-|x|/\xi}$. The length $\xi$ is the :term[correlation length]: in the applet, roughly the size of the patches. Now read the lattice as a quantum field theory, with one direction as Euclidean time. The previous section showed that correlators decay in Euclidean time as $e^{-m\tau}$, with $m$ the particle mass. So

$$
m = \frac{1}{\xi\,a} .
$$

Near the transition, $\xi$ grows to many lattice spacings, and the particle becomes light compared with $1/a$. This is how a continuum quantum field theory is reached from a lattice. Keep the physical mass $m$ fixed and let $a\to0$: then $\xi = 1/(ma)$ must grow without limit. The lattice must be tuned towards the :term[critical point], where $\xi\to\infty$. [Chapter 7](/chapter/renormalisation#wilsons-picture) develops this picture, the renormalisation group, and uses it to understand why infinities appear in loops and how they are tamed.

| Euclidean field theory | Statistical mechanics |
|---|---|
| weight $e^{-S_E}$ | Boltzmann weight $e^{-E/k_BT}$ |
| $Z = \int\mathcal D\varphi\,e^{-S_E}$ | partition function |
| $W = \log Z$ (connected diagrams) | $-F/k_BT$ (free energy) |
| $\langle\varphi\rangle$ | magnetisation |
| particle mass $m$ | inverse correlation length $1/\xi$ |
| continuum limit, $ma\to0$ | critical point, $\xi\to\infty$ |

## Check your understanding

:::::exercise{#ch6-thrown-ball title="Why one path?"}
::::step{type="choice"}
A ball is thrown across a room. In the path integral every path from the hand to the catcher contributes. Why do we see only one?

- [x] For a ball $S\gg\hbar$, so the phases $e^{iS/\hbar}$ of paths far from the classical one cancel; only paths near $\delta S = 0$ add up
- [ ] Paths other than the classical one have zero amplitude
- [ ] The ball is measured continuously, which forces it onto one path
::explain[All paths have the same magnitude. The classical path wins by interference, not by having a larger weight. Paths within about $\sqrt{\hbar T/m}$ of it still contribute, but for a ball that is far too small to see.]
::::
:::::

:::::exercise{#ch6-i-epsilon title="The iε and Euclidean time"}
::::step{type="choice"}
Why does the real-time path integral of a free field need the $i\epsilon$ in $m^2 - i\epsilon$?

- [x] Without it, $e^{iS}$ only oscillates and the Gaussian integral over $\varphi$ does not converge; the $i\epsilon$ adds a damping factor $e^{-\epsilon\int\varphi^2/2}$
- [ ] To make the action real
- [ ] To make the field causal, so that it gives the retarded propagator
::explain[The damping is a small step towards Euclidean time, where $e^{-S_E}$ decays by itself. It selects the Feynman propagator $D_F$, not $D_R$.]
::::
:::::

:::::exercise{#ch6-gap-number title="An energy gap from a correlator"}
A long Monte Carlo run gives $\langle x(\tau)x(0)\rangle = 0.0300$ at $\tau = 1.0$ and $0.0135$ at $\tau = 2.0$, with $\beta$ much larger than both.

::::step{type="number" answer="0.80" tol="2%" prefix="E_1 - E_0 ="}
Assume one state dominates at these times. What is the energy gap?
::explain[$e^{-(E_1-E_0)\times1.0} = 0.0135/0.0300$, so $E_1 - E_0 = \ln(0.0300/0.0135) = 0.80$.]
::::
:::::

:::::exercise{#ch6-oscillator-numbers title="The oscillator in numbers"}
An oscillator has $m = 1$ and $\omega = 2$.

::::step{type="number" answer="0.25" tol="1%" prefix="\langle x^2\rangle ="}
What should a Monte Carlo run at large $\beta$ and small $a$ give for $\langle x^2\rangle$?
::::

::::step{type="number" answer="1" tol="1%" prefix="E_0 ="}
What ground-state energy follows from it?
::explain[$\langle x^2\rangle = 1/2m\omega = 0.25$, and $E_0 = m\omega^2\langle x^2\rangle = 4\times0.25 = 1 = \omega/2$.]
::::
:::::

:::::exercise{#ch6-high-temperature title="A hot particle"}
::::step{type="choice"}
At high temperature, $\beta$ is small. What happens to the closed paths in $Z = \oint\mathcal Dx\,e^{-S_E}$, and what does it mean?

- [x] They are short in $\tau$, and the springs keep them within about $\sqrt{\beta/m}$ of one point; the particle behaves as a classical point particle
- [ ] They become long and wander far, so quantum effects grow
- [ ] They become straight lines, the classical trajectories
::explain[The spread $\sqrt{\beta/m} = \sqrt{\hbar^2/mk_BT}$ is the thermal wavelength. When it is small compared with the scale on which $V$ changes, each ring sees a single value of $V$, and $Z$ reduces to the classical $\int dx\,e^{-\beta V(x)}$ times a constant.]
::::
:::::

:::::exercise{#ch6-six-fields title="Six fields"}
::::step{type="number" answer="15" tol="0"}
How many terms does $\frac{\delta^6}{\delta J_1\cdots\delta J_6}e^{\frac12\int JD_EJ}$ have at $J = 0$?
::explain[One for each way to split six points into three pairs: $5\times3\times1 = 15$, as in Chapter 4.]
::::
:::::

:::::exercise{#ch6-log-z title="Connected vacuum diagrams"}
The baby integral is $Z(\lambda) = 1 - \frac{\lambda}{8} + \frac{35}{384}\lambda^2 + \ldots$

::::step{type="latex" prefix="\log Z = -\frac{\lambda}{8} + \lambda^2\times" answer="\frac{1}{12}" suffix="+ \ldots"}
Expand $\log(1 + y) = y - \frac{y^2}{2} + \ldots$ to second order in $\lambda$.
::explain[$\frac{35}{384} - \frac12\cdot\frac{1}{64} = \frac{35 - 3}{384} = \frac{1}{12}$. Of the three second-order diagrams in [Chapter 4](/chapter/feynman-diagrams#counting-with-pictures), the two figure-eights ($\frac1{128}$) are disconnected and drop out. The double eight and the melon remain: $\frac1{16} + \frac1{48} = \frac1{12}$.]
::::
:::::

:::::exercise{#ch6-two-dimensions title="Units in two dimensions"}
In $d$ spacetime dimensions the action $\int d^dx\,\big(\frac12(\partial\varphi)^2 + \frac{\lambda}{4!}\varphi^4\big)$ is dimensionless, and $[d^dx] = -d$.

::::step{type="number" answer="0" tol="0" prefix="[\varphi] ="}
What is the dimension of $\varphi$ in $d = 2$?
::::

::::step{type="number" answer="2" tol="0" prefix="[\lambda] ="}
What is the dimension of $\lambda$ in $d = 2$?
::explain[$[\partial] = 1$, so $[(\partial\varphi)^2] = 2 + 2[\varphi] = d$ gives $[\varphi] = (d-2)/2 = 0$. Then $[\lambda\varphi^4] = [\lambda] = 2$. In the lattice applet $\lambda = 6$ means $6/a^2$: on a lattice all quantities are measured in units of $a$.]
::::
:::::

## Summary

| Object | Meaning | Formula |
|---|---|---|
| $\int\mathcal Dx\,e^{iS}$ | path integral | $\langle x_f\vert e^{-iHT}\vert x_i\rangle$ |
| $S_E$ | Euclidean action, $t = -i\tau$ | $\int d\tau\big(\frac m2\dot x^2 + V\big)$ |
| $Z(\beta)$ | partition function | $\operatorname{Tr}e^{-\beta H} = \oint\mathcal Dx\,e^{-S_E}$ |
| $\langle x(\tau)x(0)\rangle$ | Euclidean correlator | $\sum_n\vert\langle0\vert x\vert n\rangle\vert^2e^{-(E_n-E_0)\tau}$; $\frac{1}{2m\omega}e^{-\omega\vert\tau\vert}$ for the oscillator |
| $Z[J]$ | generating functional | free: $Z[0]\,e^{-\frac12\int JD_FJ}$, or $Z_E[0]\,e^{\frac12\int JD_EJ}$ |
| $W[J]$ | connected correlators | $\log Z[J]$ |
| $\tilde D_E(p)$ | Euclidean propagator | $\frac{1}{p_E^2+m^2}$, the inverse of $-\partial^2 + m^2$ |
| $\xi$ | correlation length | $m = 1/(\xi a)$ |

Three ideas to carry forward:

1. A quantum amplitude is a sum over all histories, each weighted by $e^{iS}$. Classical physics is the stationary-phase limit, and the free propagator is the inverse of the operator in the action.
2. In Euclidean time the weights become $e^{-S_E}$, positive and real. Quantum field theory turns into statistical mechanics in one more dimension. Correlators decay as $e^{-m\tau}$, so masses can be read off a simulation.
3. Perturbation theory is derivatives acting on a Gaussian: the diagrams and symmetry factors of Chapter 4 come out of a Taylor series. $Z[J]$ generates all correlators, and $\log Z$ the connected ones.

**Next ([Chapter 7](/chapter/renormalisation)):** the loop diagrams of Chapter 5 diverge. Chapter 7 regulates them, absorbs the divergences into the couplings, and finds that the couplings must change with the energy scale. The lattice comes back as Wilson's picture of renormalisation: integrating out short distances, with the critical point of this chapter as its fixed point.
