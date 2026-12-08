---
number: 0
slug: units-spacetime-oscillators
title: Units, spacetime and the harmonic oscillator
short: Units & oscillators
part: I. Free scalar fields
summary: Natural units, 4-vectors and Lorentz invariance, the quantum oscillator done properly, and how a chain of oscillators gives particles.
---

Quantum field theory (QFT) is what you get when you take quantum mechanics and special relativity seriously at the same time. This chapter sets up the three tools that idea rests on:

- **natural units**, so that the bookkeeping gets out of the way;
- **4-vectors**, so that relativity is built in;
- **the harmonic oscillator**, because a free quantum field is nothing more than a very large number of oscillators.

By the end you will see why one quantum of one of those oscillators behaves exactly like a particle.

:::aside{title="How to use this book"}
Derivations marked **Derivation** are interactive: type each step yourself, or press **Show me** (or **Fill in**) to skip. Turn on *Fill in derivations* in the settings menu (top right) to read everything as plain text. Highlighted words such as :term[Lorentz scalar] open a short definition.
:::

## Natural units

We measure time in seconds and distance in metres for historical reasons. Relativity says that time and space are parts of one geometry, so the speed of light $c$ is only an exchange rate between two units: one second is worth $3\times10^8$ metres. If we set $c=1$, we measure both in the same unit.

Planck's constant does the same job in quantum mechanics. The relations

$$
E = \hbar\,\omega, \qquad \mathbf p = \hbar\,\mathbf k
$$

say that energy *is* a frequency and momentum *is* a wavenumber (an inverse length). If we set $\hbar = 1$ too, then every quantity becomes a power of one unit. The usual choice is energy:

$$
[\text{energy}] = [\text{mass}] = [\text{momentum}] = [\text{length}]^{-1} = [\text{time}]^{-1}.
$$

This is the system of :term[natural units]. To convert back to laboratory units you need only two numbers:

$$
\hbar c \approx 197.3\ \text{MeV·fm}, \qquad \hbar \approx 6.58\times10^{-22}\ \text{MeV·s}.
$$

For example, a particle with decay width $\Gamma = 1$ MeV lives for $\tau = \hbar/\Gamma \approx 6.6\times10^{-22}$ s, and a length of $1\ \text{GeV}^{-1}$ is $0.197$ fm.

:::aside{title="In code"}
Think of $\hbar$ and $c$ as unit-conversion constants that you apply once, at the end, when you print a result. Inside the calculation everything is a float in powers of GeV.
:::

### A mass is a length

In natural units every mass $m$ comes with a length $1/m$. With units restored this is $\hbar/(mc) = \hbar c/(mc^2)$, the reduced :term[Compton wavelength]. The second form is the practical one: with $\hbar c \approx 197.3$ MeV·fm and the electron's rest energy $mc^2 = 0.511$ MeV, it is $197.3/0.511 \approx 386$ fm.

This length is where QFT becomes necessary. Try to confine an electron to a region of size $\Delta x$. The uncertainty principle gives it a momentum spread $\Delta p \gtrsim 1/\Delta x$, and so an energy spread of the same size. When $\Delta x \lesssim 1/m$, that energy is comparable to $m$. Relativity lets energy turn into mass, so now there is enough energy to create electron–positron pairs. If you probe an electron at distances shorter than its Compton wavelength, you no longer see one electron. You see a state in which the number of particles is not fixed.

:::key
Single-particle quantum mechanics assumes that the number of particles is fixed. Relativity plus the uncertainty principle make that assumption fail below the Compton wavelength. We need a framework in which particles are created and destroyed. Quantum field theory is that framework.
:::

### Dimensional analysis becomes a tool

With $\hbar=1$ the action $S=\int L\,dt$ is dimensionless (it is measured in units of $\hbar$). This one fact fixes the dimension of every field later on. For example, $\int d^4x$ has dimension $[\text{energy}]^{-4}$, so a Lagrangian density must have dimension $[\text{energy}]^4$. The habit to build now: quote everything as a power of energy.

:::::exercise{#ch0-muon title="Restoring units: the muon"}
The muon has mass $m_\mu = 105.7$ MeV and mean lifetime $\tau = 2.2\ \mu\text{s}$.

::::step{type="number" answer="1.867" tol="2%" unit="fm"}
What is its reduced Compton wavelength $\hbar c/(m_\mu c^2)$, in femtometres?
::hint[Divide $\hbar c \approx 197.3$ MeV·fm by the mass in MeV.]
::::

::::step{type="number" answer="3.0e-10" tol="5%" unit="eV"}
What decay width $\Gamma = \hbar/\tau$ does the lifetime correspond to, in eV? Scientific notation is accepted, for example `6.6e-22` or `6.6×10^-22`.
::hint[$\hbar \approx 6.58\times10^{-16}$ eV·s.]
:::explain
$\Gamma \approx 3.0\times10^{-10}$ eV. The width is tiny compared with the mass, which is why the muon is a well-defined particle and not a broad resonance.
:::
::::
:::::

## Spacetime and 4-vectors

### The invariant interval

Two observers in relative motion disagree about the time between two events, and about the distance between them. They agree on one combination, the :term[interval]:

$$
s^2 = \Delta t^2 - \Delta x^2 - \Delta y^2 - \Delta z^2 .
$$

Compare ordinary rotations: two observers with rotated axes disagree on $\Delta x$ and $\Delta y$ but agree on $\Delta x^2+\Delta y^2$. A Lorentz boost is the spacetime version of a rotation. The minus sign makes the geometry hyperbolic: points at a fixed "distance" from the origin lie on hyperbolas, not circles.

The sign of $s^2$ is the same for all observers, so it sorts pairs of events into three classes:

| Class | Sign | Meaning |
|---|---|---|
| :term[timelike] | $s^2>0$ | A signal slower than light can connect the events. All observers agree on their order. |
| lightlike | $s^2=0$ | Only a light signal can connect them. |
| :term[spacelike] | $s^2<0$ | Nothing can connect them. Observers disagree about which came first. |

The last row matters for quantum theory. If a measurement at one event could affect a measurement at a spacelike-separated event, some observer would see the effect before its cause. So in a relativistic quantum theory, observables at spacelike separation must commute. QFT does this; [Chapter 3](/chapter/causality-propagators#microcausality) shows how.

### 4-vectors and the metric

Collect the coordinates into a :term[4-vector] $x^\mu = (t, x, y, z)$, with $\mu = 0,1,2,3$. The interval is a quadratic form, set by the :term[metric]

$$
\eta_{\mu\nu} = \operatorname{diag}(+1,-1,-1,-1), \qquad s^2 = \eta_{\mu\nu}\,\Delta x^\mu \Delta x^\nu .
$$

A repeated upper–lower index pair is summed over (the :term[Einstein summation convention]). This book uses this "mostly minus" signature. Some books use $(-,+,+,+)$, which only flips the sign of squared 4-vectors such as $p^2$.

The metric lowers indices: $x_\mu \equiv \eta_{\mu\nu} x^\nu = (t, -x, -y, -z)$. The dot product of two 4-vectors is

$$
a\cdot b \equiv a^\mu b_\mu = a^0 b^0 - \mathbf a\cdot\mathbf b .
$$

Upper-index and lower-index objects change in opposite ways under a Lorentz transformation. So whenever every index is paired, one up and one down, the result is a :term[Lorentz scalar]: the same number in every frame. You can check invariance by looking at the indices, without any algebra.

:::aside{title="In code"}
Index notation is `numpy.einsum`. The contraction $a^\mu b_\mu = \eta_{\mu\nu}a^\mu b^\nu$ is `einsum("m,mn,n->", a, eta, b)`. "All indices contracted" is the same as "the einsum output has no free indices": a scalar.
:::

### Boosts are hyperbolic rotations

A boost with velocity $v$ along $x$ is $t' = \gamma(t - v x)$, $x' = \gamma(x - v t)$, with $\gamma = 1/\sqrt{1-v^2}$. Write $v = \tanh\zeta$, where $\zeta$ is the :term[rapidity]. Then $\gamma = \cosh\zeta$ and $\gamma v = \sinh\zeta$, so

$$
\begin{pmatrix} t' \\ x' \end{pmatrix} = \begin{pmatrix} \cosh\zeta & -\sinh\zeta \\ -\sinh\zeta & \cosh\zeta \end{pmatrix} \begin{pmatrix} t \\ x \end{pmatrix}.
$$

This is a rotation matrix with $\cos, \sin$ replaced by $\cosh, \sinh$. The identity $\cosh^2\zeta - \sinh^2\zeta = 1$ does the job of $\cos^2+\sin^2=1$: it keeps $t^2 - x^2$ fixed. Rapidities add under successive boosts along the same axis, as angles do. Velocities do not.

In general, a :term[Lorentz transformation] is any linear map $x'^\mu = \Lambda^\mu{}_\nu x^\nu$ that keeps the interval fixed. In matrix form:

$$
\Lambda^{\mathsf T}\, \eta\, \Lambda = \eta ,
$$

the spacetime version of $O^{\mathsf T} O = 1$ for rotations.

:::applet{#minkowski title="Two observers, two meanings of now"}
- **Each observer has a "now".** A stands still; B moves at $v$. The green line is everything that happens at the same time for the chosen observer, and it sweeps up as that observer's clock runs. The strip below lays the line flat: it is what that observer would call "the world at this instant".
- **Their "nows" are tilted.** Switch between A and B. A's now is horizontal. B's now is tilted along the $x'$ axis, so B pairs events into "simultaneous" differently. The two observers slice the same spacetime in different ways. :preset[Try it]{v=0.6 frame=B tau=1.5}
- **Each sees the other's clock run slow.** In A's now, B's clock reads $\tau/\gamma$. Switch to B's now: A's clock reads $\tau/\gamma$ too. No contradiction, because they compare clocks at different pairs of events. Compare the dots on the two worldlines: one per unit of each clock's own time.
- **Light is the same for both.** In either strip the two light pulses, sent from the origin at time 0, sit at $\pm\tau$: the speed of light is 1 in every frame.
- **The axes close like scissors.** Change $v$. B's axes $t'$ and $x'$ close in towards the light cone. They never cross it, because no boost reaches $v=1$. P slides along its hyperbola: its coordinates change; $s^2$ does not.
- **Before or after?** Put P outside the light cone (spacelike) with small $t>0$. Some boosts give $t'<0$: play B's now and P happens before B's clock passes 0. Inside the cone this never happens. :preset[Try it]{v=0.8 frame=B px=1.6 pt=0.6 tau=0}
:::

:::::exercise{#ch0-boost title="Boosts keep the metric" kind="derivation"}
Take the $2\times2$ boost $\Lambda$ above, with $c=\cosh\zeta$ and $s=\sinh\zeta$, and $\eta_{\mu\nu}=\operatorname{diag}(1,-1)$.

::::step{type="latex" prefix="(\Lambda^{\mathsf T}\eta\Lambda)_{00} =" answer="1"}
Multiply out the matrices. The top-left entry is $c^2 - s^2$. What number is it?
::explain[It is $\cosh^2\zeta-\sinh^2\zeta = 1$. The bottom-right entry is $s^2 - c^2 = -1$ and the off-diagonal entries are $-cs + sc = 0$, so $\Lambda^{\mathsf T}\eta\Lambda = \eta$.]
::::

::::step{type="choice"}
Now apply two boosts in a row, with rapidities $\zeta_1$ and $\zeta_2$. Using $\cosh(a+b) = \cosh a\cosh b + \sinh a\sinh b$, what is the product?

- [ ] A boost with rapidity $\zeta_1\zeta_2$
- [x] A boost with rapidity $\zeta_1+\zeta_2$
- [ ] Not a boost: it also contains a rotation
:::explain
Rapidities add. In terms of velocities this is the relativistic addition law $v = (v_1+v_2)/(1+v_1v_2)$, which you get from $\tanh(\zeta_1+\zeta_2)$.
:::
::::
:::::

### Energy and momentum

Energy and momentum form the 4-vector $p^\mu = (E, \mathbf p)$. Its square is the mass:

$$
p^2 = p^\mu p_\mu = E^2 - \mathbf p^2 = m^2 .
$$

Mass is the "length" of the 4-momentum, which is why all observers agree on it. Solving for the energy gives two roots, $E = \pm\sqrt{\mathbf p^2 + m^2}$. Classically you discard the negative root. In a relativistic wave equation you cannot: the negative-frequency solutions are needed for a complete set of solutions. Reading them as negative-energy particles gives nonsense (no lowest energy). QFT reads them as **antiparticles**; Chapter 2 shows how. For now, take it as a second hint that a single-particle wavefunction is the wrong object.

### Derivatives and the wave operator

The derivative with respect to an upper-index coordinate carries a lower index:

$$
\partial_\mu \equiv \frac{\partial}{\partial x^\mu} = (\partial_t, \nabla), \qquad \partial^\mu = (\partial_t, -\nabla).
$$

The fully contracted second derivative is the wave operator, $\Box \equiv \partial_\mu \partial^\mu = \partial_t^2 - \nabla^2$.

:::::exercise{#ch0-box title="The wave operator on a plane wave" kind="derivation"}
Take a plane wave $f = e^{-ip\cdot x} = e^{-i(Et - \mathbf p\cdot\mathbf x)}$. Its phase $p\cdot x$ is a Lorentz scalar.

::::step{type="latex" prefix="\partial_t^2 f =" suffix="\cdot f" answer="-E^2"}
Each $\partial_t$ brings down a factor $-iE$. What is $\partial_t^2 f$ (as a multiple of $f$)?
::::

::::step{type="latex" prefix="\nabla^2 f =" suffix="\cdot f" answer="-p^2"}
Each $\nabla$ brings down $i\mathbf p$. What is $\nabla^2 f$? (Write $p^2$ for $\mathbf p\cdot\mathbf p$.)
::::

::::step{type="latex" prefix="\Box f =" suffix="\cdot f" answer="-E^2+p^2" display="(-E^2+p^2)"}
So what is $\Box f = (\partial_t^2-\nabla^2) f$?
:::explain
$\Box\, e^{-ip\cdot x} = -(E^2-\mathbf p^2)\,e^{-ip\cdot x} = -p^2\, e^{-ip\cdot x}$, where now $p^2$ is the 4-vector square. So the equation $(\Box + m^2)\varphi = 0$ lets through only plane waves with $p^2 = m^2$: the right relation between energy and momentum. This is the :term[Klein–Gordon equation], the subject of Chapter 1. It is the simplest Lorentz-invariant wave equation that encodes $E^2 = \mathbf p^2 + m^2$.
:::
::::
:::::

### The recipe, and a tension

The practical lesson is a recipe. Build the Lagrangian out of objects with all indices contracted, such as $\partial_\mu\varphi\,\partial^\mu\varphi$ or $\varphi^2$. Then the action is Lorentz invariant, and so are the equations of motion. Relativity is built in, not checked afterwards.

There is also a tension. In ordinary quantum mechanics, position $\hat x$ is an operator but time $t$ is a parameter. Relativity mixes $t$ and $x$, so this asymmetry cannot survive. There are two ways out: make $t$ an operator, or make $x$ a label. QFT takes the second way. Its basic objects are operators $\hat\varphi(t,\mathbf x)$ labelled by a point in spacetime. Position stops being an observable of "the particle".

## The harmonic oscillator

### Why the oscillator is everywhere

Expand any potential around a stable minimum. The first nontrivial term is quadratic:

$$
V(x) \approx V(x_0) + \tfrac12 V''(x_0)\,(x-x_0)^2 .
$$

So small motions about equilibrium are harmonic. With many degrees of freedom you get many coupled oscillators, and a change of variables (normal modes, next section) decouples them. A field has a degree of freedom at every point of space. A *free* field is exactly a collection of decoupled oscillators, and interactions are the anharmonic corrections. Everything in this section is reused, once per mode, for the rest of the book.

### The classical oscillator in complex form

Start classically, with

$$
H = \frac{p^2}{2m} + \frac12 m\omega^2 x^2, \qquad \dot x = \frac{p}{m}, \quad \dot p = -m\omega^2 x .
$$

Pack position and momentum into one complex number:

$$
a \equiv \sqrt{\frac{m\omega}{2}}\left( x + \frac{i p}{m\omega} \right).
$$

Using the equations of motion, $\dot a = -i\omega\, a$, so $a(t) = a(0)\, e^{-i\omega t}$. Two coupled real equations have become one complex equation with a trivial solution. In phase space, the point $(x, p/m\omega)$ goes round a circle at angular velocity $\omega$, and $a$ is that point read as a complex number: its modulus is the amplitude, its argument is the phase. The prefactor is chosen so that the energy is simple, $H = \omega\,|a|^2$.

:::key
The ladder operator is not a trick. It is the quantum version of the oscillator's **complex amplitude**. Classically the energy is $\omega|a|^2$, a continuous quantity. In quantum mechanics $|a|^2$ becomes an operator whose eigenvalues are $0,1,2,\dots$, so energy comes in units of $\omega$.
:::

### Quantising: where the commutator and the ½ come from

Now impose $[\hat x,\hat p] = i$. The complex number $a$ becomes an operator, and its complex conjugate becomes the adjoint:

$$
\hat a = \sqrt{\frac{m\omega}{2}}\left( \hat x + \frac{i\hat p}{m\omega} \right), \qquad \hat a^\dagger = \sqrt{\frac{m\omega}{2}}\left( \hat x - \frac{i\hat p}{m\omega} \right).
$$

:::::exercise{#ch0-ladder title="The ladder operators from [x, p] = i" kind="derivation"}
Everything about the oscillator follows from $[\hat x,\hat p]=i$. Work it out.

::::step{type="latex" prefix="[\hat a,\hat a^\dagger] =" answer="1"}
Expand $[\hat a,\hat a^\dagger]$. The $[\hat x,\hat x]$ and $[\hat p,\hat p]$ terms vanish; only the cross terms $-\tfrac{i}{m\omega}[\hat x,\hat p]$ and $+\tfrac{i}{m\omega}[\hat p,\hat x]$ remain, times $\tfrac{m\omega}{2}$. What is the result?
::hint[Use $[\hat x,\hat p]=i$ and $[\hat p,\hat x]=-i$. Each cross term gives $\tfrac{1}{m\omega}$.]
::explain[So $[\hat a,\hat a^\dagger]=1$ is just $[\hat x,\hat p]=i$ in new variables. It contains the same physics, nothing more.]
::::

::::step{type="choice"}
Invert the definitions: $\hat x = (\hat a + \hat a^\dagger)/\sqrt{2m\omega}$ and $\hat p = -i\sqrt{m\omega/2}\,(\hat a - \hat a^\dagger)$. Substitute them into $\hat H = \frac{\hat p^2}{2m} + \tfrac12 m\omega^2\hat x^2$. Which terms cancel?

- [x] The $\hat a^2$ and $\hat a^{\dagger 2}$ terms
- [ ] The $\hat a\hat a^\dagger$ and $\hat a^\dagger\hat a$ terms
- [ ] Nothing cancels
:::explain
$$
\tfrac12 m\omega^2 \hat x^2 = \tfrac{\omega}{4}\left(\hat a^2 + \hat a\hat a^\dagger + \hat a^\dagger\hat a + \hat a^{\dagger 2}\right), \qquad \frac{\hat p^2}{2m} = -\tfrac{\omega}{4}\left(\hat a^2 - \hat a\hat a^\dagger - \hat a^\dagger\hat a + \hat a^{\dagger 2}\right).
$$
The sum leaves $\hat H = \frac{\omega}{2}\left( \hat a\hat a^\dagger + \hat a^\dagger \hat a \right)$. Keep the order: $\hat a\hat a^\dagger \ne \hat a^\dagger\hat a$.
:::
::::

::::step{type="latex" prefix="\hat H =" answer="\omega\left(\hat N+\tfrac12\right)"}
Use $\hat a\hat a^\dagger = \hat a^\dagger\hat a + 1$ to write $\hat H$ in terms of the **number operator** $\hat N \equiv \hat a^\dagger\hat a$.
::hint[$\hat a\hat a^\dagger + \hat a^\dagger \hat a = 2\hat a^\dagger\hat a + 1$.]
:::explain
$\hat H = \omega\left( \hat a^\dagger \hat a + \tfrac12 \right)$. Classically $a a^* = a^* a$, so the energy was $\omega|a|^2$ and the order never mattered. In quantum mechanics, $\hat H$ built from $\hat x^2$ and $\hat p^2$ is the *symmetric* combination, and rewriting it as $\hat a^\dagger\hat a$ costs one commutator: $\omega/2$. The :term[zero-point energy] is a direct result of $[\hat x,\hat p]\neq0$: position and momentum cannot both be zero, so the oscillator is never completely at rest.
:::
::::
:::::

### The spectrum from algebra alone

Write $\hat N = \hat a^\dagger\hat a$, so $\hat H = \omega(\hat N + \tfrac12)$. Three facts fix the whole spectrum.

1. **$\hat N$ is never negative.** For any state, $\langle\psi|\hat a^\dagger\hat a|\psi\rangle = \lVert \hat a|\psi\rangle\rVert^2 \ge 0$.
2. **$\hat a^\dagger$ raises $\hat N$ by one; $\hat a$ lowers it by one.** From $[\hat a,\hat a^\dagger]=1$ you get $[\hat N, \hat a^\dagger] = \hat a^\dagger$ and $[\hat N, \hat a] = -\hat a$. So if $\hat N|\nu\rangle = \nu|\nu\rangle$, then $\hat a^\dagger|\nu\rangle$ has eigenvalue $\nu+1$ and $\hat a|\nu\rangle$ has $\nu-1$.
3. **The ladder must stop.** Each $\hat a$ lowers $\nu$ by one. Fact 1 forbids negative eigenvalues, so some state must give $\hat a|0\rangle = 0$ exactly. That state has $\hat N|0\rangle=0$.

Hence

$$
E_n = \omega\left(n + \tfrac12\right),\qquad |n\rangle = \frac{(\hat a^\dagger)^n}{\sqrt{n!}}\,|0\rangle, \qquad \hat a^\dagger|n\rangle = \sqrt{n+1}\,|n+1\rangle,\quad \hat a|n\rangle = \sqrt{n}\,|n-1\rangle .
$$

The $\sqrt{n+1}$ comes from the norm: $\lVert\hat a^\dagger|n\rangle\rVert^2 = \langle n|\hat a\hat a^\dagger|n\rangle = \langle n|(\hat N+1)|n\rangle = n+1$.

Notice what we did *not* do: we never wrote a wavefunction or solved a differential equation. In QFT there is no "position of the particle" to write a wavefunction in, so this algebraic route is the one that carries over.

:::key
$|n\rangle$ means "$n$ quanta of energy $\omega$". The state holds only a count. There is no "quantum 1" and "quantum 2" to tell apart. When these quanta become particles, they will be automatically identical and automatically :term[bosons], without us putting that in by hand.
:::

:::::exercise{#ch0-fluct title="Fluctuations in a number state"}
Use $\hat x = (\hat a+\hat a^\dagger)/\sqrt{2m\omega}$.

::::step{type="choice"}
What is $\langle n|\hat x|n\rangle$?

- [x] $0$, because $\hat x$ changes $n$ by $\pm1$
- [ ] $\sqrt{n/(2m\omega)}$
- [ ] It oscillates in time
::::

::::step{type="latex" prefix="\langle n|\hat x^2|n\rangle =" answer="\frac{n+\tfrac12}{m\omega}"}
In $\hat x^2$, only the terms $\hat a\hat a^\dagger$ and $\hat a^\dagger\hat a$ return to $|n\rangle$. Compute $\langle n|\hat x^2|n\rangle$.
::hint[$\langle n|\hat a\hat a^\dagger|n\rangle = n+1$ and $\langle n|\hat a^\dagger\hat a|n\rangle = n$.]
::::

::::step{type="number" answer="0.5" tol="0.001"}
Similarly $\langle n|\hat p^2|n\rangle = m\omega(n+\tfrac12)$. What is $\Delta x\,\Delta p$ in the ground state $n=0$?
::explain[$\Delta x\,\Delta p = \sqrt{\tfrac{1}{2m\omega}\cdot\tfrac{m\omega}{2}} = \tfrac12$: the minimum that the uncertainty principle allows. The ground state is as still as quantum mechanics permits.]
::::
:::::

### Number states do not oscillate

In the :term[Heisenberg picture], $\dot{\hat a} = i[\hat H,\hat a] = -i\omega\hat a$, so $\hat a(t) = \hat a\,e^{-i\omega t}$: the classical equation again, now for an operator. But in a number state $\langle n|\hat a|n\rangle = 0$, so $\langle \hat x\rangle = 0$ at all times. An energy eigenstate is stationary. **A state with a definite number of quanta has no definite phase of oscillation.**

To get something that swings like a classical oscillator, you need a superposition of different $n$. The best one is the :term[coherent state], the eigenstate of the lowering operator:

$$
\hat a|\alpha\rangle = \alpha|\alpha\rangle, \qquad |\alpha\rangle = e^{-|\alpha|^2/2}\sum_{n=0}^\infty \frac{\alpha^n}{\sqrt{n!}}\,|n\rangle .
$$

The series is not a guess. It is the only state that solves the eigenvalue equation, and three short steps find it.

:::::exercise{#ch0-coherent title="The coherent state from its eigenvalue equation" kind="derivation"}
Write the unknown state in the number basis, $|\alpha\rangle = \sum_n c_n|n\rangle$, and demand $\hat a|\alpha\rangle = \alpha|\alpha\rangle$.

::::step{type="latex" prefix="c_{n+1} =" answer="\frac{\alpha c_n}{\sqrt{n+1}}"}
Use $\hat a|n\rangle = \sqrt n\,|n-1\rangle$. The $n=0$ term drops out, because $\hat a|0\rangle = 0$. Shift the index so that the sum runs over $|n\rangle$: $\hat a|\alpha\rangle = \sum_n c_{n+1}\sqrt{n+1}\,|n\rangle$. This must equal $\alpha\sum_n c_n|n\rangle$. Compare the coefficients of each $|n\rangle$. What is $c_{n+1}$?
::hint[The coefficient of $|n\rangle$ on the left is $c_{n+1}\sqrt{n+1}$; on the right it is $\alpha c_n$.]
::explain[This is a recursion: each coefficient fixes the next one. Lowering by one quantum must give back the same state times $\alpha$, so the weight of $n+1$ quanta is tied to the weight of $n$.]
::::

::::step{type="latex" prefix="c_n =" answer="\frac{\alpha^n}{\sqrt{n!}}c_0"}
Apply the recursion $n$ times, starting from $c_0$. What is $c_n$?
::hint[$c_1 = \alpha c_0$, $c_2 = \alpha c_1/\sqrt2 = \alpha^2 c_0/\sqrt{2}$, $c_3 = \alpha^3 c_0/\sqrt{3\cdot 2}$.]
::explain[Each step brings one factor of $\alpha$ and one factor $1/\sqrt{k}$, and the product of the $\sqrt k$ is $\sqrt{n!}$. Nothing restricts $\alpha$: every complex number is an eigenvalue. This is possible because $\hat a$ is not Hermitian, so its eigenvalues need not be real.]
::::

::::step{type="latex" prefix="c_0 =" answer="e^{-|\alpha|^2/2}"}
Only $c_0$ is left, and normalisation fixes it. Using $\sum_n |\alpha|^{2n}/n! = e^{|\alpha|^2}$, the norm is $\sum_n|c_n|^2 = |c_0|^2 e^{|\alpha|^2}$. Choose $c_0$ real and positive so that the state has norm 1. What is $c_0$?
::hint[Solve $|c_0|^2 e^{|\alpha|^2} = 1$.]
:::explain
$c_0 = e^{-|\alpha|^2/2}$, which gives the series above. The probability of finding $n$ quanta is $|c_n|^2 = e^{-|\alpha|^2}|\alpha|^{2n}/n!$: a Poisson distribution with mean $|\alpha|^2$. That is where the spread in the number of quanta, quoted below, comes from.
:::
::::
:::::

It evolves as $|\alpha\rangle \to |\alpha e^{-i\omega t}\rangle$, so $\langle\hat x\rangle(t) = \sqrt{2/m\omega}\;\mathrm{Re}\big(\alpha e^{-i\omega t}\big)$: exactly the classical motion with complex amplitude $\alpha$. Its number of quanta has a Poisson distribution with mean $|\alpha|^2$ and spread $|\alpha|$. The *relative* spread $1/|\alpha|$ shrinks as the amplitude grows, which is why large oscillations look classical.

:::applet{#oscillator title="Number states and coherent states"}
- In a number state the density does not move, while the thin line (the real part of $\psi$) rotates in phase. The phase changes, but nothing you can observe moves.
- For large $n$, compare the filled density with the dashed curve: the classical probability of finding the particle at $x$ (largest at the turning points, where it moves slowly). On average the quantum density approaches it: the correspondence principle. :preset[Try it]{state=number n=12}
- Switch to a coherent state. The packet keeps its shape and swings like a classical particle (the dot). The bars show that its number of quanta is not definite. Increase $\alpha$: the spread in $n$ grows like $\alpha$, but relative to the mean $\alpha^2$ it shrinks. :preset[Try it]{state=coherent alpha=2.5}
:::

:::aside{title="Why this matters later"}
A definite number of quanta and a definite oscillation are complementary, like position and momentum. For light this is physical: a laser beam (a classical wave) is close to a coherent state of photons, while a single-photon source makes a number state. "Particle" and "wave" are two kinds of *state* of the same quantum field.
:::

## Many oscillators: from a chain to particles

### The system

Take $N$ equal masses in a line, joined by springs, with both ends fixed. Let $x_j$ be the displacement of mass $j$, with $x_0 = x_{N+1} = 0$. Also add a spring that ties each mass to its rest position, with strength $\mu^2$; it will turn out to act as a mass term. With masses and spring constants set to 1,

$$
L = \sum_{j=1}^N \frac{1}{2}\dot x_j^2 \;-\; \sum_{j=0}^{N} \frac{1}{2}\,(x_{j+1} - x_j)^2 \;-\; \sum_{j=1}^N \frac{\mu^2}{2}\,x_j^2 ,
\qquad
\ddot x_j = (x_{j+1} - 2x_j + x_{j-1}) - \mu^2 x_j .
$$

Each mass is pulled by its neighbours, so all $N$ equations are coupled. In matrix form $\ddot{\mathbf x} = -K\mathbf x$, with $K = \mu^2\,\mathbb 1 + T$ and $T$ tridiagonal (2 on the diagonal, $-1$ next to it).

### Normal modes: the right variables

$K$ is real and symmetric, so it has orthonormal eigenvectors: $K\mathbf u_n = \omega_n^2\mathbf u_n$ and $\mathbf u_n\cdot\mathbf u_m = \delta_{nm}$. They form a basis of $\mathbb R^N$, and the basis is the same at all times because $K$ does not change. So at every instant we can write the configuration in this basis:

$$
x_j(t) = \sum_n u_n(j)\,Q_n(t), \qquad Q_n(t) = \mathbf u_n\cdot\mathbf x(t).
$$

This is not an assumption about the motion. It is a change of coordinates, like rotating the axes: the $Q_n$ are the components of $\mathbf x$ along the $\mathbf u_n$. The basis vectors are constant, so all the time dependence sits in the components, and $\dot x_j = \sum_n u_n(j)\,\dot Q_n$.

Now put this into the Lagrangian. Expanding the spring terms (with $x_0 = x_{N+1} = 0$) shows that $L = \frac12\dot{\mathbf x}\cdot\dot{\mathbf x} - \frac12\mathbf x\cdot K\mathbf x$. Then:

- Kinetic term: $\dot{\mathbf x}\cdot\dot{\mathbf x} = \sum_{n,m}\dot Q_n\dot Q_m\,\mathbf u_n\cdot\mathbf u_m = \sum_n \dot Q_n^2$, because the $\mathbf u_n$ are orthonormal.
- Potential term: $\mathbf x\cdot K\mathbf x = \sum_{n,m}Q_nQ_m\,\mathbf u_n\cdot K\mathbf u_m = \sum_{n,m}Q_nQ_m\,\omega_m^2\delta_{nm} = \sum_n\omega_n^2Q_n^2$, because they are also eigenvectors of $K$.

No cross terms survive, so the Lagrangian is diagonal:

$$
L = \sum_{n=1}^N \left( \tfrac12 \dot Q_n^2 - \tfrac12 \omega_n^2 Q_n^2 \right).
$$

Nothing physical has changed. We chose coordinates in which the problem splits into $N$ independent oscillators. Each :term[normal mode] $Q_n$ is a collective motion of the whole chain: every mass moves at the same frequency $\omega_n$, with a fixed pattern of relative amplitudes.

:::aside{title="In code"}
Finding normal modes is one line: `w2, U = numpy.linalg.eigh(K)`. The columns of `U` are the mode shapes and `sqrt(w2)` the frequencies. Everything below is the analytic version of this call.
:::

:::::exercise{#ch0-dispersion title="The dispersion relation of the chain" kind="derivation"}
Every interior site looks the same, so try waves: $x_j \propto \sin(qj)$.

::::step{type="latex" prefix="x_{j+1}-2x_j+x_{j-1} =" suffix="\cdot\sin(qj)" answer="2\cos q-2" display="(2\cos q-2)"}
Use $\sin(q(j\pm1)) = \sin(qj)\cos q \pm \cos(qj)\sin q$. The second difference of $\sin(qj)$ is a multiple of $\sin(qj)$. Which multiple?
::::

::::step{type="latex" prefix="2\cos q - 2 =" answer="-4\sin^2\frac{q}{2}"}
Rewrite this with a half-angle identity, in terms of $\sin(q/2)$.
::hint[$\cos q = 1 - 2\sin^2(q/2)$.]
::::

::::step{type="latex" prefix="\omega^2 =" answer="\mu^2+4\sin^2\frac{q}{2}"}
Put $x_j = \sin(qj)\cos(\omega t)$ into $\ddot x_j = (x_{j+1} - 2x_j + x_{j-1}) - \mu^2 x_j$. What is $\omega^2$ as a function of $q$?
:::explain
The fixed end at $j=N+1$ needs $\sin\big(q(N+1)\big) = 0$, which picks out $N$ wavenumbers:
$$
q_n = \frac{n\pi}{N+1},\qquad u_n(j) = \sqrt{\frac{2}{N+1}}\,\sin(q_n j), \qquad \omega_n^2 = \mu^2 + 4\sin^2\frac{q_n}{2}.
$$
This is a :term[dispersion relation]: frequency as a function of wavenumber.
:::
::::

::::step{type="latex" prefix="\omega^2 \approx" answer="\mu^2+q^2"}
Now take long wavelengths, $q\ll1$. What does $\omega^2$ become?
:::explain
$\omega^2 \approx \mu^2 + q^2$. Compare the relativistic relation $E^2 = m^2 + \mathbf p^2$. With $E=\omega$ and $p=q$ they are the same equation, with $\mu$ as the mass. This is not a coincidence: Chapter 1 takes the continuum limit of this chain and gets the Klein–Gordon field. At short wavelengths the lattice shows itself: $\omega$ flattens out, because nothing can oscillate faster than neighbouring masses moving in opposite directions.
:::
::::
:::::

:::aside{title="Boundary conditions"}
Fixed ends give standing waves $\sin(qj)$. With periodic boundary conditions (a ring), the modes are travelling waves $e^{iqj}$, and $q$ can be positive or negative: a mode with a direction, that is, a momentum. Field theory uses the periodic version, which is why plane waves $e^{i\mathbf p\cdot\mathbf x}$ appear everywhere. The physics is the same.
:::

### Quantising the chain: where particles come from

Each normal mode is an independent oscillator. Quantise each one as above, with its own ladder operators and $[\hat a_n, \hat a_{n'}^\dagger] = \delta_{nn'}$:

$$
\hat H = \sum_{n=1}^N \omega_n\left(\hat a_n^\dagger \hat a_n + \tfrac12\right).
$$

A basis of states lists how many quanta each mode holds, $|n_1, n_2, \dots, n_N\rangle$. Read the simplest ones carefully:

- **The vacuum** $|0,0,\dots,0\rangle$: no mode excited. It still has energy $\sum_n \omega_n/2$. A field has infinitely many modes, so this sum diverges: the first infinity of QFT (Chapter 2 handles it).
- **One quantum**, $\hat a_n^\dagger|0\rangle$: energy $\omega_n$ above the vacuum, and a definite wavenumber $q_n$. It is not at any particular mass: it is spread over the whole chain as the pattern $u_n(j)$. In a crystal this is a :term[phonon].
- **Two quanta**, $\hat a_n^\dagger \hat a_{n'}^\dagger|0\rangle$: the operators commute, so this is the same state as $\hat a_{n'}^\dagger \hat a_{n}^\dagger|0\rangle$. Swapping the two quanta does nothing. They are identical bosons.

:::key
A particle is not a small ball somewhere in space. It is **one quantum of excitation of a normal mode**: definite energy $\omega$ and momentum $q$, related by the dispersion relation (which becomes $E^2 = p^2 + m^2$ in the continuum). A free quantum field is this same construction with infinitely many modes, one for every momentum. The space of all occupation-number states is called :term[Fock space].
:::

:::aside{title="In code"}
A Fock state is a sparse dictionary `{mode: count}`. The vacuum is `{}`. $\hat a_n^\dagger$ increments one count (with weight $\sqrt{n+1}$). Since a dictionary has no order, "which particle is which" is not even a question you can ask: that is Bose statistics.
:::

### A local kick is a sum of every mode

Back to the classical chain. Give mass $j_0$ a unit kick in velocity at $t=0$. Project the kick onto the modes: mode $n$ gets amplitude $u_n(j_0)$, and each mode then oscillates at its own frequency:

$$
x_j(t) = \sum_{n=1}^N u_n(j)\,u_n(j_0)\,\frac{\sin \omega_n t}{\omega_n}.
$$

A disturbance that is local in space is a superposition of modes that are each spread over the whole chain. This is the classical version of a familiar quantum fact: a position eigenstate contains every momentum. The simulation evaluates this sum exactly.

:::applet{#chain title="Coupled masses and normal modes"}
- **One mode alone.** Tap a bar. Every mass moves at the same frequency with a fixed shape: one mode is one oscillator. In the quantum chain, one quantum of this mode is one "particle" with wavenumber $q_n$. :preset[Try it]{mode=3}
- **A light cone on a lattice.** In the space–time map the disturbance stays inside a wedge whose edges move one site per unit time. That speed is the largest group velocity, $\max\, d\omega/dq = 1$ for $\mu=0$. The lattice has its own causal structure, the ancestor of the light cone. :preset[Try it]{N=60 j0=30 mu=0 init=kick}
- **Mass makes a gap.** Raise $\mu$. The dispersion curve lifts off zero, and every mode now has $\omega\ge\mu$. The front still moves at nearly the same speed, but a ringing wake at frequency $\approx\mu$ stays behind. In particle language: even a motionless quantum costs energy $\mu$, its rest mass. :preset[Try it]{N=60 j0=30 mu=1.2 init=kick}
- **The continuum limit.** At small $q$ the dots sit on the dashed curve $\sqrt{\mu^2+q^2}$. Long-wavelength modes cannot tell that the chain is made of discrete masses. That observation is the start of Chapter 1.
:::

## Check your understanding

:::::exercise{#ch0-two-masses title="Two masses by hand"}
Take $N=2$ and $\mu=0$, so $K = \begin{pmatrix} 2 & -1\\ -1 & 2\end{pmatrix}$.

::::step{type="number" answer="1" tol="0.001"}
What is the smaller eigenvalue $\omega_1^2$ of $K$?
::::

::::step{type="number" answer="3" tol="0.001"}
And the larger one, $\omega_2^2$?
::explain[The formula $4\sin^2\big(n\pi/2(N+1)\big)$ gives $4\sin^2(\pi/6) = 1$ and $4\sin^2(\pi/3) = 3$. ✓]
::::

::::step{type="choice"}
Which motion belongs to the *slow* mode, $\omega_1^2 = 1$?

- [x] Both masses move together, eigenvector $(1,1)/\sqrt2$
- [ ] The masses move in opposite directions, eigenvector $(1,-1)/\sqrt2$
:::explain
When both masses move together, the middle spring never stretches, so the mode is slow. When they move oppositely, the middle spring stretches twice as much, so it is fast. Longer wavelength, lower frequency.
:::
::::
:::::

:::::exercise{#ch0-bosons title="Why bosons?"}
::::step{type="choice"}
In the quantum chain, why does a state with two quanta in the same mode need no labels such as "quantum A" and "quantum B"?

- [ ] Because the two quanta always have different energies
- [x] Because the state of a mode is only its occupation number, and the creation operators commute
- [ ] Because of the Pauli exclusion principle
::::

::::step{type="text" answer="anticommute|anticommuting|anticommutation|anticommutators|anticommutator"}
To forbid two quanta in the same mode, the creation operators must satisfy $\{\hat b^\dagger,\hat b^\dagger\}=0$, so that $(\hat b^\dagger)^2=0$. In one word: they must ___.
:::explain
They must **anticommute**. That is the fermion story of Chapter 9; relativity forces the choice between the two through the spin–statistics theorem.
:::
::::
:::::

:::::exercise{#ch0-spacelike title="Who came first?"}
::::step{type="choice"}
Event P is at $t=1$, $x=2$ (with $c=1$), and event O is at the origin. Which statement is true?

- [ ] Every observer agrees that P happened after O.
- [x] Some observers see P before O, others after: the separation is spacelike.
- [ ] A light signal can travel from O to P.
:::explain
$s^2 = 1 - 4 = -3 < 0$: spacelike. Try it in the Minkowski applet: put P at $(x, t) = (2, 1)$ and push $v$ above $0.5$; then $t' < 0$.
:::
::::
:::::

## Summary

The same structure appears at three levels:

| Classical oscillator | Quantum oscillator | Free quantum field (coming) |
|---|---|---|
| Complex amplitude $a(t)=a\,e^{-i\omega t}$ | Operator $\hat a$, $[\hat a,\hat a^\dagger]=1$ | $\hat a_{\mathbf p}$ for every momentum $\mathbf p$ |
| Squared amplitude $\lvert a\rvert^2$, continuous | $\hat N=\hat a^\dagger\hat a$, integer eigenvalues | Number of particles with momentum $\mathbf p$ |
| Energy $\omega\lvert a\rvert^2$ | $\omega(\hat N+\tfrac12)$ | $\sum_{\mathbf p}\omega_{\mathbf p}(\hat N_{\mathbf p}+\tfrac12)$ |
| Normal mode with wavenumber $q$ | One quantum in that mode | One particle, $E=\sqrt{\mathbf p^2+m^2}$ |
| Definite oscillation | Coherent state | Classical field configuration |

Three ideas to carry forward:

1. Relativity plus quantum mechanics makes particle number change. So the basic objects are fields $\hat\varphi(t,\mathbf x)$, with position as a label, not an operator.
2. The ladder operator is the quantised complex amplitude of an oscillation. Its spectrum follows from the algebra alone, and that algebra carries over to fields.
3. Coupled oscillators decouple into normal modes. A quantum of a normal mode has all the properties of a particle: definite energy and momentum, a dispersion relation, identical and bosonic.

**Next:** in [Chapter 1](/chapter/classical-fields) we shrink the lattice spacing to zero while keeping the long-wavelength physics. The chain becomes a field $\varphi(t,x)$, the equations of motion become the Klein–Gordon equation, and the dispersion relation becomes exactly $\omega^2 = k^2+m^2$.
