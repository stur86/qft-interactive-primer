---
number: 1
slug: classical-fields
title: "Classical field theory: from a chain of masses to the Klein–Gordon field"
short: Classical fields
part: I. Free scalar fields
summary: The continuum limit, Lagrangian densities, the field Euler–Lagrange equation, the Klein–Gordon equation, wave packets, and Noether's theorem.
---

[Chapter 0](/chapter/units-spacetime-oscillators) ended with a chain of masses whose long waves obey $\omega^2 \approx \mu^2 + q^2$. This chapter shrinks the spacing between the masses to zero and turns the chain into a **field**. On the way we build the machinery the rest of the book runs on:

- the :term[Lagrangian density], and the field equations that follow from it;
- the :term[Klein–Gordon equation], whose dispersion relation $\omega^2 = k^2 + m^2$ already contains the energy–momentum relation of the particles it will describe;
- :term[Noether's theorem], which turns symmetries into conservation laws.

Everything here is classical. $\hbar$ appears only when we interpret a result.

## From a chain of masses to a field

### What to hold fixed as the spacing shrinks

Start from the chain of Chapter 0, now keeping all constants: masses $m$, springs $k$ between neighbours, and a spring $m\mu^2$ to the ground. Mass $j$ sits at $X_j = ja$, where $a$ is the spacing, and $x_j(t)$ is its displacement:

$$
L = \sum_j \left[ \frac{m}{2}\dot x_j^2 - \frac{k}{2}\,(x_{j+1}-x_j)^2 - \frac{m\mu^2}{2}\,x_j^2 \right].
$$

We want $a \to 0$ without changing what happens at long wavelengths. So the *material* must stay the same while we cut it more finely. Two properties describe the material:

- **Mass per unit length**, $\rho = m/a$. Halve the spacing, and each mass must halve.
- **Stiffness**, $\kappa = ka$. Springs in series get softer: $n$ identical springs have total constant $k/n$. A piece of length $\ell$ holds $\ell/a$ springs, so its stiffness is $ka/\ell$. The product $ka$ does not depend on how finely we cut.

So the limit is $m = \rho a \to 0$ and $k = \kappa/a \to \infty$, with $\rho$ and $\kappa$ fixed. Substitute and pull one factor of $a$ out of every term:

$$
L = \sum_j a \left[ \frac{\rho}{2}\,\dot x_j^2 - \frac{\kappa}{2}\left(\frac{x_{j+1}-x_j}{a}\right)^2 - \frac{\rho\mu^2}{2}\,x_j^2 \right].
$$

This is a Riemann sum. Rename the displacement of the mass at $X_j$ as the value of a function there, $x_j(t) \equiv \varphi(t, X_j)$. As $a\to 0$, $\sum_j a\, f(X_j) \to \int dx\, f(x)$ and the difference quotient becomes $\partial_x\varphi$:

$$
L = \int dx \left[ \frac{\rho}{2}(\partial_t\varphi)^2 - \frac{\kappa}{2}(\partial_x\varphi)^2 - \frac{\rho\mu^2}{2}\varphi^2 \right].
$$

Two of the constants are only units. Rescale $\varphi \to \varphi/\sqrt\rho$ (the overall size of a field is a convention until something measures it). The remaining constant $v = \sqrt{\kappa/\rho}$ is the sound speed; measure distance in units where $v=1$. What remains is

$$
L = \int dx\; \Lag, \qquad \Lag = \tfrac12(\partial_t\varphi)^2 - \tfrac12(\partial_x\varphi)^2 - \tfrac12\mu^2\varphi^2 .
$$

The integrand $\Lag$ is the Lagrangian density. Each term is a piece of the chain: kinetic energy of the masses; energy in the springs between neighbours (now the cost of the field *varying in space*); and energy in the springs to the ground.

:::key
A field is a mechanical system with one degree of freedom at every point of space. The discrete label $j$ becomes the continuous label $x$, and the coordinate $x_j(t)$ becomes the field value $\varphi(t,x)$. Position is no longer a dynamical variable: it is the index that says which degree of freedom you mean.
:::

:::aside{title="In code"}
A field on a computer *is* the chain: an array `phi[j]` with spacing `a`. Integrals are `a * sum(...)` and derivatives are `(phi[j+1] - phi[j]) / a`. The continuum is what this code approximates as `a → 0`.
:::

### Three dimensions, and a surprise symmetry

Picture a mattress: a 3D grid of masses with springs to neighbours in every direction. The same limit gives one spring term per direction, so $(\partial_x\varphi)^2$ becomes $(\nabla\varphi)^2$. Renaming $\mu\to m$:

$$
\Lag = \tfrac12(\partial_t\varphi)^2 - \tfrac12(\nabla\varphi)^2 - \tfrac12 m^2\varphi^2
= \tfrac12\,\partial_\mu\varphi\,\partial^\mu\varphi - \tfrac12 m^2\varphi^2 .
$$

Every index is contracted, so $\Lag$ is a :term[Lorentz scalar]. That is surprising. The discrete mattress has a preferred rest frame: the one where the grid is at rest. The continuum $\Lag$ has none. The symmetry appeared only because we kept long wavelengths and threw away the grid, with the sound speed playing the role of $c$. At wavelengths near the grid spacing the lattice dispersion relation $\omega^2 = \mu^2 + 4\sin^2(q/2)$ bends away from $\omega^2 = \mu^2 + q^2$, and the rest frame shows itself again.

QFT turns this around. We do not assume a medium. We *postulate* the Lorentz-invariant $\Lag$, and $c$ is the speed of light. The chain is scaffolding: it gives intuition for each term, and it returns later as a tool, because putting a field on a lattice is how you simulate it ([Chapter 6](/chapter/path-integrals#fields-on-a-lattice)) and how you control its infinities ([Chapter 7](/chapter/renormalisation#a-cutoff)).

### What the limit throws away

A chain with spacing $a$ cannot carry a wave shorter than two sites. Wavenumbers are limited to $|k|\le\pi/a$ (the edge of the :term[Brillouin zone]), and the dispersion relation is

$$
\omega_{\text{lat}}^2 = \mu^2 + \frac{4}{a^2}\sin^2\frac{ka}{2} \;\xrightarrow{\;ka\,\ll\,1\;}\; \mu^2 + k^2 .
$$

The limit $a\to0$ at fixed $k$ makes the approximation exact for every $k$. It also adds new modes at ever shorter wavelengths, so a field has infinitely many degrees of freedom per unit length. Classically this is harmless. In quantum mechanics each mode has zero-point fluctuations, and summing infinitely many of them gives the infinities of [Chapter 7](/chapter/renormalisation#where-it-diverges), where the spacing $a$ comes back as a :term[cutoff].

:::applet{#continuum-limit title="What the continuum limit keeps"}
- **Long waves are fine.** With $ka \lesssim 0.5$ (more than about 12 sites per wavelength), the dots sit on the grey curve and the two frequencies agree to about 1%. :preset[Try it]{a=0.5 k=0.8 m=0}
- **Short waves lag.** As $ka$ approaches $\pi$, the lattice frequency falls below the continuum one and the dots drift behind the grey wave. At $ka = \pi$, neighbouring masses move in opposite directions: the fastest the lattice can oscillate. :preset[Try it]{a=1 k=3.1 m=0}
- **Beyond the zone edge, nothing new.** Push $k$ past $\pi/a$. The dots now trace the orange curve, a longer wave, sometimes moving the other way. Samples one site apart cannot tell $k$ from $k - 2\pi/a$: :term[aliasing], the same effect that makes wagon wheels spin backwards on film. :preset[Try it]{a=1 k=4.5 m=0}
- **The continuum limit.** Shrink $a$. The zone edge $\pi/a$ moves right, and any fixed $k$ ends up in the well-described region.
:::

### Units: the field has a dimension

:::::exercise{#ch1-dims title="Dimensions of fields and couplings"}
With $\hbar=1$ the action $S = \int d^dx\,\Lag$ is dimensionless, and $d^dx$ has mass dimension $-d$. Work in $d$ spacetime dimensions.

::::step{type="latex" prefix="[\Lag] =" answer="d"}
What is the mass dimension of $\Lag$?
::::

::::step{type="latex" prefix="[\varphi] =" answer="\frac{d-2}{2}"}
A derivative has dimension 1. From the term $\tfrac12(\partial\varphi)^2$, what is the dimension of $\varphi$?
::hint[$2 + 2[\varphi] = d$.]
::::

::::step{type="number" answer="1" tol="0.001"}
So in our $d=4$ world, what is $[\varphi]$?
::explain[A scalar field in four dimensions is measured in units of energy. Then $\tfrac12 m^2\varphi^2$ forces $[m]=1$: $m$ really is a mass.]
::::

::::step{type="latex" prefix="[\lambda] =" answer="4-d"}
Now add an interaction $\frac{\lambda}{4!}\varphi^4$. What is the dimension of $\lambda$, in $d$ dimensions?
:::explain
$[\lambda] + 4[\varphi] = d$, so $[\lambda] = d - 2(d-2) = 4-d$: dimensionless in $d=4$. A term $g\varphi^6$ in $d=4$ gives $[g] = -2$. A coupling with negative mass dimension has an effect that grows with energy, like $(E/M)^2$. [Chapter 7](/chapter/renormalisation#what-the-dimension-of-a-coupling-says) shows that this is what separates renormalisable from non-renormalisable interactions.
:::
::::
:::::

## The action principle for fields

### The action, and what is allowed in it

As in mechanics, the dynamics come from extremising the :term[action], now an integral over spacetime:

$$
S = \int dt\, L = \int d^4x\; \Lag\big(\varphi, \partial_\mu\varphi\big).
$$

The form $\Lag(\varphi,\partial_\mu\varphi)$ has three restrictions built in, each for a reason:

- **:term[Locality].** $\Lag$ at a point depends only on the field and its derivatives at that point. On the chain this came from springs joining only neighbours. A term like $\int\!\!\int \varphi(x)K(x-y)\varphi(y)$ would let distant points act on each other instantly, which relativity forbids.
- **First derivatives only.** $L(q,\dot q)$ gives second-order equations, so the state at one time is $(\varphi, \dot\varphi)$ everywhere. Higher-derivative Lagrangians generally have energy with no lower bound, so we leave them out.
- **Lorentz invariance.** $d^4x$ is invariant, so $S$ is invariant exactly when $\Lag$ is a Lorentz scalar. From one scalar field and its first derivatives, the only scalars are $\partial_\mu\varphi\,\partial^\mu\varphi$ and functions of $\varphi$.

So the most general Lagrangian for one scalar field (with at most two derivatives) is

$$
\Lag = \tfrac12\,\partial_\mu\varphi\,\partial^\mu\varphi - V(\varphi).
$$

When $V = \tfrac12 m^2\varphi^2$, the equations of motion are linear. Solutions superpose, normal modes never exchange energy, and after quantisation particles never scatter: a **free theory**. Terms like $\varphi^3$ or $\varphi^4$ make the equations nonlinear and couple the modes: **interactions**, the subject of Part II.

### Deriving the field equations

:::::exercise{#ch1-el title="The field Euler–Lagrange equation" kind="derivation"}
Change the field by a small amount, $\varphi \to \varphi + \delta\varphi$, with $\delta\varphi = 0$ on the boundary of the region (the field version of fixing the endpoints of a path).

::::step{type="choice"}
To first order, how does $S$ change?

- [x] $\delta S = \int d^4x \left[ \frac{\partial\Lag}{\partial\varphi}\,\delta\varphi + \frac{\partial\Lag}{\partial(\partial_\mu\varphi)}\,\partial_\mu(\delta\varphi) \right]$
- [ ] $\delta S = \int d^4x\, \frac{\partial\Lag}{\partial\varphi}\,\delta\varphi$
- [ ] $\delta S = \int d^4x\, \partial_\mu\Lag\,\delta\varphi$
:::explain
Both arguments of $\Lag$ change. Here $\partial\Lag/\partial(\partial_\mu\varphi)$ means: treat the four numbers $\partial_0\varphi,\dots,\partial_3\varphi$ as independent variables of $\Lag$ (as $q$ and $\dot q$ are independent in $L(q,\dot q)$), and differentiate. $\mu$ is summed.
:::
::::

::::step{type="choice"}
The second term has a derivative of $\delta\varphi$. Integrate it by parts. The result is a total divergence $\partial_\mu\big(\frac{\partial\Lag}{\partial(\partial_\mu\varphi)}\delta\varphi\big)$ plus $-\partial_\mu\big(\frac{\partial\Lag}{\partial(\partial_\mu\varphi)}\big)\delta\varphi$. What happens to the total divergence?

- [ ] It is zero because $\Lag$ is a scalar
- [x] By Gauss's theorem it becomes a surface term on the boundary, where $\delta\varphi = 0$, so it vanishes
- [ ] It cancels against the $\partial\Lag/\partial\varphi$ term
::::

::::step{type="choice"}
Now $\delta S = \int d^4x \left[ \frac{\partial\Lag}{\partial\varphi} - \partial_\mu\frac{\partial\Lag}{\partial(\partial_\mu\varphi)} \right]\delta\varphi$. Why must the bracket vanish at every point?

- [x] Because $\delta S = 0$ for *every* $\delta\varphi$, including ones concentrated near a single point
- [ ] Because $\delta\varphi$ is constant
- [ ] Because of Lorentz invariance
:::explain
So the field equation is
$$
\partial_\mu\!\left(\frac{\partial\Lag}{\partial(\partial_\mu\varphi)}\right) - \frac{\partial\Lag}{\partial\varphi} = 0 .
$$
:::
::::
:::::

:::key
The field Euler–Lagrange equation is the particle one, $\frac{d}{dt}\frac{\partial L}{\partial\dot q} - \frac{\partial L}{\partial q} = 0$, with $\frac{d}{dt}$ replaced by $\partial_\mu$ summed over all four coordinates. Time and space enter on an equal footing, so if $\Lag$ is a Lorentz scalar the equation is automatically Lorentz covariant.
:::

### A cross-check on the lattice

You can also take the limit in the other order: first derive the equations of motion for the discrete chain, then let $a\to0$. Mass $j$ appears in two spring terms, one on each side, which gives a second difference:

$$
\rho a\,\ddot x_j = \frac{\kappa}{a}\big(x_{j+1} - 2x_j + x_{j-1}\big) - \rho a\,\mu^2 x_j
\quad\Longrightarrow\quad
\ddot x_j = v^2\,\frac{x_{j+1}-2x_j+x_{j-1}}{a^2} - \mu^2 x_j \;\xrightarrow{\;a\to0\;}\; \partial_t^2\varphi = v^2\,\partial_x^2\varphi - \mu^2\varphi .
$$

The field equation gives the same result (next section). Discretising and varying commute: the field Euler–Lagrange equation is "one Newton's law per point", written without the lattice.

## The Klein–Gordon equation

### Deriving it

:::::exercise{#ch1-kg title="From the Lagrangian to Klein–Gordon" kind="derivation"}
Take $\Lag = \tfrac12\eta^{\alpha\beta}\,\partial_\alpha\varphi\,\partial_\beta\varphi - \tfrac12m^2\varphi^2$ (the metric written out, so only lower-index derivatives appear).

::::step{type="choice"}
Differentiate with respect to $\partial_\mu\varphi$. The derivative hits each of the two factors once, with $\partial(\partial_\alpha\varphi)/\partial(\partial_\mu\varphi) = \delta_\alpha^\mu$. What is $\partial\Lag/\partial(\partial_\mu\varphi)$?

- [ ] $\tfrac12\partial^\mu\varphi$
- [x] $\partial^\mu\varphi$
- [ ] $2\partial^\mu\varphi$
:::explain
$\tfrac12\eta^{\alpha\beta}\big(\delta^\mu_\alpha\,\partial_\beta\varphi + \partial_\alpha\varphi\,\delta^\mu_\beta\big) = \tfrac12\big(\partial^\mu\varphi + \partial^\mu\varphi\big) = \partial^\mu\varphi$. The two terms are equal because $\eta$ is symmetric: that is why the $\tfrac12$ is the standard normalisation for a real field.
:::
::::

::::step{type="latex" prefix="\frac{\partial\Lag}{\partial\varphi} =" answer="-m^2\varphi"}
What is $\partial\Lag/\partial\varphi$?
::::

::::step{type="latex" prefix="\ddot\varphi - \nabla^2\varphi =" answer="-m^2\varphi"}
Put both into the field equation: $\partial_\mu\partial^\mu\varphi + m^2\varphi = 0$. Written out with $\Box = \partial_t^2 - \nabla^2$, what is $\ddot\varphi - \nabla^2\varphi$?
:::explain
$$
(\Box + m^2)\,\varphi = 0 .
$$
This is the Klein–Gordon equation. In 1+1 dimensions it is exactly the chain equation above, with $v=1$ and $\mu=m$. With units restored, $\frac{1}{c^2}\ddot\varphi - \nabla^2\varphi + \big(\frac{mc}{\hbar}\big)^2\varphi = 0$: the mass enters as an inverse length, the Compton wavelength. On the mattress, it is the spring to the ground.
:::
::::
:::::

### Plane waves and the dispersion relation

:::::exercise{#ch1-dispersion title="The milestone: the dispersion relation" kind="derivation"}
The equation is linear with constant coefficients, so try a plane wave $\varphi = e^{-i(\omega t - \mathbf k\cdot\mathbf x)}$.

::::step{type="latex" prefix="\omega^2 =" answer="k^2+m^2"}
Each $\partial_t$ brings down $-i\omega$ and each $\nabla$ brings down $i\mathbf k$. So $(-\omega^2 + \mathbf k^2 + m^2)\varphi = 0$. Solve for $\omega^2$ (write $k^2$ for $\mathbf k^2$).
:::explain
$\omega^2 = \mathbf k^2 + m^2$. With $E=\hbar\omega$ and $\mathbf p = \hbar\mathbf k$ this is $E^2 = \mathbf p^2 + m^2$, the relativistic energy–momentum relation. A purely classical wave equation already knows the relation its quanta will obey; quantisation only adds that energy comes in lumps of $\hbar\omega$.
:::
::::

::::step{type="latex" prefix="\omega_{\min} =" answer="m"}
What is the lowest frequency any solution can have?
:::explain
$\omega = m$, at $\mathbf k = 0$: the whole field oscillating in unison against the springs to the ground. There is a **gap**. After quantisation, the cheapest excitation is a particle at rest, costing energy $m$.
:::
::::
:::::

Notice also the two signs, $\omega = \pm\sqrt{\mathbf k^2+m^2}$. For a real field this is not a problem: $e^{-i\omega t}$ and $e^{+i\omega t}$ appear together as complex-conjugate pairs, like $a\,e^{-i\omega t}$ and $a^* e^{i\omega t}$ for the oscillator. After quantisation one becomes an annihilation operator and the other a creation operator.

### One oscillator per wavenumber

Now make the oscillator structure explicit. Write the field as a Fourier integral,

$$
\varphi(t,\mathbf x) = \int\frac{d^3k}{(2\pi)^3}\; e^{i\mathbf k\cdot\mathbf x}\;\tilde\varphi(t,\mathbf k).
$$

Under this transform $\nabla \to i\mathbf k$, so Klein–Gordon becomes, separately for each $\mathbf k$,

$$
\ddot{\tilde\varphi}(t,\mathbf k) = -\big(\mathbf k^2+m^2\big)\,\tilde\varphi(t,\mathbf k) = -\omega_{\mathbf k}^2\,\tilde\varphi(t,\mathbf k).
$$

Each Fourier component is an independent harmonic oscillator with frequency $\omega_{\mathbf k} = \sqrt{\mathbf k^2+m^2}$. Fourier modes are the normal modes of the field, as $\sin(qj)$ were for the chain; translation invariance is the reason in both cases.

:::aside{title="In code"}
For a translation-invariant system, `numpy.fft.fft` *is* the normal-mode transform. You do not need `eigh`: the FFT diagonalises any matrix that depends only on $i-j$.
:::

Since $\varphi$ is real, $\tilde\varphi(t,-\mathbf k) = \tilde\varphi(t,\mathbf k)^*$. Using the complex amplitude of Chapter 0 for each mode, the general solution is

$$
\varphi(t,\mathbf x) = \int\frac{d^3k}{(2\pi)^3}\,\frac{1}{\sqrt{2\omega_{\mathbf k}}}\Big( a_{\mathbf k}\, e^{-i\omega_{\mathbf k}t + i\mathbf k\cdot\mathbf x} + a_{\mathbf k}^*\, e^{+i\omega_{\mathbf k}t - i\mathbf k\cdot\mathbf x} \Big).
$$

The $1/\sqrt{2\omega}$ is the same factor as in $\hat x = (\hat a + \hat a^\dagger)/\sqrt{2m\omega}$. With it, the total energy takes the oscillator form $\int\frac{d^3k}{(2\pi)^3}\,\omega_{\mathbf k}\,|a_{\mathbf k}|^2$.

:::key
A free field is a continuum of independent harmonic oscillators, one per wavevector $\mathbf k$, with frequency $\omega_{\mathbf k} = \sqrt{\mathbf k^2+m^2}$. The complex number $a_{\mathbf k}$ is the classical amplitude of mode $\mathbf k$. Chapter 2 makes each $a_{\mathbf k}$ an operator, exactly as in Chapter 0, and one quantum of mode $\mathbf k$ becomes one particle with momentum $\mathbf k$ and energy $\omega_{\mathbf k}$.
:::

### The Hamiltonian

The momentum conjugate to the field at each point is defined as in mechanics, $\pi(t,\mathbf x) = \partial\Lag/\partial\dot\varphi = \dot\varphi$. The :term[Hamiltonian density] $\Ham = \pi\dot\varphi - \Lag$ is

$$
\Ham = \tfrac12\pi^2 + \tfrac12(\nabla\varphi)^2 + \tfrac12 m^2\varphi^2, \qquad H = \int d^3x\;\Ham .
$$

The three terms are the three kinds of energy in the mattress: masses moving, springs between neighbours, springs to the ground. All are non-negative, so the energy has a lower bound, with minimum $H=0$ at $\varphi=0$: the classical vacuum. This fixes the overall sign of $\Lag$: the time-derivative term must be a positive kinetic energy.

Hamilton's equations, $\dot\varphi = \pi$ and $\dot\pi = \nabla^2\varphi - m^2\varphi$, give Klein–Gordon again. This is the form that Chapter 2 quantises, by imposing a commutator between $\varphi$ and $\pi$ at each point.

### What the Klein–Gordon equation is not

The equation was first written in 1926 as a relativistic Schrödinger equation: put $E\to i\partial_t$, $\mathbf p\to -i\nabla$ into $E^2 = \mathbf p^2+m^2$, and read $\psi$ as a one-particle wavefunction. That reading fails. The natural conserved density, $i(\psi^*\partial_t\psi - \psi\,\partial_t\psi^*)$, can be negative, so it cannot be a probability. And the negative-frequency solutions look like negative-energy states.

Here $\varphi$ is a real classical field, like the displacement of a mattress. It is not a probability amplitude. The quantum states will live in :term[Fock space], and $\varphi$ will become an operator. The failed "probability density" has a happy ending too: below it reappears as the conserved **charge** of a complex field, which may be negative because antiparticles carry the opposite charge.

## Waves: phase velocity, group velocity, spreading

### Two velocities

A dispersion relation $\omega(k)$ gives two velocities, which answer different questions (take one space dimension):

- The :term[phase velocity] $v_p = \omega/k$: the speed of the crests of one plane wave.
- The :term[group velocity] $v_g = d\omega/dk$: the speed of the envelope of a packet built from a narrow band of wavenumbers.

:::::exercise{#ch1-velocities title="Phase and group velocity of Klein–Gordon" kind="derivation"}
Take $\omega = \sqrt{k^2+m^2}$.

::::step{type="latex" prefix="v_g = \frac{d\omega}{dk} =" answer="\frac{k}{\sqrt{k^2+m^2}}"}
Differentiate.
::::

::::step{type="latex" prefix="v_p\,v_g =" answer="1"}
And the product of the two velocities?
:::explain
$v_p = \sqrt{k^2+m^2}/k \ge 1$ and $v_g = k/\omega \le 1$, with $v_p v_g = 1$. The group velocity $k/\omega = p/E$ is exactly the velocity of a relativistic particle with momentum $p$ and energy $E$. The phase velocity is faster than light whenever $m>0$, but an infinite plane wave looks the same everywhere at all times, so its crests carry no information. To send a signal you must build a packet, and the packet moves at $v_g$.
:::
::::
:::::

### Wave packets, and why they spread

Build a packet from wavenumbers near $k_0$, with a Gaussian weight of width $1/\sigma$:

$$
\Phi(t,x) = \int\frac{dk}{2\pi}\; e^{-\sigma^2(k-k_0)^2/2}\; e^{i(kx - \omega(k)t)}, \qquad \varphi = \operatorname{Re}\Phi .
$$

Write $k = k_0+\kappa$ and expand to second order: $\omega(k) \approx \omega_0 + v_g\,\kappa + \tfrac12\omega''\kappa^2$. What remains is a Gaussian integral in $\kappa$:

$$
\Phi \;\propto\; e^{i(k_0x - \omega_0 t)}\, \exp\!\left[-\frac{(x - v_g t)^2}{2(\sigma^2 + i\omega''t)}\right].
$$

Read off the pieces: the carrier moves at $v_p$; the envelope is centred at $x = v_g t$; and its width grows as $\sigma(t) = \sqrt{\sigma^2 + (\omega'' t/\sigma)^2}$, so the packet spreads on a time scale $t_* = \sigma^2/\omega''$.

The cause is simple. A packet of width $\sigma$ contains wavenumbers spread by $\Delta k\sim1/\sigma$; if $v_g$ depends on $k$, these travel at speeds that differ by $\omega''\Delta k$. For Klein–Gordon $\omega'' = m^2/\omega^3$, so a massless field in one dimension does not spread at all. **Mass causes dispersion.** For a slow packet, $\omega \approx m + k^2/2m$ and $\omega''\approx1/m$: exactly the spreading of a free Schrödinger wave packet.

:::applet{#lattice-kg title="Klein–Gordon on a lattice"}
- **Crests run through the packet.** With the defaults ($m=1$, $k_0=1.5$), the blue dot rides a crest. It moves faster than the orange triangle, slides out of the front of the envelope and fades. In the history map the crest stripes lean further than the 45° light rays (faster than light), while the band of the packet leans less (slower). The measured envelope speed matches $d\omega/dk$. :preset[Try it]{mode=packet show=field m=1 k0=1.5 sig=6 a=0.25}
- **Energy follows the envelope.** Switch to "Energy density". Energy moves with the group, not the crests, and the total $E$ stays constant. The ratio $P/E$ equals the group velocity: each mode carries momentum and energy in the ratio $k:\omega$. :preset[Try it]{mode=packet show=energy m=1 k0=1.5 sig=6 a=0.25}
- **Mass makes packets spread.** Set $k_0 = 0.5$, $\sigma = 3$: the packet broadens quickly. Raise $\sigma$ to 12 and it barely spreads ($t_* \propto \sigma^2$). Set $m=0$: the packet moves at the speed of light without changing shape. :preset[Try it]{mode=packet show=field m=1 k0=0.5 sig=3 a=0.25}
- **Lattice artifacts.** Set $m=0$, $a=1$, $k_0=3$ (close to the zone edge $\pi/a$). Even with no mass, the packet crawls and spreads, because the lattice dispersion curve bends over. The continuum value in brackets is what the packet "should" do. :preset[Try it]{mode=packet show=field m=0 k0=3 sig=6 a=1}
- **A pulse released from rest.** With $m=0$ it splits into two half-height copies moving at $\pm1$. With $m>0$ the leading edges still travel along the light cone, but the field left behind rings at frequency $\approx m$. Nothing appears outside the cone. :preset[Try it]{mode=pulse show=field m=1 sig=1 a=0.25}
:::

### What actually limits the speed?

Group velocity is meaningful only for a narrow band of wavenumbers. A sharp signal, such as the front of the pulse above, contains all wavenumbers, and its edge is set by the largest ones. At large $k$, $\omega/k \to 1$ whatever the mass, so **the front of any disturbance moves at exactly the speed of light**. [Chapter 3](/chapter/causality-propagators#the-retarded-propagator) proves the rigorous version: the field at a point is unaffected by anything outside its past light cone, and field operators at spacelike separation commute.

:::aside{title="On the lattice"}
The lattice is not exactly causal. Each mass is coupled to its neighbours at every instant, so a kick reaches every site at once, with an amplitude that falls off faster than exponentially outside the "lattice light cone". Exact causality is a property of the continuum.
:::

:::::exercise{#ch1-packet title="Numbers for a wave packet"}
Take $m=1$, $k_0 = 1$ and $\sigma = 10$ (you can try these in the applet).

::::step{type="number" answer="0.7071" tol="0.01"}
What is the group velocity $v_g$?
::::

::::step{type="number" answer="283" tol="3%"}
With $\omega'' = m^2/\omega_0^3$, what is the spreading time $t_* = \sigma^2/\omega''$?
::hint[$\omega_0 = \sqrt2$, so $\omega'' = 1/(2\sqrt2)$.]
:::explain
$t_* = 100 \cdot 2\sqrt2 \approx 283$. In that time the packet travels $v_g t_*\approx 200$: twenty times its own width.
:::
::::

::::step{type="choice"}
Someone proposes to use the crests of this wave (with $v_p \approx 1.41$) to send a signal faster than light. Why does this fail?

- [ ] Because the crests are too small to detect
- [x] A crest of an infinite plane wave carries no information; any message needs a modulation, and modulations travel at most at the front velocity, which is 1
- [ ] Because $v_p$ is less than 1 for every massive field
::::
:::::

## Symmetries and Noether's theorem

Energy is conserved because the laws of physics do not change with time; momentum is conserved because they do not depend on place. Noether's theorem turns this slogan into a procedure: given a continuous symmetry, it tells you which quantity is conserved and gives a formula for it. In field theory it gives more than a conserved total: it gives a *local* conservation law, a density and a flux.

### Warm-up: Noether in mechanics

If $L(q,\dot q)$ does not depend on $q$, the Euler–Lagrange equation says $p = \partial L/\partial\dot q$ is constant. "$L$ does not depend on $q$" means "$L$ is unchanged by $q\to q+\epsilon$": a symmetry, and its conserved quantity. Noether generalises this.

Consider a small change of path, $q(t)\to q(t)+\epsilon\,\Delta q(t)$. Call it a **symmetry** if it changes $L$ by at most a total time derivative, $\delta L = \epsilon\,\dot K$, *for every path* (an identity, without using the equations of motion). A total derivative only changes boundary values, so the equations of motion are unchanged.

Now compute the same $\delta L$ with the chain rule and the product rule:

$$
\delta L = \epsilon\left[\Big(\frac{\partial L}{\partial q} - \frac{d}{dt}\frac{\partial L}{\partial\dot q}\Big)\Delta q + \frac{d}{dt}\Big(\frac{\partial L}{\partial\dot q}\Delta q\Big)\right].
$$

On a solution the first bracket is zero. Equate the two forms of $\delta L$:

$$
Q = \frac{\partial L}{\partial\dot q}\,\Delta q - K \quad\text{is conserved.}
$$

| Symmetry | $\Delta q$ | $K$ | Conserved $Q$ |
|---|---|---|---|
| Translation, $L = \tfrac12m\dot x^2$ | $\Delta x = 1$ | 0 | $m\dot x = p$ |
| Rotation in the plane, $L = \tfrac12m(\dot x^2+\dot y^2) - V(x^2+y^2)$ | $\Delta x = -y,\ \Delta y = x$ | 0 | $m(x\dot y - y\dot x) = L_z$ |
| Time translation, $L$ with no explicit $t$ | $\Delta q = \dot q$ | $L$ | $p\dot q - L = H$ |

The last row shows why total derivatives must be allowed: shifting a path in time *does* change $L$, by $\epsilon\,dL/dt$. Requiring $\delta L = 0$ exactly would miss energy conservation.

### The field version: statement and recipe

For a field, $\varphi(x)\to\varphi(x)+\epsilon\,\Delta\varphi(x)$, and everything carries over with $\frac{d}{dt}\to\partial_\mu$. The transformation is a symmetry if $\delta\Lag = \epsilon\,\partial_\mu K^\mu$ for some $K^\mu$, for every field configuration. Then :term[Noether's theorem] says the current

$$
j^\mu = \frac{\partial\Lag}{\partial(\partial_\mu\varphi)}\,\Delta\varphi - K^\mu
$$

satisfies $\partial_\mu j^\mu = 0$ on every solution. With several fields, the first term is a sum over them.

:::key{title="The recipe"}
1. Write down $\Delta\varphi$: the change of each field per unit $\epsilon$.
2. Vary $\Lag$ *without* using the equations of motion, and show the change is $\epsilon\,\partial_\mu K^\mu$. For internal symmetries $K^\mu$ is usually zero.
3. Compute $\partial\Lag/\partial(\partial_\mu\varphi)$ for each field (for the standard kinetic term: $\partial^\mu\varphi$).
4. Assemble $j^\mu = \sum_a\frac{\partial\Lag}{\partial(\partial_\mu\varphi_a)}\Delta\varphi_a - K^\mu$.
5. Optional: check $\partial_\mu j^\mu = 0$ with the equations of motion. It catches algebra slips.
6. Interpret: $j^0$ is a density, $\mathbf j$ its flux, and $Q=\int d^3x\,j^0$ is conserved.
:::

**Why it works.** The proof is the mechanics argument with $\partial_\mu$ for $d/dt$. On a solution, the Euler–Lagrange equation makes *any* variation of $\Lag$ the divergence $\partial_\mu\big(\frac{\partial\Lag}{\partial(\partial_\mu\varphi)}\Delta\varphi\big)$. The symmetry makes this particular variation the divergence of $K^\mu$. The difference of the two must have zero divergence, and that difference is the current.

A second view is often the quickest way to *find* a current. Let the parameter vary in space and time, $\epsilon\to\epsilon(x)$. The transformation is no longer a symmetry, but it fails only through derivatives of $\epsilon$. Working it out gives $\delta S = \int d^4x\;j^\mu\,\partial_\mu\epsilon$. In practice: make the parameter local, vary the action, read off the coefficient of $\partial_\mu\epsilon$.

### From a current to a conservation law

Splitting $j^\mu = (j^0, \mathbf j)$, the equation $\partial_\mu j^\mu = 0$ is a continuity equation, $\partial_t j^0 + \nabla\cdot\mathbf j = 0$. Integrate over space and define the charge $Q = \int d^3x\, j^0$: then $dQ/dt = -\oint \mathbf j\cdot d\mathbf A = 0$ if the fields vanish at infinity. The local statement is stronger than the global one: charge in a region changes only by flux through its surface. Relativity requires the local form anyway, because "disappears here and appears there *at the same time*" depends on the observer.

:::key
Every continuous symmetry of the action gives a :term[conserved current] $j^\mu$ with $\partial_\mu j^\mu = 0$. Time translations give energy, space translations give momentum, internal symmetries give charges.
:::

### Worked example: an internal rotation gives a charge

A single real field has only the discrete symmetry $\varphi\to-\varphi$, which gives no current. Take two real fields of equal mass:

$$
\Lag = \tfrac12\partial_\mu\varphi_1\partial^\mu\varphi_1 + \tfrac12\partial_\mu\varphi_2\partial^\mu\varphi_2 - \tfrac12m^2\big(\varphi_1^2+\varphi_2^2\big).
$$

Think of $(\varphi_1,\varphi_2)$ as a vector in a two-dimensional "field space" at each point. $\Lag$ depends only on lengths, so it is unchanged by rotating this vector. The rotation has nothing to do with spacetime: an :term[internal symmetry].

:::::exercise{#ch1-charge title="The Noether current of a field-space rotation" kind="derivation"}
A rotation by a small angle $\epsilon$: $\varphi_1\to\varphi_1 - \epsilon\varphi_2$, $\varphi_2\to\varphi_2+\epsilon\varphi_1$.

::::step{type="choice"}
What are $\Delta\varphi_1$ and $\Delta\varphi_2$?

- [x] $\Delta\varphi_1 = -\varphi_2$, $\Delta\varphi_2 = \varphi_1$
- [ ] $\Delta\varphi_1 = \varphi_2$, $\Delta\varphi_2 = \varphi_1$
- [ ] $\Delta\varphi_1 = -\varphi_1$, $\Delta\varphi_2 = \varphi_2$
::explain[The same as $\Delta x = -y$, $\Delta y = x$ for a rotation in the plane.]
::::

::::step{type="latex" prefix="\delta\Lag =" answer="0"}
Vary $\Lag$. Kinetic terms: $\partial_\mu\varphi_1\,\partial^\mu(-\varphi_2) + \partial_\mu\varphi_2\,\partial^\mu\varphi_1$. Mass term: $-m^2\big(\varphi_1(-\varphi_2) + \varphi_2\varphi_1\big)$. What is $\delta\Lag$?
::explain[$\delta\Lag = 0$ exactly, so $K^\mu = 0$.]
::::

::::step{type="choice"}
With $\partial\Lag/\partial(\partial_\mu\varphi_a) = \partial^\mu\varphi_a$, assemble the current.

- [x] $j^\mu = \varphi_1\,\partial^\mu\varphi_2 - \varphi_2\,\partial^\mu\varphi_1$
- [ ] $j^\mu = \varphi_1\,\partial^\mu\varphi_1 + \varphi_2\,\partial^\mu\varphi_2$
- [ ] $j^\mu = \partial^\mu(\varphi_1\varphi_2)$
:::explain
The density is $j^0 = \varphi_1\dot\varphi_2 - \varphi_2\dot\varphi_1$. Compare $L_z = x\dot y - y\dot x$: it is the angular momentum of the field-space vector, at each point. Anticlockwise rotation in field space carries positive charge; clockwise carries negative charge.
:::
::::
:::::

In complex notation, $\psi = (\varphi_1 + i\varphi_2)/\sqrt2$, the Lagrangian is $\partial_\mu\psi^*\partial^\mu\psi - m^2\psi^*\psi$ and the rotation is a phase change, $\psi\to e^{i\epsilon}\psi$. The overall sign of a Noether current is a convention, and the standard choice is

$$
j^\mu = i\big(\psi^*\partial^\mu\psi - \psi\,\partial^\mu\psi^*\big),
$$

which makes a positive-frequency wave $e^{-i\omega t}$ positively charged: $j^0 = 2\omega|\psi|^2$. This is the "probability density" that failed above, because it is negative for negative-frequency waves. As a probability that was fatal. As a *charge* it is exactly right: in Chapter 2, $Q$ becomes the number of particles minus the number of antiparticles, and in QED electric charge is this current.

:::aside{title="Looking ahead: the gauge principle"}
Noether needed $\epsilon$ constant: the same phase rotation everywhere at once (a *global* symmetry). For a local $\epsilon(x)$ the action changes by $\int j^\mu\partial_\mu\epsilon$. To make it invariant anyway, you need a new field that couples to $j^\mu$ and absorbs the $\partial_\mu\epsilon$ term. That field is the electromagnetic potential $A_\mu$, and the coupling $A_\mu j^\mu$ is how light couples to charge (Chapters 8 and 10).
:::

### Worked example: translations give energy and momentum

**Time translation.** Shift the field in time: $\Delta\varphi = \dot\varphi$. Then $\Lag$ built from the shifted field is $\Lag$ at the shifted time, so $\delta\Lag = \epsilon\,\partial_0\Lag$, which is a divergence with $K^\mu = (\Lag, 0,0,0)$. As in mechanics, $K$ is not zero. The recipe gives the density

$$
j^0 = \dot\varphi^2 - \Lag = \tfrac12\dot\varphi^2 + \tfrac12(\nabla\varphi)^2 + \tfrac12m^2\varphi^2 = \Ham ,
$$

the Hamiltonian density, with flux $\mathbf S = -\dot\varphi\,\nabla\varphi$. On the chain this flux is mechanical power: each spring pulls with force $\propto -\partial_x\varphi$ on a mass moving at $\dot\varphi$, and force times velocity is the rate at which energy is handed along.

**Space translations.** Shift along direction $i$: $\Delta\varphi = \partial_i\varphi$. With the sign chosen so that a wave moving in $+x$ has positive momentum, the momentum density is $\mathcal P^i = -\dot\varphi\,\partial_i\varphi$, and $\mathbf P = -\int d^3x\;\pi\,\nabla\varphi$.

**All four at once.** The four currents form the :term[energy–momentum tensor]

$$
T^{\mu\nu} = \partial^\mu\varphi\,\partial^\nu\varphi - \eta^{\mu\nu}\,\Lag , \qquad \partial_\mu T^{\mu\nu} = 0 .
$$

$T^{00} = \Ham$ is the energy density; $T^{0i}$ the momentum density; $T^{i0}$ the energy flux (equal to the momentum density, because $T^{\mu\nu}$ is symmetric); $T^{ij}$ the stress. For a single mode, energy and momentum are in the ratio $\omega:k$, so a packet carries $P/E = k/\omega = v_g$: the readout in the simulator. After quantisation, each quantum carries energy $\omega$ and momentum $k$.

:::::exercise{#ch1-tmunu title="Conservation of the energy–momentum tensor"}
::::step{type="choice"}
Differentiate $T^{\mu\nu} = \partial^\mu\varphi\,\partial^\nu\varphi - \eta^{\mu\nu}\Lag$. After the terms with two derivatives on one $\varphi$ cancel, $\partial_\mu T^{\mu\nu}$ equals:

- [x] $(\Box\varphi + m^2\varphi)\,\partial^\nu\varphi$
- [ ] $\Box\varphi\,\partial^\nu\varphi$
- [ ] $m^2\varphi\,\partial^\nu\varphi$
:::explain
$\partial_\mu(\partial^\mu\varphi\,\partial^\nu\varphi) = (\Box\varphi)\partial^\nu\varphi + \partial^\mu\varphi\,\partial_\mu\partial^\nu\varphi$, and $\partial^\nu\Lag = \partial^\mu\varphi\,\partial^\nu\partial_\mu\varphi - m^2\varphi\,\partial^\nu\varphi$. The difference is $(\Box\varphi + m^2\varphi)\,\partial^\nu\varphi$, which is zero by Klein–Gordon. As Noether promised, conservation holds only on solutions.
:::
::::
:::::

### Discrete symmetries, and what the lattice keeps

Noether needs a *continuous* symmetry. A discrete symmetry such as $\varphi\to-\varphi$ gives no current. It gives **selection rules** instead: with only $\varphi^4$ interactions, particle number can change only by even amounts.

The lattice shows both cases. Time is continuous, so energy is exactly conserved (watch the $E$ readout in the simulator). Space is not: the lattice is invariant only under shifts by whole sites. That discrete symmetry gives a weaker law, conservation of :term[crystal momentum], defined only up to multiples of $2\pi/a$ (the aliasing above). The continuum limit restores full translation invariance and true momentum conservation.

## Check your understanding

:::::exercise{#ch1-potential title="A general potential"}
Take $\Lag = \tfrac12(\partial\varphi)^2 - V(\varphi)$ with $V = \tfrac12m^2\varphi^2 + \frac{\lambda}{4!}\varphi^4$.

::::step{type="latex" prefix="\Box\varphi + m^2\varphi =" answer="-\frac{\lambda}{6}\varphi^3"}
The equation of motion is $\Box\varphi + V'(\varphi) = 0$. Write it out: what is $\Box\varphi + m^2\varphi$?
::::

::::step{type="choice"}
Why must $\lambda$ be positive?

- [ ] So that the equation stays linear
- [x] If $\lambda<0$, $V\to-\infty$ at large $\varphi$: the energy has no lower bound and there is no stable vacuum
- [ ] So that the mass is real
::::

::::step{type="choice"}
What goes wrong with the normal-mode picture when $\lambda\neq0$?

- [x] The equation is nonlinear, so modes no longer superpose: the cubic term moves energy between modes (after quantisation: particles scatter)
- [ ] Nothing: each mode just gets a new frequency
- [ ] The field becomes complex
::::
:::::

:::::exercise{#ch1-schrodinger title="The Schrödinger limit" kind="derivation"}
Put $\varphi = e^{-imt}\psi(t,\mathbf x)$ into Klein–Gordon, with $\psi$ slowly varying: $|\dot\psi|\ll m|\psi|$.

::::step{type="choice"}
Using $\partial_t^2(e^{-imt}\psi) = e^{-imt}(\ddot\psi - 2im\dot\psi - m^2\psi)$, Klein–Gordon becomes:

- [x] $\ddot\psi - 2im\dot\psi - \nabla^2\psi = 0$
- [ ] $\ddot\psi - 2im\dot\psi - \nabla^2\psi + 2m^2\psi = 0$
- [ ] $-2im\dot\psi + m^2\psi = 0$
::explain[The $m^2$ terms cancel: the rest energy has been absorbed into the fast phase $e^{-imt}$.]
::::

::::step{type="latex" prefix="i\,\partial_t\psi =" answer="-\frac{\nabla^2\psi}{2m}"}
Drop $\ddot\psi$, which is small compared with $m\dot\psi$. What is $i\partial_t\psi$?
:::explain
The free Schrödinger equation, matching $\omega = \sqrt{k^2+m^2}\approx m + k^2/2m$. Note that $\psi$ is still a classical field here; reading it as a one-particle wavefunction comes after quantisation.
:::
::::
:::::

:::::exercise{#ch1-breaking title="Breaking a symmetry"}
Give the two fields of the rotation example different masses $m_1$ and $m_2$.

::::step{type="latex" prefix="\partial_\mu j^\mu =" answer="(m_1^2-m_2^2)\varphi_1\varphi_2"}
Use the same current $j^\mu = \varphi_1\partial^\mu\varphi_2 - \varphi_2\partial^\mu\varphi_1$, so $\partial_\mu j^\mu = \varphi_1\Box\varphi_2 - \varphi_2\Box\varphi_1$, with $\Box\varphi_a = -m_a^2\varphi_a$. (Write $\varphi_1$ as `\varphi_1`.)
:::explain
The charge is no longer conserved: $dQ/dt = (m_1^2-m_2^2)\int d^3x\,\varphi_1\varphi_2$. If $m_1\approx m_2$ it changes slowly: an *approximate* symmetry, explicitly broken by a small term. Isospin, the symmetry between up and down quarks, is the standard example; it is why the proton and neutron have almost, but not exactly, the same mass.
:::
::::
:::::

:::::exercise{#ch1-complex-charge title="The complex field's charge"}
Take $j^\mu = i(\psi^*\partial^\mu\psi - \psi\partial^\mu\psi^*)$, with $\omega>0$.

::::step{type="latex" prefix="j^0 =" answer="2\omega"}
Evaluate $j^0$ for $\psi = e^{-i\omega t + ikx}$.
::::

::::step{type="latex" prefix="j^0 =" answer="-2\omega"}
And for $\psi = e^{+i\omega t - ikx}$?
:::explain
A probability density cannot be negative, but a charge can. After quantisation, the positive-frequency part of $\psi$ removes particles and the negative-frequency part creates antiparticles, and $Q$ counts particles minus antiparticles.
:::
::::
:::::

## Summary

| Chain of masses (Chapter 0) | Classical field (this chapter) |
|---|---|
| Site label $j$ | Position label $\mathbf x$ |
| Coordinate $x_j(t)$ | Field value $\varphi(t,\mathbf x)$ |
| $\sum_j a\,(\cdots)$, $\;(x_{j+1}-x_j)/a$ | $\int dx\,(\cdots)$, $\;\partial_x\varphi$ |
| Springs between neighbours | Gradient energy $\tfrac12(\nabla\varphi)^2$ |
| Spring to the ground, $\mu$ | Mass term $\tfrac12m^2\varphi^2$ |
| Sound speed $\sqrt{\kappa/\rho}$ | Speed of light, $c=1$ |
| Newton's law for each mass | Klein–Gordon, $(\Box+m^2)\varphi=0$ |
| Normal mode $e^{iqj}$ | Plane wave $e^{-i(\omega t-\mathbf k\cdot\mathbf x)}$ |
| $\omega^2 = \mu^2 + \frac{4}{a^2}\sin^2\frac{ka}{2}$, $\lvert k\rvert\le\pi/a$ | $\omega^2 = \mathbf k^2+m^2$, all $\mathbf k$ |
| Discrete translations: crystal momentum | Continuous translations: momentum, via $T^{\mu\nu}$ |

Three ideas to carry forward:

1. A field is a mechanical system with a degree of freedom at every point, described by a local, Lorentz-invariant Lagrangian density. Its equations of motion treat time and space alike.
2. The free field obeys Klein–Gordon: one independent oscillator per wavevector, with $\omega^2 = \mathbf k^2+m^2$. Packets move at $v_g = k/\omega = p/E$, carry energy and momentum in that ratio, and spread if $m>0$.
3. Continuous symmetries give conserved currents (Noether). Spacetime translations give $T^{\mu\nu}$; internal phase rotations give a charge that will count particles minus antiparticles.

**Next:** in [Chapter 2](/chapter/canonical-quantisation) we quantise. On the lattice the rule $[x_j,p_k] = i\delta_{jk}$ becomes $[\varphi(\mathbf x),\pi(\mathbf y)] = i\,\delta^3(\mathbf x-\mathbf y)$ in the limit. Feeding this into the mode expansion turns each $a_{\mathbf k}$ into an annihilation operator and builds Fock space.
