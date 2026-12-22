---
number: 2
slug: canonical-quantisation
title: "Canonical quantisation: from a classical field to particles"
short: Quantisation
part: I. Free scalar fields
summary: Field commutators, ladder operators for every mode, the vacuum energy and normal ordering, Fock space, the invariant measure, and antiparticles.
---

[Chapter 1](/chapter/classical-fields) showed that a free classical field is a continuum of independent oscillators, one per wavevector, with complex amplitudes $a_{\mathbf k}$. This chapter quantises it, with exactly the method of [Chapter 0](/chapter/units-spacetime-oscillators), applied to every mode at once. The result is the central picture of QFT:

- a **vacuum** that is the ground state of all the oscillators;
- **particles** that are their quanta;
- a space of states, :term[Fock space], in which the number of particles can be anything;
- and, for a complex field, **antiparticles**.

On the way we meet the first infinity of the subject, and the first piece of bookkeeping that keeps everything Lorentz invariant.

## The recipe

:term[Canonical quantisation] in ordinary quantum mechanics has three steps. Write the classical system in Hamiltonian form, with coordinates $q_i$ and :term[conjugate momenta] $p_i = \partial L/\partial\dot q_i$. Make them operators. Impose

$$
[q_i, p_j] = i\,\delta_{ij}, \qquad [q_i,q_j] = [p_i,p_j] = 0 .
$$

A field has coordinates with a continuous label: $\varphi(\mathbf x)$, with conjugate momentum $\pi(\mathbf x) = \dot\varphi$. The natural guess is to replace $\delta_{ij}$ by a Dirac delta. The lattice shows that this is not a guess but a limit.

:::::exercise{#ch2-delta title="The field commutator as a limit" kind="derivation"}
On the chain of Chapter 1 (after rescaling), $L = \sum_j a\,[\tfrac12\dot\varphi_j^2 - \dots]$.

::::step{type="latex" prefix="p_j = \frac{\partial L}{\partial\dot\varphi_j} =" answer="a\dot\varphi_j"}
What is the momentum conjugate to $\varphi_j$? (Type the dot with `\dot`.)
:::explain
$p_j = a\,\dot\varphi_j = a\,\pi_j$, where $\pi_j$ is the momentum *density* at site $j$.
:::
::::

::::step{type="latex" prefix="[\varphi_j,\pi_k] =" answer="\frac{i\delta_{jk}}{a}"}
The ordinary rule is $[\varphi_j, p_k] = i\delta_{jk}$. What is $[\varphi_j, \pi_k]$? (Write $\delta_{jk}$ as `\delta_{jk}`.)
:::explain
$[\varphi_j, \pi_k] = i\,\delta_{jk}/a$. As $a\to0$, $\delta_{jk}/a$ becomes $\delta(x-y)$: inside a sum, $\sum_k a\,(\delta_{jk}/a)\,f_k = f_j$, the Riemann-sum version of $\int dy\,\delta(x-y)f(y) = f(x)$. In three dimensions the cell volume is $a^3$, giving
$$
[\varphi(\mathbf x), \pi(\mathbf y)] = i\,\delta^3(\mathbf x-\mathbf y), \qquad [\varphi(\mathbf x),\varphi(\mathbf y)] = [\pi(\mathbf x),\pi(\mathbf y)] = 0 .
$$
:::
::::
:::::

These are :term[equal-time commutators]: both operators at the same time. Picking a time slice is not manifestly Lorentz invariant, so we must check at the end that nothing frame-dependent has crept in (below, and in [Chapter 3](/chapter/causality-propagators#microcausality)).

:::key
Quantising a field means quantising one oscillator-like degree of freedom at every point. The field commutator is the continuum limit of $[x_j,p_k] = i\delta_{jk}$; the $\delta^3$ appears because $\pi$ is a momentum *per unit volume*. There is no new physics beyond ordinary quantum mechanics.
:::

## From field commutators to ladder operators

### Go to the normal modes

The points of space are coupled by the gradient term; the Fourier modes are not. So Fourier transform the operators:

$$
\tilde\varphi(\mathbf p) = \int d^3x\; e^{-i\mathbf p\cdot\mathbf x}\,\varphi(\mathbf x), \qquad \tilde\pi(\mathbf p) = \int d^3x\; e^{-i\mathbf p\cdot\mathbf x}\,\pi(\mathbf x).
$$

Since $\varphi$ and $\pi$ are Hermitian, $\tilde\varphi(\mathbf p)^\dagger = \tilde\varphi(-\mathbf p)$, and the same for $\tilde\pi$. Their commutator follows from that of $\varphi$ and $\pi$; the delta function removes one integral:

$$
[\tilde\varphi(\mathbf p),\tilde\pi(\mathbf q)] = i\int d^3x\; e^{-i(\mathbf p+\mathbf q)\cdot\mathbf x} = i\,(2\pi)^3\,\delta^3(\mathbf p+\mathbf q).
$$

Mode by mode, the Hamiltonian is $\tfrac12|\tilde\pi|^2 + \tfrac12\omega_{\mathbf p}^2|\tilde\varphi|^2$: an oscillator with unit mass and frequency $\omega_{\mathbf p} = \sqrt{\mathbf p^2+m^2}$. From now on we write $E_{\mathbf p}\equiv\omega_{\mathbf p}$, because that is what it will turn out to be.

### Define the ladder operators

Copy $\hat a = \sqrt{m\omega/2}\,(\hat x + i\hat p/m\omega)$ from Chapter 0, with $m\to1$, $\omega\to E_{\mathbf p}$, $\hat x\to\tilde\varphi(\mathbf p)$, $\hat p\to\tilde\pi(\mathbf p)$:

$$
a_{\mathbf p} = \sqrt{\frac{E_{\mathbf p}}{2}}\;\tilde\varphi(\mathbf p) + \frac{i}{\sqrt{2E_{\mathbf p}}}\;\tilde\pi(\mathbf p), \qquad a_{\mathbf p}^\dagger = \sqrt{\frac{E_{\mathbf p}}{2}}\;\tilde\varphi(-\mathbf p) - \frac{i}{\sqrt{2E_{\mathbf p}}}\;\tilde\pi(-\mathbf p).
$$

The $-\mathbf p$ in $a^\dagger_{\mathbf p}$ comes from the adjoint of $\tilde\varphi(\mathbf p)$. Solving for the fields and transforming back gives the :term[mode expansion]:

$$
\varphi(\mathbf x) = \int\frac{d^3p}{(2\pi)^3}\,\frac{1}{\sqrt{2E_{\mathbf p}}}\Big(a_{\mathbf p}\,e^{i\mathbf p\cdot\mathbf x} + a^\dagger_{\mathbf p}\,e^{-i\mathbf p\cdot\mathbf x}\Big), \qquad \pi(\mathbf x) = \int\frac{d^3p}{(2\pi)^3}\,(-i)\sqrt{\frac{E_{\mathbf p}}{2}}\Big(a_{\mathbf p}\,e^{i\mathbf p\cdot\mathbf x} - a^\dagger_{\mathbf p}\,e^{-i\mathbf p\cdot\mathbf x}\Big).
$$

This is the classical expansion of Chapter 1 at $t=0$, with the amplitudes now operators.

### Compute the commutator (the milestone)

:::::exercise{#ch2-milestone title="[a, a†] from [φ, π]" kind="derivation"}
Only the cross terms between $\tilde\varphi$ and $\tilde\pi$ contribute:
$$
[a_{\mathbf p}, a^\dagger_{\mathbf q}] = -\frac{i}{2}\sqrt{\frac{E_{\mathbf p}}{E_{\mathbf q}}}\;[\tilde\varphi(\mathbf p),\tilde\pi(-\mathbf q)] + \frac{i}{2}\sqrt{\frac{E_{\mathbf q}}{E_{\mathbf p}}}\;[\tilde\pi(\mathbf p),\tilde\varphi(-\mathbf q)] .
$$

::::step{type="choice"}
Using $[\tilde\varphi(\mathbf p),\tilde\pi(\mathbf q)] = i(2\pi)^3\delta^3(\mathbf p+\mathbf q)$, what is $[\tilde\varphi(\mathbf p),\tilde\pi(-\mathbf q)]$?

- [x] $i(2\pi)^3\delta^3(\mathbf p-\mathbf q)$
- [ ] $i(2\pi)^3\delta^3(\mathbf p+\mathbf q)$
- [ ] $-i(2\pi)^3\delta^3(\mathbf p-\mathbf q)$
::explain[And $[\tilde\pi(\mathbf p),\tilde\varphi(-\mathbf q)] = -i(2\pi)^3\delta^3(\mathbf p-\mathbf q)$.]
::::

::::step{type="latex" prefix="[a_{\mathbf p}, a^\dagger_{\mathbf q}] = \tfrac12\left(\sqrt{\tfrac{E_{\mathbf p}}{E_{\mathbf q}}} + \sqrt{\tfrac{E_{\mathbf q}}{E_{\mathbf p}}}\right)(2\pi)^3\delta^3(\mathbf p-\mathbf q) = C\,(2\pi)^3\delta^3(\mathbf p-\mathbf q),\quad C =" answer="1"}
Substituting gives the expression shown. The delta function sets $\mathbf p=\mathbf q$, so $E_{\mathbf p}=E_{\mathbf q}$. What is the constant $C$?
:::explain
$$
[a_{\mathbf p}, a^\dagger_{\mathbf q}] = (2\pi)^3\,\delta^3(\mathbf p-\mathbf q), \qquad [a_{\mathbf p},a_{\mathbf q}] = [a^\dagger_{\mathbf p},a^\dagger_{\mathbf q}] = 0 .
$$
For $[a_{\mathbf p},a_{\mathbf q}]$ the same steps give a *difference* of square roots times $\delta^3(\mathbf p+\mathbf q)$; that delta sets $\mathbf q=-\mathbf p$, which also has $E_{\mathbf q}=E_{\mathbf p}$, so it vanishes. The argument also runs backwards (Exercise below): the two forms carry the same information.
:::
::::
:::::

:::key
$a_{\mathbf p}$ is Chapter 0's ladder operator for the mode with momentum $\mathbf p$: the quantised complex amplitude of that mode. The field algebra is one copy of $[a,a^\dagger]=1$ per mode, with the Kronecker delta replaced by $(2\pi)^3\delta^3$ because the modes form a continuum.
:::

:::aside{title="Why a delta function and not 1?"}
In infinite space, momenta are continuous and $a^\dagger_{\mathbf p}|0\rangle$ is a plane wave, which cannot be normalised. Put the field in a box of volume $V$ with periodic boundaries: momenta become discrete, $(2\pi)^3\delta^3(\mathbf p-\mathbf q) \to V\delta_{\mathbf p\mathbf q}$ and $\int\frac{d^3p}{(2\pi)^3}\to\frac1V\sum_{\mathbf p}$. The rescaled operators $a_{\mathbf p}/\sqrt V$ satisfy exactly $[a,a^\dagger]=1$ mode by mode. When a formula below looks strange, the box version usually makes it obvious.
:::

## The Hamiltonian and the vacuum energy

### H in terms of ladder operators

By Parseval's theorem, $\int d^3x\,A(\mathbf x)B(\mathbf x) = \int\frac{d^3p}{(2\pi)^3}\,\tilde A(\mathbf p)^\dagger\tilde B(\mathbf p)$, and $\nabla\to i\mathbf p$. So

$$
H = \frac12\int\frac{d^3p}{(2\pi)^3}\Big[\tilde\pi(\mathbf p)^\dagger\tilde\pi(\mathbf p) + E_{\mathbf p}^2\,\tilde\varphi(\mathbf p)^\dagger\tilde\varphi(\mathbf p)\Big].
$$

Substitute the ladder operators, keeping their order. As for the single oscillator, the terms with two $a$'s or two $a^\dagger$'s cancel, and

$$
H = \frac12\int\frac{d^3p}{(2\pi)^3}\,E_{\mathbf p}\big(a^\dagger_{\mathbf p}a_{\mathbf p} + a_{\mathbf p}a^\dagger_{\mathbf p}\big) = \int\frac{d^3p}{(2\pi)^3}\,E_{\mathbf p}\Big(a^\dagger_{\mathbf p}a_{\mathbf p} + \tfrac12\,(2\pi)^3\delta^3(0)\Big).
$$

It is $\sum\omega(\hat a^\dagger\hat a + \tfrac12)$ from Chapter 0, once per mode.

### Two infinities in one term

The last term is the zero-point energy of all modes, and it is infinite twice over:

- **$\delta^3(0)$ is the volume of space.** From $(2\pi)^3\delta^3(\mathbf k) = \int d^3x\,e^{i\mathbf k\cdot\mathbf x}$, setting $\mathbf k=0$ gives $(2\pi)^3\delta^3(0) = V$. This *infrared* (large-distance) infinity is harmless: a uniform energy density times an infinite volume.
- **The density itself diverges.** $E_0/V = \int\frac{d^3p}{(2\pi)^3}\frac{E_{\mathbf p}}{2}$ grows like $\int p^3\,dp$. This *ultraviolet* (short-distance) infinity comes from the infinitely many short-wavelength modes the continuum limit added. With a :term[cutoff] $\Lambda$ on $|\mathbf p|$, it is $\approx\Lambda^4/16\pi^2$.

On a lattice there is no infinity: the modes are finite in number, and $E_0 = \sum_{\mathbf k}\omega_{\mathbf k}/2$ is a finite number. You will see it computed in the applet below.

### Normal ordering

Only energy *differences* are measurable (without gravity), so we may shift $H$ by a constant. The cleanest way is :term[normal ordering]: in a product of ladder operators, move every $a^\dagger$ to the left of every $a$, ignoring the commutators. Write it with colons:

$$
:\!a_{\mathbf p}a^\dagger_{\mathbf q}\!: \;=\; a^\dagger_{\mathbf q}a_{\mathbf p}, \qquad :\!H\!: \;=\; \int\frac{d^3p}{(2\pi)^3}\,E_{\mathbf p}\,a^\dagger_{\mathbf p}a_{\mathbf p} .
$$

From now on $H$ means $:\!H\!:$, and the vacuum has $H|0\rangle = 0$ exactly. The same procedure gives the momentum operator, $\mathbf P = \int\frac{d^3p}{(2\pi)^3}\;\mathbf p\;a^\dagger_{\mathbf p}a_{\mathbf p}$.

:::aside{title="When the vacuum energy does matter"}
Two cases make it physical. If boundaries change, the *difference* in vacuum energy is finite and measurable: two parallel metal plates restrict which modes fit between them, and they attract (the :term[Casimir effect]). And gravity couples to all energy, constants included: a vacuum energy density is a cosmological constant, and the naive estimate is about $10^{120}$ times too big (exercise at the end).
:::

## Fock space: what a particle is

### The vacuum and one particle

Everything now follows Chapter 0, mode by mode. The :term[vacuum] $|0\rangle$ is the state annihilated by every lowering operator:

$$
a_{\mathbf p}|0\rangle = 0 \quad\text{for all }\mathbf p, \qquad \langle0|0\rangle = 1 .
$$

It is the ground state of every mode at once. It is not "nothing": each mode still has zero-point fluctuations, so $\langle0|\varphi(\mathbf x)^2|0\rangle\neq0$.

:::::exercise{#ch2-one-particle title="Energy of a one-particle state" kind="derivation"}
::::step{type="choice"}
Using $[a_{\mathbf q},a^\dagger_{\mathbf p}] = (2\pi)^3\delta^3(\mathbf q-\mathbf p)$, what is $[a^\dagger_{\mathbf q}a_{\mathbf q},\,a^\dagger_{\mathbf p}]$?

- [x] $a^\dagger_{\mathbf q}\,(2\pi)^3\delta^3(\mathbf q-\mathbf p)$
- [ ] $a_{\mathbf q}\,(2\pi)^3\delta^3(\mathbf q-\mathbf p)$
- [ ] $0$
:::explain
Multiply by $E_{\mathbf q}$ and integrate over $\mathbf q$: $[H,a^\dagger_{\mathbf p}] = E_{\mathbf p}a^\dagger_{\mathbf p}$. In the same way $[\mathbf P,a^\dagger_{\mathbf p}] = \mathbf p\,a^\dagger_{\mathbf p}$.
:::
::::

::::step{type="latex" prefix="H\,a^\dagger_{\mathbf p}|0\rangle = \Big(\;\Big)a^\dagger_{\mathbf p}|0\rangle,\qquad \Big(\;\Big) =" answer="\sqrt{p^2+m^2}"}
Write $H a^\dagger_{\mathbf p}|0\rangle = [H,a^\dagger_{\mathbf p}]|0\rangle + a^\dagger_{\mathbf p}H|0\rangle$ and use $H|0\rangle = 0$. What is the energy, as a function of $p = |\mathbf p|$ and $m$?
:::explain
$a^\dagger_{\mathbf p}|0\rangle$ has definite momentum $\mathbf p$ and energy $\sqrt{\mathbf p^2+m^2}$: it is a relativistic **particle** of mass $m$. It is also one quantum of the mode $\mathbf p$. These are two descriptions of the same state.
:::
::::

::::step{type="latex" prefix="H\,a^\dagger_{\mathbf p_1}a^\dagger_{\mathbf p_2}|0\rangle = \Big(\;\Big)\,a^\dagger_{\mathbf p_1}a^\dagger_{\mathbf p_2}|0\rangle,\qquad\Big(\;\Big) =" answer="E_1+E_2"}
Apply the same trick twice. What is the energy of the two-particle state? (Write $E_1$, $E_2$.)
::::
:::::

### Many particles, and Fock space

Acting with more raising operators gives multi-particle states:

$$
a^\dagger_{\mathbf p_1}a^\dagger_{\mathbf p_2}\cdots a^\dagger_{\mathbf p_n}|0\rangle, \qquad H = E_{\mathbf p_1}+\dots+E_{\mathbf p_n}, \qquad \mathbf P = \mathbf p_1+\dots+\mathbf p_n .
$$

Energies add because the modes are independent: free particles do not interact. The $a^\dagger$'s commute, so reordering the momenta changes nothing. There is no "particle 1" and "particle 2", only a list of occupied modes: identical :term[bosons]. The number operator $N = \int\frac{d^3p}{(2\pi)^3}a^\dagger_{\mathbf p}a_{\mathbf p}$ counts particles, and $[H,N]=0$: in a free theory, particle number is conserved.

The space spanned by all these states, with any number of particles, is Fock space:

$$
\mathcal F = \underbrace{\mathbb C\,|0\rangle}_{\text{0 particles}} \;\oplus\; \underbrace{\{|\mathbf p\rangle\}}_{\text{1 particle}} \;\oplus\; \underbrace{\{|\mathbf p_1\mathbf p_2\rangle\}}_{\text{2 particles}} \;\oplus\;\cdots
$$

This answers the problem posed in Chapter 0: we wanted a framework in which particle number is not fixed. Fock space contains every particle number from the start, and an interaction that does not commute with $N$ (such as $\varphi^4$, which contains $a^\dagger a^\dagger a^\dagger a$ among other terms) moves states between sectors.

:::key
A particle is a quantum of a normal mode of the field. Its properties are not added by hand: definite momentum and energy with $E^2 = \mathbf p^2+m^2$ come from the mode; Bose statistics from the commuting $a^\dagger$'s; creation and destruction from the structure of Fock space. Different particle species are different fields.
:::

### Where is the particle?

The field operator acting on the vacuum gives

$$
\varphi(\mathbf x)|0\rangle = \int\frac{d^3p}{(2\pi)^3}\,\frac{1}{\sqrt{2E_{\mathbf p}}}\,e^{-i\mathbf p\cdot\mathbf x}\,a^\dagger_{\mathbf p}|0\rangle ,
$$

since only the $a^\dagger$ term survives. Compare the position eigenstate of ordinary QM, $|\mathbf x\rangle = \int\frac{d^3p}{(2\pi)^3}e^{-i\mathbf p\cdot\mathbf x}|\mathbf p\rangle$. So $\varphi(\mathbf x)$ creates one particle "at $\mathbf x$", up to the extra weight $1/\sqrt{2E_{\mathbf p}}$. That weight suppresses momenta above $m$, so the particle is smeared over about a Compton wavelength $1/m$. This is not a defect: Chapter 0 argued that localising a particle more sharply than $1/m$ creates extra particles. A relativistic theory has no exactly local one-particle position operator. Position in QFT is the label on the field.

### What a measurement of the field shows

Particles are one way to describe a state. The field itself is another. At one instant, the operators $\varphi(\mathbf x)$ at different points commute, so nothing forbids measuring all of them at once. The result is a whole function $\varphi(\mathbf x)$. What does it look like?

Each mode is an oscillator, so [Chapter 0](/chapter/units-spacetime-oscillators#the-harmonic-oscillator) has the answer. In its ground state an oscillator of frequency $\omega$ has a Gaussian position distribution with variance $1/2\omega$. In the vacuum every mode is in its ground state. So the measured field is random: a sum of waves, each with a random amplitude of variance $1/2\omega_{\mathbf k}$. The probability amplitude for each outcome, $\Psi[\varphi]$, is called the :term[wave functional]. It is the wavefunction $\psi(x)$ of ordinary quantum mechanics, with a whole field configuration in place of $x$.

One particle in a wave packet means one quantum in one particular combination of modes. Call $X$ the size of that combination in the measured field, in units of its vacuum spread. The first excited state of an oscillator is $\psi_1\propto X\,\psi_0$, so

$$
|\Psi_{\text{one}}|^2 = X^2\,|\Psi_{\text{vac}}|^2 .
$$

Everything apart from $X$ is as random as in the vacuum. $X$ itself is never zero, and is positive as often as negative.

A real detector has a size. It does not read $\varphi$ at a point, but an average over a small region of width $\ell$. The applet measures a field in one space dimension, on a ring of length 16. Every measurement prepares the state afresh.

:::applet{#quantum-snapshot title="What does a quantum field look like?"}
- **The vacuum is not zero.** No particles, yet every measurement gives a different, restless field. Its average is zero everywhere, and its spread is the same everywhere: that is how empty space looks. :preset[Try it]{state=vacuum ell=0.4 m=1}
- **One particle is not a bump.** Before looking at the middle plot, guess the average field of one particle in a packet at $x=0$. It is zero, as in the vacuum: $\varphi$ changes the number of quanta by one, so $\langle\varphi\rangle = 0$ in any state with a definite number. What changes is the *spread*, which rises where the particle is. :preset[Try it]{state=one ell=0.4 m=1}
- **Two humps.** In the bottom plot, the reading at $x=0$ is now rarely zero: it is pushed up or down, with equal chance. This is $|\psi_1|^2$ of the oscillator, with a zero in the middle. A detector about as wide as the packet picks out exactly that mode, and the two humps separate completely. :preset[Try it]{state=one ell=1 m=1}
- **A classical wave has many quanta.** In a coherent state the average is a definite bump, and the noise around it is that of the vacuum. With 16 quanta the bump stands far above the noise. With one, on average, it is hard to see in a single measurement. :preset[Try it]{state=coherent quanta=16 ell=0.4 m=1}
- **Small detectors see more noise.** Shrink $\ell$ from 1 to a single site: the vacuum spread grows from 0.35 to 0.81, because short waves no longer average out. With the lattice spacing taken to zero it would grow without limit. In one dimension it grows only like the square root of a logarithm, in three like $1/\ell$. This is the first sight of the infinities of [Chapter 7](/chapter/renormalisation). :preset[Try it]{state=vacuum ell=0 m=1}
- **Heavy fields are stiffer.** Raise $m$. The variance $1/2\omega$ of the long waves falls, so the field is quieter, and what is left varies over shorter distances. :preset[Try it]{state=vacuum ell=0.4 m=3}
:::

:::::exercise{#ch2-field-average title="The average field of a particle"}
::::step{type="choice"}
Which state has $\langle\varphi(\mathbf x)\rangle\neq0$?

- [ ] One particle in a narrow wave packet
- [ ] A state with exactly 100 quanta in one mode
- [x] The superposition $\frac{1}{\sqrt2}\big(|0\rangle + a^\dagger|0\rangle\big)$ of the vacuum and one quantum in a mode
:::explain
$\varphi$ contains one $a$ or one $a^\dagger$, so it only connects states whose numbers of quanta differ by one. A state with a definite number gives zero, however large the number is. The superposition contains both 0 and 1 quanta, and the cross term survives. A classical wave needs an uncertain number of quanta, as in the :term[coherent state].
:::
::::
:::::

## Seeing particles in a spectrum

The derivation above used the mode decomposition from the start, so you might suspect that the particles were put in by hand. Here is an independent check. Take a small quantum field with **no mention of modes at all**: six sites on a ring, each with an operator pair $(\varphi_j,\pi_j)$, $[\varphi_j,\pi_k] = i\delta_{jk}$, and the lattice Hamiltonian

$$
H = \sum_{j=1}^{6}\Big[\tfrac12\pi_j^2 + \tfrac12(\varphi_{j+1}-\varphi_j)^2 + \tfrac12 m^2\varphi_j^2 + \tfrac{\lambda}{24}\varphi_j^4\Big].
$$

The last term is an interaction, off by default. Write $H$ as a matrix in a basis of *on-site* oscillator states $|n_1,\dots,n_6\rangle$, keep states with $n_1+\dots+n_6\le n_{\max}$, and find the eigenvalues numerically. The ring is translation invariant, so each eigenstate also has a definite lattice momentum $k = 2\pi q/6$.

:::aside{title="In code"}
This is a textbook exact-diagonalisation job: build sparse matrices for $\varphi_j$ and $\pi_j$ on the truncated basis, assemble $H$, and call `scipy.sparse.linalg.eigsh` in each momentum sector. The applet uses spectra precomputed this way.
:::

What should appear, if the previous section is right? A one-particle level at each $k$ on the curve $\omega(k) = \sqrt{m^2 + 4\sin^2(k/2)}$; two-particle levels at $\omega(k_1)+\omega(k_2)$ for every pair with $k_1+k_2 = k$ (mod $2\pi$); and a ground-state energy $E_0 = \sum_k\omega(k)/2$.

:::applet{#spectrum title="Exact spectrum of a six-site quantum field"}
- **Particles appear.** With $\lambda=0$, $m=1$ and full truncation, the lowest level at each $k$ sits on the grey curve to four digits, and every level above is a sum of such energies, $\omega(k_1)+\omega(k_2)+\dots$ with $k_1+k_2+\dots=k$. A Hamiltonian written in terms of sites, with no particles in it, has the spectrum of a gas of free relativistic (lattice) particles. Even the vacuum energy is real and finite here: $E_0$ matches $\sum_k\omega(k)/2$, the constant that normal ordering removes in the continuum. :preset[Try it]{m=1 lam=0 nmax=12}
- **Count the quanta.** The colour of a level is $\langle N\rangle$: take the eigenstate, and count how many quanta of each normal mode it contains. With $\lambda=0$ every level has a whole number, 1, 2, 3 or 4. The level at 3 at $k=0$ is three particles at rest, $3\omega(0)$: Fock space has every particle number. The sites are not drawn because every level is spread evenly over them: the ring looks the same from every site. What tells levels apart is how many quanta they contain, with which momenta.
- **Two particles form a band.** At each $k$ there are several two-particle levels, one for each way to split $k$ into $k_1+k_2$. In infinite volume they merge into a continuum starting at $2m$, while the one-particle level stays a sharp line. This "isolated line below a continuum" is how particles are identified in any interacting theory, including lattice QCD.
- **Truncation.** Lower $n_{\max}$. The field's vacuum is not the vacuum of each site's oscillator (the sites are coupled), so it needs many on-site quanta. With too few, levels drift off the curves, worst for small $m$, and even the free theory shows fractional $\langle N\rangle$. :preset[Try it]{m=0.5 lam=0 nmax=4}
- **Interactions dress the particle.** Turn on $\lambda$. The gap at $k=0$ (the particle's mass) is now larger than $m$, and the dashed curve built from the *measured* mass fits much better: the "mass" in the Lagrangian is not the mass of the particle once interactions are on (:term[mass renormalisation], [Chapter 7](/chapter/renormalisation#mass-renormalisation)). Tap the lowest level: it contains about two bare quanta, not one, and the vacuum itself contains some ($\langle N\rangle_0>0$). The physical particle is a cloud of the free field's quanta. :preset[Try it]{m=0.5 lam=12 nmax=12}
- **But the field still makes one particle.** The spectral weight of a level is the share of $\tilde\varphi_k|0\rangle$, "the field acting on the vacuum", that lands in it; the shares of all levels add up to 1. Even at $\lambda=12$ the lowest level gets $Z\approx0.996$. The rest goes to three-particle levels, and none to two-particle levels: $\varphi\to-\varphi$ is a symmetry, so $\varphi$ only connects the vacuum to states with an odd number of quanta. [Chapter 5](/chapter/scattering#the-field-makes-one-particle) relies on this: the field creates the dressed particle, with weight $Z$.
:::

## Time evolution: where the negative frequencies went

So far the operators have been at $t=0$. In the :term[Heisenberg picture], $\varphi(t,\mathbf x) = e^{iHt}\varphi(\mathbf x)e^{-iHt}$. Since $[H,a_{\mathbf p}] = -E_{\mathbf p}a_{\mathbf p}$, the ladder operators evolve as in Chapter 0: $a_{\mathbf p}\to a_{\mathbf p}e^{-iE_{\mathbf p}t}$ and $a^\dagger_{\mathbf p}\to a^\dagger_{\mathbf p}e^{+iE_{\mathbf p}t}$. With $p\cdot x = E_{\mathbf p}t - \mathbf p\cdot\mathbf x$ and $p^0 = E_{\mathbf p}$ (the particle is :term[on shell]):

$$
\varphi(x) = \int\frac{d^3p}{(2\pi)^3}\,\frac{1}{\sqrt{2E_{\mathbf p}}}\Big(a_{\mathbf p}\,e^{-ip\cdot x} + a^\dagger_{\mathbf p}\,e^{+ip\cdot x}\Big).
$$

Each exponential solves Klein–Gordon, so the operator does too: the quantum field obeys the classical field equation.

Now look at the frequencies. Positive-frequency solutions $e^{-iEt}$ come with **annihilation** operators; negative-frequency solutions $e^{+iEt}$ come with **creation** operators. Chapter 0 noted that a relativistic wave equation forces negative frequencies on you, and that reading them as negative-energy particles is nonsense. Here there is no such reading. A negative-frequency term is not a state: it is the coefficient of an operator that *adds* a particle with positive energy. Every state in Fock space has $H\ge0$.

:::key
In QFT, positive and negative frequency do not label states of positive and negative energy. They label the two halves of the field operator: the positive-frequency part removes a particle, the negative-frequency part adds one.
:::

## A normalisation every observer agrees on

### The problem

With our commutator, $\langle0|a_{\mathbf p}a^\dagger_{\mathbf q}|0\rangle = (2\pi)^3\delta^3(\mathbf p-\mathbf q)$. That is not Lorentz invariant: a boost changes $\mathbf p$ and $\mathbf q$, and stretches momentum space by a factor that depends on $\mathbf p$. We want states whose normalisation is the same in every frame.

### The invariant measure

:::::exercise{#ch2-measure title="Why d³p/2E" kind="derivation"}
Start from something manifestly invariant: an integral over all 4-momenta, restricted to the mass shell $p^2 = m^2$ with positive energy, $\int d^4p\;\delta(p^2-m^2)\,\theta(p^0)\,f(p)$.

::::step{type="choice"}
Why is each factor Lorentz invariant?

- [x] $d^4p$: boosts have unit determinant; $p^2$: by construction; the sign of $p^0$: a boost cannot turn a future-pointing timelike vector into a past-pointing one
- [ ] Only $d^4p$ is invariant; the rest are invariant only for $m = 0$
- [ ] Because $f(p)$ is a scalar
::::

::::step{type="latex" prefix="\left|\frac{d(p^2-m^2)}{dp^0}\right|_{p^0=E_{\mathbf p}} =" answer="2E_{\mathbf p}"}
As a function of $p^0$, $p^2 - m^2 = (p^0)^2 - E_{\mathbf p}^2$ has zeros at $p^0 = \pm E_{\mathbf p}$. What is the size of its slope at $p^0 = E_{\mathbf p}$?
:::explain
So $\delta(p^2-m^2) = \frac{1}{2E_{\mathbf p}}\big[\delta(p^0-E_{\mathbf p}) + \delta(p^0+E_{\mathbf p})\big]$, and the step function keeps the first term:
$$
\int d^4p\;\delta(p^2-m^2)\,\theta(p^0)\,f(p) = \int\frac{d^3p}{2E_{\mathbf p}}\,f(E_{\mathbf p},\mathbf p).
$$
$d^3p/2E_{\mathbf p}$ is the Lorentz-:term[invariant measure] on the mass shell, and so $2E_{\mathbf p}\,\delta^3(\mathbf p-\mathbf q)$ is invariant too.
:::
::::
:::::

### Relativistically normalised states

This suggests rescaling one-particle states by $\sqrt{2E}$:

$$
|p\rangle \equiv \sqrt{2E_{\mathbf p}}\;a^\dagger_{\mathbf p}|0\rangle, \qquad \langle p|q\rangle = 2E_{\mathbf p}\,(2\pi)^3\,\delta^3(\mathbf p-\mathbf q), \qquad \mathbb 1_{\text{1 particle}} = \int\frac{d^3p}{(2\pi)^3\,2E_{\mathbf p}}\;|p\rangle\langle p| .
$$

All three are now frame independent. With this :term[relativistic normalisation], the field and a one-particle state have a clean overlap:

$$
\langle0|\varphi(x)|p\rangle = e^{-ip\cdot x} ,
$$

a Lorentz scalar, as it should be. Read it as "the amplitude for the field at $x$ to absorb a particle of momentum $p$". It is the starting point for scattering amplitudes in [Chapter 5](/chapter/scattering#the-lsz-formula).

:::applet{#invariant-measure title="Why d³p/2E and not d³p"}
- In one dimension $p = m\sinh\zeta$ and $E = m\cosh\zeta$, so $dp = E\,d\zeta$ and the invariant measure is $dp/2E = d\zeta/2$. A boost of rapidity $\Delta\zeta$ adds $\Delta\zeta$ to every particle's :term[rapidity] $\zeta$.
- **Evenly spaced in $p$:** after a boost the dots are no longer evenly spaced in $p$. They bunch on one side and spread on the other. "Uniform in $p$" in one frame is not uniform in another, so $dp$ cannot be the right measure. :preset[Try it]{set=p boost=1}
- **Evenly spaced in rapidity:** after a boost every gap stays the same in $\zeta$. The whole set slides along the shell as a rigid pattern. That is what "invariant measure" means. :preset[Try it]{set=zeta boost=1}
:::

## Complex fields and antiparticles

A real field has one set of ladder operators, and its quanta are their own antiparticles (the neutral pion is an example). For charged particles, take the complex field of Chapter 1: $\Lag = \partial_\mu\psi^\dagger\partial^\mu\psi - m^2\psi^\dagger\psi$. It is equivalent to two real fields, so it needs two independent sets of ladder operators. Since $\psi$ is not Hermitian, its positive- and negative-frequency parts are no longer adjoints of each other:

$$
\psi(x) = \int\frac{d^3p}{(2\pi)^3}\,\frac{1}{\sqrt{2E_{\mathbf p}}}\Big(b_{\mathbf p}\,e^{-ip\cdot x} + c^\dagger_{\mathbf p}\,e^{+ip\cdot x}\Big),
$$

with $[b_{\mathbf p},b^\dagger_{\mathbf q}] = [c_{\mathbf p},c^\dagger_{\mathbf q}] = (2\pi)^3\delta^3(\mathbf p-\mathbf q)$ and all other commutators zero. There are two kinds of particle, made by $b^\dagger$ and $c^\dagger$, and $H = \int\frac{d^3p}{(2\pi)^3}E_{\mathbf p}\big(b^\dagger_{\mathbf p}b_{\mathbf p} + c^\dagger_{\mathbf p}c_{\mathbf p}\big)$. Both kinds have the same mass, because both come from the same $E_{\mathbf p}$.

The difference shows in the Noether charge of the phase symmetry $\psi\to e^{i\alpha}\psi$. Substituting the expansion into $Q = \int d^3x\,:\!i(\psi^\dagger\dot\psi - \dot\psi^\dagger\psi)\!:$ gives

$$
Q = \int\frac{d^3p}{(2\pi)^3}\Big(b^\dagger_{\mathbf p}b_{\mathbf p} - c^\dagger_{\mathbf p}c_{\mathbf p}\Big) = N_b - N_c .
$$

The $b$-quanta carry charge $+1$, the $c$-quanta charge $-1$: particle and :term[antiparticle]. In the classical theory the negative-frequency part of $\psi$ had negative charge density; after quantisation, that part is the operator that creates antiparticles. Note what $\psi$ does to the charge: $b$ removes a $+1$ particle and $c^\dagger$ adds a $-1$ antiparticle, so either way $\psi$ lowers $Q$ by one.

:::key
Antiparticles are not an extra assumption. A complex field needs two sets of ladder operators; the conserved charge counts one with $+$ and the other with $-$; and both have the same mass because they are quanta of the same field. A real field is the special case where particle and antiparticle coincide.
:::

## Check your understanding

:::::exercise{#ch2-box title="The box version"}
In a box of volume $V$, define $A_{\mathbf p} = a_{\mathbf p}/\sqrt V$, so that $[A_{\mathbf p},A^\dagger_{\mathbf q}] = \delta_{\mathbf p\mathbf q}$ and $H = \sum_{\mathbf p}E_{\mathbf p}\big(A^\dagger_{\mathbf p}A_{\mathbf p} + \tfrac12\big)$ (before normal ordering).

::::step{type="latex" prefix="\langle0|A_{\mathbf p}A^\dagger_{\mathbf p}|0\rangle =" answer="1"}
What is the norm of $A^\dagger_{\mathbf p}|0\rangle$?
::explain[One-particle states in a box are normalisable.]
::::

::::step{type="latex" prefix="\lVert (A^\dagger_{\mathbf p})^2|0\rangle \rVert^2 =" answer="2"}
Use $AA^\dagger = A^\dagger A + 1$ twice. What is $\langle0|A_{\mathbf p}^2A_{\mathbf p}^{\dagger2}|0\rangle$?
:::explain
So $|2_{\mathbf p}\rangle = (A^\dagger_{\mathbf p})^2|0\rangle/\sqrt2$, matching $|n\rangle = (a^\dagger)^n|0\rangle/\sqrt{n!}$. For $\mathbf p\neq\mathbf q$ the norm of $A^\dagger_{\mathbf p}A^\dagger_{\mathbf q}|0\rangle$ is 1. The extra factor for coinciding momenta is **Bose enhancement**: adding a boson to an occupied mode has amplitude $\sqrt{n+1}$.
:::
::::
:::::

:::::exercise{#ch2-backwards title="The milestone, backwards"}
Assume $[a_{\mathbf p},a^\dagger_{\mathbf q}] = (2\pi)^3\delta^3(\mathbf p-\mathbf q)$ and compute $[\varphi(\mathbf x),\pi(\mathbf y)]$ from the mode expansions.

::::step{type="choice"}
After the $\mathbf q$ integral sets $\mathbf q=\mathbf p$ (and the square roots become 1), you get $\frac{i}{2}\int\frac{d^3p}{(2\pi)^3}\big(e^{i\mathbf p\cdot(\mathbf x-\mathbf y)} + e^{-i\mathbf p\cdot(\mathbf x-\mathbf y)}\big)$. This equals:

- [x] $i\,\delta^3(\mathbf x-\mathbf y)$
- [ ] $2i\,\delta^3(\mathbf x-\mathbf y)$
- [ ] $i\cos\big(\mathbf p\cdot(\mathbf x-\mathbf y)\big)$
::explain[Each exponential integrates to $\delta^3(\mathbf x-\mathbf y)$, so the total is $\tfrac{i}{2}\cdot2\,\delta^3 = i\,\delta^3(\mathbf x-\mathbf y)$. The two forms of the commutator carry the same information.]
::::
:::::

:::::exercise{#ch2-vacuum title="How big is the vacuum energy?"}
For a massless field, $\int^\Lambda\frac{d^3p}{(2\pi)^3}\frac{|\mathbf p|}{2} = \frac{\Lambda^4}{16\pi^2}$.

::::step{type="number" answer="1.3e110" tol="10%" unit="eV⁴"}
Take $\Lambda$ = the Planck mass, $1.2\times10^{28}$ eV. What is the vacuum energy density in eV⁴?
::::

::::step{type="number" answer="121" tol="1"}
The observed dark-energy density is about $(2.3\times10^{-3}\ \text{eV})^4 \approx 2.8\times10^{-11}\ \text{eV}^4$. To the nearest integer, how many powers of ten too big is the estimate ($\log_{10}$ of the ratio)?
:::explain
About $10^{121}$. Even with $\Lambda$ at the TeV scale, the estimate is too big by about $10^{56}$. This is the :term[cosmological constant problem], one of the big open questions in physics.
:::
::::
:::::

:::::exercise{#ch2-spectrum-read title="Reading the six-site spectrum"}
In the applet, with $\lambda=0$ and $m=1$: $\omega(0)=1$, $\omega(\pi/3)=1.414$, $\omega(2\pi/3)=2$, $\omega(\pi)=2.236$.

::::step{type="number" answer="4" tol="0"}
How many distinct two-particle states are there in the $k=0$ sector? (Pairs $q_1+q_2 \equiv 0 \pmod 6$, counted once because the particles are identical.)
:::explain
$(0,0)$ at 2, $(\tfrac\pi3,-\tfrac\pi3)$ at 2.83, $(\tfrac{2\pi}3,-\tfrac{2\pi}3)$ at 4, $(\pi,\pi)$ at 4.47.
:::
::::

::::step{type="choice"}
At $k=\pi$, two two-particle states, $(\tfrac\pi3,\tfrac{2\pi}3)$ and $(-\tfrac\pi3,-\tfrac{2\pi}3)$, have exactly the same energy 3.41. Why?

- [x] Reflection $j\to-j$ maps one to the other and sends $k=\pi$ to $-\pi\equiv\pi$: a symmetry inside the sector
- [ ] It is an accident of the chosen mass
- [ ] Because of the truncation
::::

::::step{type="choice"}
Some bars at $k=0$ are neither one- nor two-particle levels, for example a level at exactly 3. What are they?

- [ ] Numerical errors from the truncation
- [x] Three-particle states, such as three particles at rest, $3\omega(0) = 3$
- [ ] Bound states
::::
:::::

:::::exercise{#ch2-antiparticle-mass title="Why antiparticles have the same mass"}
::::step{type="choice"}
In the complex-field construction, why do particle and antiparticle automatically have the same mass?

- [x] Both sets of ladder operators are Fourier components of one field obeying one equation, $(\Box+m^2)\psi = 0$, so they share the same $E_{\mathbf p}$
- [ ] It is imposed as an extra condition
- [ ] Because the charge is conserved
::::

::::step{type="choice"}
To give them different masses you could use two real fields with $m_1\neq m_2$. What would you lose?

- [x] The phase (rotation) symmetry, and with it the conserved charge that tells particle from antiparticle: you would just have two neutral particles
- [ ] Lorentz invariance
- [ ] Nothing
:::explain
In general, equal masses for particle and antiparticle follow from CPT symmetry, which every Lorentz-invariant local QFT has.
:::
::::
:::::

## Summary

| One oscillator (Chapter 0) | Free scalar field (this chapter) |
|---|---|
| $[\hat x,\hat p] = i$ | $[\varphi(\mathbf x),\pi(\mathbf y)] = i\delta^3(\mathbf x-\mathbf y)$ |
| $\hat a = \sqrt{\omega/2}\,\hat x + i\hat p/\sqrt{2\omega}$ | $a_{\mathbf p} = \sqrt{E_{\mathbf p}/2}\,\tilde\varphi(\mathbf p) + i\tilde\pi(\mathbf p)/\sqrt{2E_{\mathbf p}}$ |
| $[\hat a,\hat a^\dagger] = 1$ | $[a_{\mathbf p},a^\dagger_{\mathbf q}] = (2\pi)^3\delta^3(\mathbf p-\mathbf q)$ |
| $H = \omega(\hat a^\dagger\hat a + \tfrac12)$ | $H = \int\frac{d^3p}{(2\pi)^3}E_{\mathbf p}a^\dagger_{\mathbf p}a_{\mathbf p}$ after normal ordering |
| Ground state $\hat a\lvert0\rangle = 0$ | Vacuum $a_{\mathbf p}\lvert0\rangle = 0$ for all $\mathbf p$ |
| $\lvert n\rangle$: $n$ quanta of energy $\omega$ | Fock states: particles with $E_{\mathbf p} = \sqrt{\mathbf p^2+m^2}$ |
| $\hat a(t) = \hat a\,e^{-i\omega t}$ | $\varphi(x) = \int\frac{d^3p}{(2\pi)^3\sqrt{2E}}\big(a_{\mathbf p}e^{-ip\cdot x} + a^\dagger_{\mathbf p}e^{ip\cdot x}\big)$ |

Three ideas to carry forward:

1. Canonical quantisation of a field is ordinary quantum mechanics applied to one oscillator per mode. Particles, Bose statistics and variable particle number all follow; the exact spectrum of a small lattice field shows them appear from a Hamiltonian that never mentions particles.
2. The vacuum has a divergent zero-point energy, removed by normal ordering because only differences are measured. In the field operator, positive frequencies annihilate and negative frequencies create, so no state has negative energy.
3. The invariant measure $d^3p/2E$ and the states $|p\rangle = \sqrt{2E}\,a^\dagger|0\rangle$ make everything frame independent, with $\langle0|\varphi(x)|p\rangle = e^{-ip\cdot x}$. A complex field has two kinds of quanta with opposite charge and equal mass: particles and antiparticles.

**Next ([Chapter 3](/chapter/causality-propagators)):** we fixed a time slice to quantise, so is the theory really relativistic? Chapter 3 computes $\langle0|\varphi(x)\varphi(y)|0\rangle$, the amplitude for a particle created at $y$ to be found at $x$. It is nonzero outside the light cone, yet the commutator $[\varphi(x),\varphi(y)]$ vanishes there, so no measurement can signal faster than light. Particle and antiparticle contributions cancel exactly outside the cone: the deeper reason antiparticles must exist.
