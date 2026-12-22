---
number: 8
slug: symmetry-breaking
title: Symmetries and their breaking
short: Symmetry breaking
part: II. Interactions
summary: A vacuum can be less symmetric than the laws that produce it. Spontaneous symmetry breaking, massless Goldstone bosons, the pion, gauge symmetry, and the Higgs mechanism that gives mass to a gauge field.
---

[Chapter 1](/chapter/classical-fields#symmetries-and-noethers-theorem) used symmetries to find conserved quantities. [Chapter 6](/chapter/path-integrals#fields-on-a-lattice) ended with a surprise: below a certain $m^2$, a lattice field with the symmetry $\varphi\to-\varphi$ picks one sign and keeps it. The action treats both signs alike. The state does not. This chapter asks what happens when the symmetry is continuous, and then when it is made local:

- **spontaneous symmetry breaking**: a symmetric Lagrangian with a vacuum that is not symmetric, and why a large system cannot undo the choice;
- **Goldstone bosons**: the massless particles that must appear when a continuous symmetry is broken this way;
- the **pion**, a particle that is light because it is almost a Goldstone boson;
- **gauge symmetry**: demanding a separate phase rotation at every point, which requires a new field, the photon;
- the **Higgs mechanism**: with a gauge field present, the massless Goldstone boson disappears and the gauge field becomes massive.

## The symmetry and its charge

### A rotation in field space

Take the complex field of [Chapter 1](/chapter/classical-fields#worked-example-an-internal-rotation-gives-a-charge), $\psi = (\varphi_1 + i\varphi_2)/\sqrt2$. At each point of space the field is an arrow in a plane, with components $(\varphi_1,\varphi_2)$. This plane is *field space*. It has nothing to do with directions in ordinary space. The Lagrangian

$$
\Lag = \partial_\mu\psi^*\,\partial^\mu\psi - V(|\psi|)
$$

depends only on the length of the arrow, and on how it differs from its neighbours. Rotate every arrow by the same angle $\alpha$, that is $\psi\to e^{i\alpha}\psi$, and $\Lag$ is unchanged. The rotation is the same at every point and at every time, so it is called a :term[global symmetry]. The set of all these phase rotations is called $U(1)$.

Noether's theorem gives the conserved current $j^\mu = i(\psi^*\partial^\mu\psi - \psi\,\partial^\mu\psi^*)$ and the charge $Q = \int d^3x\,j^0$. In [Chapter 2](/chapter/canonical-quantisation), $Q$ counted particles minus antiparticles.

### What was assumed about the vacuum

For the free field, $V = m^2|\psi|^2$ has its minimum at $\psi = 0$. The arrow of zero length is the only one that a rotation leaves alone. So the lowest state is symmetric: $Q|0\rangle = 0$ and $\langle0|\psi|0\rangle = 0$. The symmetry can then be read directly from the particles. The oscillations of $\varphi_1$ and $\varphi_2$ around zero have the same mass, because a rotation turns one into the other.

Nothing guarantees that the minimum is at $\psi = 0$. Move it, and every statement in the last paragraph fails, although $\Lag$ is as symmetric as before.

## A vacuum that is not symmetric

### The hat

Take the potential

$$
V = -\mu^2|\psi|^2 + \lambda|\psi|^4, \qquad \mu^2 > 0,\ \lambda > 0 .
$$

The quadratic term has the "wrong" sign: it is a mass term with $m^2 = -\mu^2$. With $r = \sqrt{\varphi_1^2+\varphi_2^2} = \sqrt2\,|\psi|$, the length of the arrow, the potential is $V = -\frac12\mu^2r^2 + \frac14\lambda r^4$. It falls from a bump at the centre to a circular trough, then rises again. Its shape is called the :term[Mexican hat]. (The name $\lambda$ is traditional here too, but the coefficient is not the $\lambda/4!$ of the real field in Chapters 4 to 7.)

The lowest points form a whole circle of radius $v$, computed below. This set of minima is the :term[vacuum manifold]. A rotation by $\alpha$ moves one point of the circle to another.

A state of lowest energy has the *same* arrow at every point of space, because differences between neighbours cost gradient energy. So the field must choose one point of the circle. Every choice is equally good, but each one singles out a direction in field space, and a rotation changes it. This is :term[spontaneous symmetry breaking]: the Lagrangian has a symmetry, and the vacuum does not.

The word "breaking" is a little misleading. Nothing is wrong with the symmetry of the equations, and the current is still conserved. The symmetry now relates one vacuum to another, instead of leaving a single vacuum alone. A magnet is the familiar example. The laws of atoms have no preferred direction, but the atoms of a piece of iron line up, and an observer living inside the iron would believe that one direction is special.

The quantity that tells the two cases apart is $\langle\varphi\rangle$, the average arrow. It is zero in the symmetric phase and nonzero in the broken one. It is called the :term[order parameter].

### Why the vacuum does not spread out

In quantum mechanics this argument would be wrong. A single particle in a hat-shaped potential does not stay at one point of the trough. Its ground state is a wavefunction spread evenly around the circle, and it is perfectly symmetric. Why does a field behave differently?

Because the *whole* field would have to turn together. Consider only motions in which every arrow has length $v$ and the same angle $\theta(t)$, in a box of volume $V_{\text{box}}$.

:::::exercise{#ch8-rotor title="The field as one heavy rotor" kind="derivation"}
::::step{type="latex" prefix="L =" answer="\frac{1}{2}v^2V_b\dot\theta^2"}
The kinetic term is $\frac12(\dot\varphi_1^2+\dot\varphi_2^2)$ per unit volume. Put in $\varphi_1 = v\cos\theta$ and $\varphi_2 = v\sin\theta$, and integrate over the box. Write $V_b$ for its volume, and leave out the constant potential.
::explain[$\dot\varphi_1^2+\dot\varphi_2^2 = v^2\dot\theta^2$ at every point. This is the Lagrangian of a rotor with moment of inertia $I = v^2V_b$.]
::::

::::step{type="latex" prefix="E_n =" answer="\frac{n^2}{2v^2V_b}"}
The momentum conjugate to $\theta$ is $p_\theta = I\dot\theta$, with energy $p_\theta^2/2I$. The wavefunction $e^{in\theta}$ must return to itself after a full turn, so $p_\theta = n$, a whole number. What are the energy levels?
::explain[$n$ is the charge $Q$, up to a sign: $Q$ generates rotations in field space, as angular momentum generates rotations in space.]
::::

::::step{type="choice"}
What happens to these levels when the box becomes very large?

- [x] They all approach $E = 0$, so combining them into a state with a definite $\theta$ costs no energy, and that state stays where it is
- [ ] They move apart, so the field is locked in $n = 0$
- [ ] Nothing: the levels do not depend on the size of the box
::explain[The spacing goes like $1/V_b$. A heavy rotor pointing in some direction barely turns, like a real compass needle compared with an electron.]
::::
:::::

In a finite box the true ground state is $n = 0$, spread over the whole circle. In a large box an infinite number of levels squeeze down to the same energy, and the moment of inertia is so large that a field pointing one way takes forever to turn. Any disturbance, however small, then decides the direction. In the infinite system, vacua with different directions are separate worlds: no operation in a finite region can turn one into another.

:::key
Spontaneous symmetry breaking: the Lagrangian is symmetric, but the lowest-energy states form a set (the vacuum manifold) whose members are exchanged by the symmetry. A large system sits in one of them. The order parameter $\langle\varphi\rangle\ne0$ records which one. In a finite system the choice is never quite permanent; it becomes so as the volume grows.
:::

### Order on a lattice

The applet shows this happening. It extends the lattice of Chapter 6 in two ways. Each site now carries an arrow $(\varphi_1,\varphi_2)$ instead of a number. And the lattice has *three* Euclidean dimensions instead of two, for a reason given [below](#why-two-dimensions-are-not-enough). In units of the lattice spacing, the action is

$$
S_E = \sum_x\Big(\frac12\sum_\mu\big|\varphi_{x+\hat\mu} - \varphi_x\big|^2 - \frac12\mu^2|\varphi_x|^2 + \frac14\lambda|\varphi_x|^4 - \epsilon\,\varphi_{1,x}\Big),
$$

with $\lambda = 1$. The last term tilts the hat slightly towards the $\varphi_1$ direction. It is zero until you change it.

The upper picture is one flat slice through the three-dimensional lattice. The colour of an arrow shows only its direction. The lower picture is field space: the dot is $M$, the average of all the arrows in the lattice. If the arrows point in all directions they cancel, and $M$ stays near the centre. If they agree, $M$ sits at some distance from the centre, and its angle is the direction the field has chosen.

:::applet{#ssb-lattice title="A field chooses a direction"}
- **A choice without a reason.** The field starts random. Within about a hundred sweeps the arrows agree, and $M$ settles at a length near 0.97. Press Restart a few times: the length is always the same, and the direction is different each time. Now and then the field gets stuck for a while with its direction winding round a line, a *vortex*. :preset[Try it]{mu2=1.6 L=12}
- **Large systems hold their choice.** With 6 sites along each side, $M$ wanders around the whole circle. With 24 it hardly turns. In 20 sweeps the direction typically changes by 37° for side 6, 14° for side 12 and 4° for side 24. The change falls like one over the square root of the number of sites. :preset[Try it]{mu2=1.6 L=6}
- **The large lattice, for comparison.** Same hat, same $|M|$, but 64 times as many arrows to turn. :preset[Try it]{mu2=1.6 L=24}
- **A hat is not enough.** At $\mu^2 = 0.4$ the potential has its minimum at $|\varphi| = 0.63$ (the dashed circle), but $M$ stays near zero. As in Chapter 6, fluctuations delay the transition: here it happens near $\mu^2\approx0.9$, not at $0$. :preset[Try it]{mu2=0.4 L=12}
- **A small tilt decides.** With $\epsilon = 0.05$, $M$ swings to the $\varphi_1$ direction and stays there. In the ordered phase the length of $M$ hardly depends on $\epsilon$. :preset[Try it]{mu2=1.6 eps=0.05 L=12}
- **Tilting a disordered field.** At $\mu^2 = 0.4$ the same tilt gives only a small $M$, about 0.14, which disappears with the tilt. That is the difference between a response and spontaneous order. :preset[Try it]{mu2=0.4 eps=0.05 L=12}
:::

The last two points give a careful definition of spontaneous breaking. Add a small tilt $\epsilon$, let the volume go to infinity, and only then remove the tilt. If $\langle\varphi\rangle$ stays nonzero, the symmetry is spontaneously broken.

## Goldstone bosons

### Two kinds of oscillation

Particles are the quantised small oscillations around the vacuum. In the broken phase the vacuum is a point on the circle, so expand around that point instead of around $\psi = 0$. The convenient coordinates are the length of the arrow and its angle:

$$
\psi(x) = \frac{1}{\sqrt2}\,\big(v + h(x)\big)\,e^{i\chi(x)/v} .
$$

The field $h$ is the *stretch* of the arrow, and $\chi$ measures its *twist* (the angle is $\chi/v$; the factor $1/v$ will give $\chi$ the standard kinetic term).

:::::exercise{#ch8-expand title="The masses of the two waves" kind="derivation"}
::::step{type="latex" prefix="v =" answer="\frac{\mu}{\sqrt{\lambda}}"}
Find the radius of the trough: the nonzero minimum of $V(r) = -\frac12\mu^2r^2 + \frac14\lambda r^4$.
::explain[$V' = -\mu^2r + \lambda r^3 = 0$ gives $r = 0$, the top of the bump, or $r^2 = \mu^2/\lambda$.]
::::

::::step{type="latex" prefix="V(v+h) = \text{const} + C_2h^2 + \lambda v\,h^3 + \frac{\lambda}{4}h^4,\quad C_2 =" answer="\lambda v^2 || \mu^2"}
Put $r = v + h$ in the potential, and use $\mu^2 = \lambda v^2$. What is the coefficient of $h^2$?
::hint[Up to a constant, $V = \frac{\lambda}{4}(r^2 - v^2)^2$, and $r^2 - v^2 = 2vh + h^2$.]
::explain[There is no term linear in $h$, because $v$ is a minimum.]
::::

::::step{type="latex" prefix="m_h^2 =" answer="2\mu^2 || 2\lambda v^2"}
A mass term has the form $\frac12m_h^2h^2$. What is the mass squared of $h$?
::explain[The original quadratic term had the coefficient $-\mu^2$. The physical mass is set by the curvature at the minimum, and it is positive.]
::::

::::step{type="choice"}
How does the potential depend on $\chi$?

- [x] Not at all: $V$ depends only on $|\psi|$, and $\chi$ is a phase
- [ ] It has a term $\frac12\mu^2\chi^2$
- [ ] It has a term $-\frac12\mu^2\chi^2$
::explain[Moving along the trough keeps the potential constant. So $\chi$ has no mass term.]
::::
:::::

For the kinetic term, $\partial_\mu\psi = \frac{1}{\sqrt2}e^{i\chi/v}\big(\partial_\mu h + i(1+h/v)\,\partial_\mu\chi\big)$. Its squared modulus gives the full Lagrangian in the new coordinates:

$$
\Lag = \frac12(\partial h)^2 - \frac12(2\mu^2)h^2 + \frac12\Big(1+\frac hv\Big)^2(\partial\chi)^2 - \lambda v\,h^3 - \frac{\lambda}{4}h^4 .
$$

It describes one particle of mass $m_h = \sqrt2\,\mu$ and one particle with no mass at all. The particle count has not changed. In the symmetric phase there were two particles of equal mass. In the broken phase there are still two, but the symmetry between them is hidden.

The picture explains the result. To stretch an arrow you must climb the side of the hat, and this costs energy even if every arrow in space is stretched by the same amount. To twist an arrow you move along the trough. If *all* arrows twist together, the result is another vacuum, and the cost is zero. A twist costs energy only when it differs from place to place. The more slowly it varies, the less it costs. A wave whose energy goes to zero as its wavelength grows has $\omega\to0$ as $k\to0$, and that is what massless means.

### Pulling on a line of arrows

The next applet lets you pull the arrows yourself. The field lives on a line of length 24, closed into a ring, so what leaves on the right returns on the left. Units are chosen so that $v = 1$ and $m_h = 1$. The equations for $h$ and $\chi$ are the free Klein–Gordon equations of Chapter 1, with $\omega^2 = k^2 + m^2$. Only first-order (small) oscillations are kept, so the two waves do not affect each other.

The three pictures show the same field. At the top is the line of arrows, with $\varphi_1$ upwards and $\varphi_2$ to the right. In the middle are the stretch and the twist as functions of $x$. At the bottom is field space seen from above, with stronger shading where $V$ is higher. Every place $x$ is one point there, so the whole field is a closed curve. In a perfect vacuum the curve shrinks to a single point of the trough.

:::applet{#hat-line title="Stretch and twist: a line of arrows"}
- **One pull, two waves.** One place has been stretched and twisted, then released. The twist splits into two pulses that keep their shape and leave at the speed of light. The stretch oscillates near where it started, and spreads out slowly. The first is a massless wave, the second a massive one. :preset[Try it]{shape=bump stretch=0.3 twist=0.8}
- **Twist all of them: nothing happens.** All arrows turn together to a new direction, and stay there. The energy put in is zero. This is not an excitation of the vacuum; it is another vacuum. :preset[Try it]{shape=all twist=0.8}
- **Stretch all of them: they spring back.** Now the energy is not zero, and the arrows oscillate for ever with period $2\pi/m_h = 6.3$. This is a particle of mass $m_h$ at rest. :preset[Try it]{shape=all stretch=0.3}
- **A long wave.** Stretch and twist by the same amount, in a wave as long as the ring, $k = 2\pi/24$. The twist costs 16 times less energy, and it is slow: its period is 24, against 6.1 for the stretch. On a longer ring the period of the twist would keep growing, while that of the stretch would stop at 6.3. :preset[Try it]{shape=wave stretch=0.3 twist=0.3}
- **Tilt the hat.** Twist all arrows again, now with $\epsilon = 0.1$. The trough is no longer level. The arrows swing back, with period 20.7: the twist wave has acquired a mass, $\sqrt{\epsilon/v} = 0.30$. The pion, below, works like this. :preset[Try it]{shape=all twist=0.8 eps=0.1}
- **Pull it yourself.** Drag the tip of any arrow up, down or sideways. Compare a purely sideways pull with a purely vertical one.
:::

### Goldstone's theorem

The massless wave did not depend on the details of the hat. It exists whenever a continuous symmetry is spontaneously broken.

:::::exercise{#ch8-goldstone title="A flat direction for every broken symmetry" kind="derivation"}
Take any number of real fields $\varphi_a$, and a potential that does not change under the small rotation $\varphi_a\to\varphi_a + \epsilon\,\Delta\varphi_a$. The $\Delta\varphi_a$ depend on the fields, as in Noether's theorem.

::::step{type="latex" prefix="\sum_a\frac{\partial V}{\partial\varphi_a}\,\Delta\varphi_a =" answer="0"}
Write the statement "$V$ does not change" to first order in $\epsilon$. What is the sum equal to, for every value of the fields?
::explain[Geometrically: the slope of $V$ is zero along the direction in which the symmetry moves the fields.]
::::

::::step{type="choice"}
Differentiate this identity with respect to $\varphi_b$, then set the fields to their vacuum values:

$$
\sum_a\frac{\partial^2V}{\partial\varphi_b\,\partial\varphi_a}\Delta\varphi_a + \sum_a\frac{\partial V}{\partial\varphi_a}\frac{\partial(\Delta\varphi_a)}{\partial\varphi_b} = 0 .
$$

Which term vanishes at the vacuum?

- [x] The second, because the first derivatives of $V$ are zero at a minimum
- [ ] The first, because the second derivatives of $V$ are zero at a minimum
- [ ] Neither
::::

::::step{type="choice"}
The matrix $M^2_{ba} = \partial^2V/\partial\varphi_b\partial\varphi_a$ at the vacuum contains the squared masses. What is left says $\sum_aM^2_{ba}\,\Delta\varphi_a = 0$. When does this prove that a massless particle exists?

- [x] When $\Delta\varphi_a\ne0$ at the vacuum, that is, when the symmetry moves the vacuum
- [ ] Always
- [ ] When $\Delta\varphi_a = 0$ at the vacuum, that is, when the vacuum is symmetric
::explain[Then $\Delta\varphi$ is a nonzero vector that $M^2$ sends to zero: an oscillation with no mass. If the vacuum is symmetric, the equation says $0 = 0$, and masses are not restricted.]
::::
:::::

This is :term[Goldstone's theorem]: each independent continuous symmetry that moves the vacuum gives one massless particle, a :term[Goldstone boson]. The argument above uses the classical potential. The result survives all quantum corrections, because it follows from current conservation alone.

To see this, write the current in the new coordinates. To first order in the fields, $j^\mu = -v\,\partial^\mu\chi$. The conservation law $\partial_\mu j^\mu = 0$ *is* the massless wave equation, $\Box\chi = 0$. In quantum language, the current acting on the vacuum creates one Goldstone boson. For a boson of momentum $p$, the matrix element can only have the form

$$
\langle0|j^\mu(x)|\chi(p)\rangle = iF\,p^\mu\,e^{-ip\cdot x},
$$

because $p^\mu$ is the only four-vector available. Lowest order gives $F = v$. Loops change the value of $F$, not the form. Now apply $\partial_\mu$. The left side vanishes because the current is conserved, and the right side becomes $F\,p^2e^{-ip\cdot x}$. So $F\,p^2 = 0$. If the vacuum is not symmetric, $F\ne0$, and then $p^2 = m^2 = 0$ exactly.

### Counting them

The theorem counts broken symmetries, not fields. Suppose there are $N$ real fields, and $V$ depends only on the length of the vector $(\varphi_1,\ldots,\varphi_N)$. The symmetry is the group of rotations in $N$ dimensions, called $O(N)$. There is one independent rotation for each pair of axes, so $N(N-1)/2$ in total. The vacuum manifold is the sphere of radius $v$ in $N$ dimensions.

Choose the vacuum along the last axis. Rotations among the other $N-1$ axes leave it alone: these symmetries are *unbroken*. The rotations that mix the last axis with one of the others move it: these are *broken*.

:::::exercise{#ch8-count title="Goldstone bosons of a broken rotation group"}
::::step{type="latex" prefix="\frac{N(N-1)}{2} - \frac{(N-1)(N-2)}{2} =" answer="N-1"}
How many rotations are broken when $O(N)$ is reduced to $O(N-1)$?
::explain[One for each axis perpendicular to the vacuum. It is also the dimension of the sphere of vacua: one massless particle for each direction along the vacuum manifold, and one massive particle for the radial direction.]
::::

::::step{type="number" answer="2" tol="0"}
In a magnet, three spin components rotate into each other, and the magnetisation picks one direction. How many symmetries are broken?
::explain[Two. The long waves of tilting spins are called spin waves, or magnons. In a ferromagnet the two tilts combine into a single wave, with $\omega\propto k^2$: without relativity, the number of Goldstone waves can be smaller than the number of broken symmetries. The one-to-one count in the text holds for relativistic fields.]
::::
:::::

Sound in a crystal is another Goldstone wave. The atoms sit at definite places, although the laws of physics are the same everywhere, so translations are spontaneously broken. Shifting the whole crystal costs nothing, and a slowly varying shift costs little. The massless chain of [Chapter 0](/chapter/units-spacetime-oscillators) showed exactly this.

### Goldstone bosons interact weakly

In the Lagrangian above, $\chi$ appears only through $\partial_\mu\chi$. This is general: a constant $\chi$ is a change of vacuum and can have no effect. So every vertex brings a factor of momentum for each Goldstone boson. Massless particles usually mean strong effects at low energy. Goldstone bosons are the opposite: they stop interacting as their energy goes to zero.

:::::exercise{#ch8-low-energy title="Goldstone scattering at low energy" kind="derivation"}
Two Goldstone bosons scatter by exchanging an $h$. The interaction is $\frac hv(\partial\chi)^2$.

::::step{type="latex" prefix="2p_1\cdot p_2 =" answer="s"}
Two incoming bosons with momenta $p_1$, $p_2$ make an $h$. Each $\partial_\mu\chi$ brings $-ip_\mu$, and the two can be paired with the two factors of $\chi$ in two ways. So the vertex is $\frac iv\cdot2\cdot(-p_1\cdot p_2)$. Write $2p_1\cdot p_2$ in terms of $s = (p_1+p_2)^2$, for massless particles.
::explain[$s = p_1^2 + p_2^2 + 2p_1\cdot p_2$, with $p_1^2 = p_2^2 = 0$. The vertex is $-is/v$.]
::::

::::step{type="latex" prefix="\mathcal M_s = -\frac{s^2}{v^2(s-m_h^2)} \approx" answer="\frac{s^2}{v^2m_h^2}"}
Two such vertices and the propagator $\frac{i}{s-m_h^2}$ give $i\mathcal M_s = \big(\frac{-is}{v}\big)^2\frac{i}{s-m_h^2}$. What is $\mathcal M_s$ for $s\ll m_h^2$?
::explain[The $t$ and $u$ channels have the same form. The total is $\mathcal M\approx(s^2+t^2+u^2)/(v^2m_h^2)$, which falls like the fourth power of the energy. In the coordinates $\varphi_1$, $\varphi_2$ the same answer would appear only after large terms of order $\lambda$ cancel.]
::::
:::::

:::key
Every continuous symmetry that moves the vacuum gives a massless particle, the Goldstone boson. It is the oscillation along the vacuum manifold. A uniform one is just another vacuum, so a long-wavelength one costs almost no energy, and its interactions vanish at low momentum.
:::

### Why two dimensions are not enough

Goldstone waves are so easy to excite that in low dimensions they destroy the order that produces them. The spread of the twist at one point is the sum over all modes of the Euclidean propagator, $\langle\chi^2\rangle = \int\frac{d^dk}{(2\pi)^d}\frac{1}{k^2}$. Large $k$ is cut off by the lattice. Small $k$ is the problem.

:::::exercise{#ch8-mermin title="Order against fluctuations" kind="derivation"}
::::step{type="latex" prefix="\frac{1}{2\pi}\int_{1/L}^{1/a}\frac{k\,dk}{k^2} =" answer="\frac{1}{2\pi}\log(\frac{L}{a})"}
In two dimensions, $d^2k = 2\pi k\,dk$. A lattice of size $L$ and spacing $a$ has modes with $k$ roughly between $1/L$ and $1/a$. Do the integral.
::explain[It grows without limit as $L\to\infty$: an :term[infrared divergence]. In a large enough system, the angle at two distant points has nothing in common.]
::::

::::step{type="choice"}
In three dimensions the measure is $\propto k^2\,dk$. What happens at small $k$?

- [x] The integral converges, so the angle fluctuates by a finite amount and the order survives
- [ ] It diverges faster than in two dimensions
- [ ] It diverges logarithmically, as in two dimensions
::explain[$\int k^2\,dk/k^2 = \int dk$ is finite at the lower end. Order is possible in three or more dimensions.]
::::
:::::

A continuous symmetry is never spontaneously broken in two Euclidean dimensions. This is the :term[Mermin–Wagner theorem]. The lattice of Chapter 6 did order in two dimensions, because its symmetry $\varphi\to-\varphi$ is discrete: there is no trough to slide along, and no Goldstone boson. On a small two-dimensional lattice of arrows you would still see a large $M$, because the logarithm grows so slowly. It would be an effect of the finite size. This is why the applet uses three dimensions.

## The pion: almost a Goldstone boson

### A tilted hat

Exact symmetries are rare. Suppose the symmetry of $\Lag$ is only approximate, because a small term prefers one direction:

$$
V\to V - \epsilon\,\varphi_1 .
$$

This is :term[explicit symmetry breaking]: the equations themselves are no longer symmetric. The hat is tilted. The circle of minima is replaced by a single one, on the $\varphi_1$ axis, and the trough now has a gentle slope down to it.

:::::exercise{#ch8-tilt title="The mass from a small tilt" kind="derivation"}
::::step{type="latex" prefix="-\epsilon v\cos\frac{\chi}{v} = -\epsilon v + C\chi^2 + \ldots,\quad C =" answer="\frac{\epsilon}{2v}"}
Along the trough, $\varphi_1 = v\cos(\chi/v)$. Expand the new term for small $\chi$. What is the coefficient of $\chi^2$?
::hint[$\cos x\approx1-\frac12x^2$.]
::::

::::step{type="latex" prefix="m_\chi^2 =" answer="\frac{\epsilon}{v}"}
Compare with $\frac12m_\chi^2\chi^2$.
::explain[The former Goldstone boson has a small mass, proportional to the *square root* of the tilt. This mass set the period of the swing in the applet. With $v$ the position of the tilted minimum, the formula is exact at the classical level.]
::::
:::::

A particle like this, light because a broken symmetry was nearly exact, is called a :term[pseudo-Goldstone boson].

### The lightest hadron

Protons, neutrons and most particles made of quarks have masses near 1 GeV. The pions are far lighter, at about 140 MeV. They are the pseudo-Goldstone bosons of the strong interaction.

The symmetry comes from the two lightest quarks, $u$ and $d$. A massless particle with spin has two versions that never mix, called left-handed and right-handed (Chapter 9 explains them). If $u$ and $d$ were massless, one could rotate them into each other separately in the left-handed and in the right-handed version. This is :term[chiral symmetry]. It has six independent rotations, three for each version. The vacuum of the strong interaction is not symmetric: it is filled with pairs, each made of a left-handed quark and the antiparticle of a right-handed one, and such a filling fixes the left rotation relative to the right one. Three rotations survive, three are broken. So there should be three Goldstone bosons, and there are three pions: $\pi^+$, $\pi^-$, $\pi^0$.

The $u$ and $d$ quarks do have small masses, a few MeV. They tilt the hat. The formula above then says $m_\pi^2\propto m_u + m_d$: the square of the pion mass is proportional to the quark masses. The role of $v$ is played by a measured quantity, the pion decay constant $f_\pi\approx92$ MeV, which is the number $F$ of Goldstone's theorem. It sets the rate at which pions decay through the weak current.

A good test is to compare squared masses. The $\rho$ meson is made of the same quarks as the pion, and it weighs 775 MeV, but $m_\pi^2/m_\rho^2\approx0.03$. The theory also predicts that slow pions scatter weakly, as the previous section showed for $\chi$, and experiments confirm it.

:::key
If a symmetry is slightly broken by the Lagrangian itself, its Goldstone boson gets a small mass, $m^2 = \epsilon/v$. The pions are light because they are the would-be Goldstone bosons of the chiral symmetry of the light quarks.
:::

## Making the symmetry local

### A rotation at every point

The symmetry so far turns every arrow in the universe by the same angle. The direction called "$\varphi_1$" is a convention, like the origin of an angle on a compass. Could each point choose its own convention?

For the potential, yes: $V$ compares nothing between points. For the kinetic term, no. A derivative compares the arrows at neighbouring points. If the two points use different conventions, the difference of the arrows means nothing. Let $\alpha$ depend on $x$:

$$
\partial_\mu\big(e^{i\alpha(x)}\psi\big) = e^{i\alpha}\big(\partial_\mu\psi + i(\partial_\mu\alpha)\,\psi\big).
$$

The extra term spoils the symmetry. To compare neighbours, one also needs to know how their conventions differ. That information must be carried by something that lives *between* the points. It is a new field $A_\mu(x)$, with one component for each direction in which one can step. Such a field is called a :term[gauge field].

Define the :term[covariant derivative], with $e$ a coupling constant:

$$
D_\mu\psi = (\partial_\mu + ieA_\mu)\,\psi .
$$

:::::exercise{#ch8-covariant title="How the gauge field must change" kind="derivation"}
::::step{type="choice"}
Under $\psi\to e^{i\alpha(x)}\psi$, we want $D_\mu\psi\to e^{i\alpha}D_\mu\psi$, with no extra term. How must $A_\mu$ change?

- [x] $A_\mu\to A_\mu - \frac1e\partial_\mu\alpha$
- [ ] $A_\mu\to A_\mu + \frac1e\partial_\mu\alpha$
- [ ] $A_\mu\to e^{i\alpha}A_\mu$
::explain[The new $ieA_\mu$ contains $-i\partial_\mu\alpha$, which cancels the $+i\partial_\mu\alpha$ from the derivative.]
::::

::::step{type="choice"}
Which of these are unchanged when $\psi$ and $A_\mu$ transform together?

- [x] $(D_\mu\psi)^*D^\mu\psi$, because the phases cancel
- [ ] $\partial_\mu\psi^*\,\partial^\mu\psi$, because it was unchanged before
- [ ] $D_\mu\psi$ itself
::::

::::step{type="choice"}
The gauge field needs its own kinetic term. Take $F_{\mu\nu} = \partial_\mu A_\nu - \partial_\nu A_\mu$. How does it change under $A_\mu\to A_\mu - \frac1e\partial_\mu\alpha$?

- [x] It does not change, because $\partial_\mu\partial_\nu\alpha = \partial_\nu\partial_\mu\alpha$
- [ ] It changes by $-\frac2e\partial_\mu\partial_\nu\alpha$
- [ ] It is multiplied by a phase
::::

::::step{type="choice"}
Is a mass term $\frac12m^2A_\mu A^\mu$ allowed?

- [x] No: it changes when $A_\mu$ is shifted by $-\frac1e\partial_\mu\alpha$
- [ ] Yes: it is a Lorentz scalar, and that is enough
- [ ] Yes, but only if $m$ is small
::explain[The symmetry forbids a mass for the gauge field. This is why the photon is massless. The Higgs mechanism, below, is the way around this argument.]
::::
:::::

A symmetry whose parameter can be chosen freely at each point is a :term[gauge symmetry] (or local symmetry).

### Scalar electrodynamics

The simplest Lagrangian with this symmetry is

$$
\Lag = (D_\mu\psi)^*D^\mu\psi - V(|\psi|) - \frac14F_{\mu\nu}F^{\mu\nu} .
$$

$F_{\mu\nu}$ is the :term[field strength]. Its components are the electric and magnetic fields, $A_\mu$ is the electromagnetic potential, and $-\frac14F^2 = \frac12(\mathbf E^2 - \mathbf B^2)$ gives Maxwell's equations. This theory is :term[scalar QED]: electromagnetism with a charged particle of spin 0. We asked only that each point may choose its own phase convention, and electromagnetism came out.

Multiply out the first term:

$$
(D_\mu\psi)^*D^\mu\psi = \partial_\mu\psi^*\partial^\mu\psi - e\,A_\mu j^\mu + e^2A_\mu A^\mu|\psi|^2 .
$$

The middle term couples $A_\mu$ to the Noether current, as Chapter 1 promised. Electric charge is the charge $Q$ of the phase symmetry, in units of $e$. The two interaction terms give two vertices:

:::diagrams
::feynman[One photon: $-ie(p+p')^\mu$]{nodes="p:-1.3,-0.6 v:0,0 q:1.3,-0.6 A:0,1.1" edges="p>v:p v>q:p' v-A" labels="p:_ q:_" height=130}
::feynman[Two photons: $2ie^2\eta^{\mu\nu}$]{nodes="p:-1.2,-0.8 v:0,0 q:1.2,-0.8 A:-1.2,0.8 B:1.2,0.8" edges="p-v v-q v-A v-B" labels="p:_ q:_" height=130}
:::

Lines marked $A$ or $B$ are photons. Chapter 10 builds quantum electrodynamics on this pattern, with electrons in place of the scalar.

### Links between arrows

On a lattice this idea becomes concrete. An arrow with angle $\theta$ sits at each site. An angle $a$ sits on each *link* between two sites. It says by how much to turn the second arrow before comparing it with the first. For two neighbours, the lattice version of $|D_\mu\psi|^2$ is

$$
\text{cost} = 1 - \cos(\theta_2 + a - \theta_1), \qquad a = e\,A_\mu\times(\text{lattice spacing}) .
$$

Turn one arrow by $\alpha$. All its neighbours now disagree with it, unless the angles on its links change by $\alpha$ to compensate. Then every cost is what it was.

What is not a matter of convention? Go around a closed square of four links and add their angles. Every site is entered once and left once, so a change of convention at a site cancels. The sum around a loop is the magnetic flux through it, the lattice version of $F_{\mu\nu}$.

:::applet{#gauge-links title="Turn one arrow"}
- **Without a gauge field.** Drag one arrow: its links are highlighted, and the cost rises. "Turn all by 30°" costs nothing. This is a global symmetry and nothing more. :preset[Try it]{mode=none}
- **With a gauge field.** Drag one arrow again. The numbers on its links follow, and nothing else changes: not the cost of any link, and not the sum in any loop. The picture you see is a different *description* of the same state. :preset[Try it]{mode=links}
- **A disguised state.** Every arrow has been turned at random, and the link numbers look like noise. Yet the total cost is still 0.500, and still only two loops have a nonzero sum. Press "Make all arrows equal" to find the simple description again. :preset[Try it]{mode=links view=random}
- **A real change.** Drag a link number sideways. No arrow follows. The sums in the loops next to it change, and so does the cost. This is a real magnetic field.
- **Move everything into the links.** Turn a few arrows and change a few links. Then press "Make all arrows equal". The arrows no longer contain any information, and the cost depends only on the links. The Higgs mechanism is this step.
:::

A gauge symmetry is different in kind from a global one. A global rotation takes a state to a *different* state with the same energy. A gauge transformation takes a state to the *same* state, described differently. It is a redundancy in the description. The price of describing the photon with a four-component field $A_\mu$ is that some of the components mean nothing.

:::aside{title="In code"}
A gauge transformation is like renaming the labels in a data structure, and changing every reference to match. `theta[i] += alpha[i]` together with `a[i,j] += alpha[i] - alpha[j]` changes the arrays but no result computed from them.
:::

:::key
Demanding a free choice of phase at every point requires a gauge field $A_\mu$, coupled through $D_\mu = \partial_\mu + ieA_\mu$. Its interactions are then fixed, and its mass must be zero. Only quantities that do not depend on the choice, such as $F_{\mu\nu}$ and $|D_\mu\psi|^2$, are physical.
:::

## The Higgs mechanism

### The gauge field becomes massive

Now put the two halves of the chapter together: scalar QED, with the hat potential. In the vacuum, the arrow $(\varphi_1,\varphi_2)$ has the constant length $v$. The gauge field now moves through a background of charged field that is everywhere.

:::::exercise{#ch8-higgs title="The mass of the gauge field" kind="derivation"}
Write $\psi = \frac{1}{\sqrt2}(v+h)\,e^{i\chi/v}$ as before.

::::step{type="choice"}
The covariant derivative becomes $D_\mu\psi = \frac{1}{\sqrt2}e^{i\chi/v}\big(\partial_\mu h + i(v+h)(eA_\mu + \frac1v\partial_\mu\chi)\big)$. In which combination do $A_\mu$ and $\chi$ appear?

- [x] Only in $B_\mu = A_\mu + \frac{1}{ev}\partial_\mu\chi$
- [ ] Only in $A_\mu - \chi$
- [ ] They appear separately, in two unrelated terms
::explain[$B_\mu$ does not change under a gauge transformation. The shift $\chi\to\chi + v\alpha$ cancels the shift of $A_\mu$.]
::::

::::step{type="latex" prefix="(D_\mu\psi)^*D^\mu\psi = \frac12(\partial h)^2 + C\,(v+h)^2B_\mu B^\mu,\quad C =" answer="\frac{e^2}{2}"}
Take the squared modulus, with $eA_\mu + \frac1v\partial_\mu\chi = eB_\mu$. What is the coefficient $C$?
::explain[Also $F_{\mu\nu}$ is the same whether computed from $A_\mu$ or from $B_\mu$, because the two differ by a gradient. So $\chi$ has disappeared from the whole Lagrangian.]
::::

::::step{type="latex" prefix="m_A =" answer="ev"}
Set $h = 0$. A mass term for a vector field is $\frac12m_A^2B_\mu B^\mu$. What is $m_A$?
::explain[$\frac12e^2v^2B_\mu B^\mu$. The mass is the coupling times the size of the background.]
::::
:::::

The Lagrangian is now

$$
\Lag = -\frac14F_{\mu\nu}F^{\mu\nu} + \frac12e^2(v+h)^2B_\mu B^\mu + \frac12(\partial h)^2 - \frac12(2\mu^2)h^2 - \lambda v\,h^3 - \frac\lambda4h^4 .
$$

It contains a vector particle of mass $m_A = ev$, and a scalar of mass $\sqrt2\,\mu$. There is no massless particle left. This is the :term[Higgs mechanism]. The remaining scalar $h$ is the :term[Higgs boson].

Where did the Goldstone boson go? A uniform twist of the arrows used to be a different vacuum. With a gauge field it is only a different description of the same vacuum. A twist that varies in space is no longer a cheap wave either. It can be removed by turning each arrow back, and what remains is a gauge field, whose background cost is $\frac12m_A^2B^2$. The choice of convention in which all arrows are equal, $\chi = 0$, is called :term[unitary gauge]. It is the button "Make all arrows equal" in the applet: in that description the cost of a link is $1-\cos a\approx\frac12a^2$, a mass term for the link.

Goldstone's theorem has not failed. It assumed that the current creates a physical massless particle. Here the equation of motion says that the full current is itself a derivative of the gauge field, $\partial_\mu F^{\mu\nu} = e\,j^\nu$, and the would-be Goldstone state is not a physical one.

:::aside{title="Is the gauge symmetry really broken?"}
People say that "the gauge symmetry is spontaneously broken". Taken literally, this cannot happen: a gauge transformation does not connect different states, so there is no set of vacua to choose from. On a lattice without gauge fixing, $\langle\psi\rangle$ is exactly zero in every phase. The physical statements are those that do not depend on the description: there is a massive vector particle, a massive scalar, and no massless one.
:::

### Counting degrees of freedom

Degrees of freedom cannot appear or vanish when we change coordinates. Count the independent oscillations at each momentum.

A *massless* vector field has two: the two transverse polarisations of light. $A_\mu$ has four components, but one is fixed by Gauss's law, which contains no time derivative of $A_0$, and one is removed by the freedom to choose $\alpha(x)$.

A *massive* vector field has three. There is no gauge freedom to remove a component of $B_\mu$, but there is one condition.

:::::exercise{#ch8-massive-vector title="Three polarisations" kind="derivation"}
::::step{type="latex" prefix="m_A^2\,\partial_\nu B^\nu =" answer="0"}
The free equation of motion is $\partial_\mu F^{\mu\nu} + m_A^2B^\nu = 0$. Apply $\partial_\nu$. The first term vanishes, because $F^{\mu\nu}$ is antisymmetric and $\partial_\nu\partial_\mu$ is symmetric. What is left?
::explain[So $\partial_\nu B^\nu = 0$: one condition on four components, which leaves three. For $m_A = 0$ this step gives no information.]
::::

::::step{type="choice"}
For a plane wave $B^\mu = \varepsilon^\mu e^{-ip\cdot x}$, the condition is $p_\mu\varepsilon^\mu = 0$. For a particle at rest, $p = (m_A,0,0,0)$, what are the three polarisation vectors?

- [x] The three directions of space
- [ ] Time, and the two directions transverse to the motion
- [ ] All four directions
::explain[A massive vector particle at rest cannot tell one direction from another. So it must have three polarisations: it has spin 1. A massless one is never at rest, and this argument does not apply.]
::::

::::step{type="choice"}
Boost along $z$, to momentum $p = (E,0,0,k)$. Two polarisations are still transverse. Which vector is the third?

- [x] $\varepsilon_L = (k,0,0,E)/m_A$
- [ ] $\varepsilon_L = (0,0,0,1)$
- [ ] $\varepsilon_L = (E,0,0,k)/m_A$
::explain[$p\cdot\varepsilon_L = (Ek - kE)/m_A = 0$ and $\varepsilon_L^2 = (k^2-E^2)/m_A^2 = -1$. This is the :term[longitudinal polarisation]: the field points along the motion.]
::::
:::::

Now count before and after:

| | Hat potential, $e = 0$ | Hat potential, $e\ne0$ |
|---|---|---|
| Scalars | 2: $h$ and $\chi$ | 1: $h$ |
| Vector | 2 (massless) | 3 (massive) |
| **Total** | **4** | **4** |

The Goldstone boson has become the longitudinal polarisation of the vector. One says that the gauge field has "eaten" it. This can even be seen. At high energy, $E\approx k\gg m_A$, the longitudinal vector is close to $p^\mu/m_A$, which is the gradient of a scalar wave. A very fast longitudinal vector particle behaves like the Goldstone boson it swallowed.

:::key
With a gauge field, spontaneous breaking gives no massless particle. The Goldstone boson becomes the longitudinal polarisation of the gauge field, which gets the mass $m_A = ev$. The number of degrees of freedom is the same before and after: $2+2 = 1+3$.
:::

### Where it happens

**Superconductors.** Inside a superconductor, electrons form pairs with charge $2e$, and the pairs are described by a complex field with $\langle\psi\rangle\ne0$. So the photon has a mass there. A static field obeys $\nabla^2\mathbf B = m_A^2\mathbf B$, and falls off as $e^{-m_Ax}$ from the surface. The interior of a superconductor expels magnetic fields, the *Meissner effect*. The depth $1/m_A$ is typically some tens of nanometres. It is the Yukawa range of [Chapter 3](/chapter/causality-propagators), now for the photon.

**The weak interaction.** The $W$ and $Z$ bosons have spin 1 and masses of 80.4 and 91.2 GeV. This is why the weak force has such a short range. A mass term put in by hand would violate the gauge symmetry, and the theory would lose its predictive power at high energy. The Higgs mechanism solves the problem. The symmetry group has four independent rotations, so four gauge fields, and the scalar field has four real components. Its background, $v = 246$ GeV, breaks three of the four rotations. Three Goldstone bosons are eaten, by $W^+$, $W^-$ and $Z$. One rotation is unbroken, and its gauge field is the massless photon. One scalar is left: the Higgs boson, found at CERN in 2012 with a mass of 125 GeV.

**Couplings follow masses.** The Lagrangian above contains the background and the Higgs boson only as $v + h$. So $\frac12m_A^2B^2$ always comes with the factor $(1+h/v)^2$. The Higgs boson couples to a particle in proportion to the mass that the particle got from the background. This is the test: the heavier the particle, the more strongly $h$ couples to it. The measured couplings to $W$, $Z$ and the heaviest quarks and leptons agree, to about ten per cent.

Do not conclude that the Higgs field explains all mass. The proton's mass is almost entirely the energy of its quarks and gluons, and most of it would remain if the light quarks were massless.

## Check your understanding

:::::exercise{#ch8-spontaneous title="Spontaneous or explicit?"}
::::step{type="choice"}
A pencil stands exactly on its tip and falls. Which statement describes spontaneous symmetry breaking?

- [x] The laws and the starting position are symmetric around the vertical axis; the final position is not, but all final directions are equally likely
- [ ] The table is slightly tilted, so the pencil always falls the same way
- [ ] The laws of gravity are not symmetric around the vertical axis
::explain[A tilted table would be explicit breaking. The pencil lacks one feature of a field: rolling a fallen pencil to another direction is easy, and turning an infinite field is not.]
::::

::::step{type="choice"}
In the broken phase, is the charge $Q$ of the global $U(1)$ still conserved?

- [x] Yes: $\partial_\mu j^\mu = 0$ follows from the symmetry of $\Lag$, whatever the vacuum
- [ ] No: broken symmetries have no conserved current
- [ ] Only if the Goldstone boson is absent
::explain[The current is conserved, and this is what forces the Goldstone boson to be massless. What is lost is $Q|0\rangle = 0$.]
::::
:::::

:::::exercise{#ch8-goldstone-mass title="The effect of a tilt"}
::::step{type="choice"}
The quark masses are made four times larger. To lowest order, what happens to the pion mass?

- [x] It doubles
- [ ] It becomes four times larger
- [ ] It does not change, because Goldstone bosons are massless
::explain[$m_\pi^2\propto\epsilon$, so $m_\pi\propto\sqrt\epsilon$.]
::::

::::step{type="number" answer="0.303" tol="2%" prefix="m_\chi ="}
In the units of the applet, $\epsilon = 0.1$ and the tilted minimum is at $v = 1.088$. What is the mass of the twist wave?
::explain[$\sqrt{0.1/1.088} = 0.303$.]
::::
:::::

:::::exercise{#ch8-dimensions title="Where can order exist?"}
::::step{type="choice" multiple}
Which of these systems can have true long-range order in an infinite volume?

- [x] Real numbers with the symmetry $\varphi\to-\varphi$, in two Euclidean dimensions
- [ ] Arrows that can turn in a plane, in two Euclidean dimensions
- [x] Arrows that can turn in a plane, in three Euclidean dimensions
- [x] Arrows that can turn in a plane, in four Euclidean dimensions
::explain[Only the second has Goldstone waves in a dimension low enough for them to destroy the order.]
::::
:::::

:::::exercise{#ch8-ew-count title="Counting in the electroweak theory"}
Before breaking, there are four massless vector fields and a scalar field with four real components.

::::step{type="number" answer="12" tol="0"}
How many degrees of freedom is this?
::explain[$4\times2 + 4 = 12$.]
::::

::::step{type="number" answer="1" tol="0"}
After breaking, three vectors are massive and one is massless. How many scalars must remain?
::explain[$12 - 3\times3 - 2 = 1$: the Higgs boson.]
::::
:::::

:::::exercise{#ch8-higgs-lambda title="How strongly the Higgs boson interacts with itself"}
::::step{type="number" answer="0.129" tol="2%" prefix="\lambda ="}
The scalar potential of the electroweak theory has the same form as the hat of this chapter, with $m_h^2 = 2\lambda v^2$. Use $m_h = 125.2$ GeV and $v = 246.2$ GeV.
::explain[$\lambda = \frac12(125.2/246.2)^2 = 0.129$. The Higgs mass and $v$ together fix the whole potential, including the $h^3$ interaction, which has not yet been measured with precision.]
::::
:::::

:::::exercise{#ch8-superconductor title="The photon mass in a superconductor"}
::::step{type="number" answer="4.93" tol="2%" prefix="m_A =" suffix="\text{ eV}"}
A magnetic field penetrates 40 nm into a superconductor. What is the photon mass inside? Use $\hbar c = 197.3$ eV·nm.
::explain[$197.3/40 = 4.93$ eV, about a hundred thousand times smaller than the electron mass.]
::::
:::::

:::::exercise{#ch8-physical title="What is physical?"}
::::step{type="choice" multiple}
Which of these can be measured in a gauge theory?

- [ ] The phase of $\psi$ at one point
- [x] The flux $F_{\mu\nu}$ through a small loop
- [ ] The value of $A_\mu$ at one point
- [x] The mass of the vector particle
::explain[The first and third change under a gauge transformation, so they depend on the description.]
::::
:::::

## Summary

| Object | Meaning | Formula |
|---|---|---|
| $V$ | hat potential | $-\mu^2\vert\psi\vert^2 + \lambda\vert\psi\vert^4$ |
| $v$ | length of the field in the vacuum | $\mu/\sqrt\lambda$ |
| $h$ | stretch, massive | $m_h^2 = 2\mu^2 = 2\lambda v^2$ |
| $\chi$ | twist, the Goldstone boson | $m_\chi = 0$; with a tilt, $m_\chi^2 = \epsilon/v$ |
| $j^\mu$ | current in the broken phase | $-v\,\partial^\mu\chi + \ldots$ |
| $O(N)\to O(N-1)$ | number of Goldstone bosons | $N-1$ |
| $D_\mu$ | covariant derivative | $\partial_\mu + ieA_\mu$, with $A_\mu\to A_\mu - \frac1e\partial_\mu\alpha$ |
| $m_A$ | mass of the gauge field | $ev$ |
| degrees of freedom | before and after the Higgs mechanism | $2 + 2 = 1 + 3$ |

Three ideas to carry forward:

1. The vacuum can have less symmetry than the laws. The symmetry then shows itself in a different way: not as particles of equal mass, but as massless Goldstone bosons with weak interactions at low energy.
2. A gauge symmetry is a freedom in the description. Demanding it creates a force: the gauge field, its couplings, and its zero mass all follow.
3. When a gauge field moves through a charged background, it absorbs the Goldstone boson and becomes massive. No degree of freedom is lost.

**Next (Chapter 9, in preparation):** every particle in the book so far has had spin 0, apart from the vector field of this chapter. Matter is made of particles with spin ½. Chapter 9 finds the field that describes them, the Dirac field, and shows why it must be quantised with a minus sign: the origin of the Pauli exclusion principle.
