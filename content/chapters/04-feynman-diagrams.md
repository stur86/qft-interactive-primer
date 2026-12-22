---
number: 4
slug: feynman-diagrams
title: Perturbation theory and Feynman diagrams
short: Feynman diagrams
part: II. Interactions
summary: Interaction picture, Dyson series, Wick's theorem, Feynman rules and symmetry factors.
---

Part I built free fields. Every normal mode was an independent oscillator, so everything could be solved exactly: the spectrum, the states, the propagators of [Chapter 3](/chapter/causality-propagators). Real particles interact. An interaction couples the modes to each other, and then no exact solution is known. This chapter builds the standard way out, an expansion in powers of the coupling, and the pictures that organise it:

- the two simplest **interacting theories**, $\lambda\varphi^4$ and $g\varphi^3$, and what an interaction does to the modes;
- a **zero-dimensional "baby" field theory**, an ordinary integral, in which every idea of the chapter can be seen and checked;
- the **interaction picture** and the **Dyson series**, which write the interacting theory in terms of free fields;
- **Wick's theorem**, which turns a product of free fields into a sum of products of Feynman propagators;
- **Feynman diagrams**, their **symmetry factors**, why **vacuum bubbles** drop out, and the **Feynman rules** in momentum space.

## Interacting fields

### Two model interactions

A free field has a Lagrangian density quadratic in $\varphi$. The simplest way to add an interaction is a higher power of the field:

$$
\Lag = \tfrac12\partial_\mu\varphi\,\partial^\mu\varphi - \tfrac12 m^2\varphi^2 - \frac{\lambda}{4!}\varphi^4 .
$$

This is **$\varphi^4$ theory**. The number $\lambda$ is the :term[coupling constant]: it sets how strongly the field interacts with itself, and $\lambda = 0$ gives back the free field. The $4!$ is a convention that pays off later: it cancels the $4!$ ways of matching four identical fields to four lines. $\varphi^4$ is the lowest power that keeps the symmetry $\varphi\to-\varphi$ and keeps the energy bounded below (for $\lambda>0$).

The other model is **$\varphi^3$ theory**, $\Lag\supset-\frac{g}{3!}\varphi^3$. Its potential is not bounded below, so it has no stable ground state. That does not matter in perturbation theory, which only looks at small fluctuations around $\varphi = 0$, and $\varphi^3$ has the simplest diagrams with an exchanged particle. Treat it as a toy.

Couplings have dimensions. In 3+1 dimensions the action is dimensionless, so $[\Lag] = 4$ in powers of energy, and $[\varphi] = 1$ ([Chapter 1](/chapter/classical-fields#units-the-field-has-a-dimension)).

:::::exercise{#ch4-couplings title="The dimensions of the couplings"}
::::step{type="number" answer="0" tol="0" prefix="[\lambda] ="}
Every term in $\Lag$ has dimension 4, and $[\varphi]=1$. What is the dimension of $\lambda$?
::explain[$[\lambda] + 4[\varphi] = 4$, so $[\lambda] = 0$: $\lambda$ is a pure number. "Small $\lambda$" makes sense without saying "small compared with what".]
::::

::::step{type="number" answer="1" tol="0" prefix="[g] ="}
And the dimension of $g$ in $\frac{g}{3!}\varphi^3$?
::explain[$[g] = 1$: $g$ is an energy. The expansion parameter is then a ratio such as $g/m$ or $g/E$, and $\varphi^3$ interactions grow weak at high energy.]
::::
:::::

### What an interaction does to the modes

Write the interaction Hamiltonian, $H_{\rm int} = \int d^3x\,\frac{\lambda}{4!}\varphi^4$, in terms of ladder operators. Each $\varphi$ is a sum of $a_{\mathbf p}$ and $a^\dagger_{\mathbf p}$ ([Chapter 2](/chapter/canonical-quantisation#from-field-commutators-to-ladder-operators)), so $\varphi^4$ is a sum of products of four of them. Each kind of product does something different:

- $a^\dagger a^\dagger a\,a$ destroys two particles and creates two others: **scattering**;
- $a^\dagger a^\dagger a^\dagger a$ turns one particle into three;
- $a^\dagger a^\dagger a^\dagger a^\dagger$ creates four particles out of the free vacuum.

The integral over $\mathbf x$ multiplies the plane waves $e^{\pm i\mathbf p\cdot\mathbf x}$ of the four operators, and $\int d^3x\,e^{i\mathbf q\cdot\mathbf x} = (2\pi)^3\delta^3(\mathbf q)$. So every term conserves the total momentum: $\mathbf p_1+\mathbf p_2 = \mathbf p_3+\mathbf p_4$ for scattering. This is translation invariance at work.

It is the field version of an anharmonic oscillator, $V = \frac12\omega^2x^2 + \lambda x^4$, with many oscillators coupled to each other. The six-site spectrum of [Chapter 2](/chapter/canonical-quantisation#seeing-particles-in-a-spectrum) showed what this does when $\lambda\neq0$. The particle survives as an isolated level, but its mass shifts. The particle itself is a cloud of free-field quanta, and even the vacuum contains some.

No exact solution of $\varphi^4$ theory in 3+1 dimensions is known. What we can do is expand every quantity in powers of $\lambda$, and compute the first few terms.

:::key
An interaction is a term in $\Lag$ of higher than second order in the fields. It couples the free modes, so particles scatter, split and merge, and momentum is conserved at every step. With no exact solution available, we expand in the coupling constant.
:::

## A baby problem

### A field theory in zero dimensions

Before doing this for a field, do it for a single variable. Take spacetime to be one point. Then the field is one number $\varphi$, there are no derivatives, and the "path integral" over field configurations ([Chapter 6](/chapter/path-integrals#interactions-as-derivatives)) is an ordinary integral:

$$
Z(\lambda) = \int_{-\infty}^{\infty}\frac{d\varphi}{\sqrt{2\pi}}\;e^{-\frac12\varphi^2 - \frac{\lambda}{4!}\varphi^4}.
$$

At $\lambda = 0$ it is a Gaussian integral, and $Z(0) = 1$. For $\lambda>0$ there is no closed form in elementary functions. That is our situation in miniature: a solvable quadratic part, and a quartic part that spoils it.

Expand the interaction's exponential in powers of $\lambda$:

$$
Z(\lambda) = \sum_{k=0}^\infty \frac{1}{k!}\Big(-\frac{\lambda}{4!}\Big)^k\,\big\langle\varphi^{4k}\big\rangle_0,
\qquad
\big\langle f(\varphi)\big\rangle_0 \equiv \int\frac{d\varphi}{\sqrt{2\pi}}\,e^{-\frac12\varphi^2}f(\varphi).
$$

Every term is a **free** average: the moment of a Gaussian. These we can compute.

:::::exercise{#ch4-gaussian-moments title="Gaussian moments count pairings" kind="derivation"}
Add a source $J$, as in Chapter 3: $Z_0(J) = \int\frac{d\varphi}{\sqrt{2\pi}}\,e^{-\frac12\varphi^2 + J\varphi}$.

::::step{type="latex" prefix="Z_0(J) =" answer="e^{J^2/2}"}
Complete the square, $-\frac12\varphi^2 + J\varphi = -\frac12(\varphi-J)^2 + \frac12J^2$, and shift $\varphi$. What is $Z_0(J)$?
::::

::::step{type="number" answer="3" tol="0" prefix="\langle\varphi^4\rangle_0 = \frac{d^4}{dJ^4}e^{J^2/2}\Big|_{J=0} ="}
Each derivative $d/dJ$ brings down one $\varphi$. Compute the fourth derivative at $J=0$. (Expand $e^{J^2/2} = 1 + \frac{J^2}{2} + \frac{J^4}{8} + \dots$ and read off the $J^4$ term.)
::::

::::step{type="choice"}
In general $\langle\varphi^{2n}\rangle_0 = (2n-1)!! = (2n-1)(2n-3)\cdots3\cdot1$. What does this number count?

- [x] The ways to split $2n$ objects into $n$ pairs
- [ ] The ways to order $2n$ objects
- [ ] The ways to choose $n$ objects out of $2n$
:::explain
Pair the first object with any of the other $2n-1$; then the first unpaired object with any of the remaining $2n-3$; and so on. So **a free average of $2n$ fields is the number of ways to pair them up**, each pair worth 1. For $\varphi^4$, the three pairings are $(12)(34)$, $(13)(24)$, $(14)(23)$. This is Wick's theorem in zero dimensions. In 3+1 dimensions each pair will be worth a propagator instead of 1.
:::
::::
:::::

### Counting with pictures

Draw each factor $\varphi^4$ as a dot with four short legs, one per $\varphi$. A pairing joins legs two by two. At first order there is one dot, its four legs are joined in pairs, and all three pairings give the same picture: a dot with two loops, the **figure-eight**.

::feynman[The figure-eight: $\langle\varphi^4\rangle_0 = 3$ pairings, symmetry factor 8.]{nodes="v:0,0" edges="v-v v-v" height=80}

Its contribution is $-\frac{\lambda}{4!}\times3 = -\frac{\lambda}{8}$. Write $3/4! = 1/S$ with $S = 8$. The number $S$ is the diagram's :term[symmetry factor]. It counts the ways to rearrange the picture without changing it: flip either loop ($2\times2$), or swap the two loops ($\times2$). Of the $4! = 24$ ways to permute the legs, only $24/8 = 3$ give new pairings.

At second order there are two dots, eight legs and $7!! = 105$ pairings, with the prefactor $\frac{1}{2!}\big(\frac{1}{4!}\big)^2 = \frac{1}{1152}$. The 105 pairings fall into three pictures:

:::diagrams
::feynman[Two figure-eights: $S = 128$]{nodes="a:0,0 b:1.5,0" edges="a-a a-a b-b b-b" height=80}

::feynman[The "double eight": $S = 16$]{nodes="a:0,0 b:1.1,0" edges="a-b a-b a-a b-b" height=80}

::feynman[The "melon": $S = 48$]{nodes="a:0,0 b:1.2,0" edges="a-b a-b a-b a-b" height=80}
:::

and $\frac{1}{128}+\frac{1}{16}+\frac{1}{48} = \frac{35}{384} = \frac{105}{1152}$. So

$$
Z(\lambda) = 1 - \frac{\lambda}{8} + \frac{35}{384}\lambda^2 - \dots,
$$

and **every coefficient is a sum of $1/S$ over the diagrams of that order**. The Wick counter later in the chapter checks this at higher orders.

### A series that does not converge

Should we trust the series? Compare it with the exact $Z(\lambda)$, computed by numerical integration.

:::applet{#baby-integral title="The baby integral: an asymptotic series"}
- **Small coupling, many good terms.** At $\lambda = 0.1$, each extra term cuts the error by a large factor, down to about $10^{-8}$ at $N = 15$. :preset[Try it]{lam=0.1 N=15}
- **Then it turns round.** Push $N$ beyond 15 at $\lambda=0.1$: the error grows again. At $\lambda = 0.3$ the best order is $N = 5$, with an error near $10^{-3}$, and at $N=30$ the "correction" is a billion times larger than $Z$. :preset[Try it]{lam=0.3 N=5}
- **The best order is about $3/2\lambda$.** Move $\lambda$ and watch the orange point: the smallest error sits near $N\approx3/(2\lambda)$, and the smallest error itself is roughly $e^{-3/(2\lambda)}$.
- **Strong coupling.** At $\lambda = 1$ the best you can do is stop after the first correction, which is good to about 4%. In the lower plot, the dashed series peels away from the exact curve, at smaller $\lambda$ the higher $N$ is. :preset[Try it]{lam=1 N=6}
:::

The coefficients grow like $k!$: the number of pairings, $(4k-1)!!$, grows faster than the $k!\,(4!)^k$ that divides it. So the series has zero radius of convergence. A simple argument shows that this had to happen. For $\lambda<0$ the integral diverges, because $e^{+|\lambda|\varphi^4/4!}$ blows up. So $Z(\lambda)$ cannot be analytic in a disc around $\lambda = 0$, and no power series around $0$ can converge.

The series is still useful. It is an :term[asymptotic series]: for a fixed order $N$, the error shrinks faster than $\lambda^N$ as $\lambda\to0$. Truncated near the best order, it is extremely accurate when $\lambda$ is small. The same holds, as far as anyone knows, in real field theories. In quantum electrodynamics the expansion parameter is about $\alpha/\pi\approx 0.002$, and trouble would only start beyond a few hundred orders.

:::key
The baby integral contains the whole chapter. Expanding in $\lambda$ turns the interacting integral into free (Gaussian) averages. A free average counts pairings. Pairings are drawn as diagrams, and each diagram contributes $1/S$ per power of the coupling. The resulting series is asymptotic: excellent at small coupling, meaningless if pushed to arbitrarily high order.
:::

## The interaction picture

### Free fields as the starting point

Back to fields. Split the Hamiltonian into the free part and the interaction:

$$
H = H_0 + H_{\rm int}, \qquad H_{\rm int} = \int d^3x\,\frac{\lambda}{4!}\varphi^4 .
$$

(For interactions without derivatives, $\Ham_{\rm int} = -\Lag_{\rm int}$.) The field we want is the Heisenberg field of the full theory, $\varphi(t,\mathbf x) = e^{iHt}\varphi(\mathbf x)e^{-iHt}$. We cannot compute it, because we cannot exponentiate $H$.

Instead, evolve the operators with $H_0$ alone:

$$
\varphi_I(t,\mathbf x) = e^{iH_0t}\,\varphi(\mathbf x)\,e^{-iH_0t} .
$$

This is the field in the :term[interaction picture]. It obeys the *free* Klein–Gordon equation, so it has exactly the mode expansion of [Chapter 2](/chapter/canonical-quantisation#time-evolution-where-the-negative-frequencies-went), with the same $a_{\mathbf p}$, $a^\dagger_{\mathbf p}$. Everything we know about free fields applies to $\varphi_I$. The interaction has been moved into a time-evolution operator for the states:

$$
U(t,t_0) = e^{iH_0t}\,e^{-iH(t-t_0)}\,e^{-iH_0t_0}, \qquad \varphi(t,\mathbf x) = U(t,0)^\dagger\,\varphi_I(t,\mathbf x)\,U(t,0) .
$$

### The Dyson series

$U$ obeys a Schrödinger equation whose Hamiltonian is the interaction, written with interaction-picture fields:

$$
i\,\partial_t U(t,t_0) = H_I(t)\,U(t,t_0), \qquad H_I(t) = e^{iH_0t}H_{\rm int}e^{-iH_0t} = \int d^3x\,\frac{\lambda}{4!}\varphi_I^4 .
$$

If $H_I$ were a number, the solution would be $e^{-i\int H_I\,dt}$. It is an operator, and $H_I$ at different times do not commute, so the order matters. The solution keeps later times to the left.

:::::exercise{#ch4-dyson title="The Dyson series" kind="derivation"}
::::step{type="choice"}
Differentiate $U(t,t_0) = e^{iH_0t}e^{-iH(t-t_0)}e^{-iH_0t_0}$ with respect to $t$. What is $i\partial_t U$?

- [x] $e^{iH_0t}\,(H - H_0)\,e^{-iH(t-t_0)}e^{-iH_0t_0}$
- [ ] $e^{iH_0t}\,(H + H_0)\,e^{-iH(t-t_0)}e^{-iH_0t_0}$
- [ ] $H\,U(t,t_0)$
:::explain
The first factor gives $i\cdot iH_0 = -H_0$, the second $i\cdot(-iH) = H$. Now $H - H_0 = H_{\rm int}$, and inserting $1 = e^{-iH_0t}e^{iH_0t}$ after it gives $e^{iH_0t}H_{\rm int}e^{-iH_0t}\cdot U = H_I(t)\,U$.
:::
::::

::::step{type="choice"}
Integrate from $t_0$, where $U = 1$: $\;U(t,t_0) = 1 - i\int_{t_0}^t dt_1\,H_I(t_1)\,U(t_1,t_0)$. Substitute this expression for $U$ into itself once. What is the second-order term?

- [x] $(-i)^2\int_{t_0}^t dt_1\int_{t_0}^{t_1}dt_2\;H_I(t_1)H_I(t_2)$
- [ ] $(-i)^2\int_{t_0}^t dt_1\int_{t_0}^{t}dt_2\;H_I(t_1)H_I(t_2)$
- [ ] $\frac{(-i)^2}{2}\Big(\int_{t_0}^t dt_1\,H_I(t_1)\Big)^2$
:::explain
The inner integral stops at $t_1$: the later operator $H_I(t_1)$ stands to the left. The third option would be right if the $H_I$ commuted at different times.
:::
::::

::::step{type="latex" prefix="\int_{t_0}^t\!dt_1\!\int_{t_0}^{t_1}\!dt_2\,H_I(t_1)H_I(t_2) = c\int_{t_0}^t\!dt_1\!\int_{t_0}^{t}\!dt_2\,T\{H_I(t_1)H_I(t_2)\},\quad c =" answer="\frac{1}{2}"}
The integral runs over a triangle, $t_2<t_1$. The :term[time-ordered product] $T\{\cdots\}$ puts the later time on the left whatever the labels. Over the full square, the half with $t_2>t_1$ gives the same as the half with $t_2<t_1$. What is $c$?
:::explain
The same happens at every order: the $k$-th term is a nested integral over $t_1>t_2>\dots>t_k$, which is $1/k!$ of the integral over the cube with time ordering. Summing all orders gives the :term[Dyson series]
$$
U(t,t_0) = T\exp\Big(-i\int_{t_0}^t dt'\,H_I(t')\Big) = \sum_{k=0}^\infty\frac{(-i)^k}{k!}\int_{t_0}^t\!dt_1\cdots dt_k\;T\{H_I(t_1)\cdots H_I(t_k)\}.
$$
:::
::::
:::::

:::aside{title="In code"}
A time-ordered exponential is what a step-by-step propagator computes: `for t in ts: U = expm(-1j*H_I(t)*dt) @ U`. Each new step multiplies from the left, so later times end up on the left.
:::

### Watching quanta scatter

What does the first term of the series do? Start in a state $|i\rangle$ of the free theory, with energy $E_i$. The amplitude to find a different free state $|f\rangle$ after a time $t$ is $\langle f|U(t,0)|i\rangle$. At first order, with $\langle f|H_I(t')|i\rangle = e^{i(E_f-E_i)t'}\langle f|H_{\rm int}|i\rangle$,

$$
\langle f|U(t,0)|i\rangle \approx -i\,\langle f|H_{\rm int}|i\rangle\int_0^t dt'\,e^{i\Delta E\,t'}, \qquad \Delta E = E_f - E_i .
$$

:::::exercise{#ch4-first-order-transition title="Which transitions build up?" kind="derivation"}
::::step{type="latex" prefix="\left|\int_0^t dt'\,e^{i\Delta E\,t'}\right|^2 =" answer="\frac{4\sin^2(Dt/2)}{D^2}"}
Do the integral and take the square of its absolute value. Write $D$ for $\Delta E$.
::hint[$e^{iDt} - 1 = e^{iDt/2}\cdot2i\sin(Dt/2)$.]
::explain[The probability is this times $|\langle f|H_{\rm int}|i\rangle|^2$. For $\Delta E\neq0$ it oscillates, with period $2\pi/|\Delta E|$, and never exceeds $4/\Delta E^2$ times the squared matrix element.]
::::

::::step{type="latex" prefix="\text{for } \Delta E\to0:\quad \left|\int_0^t dt'\right|^2 =" answer="t^2"}
And for a final state with the same energy as the initial one?
::explain[Now the contributions of all times add up in phase, and the probability grows without a limit, until the first-order formula stops being valid.]
::::

::::step{type="choice"}
So what happens to a final state with the wrong energy?

- [ ] It can never appear, because energy is conserved
- [x] It appears with a small probability that comes and goes; it never builds up
- [ ] It builds up more slowly, but wins in the end
::explain[The *total* energy, including the interaction, is conserved exactly. The energies $E_i$ and $E_f$ are those of the free theory, and they need to match only when there is a long time to compare them. These short-lived admixtures are the states behind the phrase "virtual particles".]
::::
:::::

Transitions that conserve the free energy grow with time, and all others only flicker. The probability of a flicker is at most of order $|\langle f|H_{\rm int}|i\rangle|^2/\Delta E^2$, and it lasts for a time of order $1/|\Delta E|$.

To see this happen without expanding in $\lambda$, we need a field small enough to solve on a computer.

**The field.** Take one real scalar field $\varphi$ in *two* space dimensions, on a square lattice of $3\times3$ sites with spacing 1. The edges are joined: a wave that leaves on the right comes back on the left. So $\varphi$ is nine numbers, one per site, and each becomes an operator. Two dimensions are the fewest that will do. On a line, two particles of equal mass that conserve energy and momentum can only keep or swap their momenta, and nothing would seem to happen.

**The modes.** Nine sites give nine momentum modes. A wave must fit around the lattice, so each component of the momentum has three possible values:

$$
p_x,\,p_y \in \Big\{-\tfrac{2\pi}{3},\;0,\;\tfrac{2\pi}{3}\Big\}, \qquad \omega_{\mathbf p}^2 = m^2 + 4\sin^2\tfrac{p_x}{2} + 4\sin^2\tfrac{p_y}{2} .
$$

This is the lattice dispersion relation of [Chapter 1](/chapter/classical-fields#three-dimensions-and-a-surprise-symmetry), with one sine for each direction. The top picture of the applet shows these nine modes, with $p_x$ across and $p_y$ up. It also looks like a $3\times3$ grid, but it is a map of *momenta*, not of the sites. A disc on the right is a quantum moving to the right, and the centre is a quantum at rest.

**The states.** A free state is a list of nine numbers: how many quanta are in each mode. The interaction $\frac{\lambda}{4!}\sum_{\rm sites}{:}\varphi^4{:}$ changes this list, but keeps the total momentum (up to multiples of $2\pi$, as for any [lattice](/chapter/classical-fields#discrete-symmetries-and-what-the-lattice-keeps)). If we start with two quanta and total momentum zero, and allow at most four quanta, there are 61 such lists. The state is then a vector of 61 amplitudes, and the computer solves its Schrödinger equation with a $61\times61$ matrix. The limit of four quanta is the only approximation.

**What to expect.** Start with one quantum moving right and one moving left. Where can the pair go, with total momentum still zero? At $m = 0.8$ the free energies are:

| Pair of quanta | Energy $2\omega_{\mathbf p}$ | $\Delta E$ |
|---|---|---|
| right and left (the start) | 3.82 | 0 |
| up and down | 3.82 | 0 |
| opposite corners | 5.15 | 1.34 |
| both at rest | 1.60 | −2.22 |

Only the up–down pair has the energy of the start. From the derivation above, it should build up, while the others flicker.

:::applet{#mode-collider title="What an interaction does to quanta"}
- **Head-on.** Two quanta start with opposite momenta along $x$. The discs along $x$ shrink and those along $y$ grow: the particles have scattered through $90°$. Energy is the same before and after, so the probability builds up, to 99% at $t\approx57$. :preset[Try it]{start=two lam=4 m=0.8 order=0 scale=lin t=29}
- **No interaction, no change.** Set $\lambda = 0$. A free state stays what it is for ever: particles pass through each other. :preset[Try it]{start=two lam=0 m=0.8 order=0 scale=lin t=40}
- **The flicker.** On the logarithmic axis the other states appear. States with four quanta, or with two quanta of the wrong energy, come and go within a few units of time, and together stay below 2%. :preset[Try it]{start=two lam=4 m=0.8 order=0 scale=log t=12}
- **Energy decides.** In the bottom plot, the one state at $\Delta E = 0$ reaches the top. Every other state stays far below it, even though the interaction connects to many of them directly.
- **A particle at rest is never alone.** Start with one quantum at rest. No other state has its energy, so nothing builds up, but it is a different thing from a free quantum: it always carries a small admixture of three-quanta states. This is the dressed particle of [Chapter 2](/chapter/canonical-quantisation#seeing-particles-in-a-spectrum). :preset[Try it]{start=one lam=4 m=0.8 order=0 scale=log t=12}
- **Even nothing does something.** Start from the free vacuum. States with four quanta appear at once, with a probability of about 0.1%: the free vacuum is not the vacuum of the interacting theory. :preset[Try it]{start=none lam=4 m=0.8 order=0 scale=log t=12}
- **Where the series fails.** Overlay the Dyson series. At early times it follows the exact curve, and order $\lambda^2$ is closer than order $\lambda$. Later both exceed a probability of 1, and the second order goes wrong *faster*. The expansion is really in $\lambda t$, not only in $\lambda$. :preset[Try it]{start=two lam=4 m=0.8 order=2 scale=lin t=15}
:::

Two things here are special to a small box. The quanta scatter back again, because there is nowhere to escape to; in infinite space, particles that have scattered fly apart and do not return. And only one state has exactly the right energy, where infinite space has a continuum of them. Chapter 5 takes that limit, and turns the growing probability into a constant *rate*.

:::key
An interaction moves quanta between modes. Transitions between states of equal free energy build up with time: that is scattering. States of different free energy are only mixed in briefly and with small probability. Perturbation theory describes both, as long as $\lambda t$ is small.
:::

## Correlation functions

### What we compute

The objects perturbation theory computes are vacuum expectation values of time-ordered products of fields, the **correlation functions**:

$$
G(x_1,\dots,x_n) = \langle\Omega|\,T\,\varphi(x_1)\cdots\varphi(x_n)\,|\Omega\rangle .
$$

Here $\varphi$ is the full Heisenberg field and $|\Omega\rangle$ is the vacuum of the *interacting* theory, its lowest-energy state. It is not the free vacuum $|0\rangle$: the six-site applet showed that it contains free-field quanta.

Why these objects? There are three reasons. The Dyson series produces time-ordered products by itself. The two-point function has a pole at the physical mass, the measured gap of [Chapter 2](/chapter/canonical-quantisation#seeing-particles-in-a-spectrum). And [Chapter 5](/chapter/scattering#the-lsz-formula) shows that scattering amplitudes follow from them directly. For a free field, $G(x,y)$ is the Feynman propagator $D_F(x-y)$ of [Chapter 3](/chapter/causality-propagators#time-ordering-and-the-feynman-propagator).

### Finding the interacting vacuum

We know $|0\rangle$, the vacuum of $H_0$. To reach $|\Omega\rangle$, evolve $|0\rangle$ for a long time with the full $H$. Expand $|0\rangle$ in eigenstates of $H$:

$$
e^{-iHT}|0\rangle = \sum_n e^{-iE_nT}\,|n\rangle\langle n|0\rangle .
$$

Now give $T$ a small negative imaginary part, $T\to\infty(1-i\epsilon)$. Each term picks up a factor $e^{-\epsilon E_nT}$. Excited states have $E_n>E_0$, so they die away faster than $|\Omega\rangle$, and only the ground state survives: $e^{-iHT}|0\rangle \propto |\Omega\rangle$, provided $\langle\Omega|0\rangle\neq0$. It is the same $i\epsilon$ that picked the Feynman contour in Chapter 3. Assembling the pieces gives the **Gell-Mann–Low formula**:

$$
\langle\Omega|T\varphi(x)\varphi(y)|\Omega\rangle = \lim_{T\to\infty(1-i\epsilon)}\frac{\langle0|\,T\Big\{\varphi_I(x)\varphi_I(y)\exp\Big(-i\int_{-T}^{T}dt\,H_I(t)\Big)\Big\}\,|0\rangle}{\langle0|\,T\exp\Big(-i\int_{-T}^{T}dt\,H_I(t)\Big)\,|0\rangle} .
$$

On the right everything is free: free fields $\varphi_I$, the free vacuum $|0\rangle$. Each factor of $U$ between the fields evolves from one field's time to the next, and these evolutions chain together into a single time-ordered exponential, with the fields slotted in at their own times. The same holds for any number of fields.

:::::exercise{#ch4-gell-mann-low title="Why the formula works"}
::::step{type="choice"}
Why does evolving for a long time in a slightly imaginary direction, $T(1-i\epsilon)$, project $|0\rangle$ onto the interacting vacuum?

- [x] Each eigenstate gets a factor $e^{-\epsilon E_nT}$; the ground state, with the lowest energy, decays slowest and dominates
- [ ] The interaction is switched off at large $T$
- [ ] Because $|0\rangle$ and $|\Omega\rangle$ are the same state
::::

::::step{type="choice"}
What does the denominator do?

- [x] It removes the leftover normalisation and phase, $|\langle\Omega|0\rangle|^2e^{-2iE_0T}$, which multiplies the numerator too
- [ ] It makes the result time-ordered
- [ ] Nothing: it equals 1
:::explain
Below we will see this in diagram language: the denominator is the sum of vacuum bubbles, and dividing by it removes all bubbles from the numerator.
:::
::::
:::::

:::key
Perturbation theory computes time-ordered correlation functions of the interacting vacuum. The Gell-Mann–Low formula writes them entirely in terms of free fields and the free vacuum, with the interaction inside a time-ordered exponential. Expanding the exponential leaves us with free vacuum expectation values of time-ordered products of fields, and we need a way to compute those.
:::

## Wick's theorem

### Two fields

Split a free field into its annihilation and creation parts, $\varphi = \varphi^+ + \varphi^-$:

$$
\varphi^+(x) = \int\frac{d^3p}{(2\pi)^3}\frac{a_{\mathbf p}\,e^{-ip\cdot x}}{\sqrt{2E_{\mathbf p}}}, \qquad \varphi^-(x) = \int\frac{d^3p}{(2\pi)^3}\frac{a^\dagger_{\mathbf p}\,e^{ip\cdot x}}{\sqrt{2E_{\mathbf p}}} .
$$

$\varphi^+|0\rangle = 0$ and $\langle0|\varphi^- = 0$. A product in which every $\varphi^-$ stands left of every $\varphi^+$ is :term[normal-ordered], written $:\cdots:$, and its vacuum expectation value is zero.

:::::exercise{#ch4-wick-two title="Wick's theorem for two fields" kind="derivation"}
::::step{type="choice"}
Multiply out $\varphi(x)\varphi(y) = (\varphi^+_x+\varphi^-_x)(\varphi^+_y+\varphi^-_y)$. Which of the four terms is **not** normal-ordered?

- [x] $\varphi^+(x)\varphi^-(y)$
- [ ] $\varphi^-(x)\varphi^+(y)$
- [ ] $\varphi^+(x)\varphi^+(y)$
- [ ] $\varphi^-(x)\varphi^-(y)$
:::explain
Write it as $\varphi^-(y)\varphi^+(x) + [\varphi^+(x),\varphi^-(y)]$. Then $\varphi(x)\varphi(y) = \,:\!\varphi(x)\varphi(y)\!:\, + [\varphi^+(x),\varphi^-(y)]$.
:::
::::

::::step{type="choice"}
The commutator $[\varphi^+(x),\varphi^-(y)]$ is a number, not an operator. Which one?

- [x] $D(x-y) = \langle0|\varphi(x)\varphi(y)|0\rangle$
- [ ] $0$
- [ ] $D_F(x-y)$
:::explain
Use $[a_{\mathbf p},a^\dagger_{\mathbf q}] = (2\pi)^3\delta^3(\mathbf p-\mathbf q)$: the commutator is $\int\frac{d^3p}{(2\pi)^3}\frac{1}{2E}e^{-ip\cdot(x-y)} = D(x-y)$. Taking $\langle0|\cdots|0\rangle$ of the previous line gives the same thing, since the normal-ordered part has zero expectation value.
:::
::::

::::step{type="choice"}
Now time-order: for $x^0>y^0$ the product is $\varphi(x)\varphi(y)$, for $y^0>x^0$ it is $\varphi(y)\varphi(x)$. What is $T\varphi(x)\varphi(y)$?

- [x] $:\!\varphi(x)\varphi(y)\!: + D_F(x-y)$
- [ ] $:\!\varphi(x)\varphi(y)\!: + D(x-y)$
- [ ] $:\!\varphi(x)\varphi(y)\!:$
:::explain
The normal-ordered part is symmetric, so it is the same in both orders. The number is $D(x-y)$ for $x^0>y^0$ and $D(y-x)$ for $y^0>x^0$: together, $D_F(x-y)$. This number is the :term[Wick contraction] of the two fields.
:::
::::
:::::

### Any number of fields

The general statement is **Wick's theorem**:

$$
T\{\varphi_1\varphi_2\cdots\varphi_n\} = \;:\!\varphi_1\varphi_2\cdots\varphi_n + \text{all possible contractions}\!: ,
$$

where $\varphi_i = \varphi_I(x_i)$, "all possible contractions" means every way of replacing pairs of fields by $D_F$ between them, and the fields left over stay normal-ordered. The proof is by induction. Add one more field, with the earliest time, on the right. Its $\varphi^-$ part must be moved through the normal-ordered string to the left. Each time it passes a $\varphi^+$, the commutator it leaves behind is one more contraction.

In the vacuum expectation value only the **fully contracted** terms survive. For four fields:

$$
\langle0|T\varphi_1\varphi_2\varphi_3\varphi_4|0\rangle = D_F(x_1-x_2)D_F(x_3-x_4) + D_F(x_1-x_3)D_F(x_2-x_4) + D_F(x_1-x_4)D_F(x_2-x_3) .
$$

These are the same three pairings that gave $\langle\varphi^4\rangle_0 = 3$ in the baby problem. Now each pair is worth $D_F$ instead of 1. An odd number of fields cannot be paired completely, so its vacuum expectation value vanishes.

:::aside{title="In code"}
Generating all pairings is a short recursion: pair the first field with each of the others in turn, and recurse on what is left. It yields $(n-1)!!$ pairings, the double factorial of the baby problem.
:::

:::key
Wick's theorem: the free vacuum expectation value of a time-ordered product of fields is the sum over all ways to pair the fields, each pair replaced by a Feynman propagator. The baby integral did the same with every pair worth 1.
:::

## Feynman diagrams

### First order, in position space

Compute the two-point function to first order in $\lambda$. The numerator of the Gell-Mann–Low formula, expanded to first order, is

$$
\langle0|T\Big\{\varphi(x)\varphi(y)\Big(-\frac{i\lambda}{4!}\int d^4z\,\varphi(z)^4\Big)\Big\}|0\rangle ,
$$

with all fields in the interaction picture. There are six fields, $\varphi(x)$, $\varphi(y)$ and four copies of $\varphi(z)$, and Wick's theorem pairs them up in $5!! = 15$ ways. Draw each pairing as a :term[Feynman diagram]. Each position is a point, each contraction is a line between two points, and each interaction point $z$ is a :term[vertex] where four lines meet. The 15 pairings give only two pictures:

:::diagrams
::feynman[$x$ joined to $y$; the four $z$ fields paired among themselves]{nodes="x:-1.2,0 y:1.2,0 z:0,-0.75" edges="x-y z-z z-z" labels="z:z" height=95}

::feynman[$x$ and $y$ both joined to $z$; the other two $z$ fields joined together]{nodes="x:-1.2,0 z:0,0 y:1.2,0" edges="x-z z-y z-z" labels="z:z" height=95}
:::

:::::exercise{#ch4-first-order title="Counting the first-order pairings" kind="derivation"}
::::step{type="number" answer="3" tol="0"}
How many of the 15 pairings join $\varphi(x)$ to $\varphi(y)$? (Then the four $\varphi(z)$ pair among themselves.)
::::

::::step{type="number" answer="12" tol="0"}
How many join $\varphi(x)$ to one of the $\varphi(z)$, and $\varphi(y)$ to another? (The last two $\varphi(z)$ are then forced to pair with each other.)
::explain[$4$ choices of leg for $x$, then $3$ for $y$: $4\times3 = 12$. Check: $3 + 12 = 15$.]
::::

::::step{type="latex" prefix="\frac{12}{4!} =" answer="\frac{1}{2}"}
Multiply the count for the second diagram by the $\frac{1}{4!}$ in the coupling. What factor is left?
:::explain
So the second diagram is
$$
\frac{-i\lambda}{2}\int d^4z\;D_F(x-z)\,D_F(y-z)\,D_F(0),
$$
with symmetry factor $S = 2$: flipping the loop leaves the picture unchanged. The first diagram is $D_F(x-y)$ times the figure-eight bubble, $\frac{-i\lambda}{8}\int d^4z\,D_F(0)^2$, with $S = 8$ as in the baby problem. The $D_F(0)$ is a propagator from $z$ back to $z$: a closed :term[loop].
:::
::::
:::::

### The position-space rules

Reading the result off the pictures gives the **Feynman rules** in position space. For $\langle\Omega|T\varphi(x_1)\cdots\varphi(x_n)|\Omega\rangle$ at order $\lambda^k$:

1. Draw every diagram with $n$ external points and $k$ four-legged vertices.
2. Each line from $u$ to $w$ is a propagator $D_F(u-w)$.
3. Each vertex at $z$ gives $-i\lambda\int d^4z$.
4. Divide by the diagram's symmetry factor $S$.
5. Keep only diagrams without vacuum bubbles (see below).

The $\frac{1}{k!}$ from the exponential has gone because swapping whole vertices gives the same diagram. The $\frac{1}{4!}$ per vertex has gone because permuting a vertex's legs gives the same diagram. What is left over, when some permutation does *not* produce a new pairing, is $1/S$.

:::applet{#wick-counter title="Counting Wick contractions"}
- **Free fields first.** With order 0, the applet lists the pairings of $n$ fields: 3 diagrams for $n=4$, 15 for $n=6$. This is Wick's theorem with no vertices. :preset[Try it]{theory=phi4 n=6 k=0 show=all}
- **First order.** With $n=2$ and one $\varphi^4$ vertex there are 15 pairings. Twelve give the loop on the line ($S=2$), and three give the free line next to a figure-eight ($S=8$), as in the derivation above. :preset[Try it]{theory=phi4 n=2 k=1 show=all}
- **Second order.** With $n=2$, $k=2$, choose "No bubbles". These are the diagrams the correlation function needs: the sunset ($S=6$), and two others with $S=4$. Compare with the "All" list to see how many diagrams the bubbles account for. :preset[Try it]{theory=phi4 n=2 k=2 show=nobubbles}
- **Back to the baby integral.** With $n=0$ every diagram is a vacuum diagram, and $\sum 1/S$ is the coefficient of $\lambda^k$ in $Z(\lambda)$: $\frac{1}{8}$, $\frac{35}{384}$, … :preset[Try it]{theory=phi4 n=0 k=2 show=all}
- **Exchange in $\varphi^3$.** With $g\varphi^3$, $n=4$, two vertices and "Connected", there are exactly three diagrams, each with $S=1$: the three ways to exchange one particle. They return in the exercises. :preset[Try it]{theory=phi3 n=4 k=2 show=connected}
:::

### Symmetry factors

The symmetry factor $S$ of a diagram is the number of ways to permute its internal parts, its vertices and the lines attached to them, that leave the diagram unchanged, with the external points held fixed. Three rules of thumb cover most cases:

- a factor 2 for each line that starts and ends on the same vertex (the loop can be flipped);
- a factor $n!$ for $n$ equivalent lines joining the same two vertices;
- a factor for each permutation of equivalent vertices.

:::diagrams
::feynman[Loop on the line: $S = 2$]{nodes="x:-1.2,0 z:0,0 y:1.2,0" edges="x-z z-y z-z" height=80}

::feynman[The sunset: $S = 3! = 6$]{nodes="x:-1.7,0 u:-0.6,0 w:0.6,0 y:1.7,0" edges="x-u u-w u-w u-w w-y" height=80}

::feynman[The figure-eight: $S = 2\times2\times2 = 8$]{nodes="v:0,0" edges="v-v v-v" height=80}
:::

When unsure, count pairings directly, as for the sunset below, or check with the applet.

:::::exercise{#ch4-sunset title="The sunset's symmetry factor" kind="derivation"}
The sunset is a second-order contribution to $\langle\varphi(x)\varphi(y)\rangle$: $x$ is joined to one vertex, $y$ to the other, and the two vertices are joined by three lines. Count the pairings that produce it.

::::step{type="number" answer="8" tol="0"}
In how many ways can $\varphi(x)$ be paired with a vertex leg? (There are two vertices with four legs each.)
::::

::::step{type="number" answer="4" tol="0"}
$\varphi(y)$ must go to the *other* vertex. In how many ways?
::::

::::step{type="number" answer="6" tol="0"}
Each vertex now has three free legs, and each must be paired with a leg of the other vertex. In how many ways?
::explain[The first free leg of one vertex has 3 partners, the next 2, the last 1: $3! = 6$.]
::::

::::step{type="number" answer="6" tol="0" prefix="S ="}
That gives $8\times4\times6 = 192$ pairings. The prefactor at second order is $\frac{1}{2!}\big(\frac{1}{4!}\big)^2 = \frac{1}{1152}$. What is $S$, defined by $\frac{192}{1152} = \frac1S$?
::explain[$S = 6 = 3!$: the three lines between the vertices can be permuted. The sunset is $\frac{(-i\lambda)^2}{6}\int d^4z\,d^4w\,D_F(x-z)\,D_F(z-w)^3\,D_F(w-y)$.]
::::
:::::

## Vacuum bubbles and connected diagrams

### Bubbles cancel

The first diagram of the first-order calculation, the free line next to a figure-eight, has a piece that is connected to no external point. Such a piece is a :term[vacuum bubble]. Bubbles appear at every order, and they come in every combination: one figure-eight, two, a melon and a figure-eight, and so on.

The bubbles factor out. Any diagram is a "core" connected to the external points times some collection of bubbles. Summing over all collections, with the right $1/k!$ factors for repeated bubbles, gives an exponential:

$$
\text{numerator} = \Big(\sum\text{diagrams without bubbles}\Big)\times\exp\Big(\sum\text{connected bubbles}\Big).
$$

The denominator of the Gell-Mann–Low formula has no external points, so it is the sum of bubbles alone: the same exponential. It cancels:

$$
\langle\Omega|T\varphi(x_1)\cdots\varphi(x_n)|\Omega\rangle = \sum\text{diagrams with no vacuum bubbles}.
$$

The bubbles carry a factor $\int d^4z$ with nothing to fix $z$: the volume of spacetime. They are the shift of the vacuum energy, $E_0\times(\text{volume})\times(\text{time})$, the phase $e^{-2iE_0T}$ of the previous section. That phase multiplies everything and says nothing about particles.

### The baby integral again

The exponentiation can be checked exactly in zero dimensions, where everything is a bubble. If $Z$ is the sum of all vacuum diagrams, then $\log Z$ is the sum of the **connected** ones. At order $\lambda^2$ the two figure-eights side by side, with $\frac{1}{128}$, are not connected, and indeed

$$
\frac{1}{2}\Big(\frac{1}{8}\Big)^2 = \frac{1}{128} :
$$

they are exactly the second-order term of $\exp\big(-\frac{\lambda}{8}\big)$. So $\log Z = -\frac{\lambda}{8} + \big(\frac{1}{16}+\frac{1}{48}\big)\lambda^2 - \dots = -\frac{\lambda}{8} + \frac{\lambda^2}{12} - \dots$, with only the connected double eight and melon at order $\lambda^2$.

### Connected diagrams

The surviving diagrams can still fall into pieces, each attached to some of the external points. In the four-point function, for example, $x_1$ may be joined to $x_2$ and $x_3$ to $x_4$ with no line between the pairs: two particles that pass without meeting. The physics of scattering is in the :term[connected diagram]s, where every external point is linked to every other. The same exponential argument shows that the connected diagrams are generated by a logarithm. [Chapter 6](/chapter/path-integrals#bubbles-and-connected-diagrams) makes this precise.

:::key
Vacuum bubbles exponentiate and cancel against the denominator. Correlation functions are sums of diagrams without bubbles, and the scattering of particles is described by the connected ones. In the baby integral, $\log Z$ is the sum of connected vacuum diagrams.
:::

## Feynman rules in momentum space

### From positions to momenta

Position-space diagrams have an integral over every vertex position. It is simpler to work with momenta. Write every propagator in its Fourier form from [Chapter 3](/chapter/causality-propagators#time-ordering-and-the-feynman-propagator):

$$
D_F(u-w) = \int\frac{d^4p}{(2\pi)^4}\,\frac{i\,e^{-ip\cdot(u-w)}}{p^2-m^2+i\epsilon} .
$$

A vertex at $z$ now meets four plane waves, and $\int d^4z\,e^{-i(p_1+p_2+p_3+p_4)\cdot z} = (2\pi)^4\delta^4(p_1+p_2+p_3+p_4)$, with all momenta counted as flowing in. **Energy and momentum are conserved at every vertex.** The vertex position integrals are gone, and some momentum integrals are fixed by the delta functions.

The vertex itself carries a factor $-i\lambda$. Here is why the $4!$ was put into the coupling.

:::::exercise{#ch4-vertex title="The vertex factor" kind="derivation"}
Take the four-point function at first order, $\langle0|T\varphi_1\varphi_2\varphi_3\varphi_4\big(-\frac{i\lambda}{4!}\int d^4z\,\varphi(z)^4\big)|0\rangle$, and keep only the connected diagram, in which each external field is joined to the vertex.

::::step{type="number" answer="24" tol="0"}
In how many ways can the four external fields be paired with the four legs of the vertex?
::::

::::step{type="latex" prefix="\frac{-i\lambda}{4!}\times24 =" answer="-i\lambda"}
What factor multiplies $\int d^4z\,D_F(x_1-z)D_F(x_2-z)D_F(x_3-z)D_F(x_4-z)$?
::explain[The $4!$ ways of attaching four distinct lines cancel the $4!$ in the coupling, so the vertex is simply $-i\lambda$ with $S = 1$. That is the reason for the convention.]
::::
:::::

### The rules

For a connected diagram in $\varphi^4$ theory:

::feynman[Vertex: $-i\lambda$, with $p_1+p_2 = p_3+p_4$]{nodes="a:-1,0.75 b:-1,-0.75 v:0,0 c:1,0.75 d:1,-0.75" edges="a>v:p₁ b>v:p₂ v>c:p₃ v>d:p₄" labels="a:_ b:_ c:_ d:_" height=100}

1. **Propagator:** each internal line with momentum $p$ gives $\dfrac{i}{p^2-m^2+i\epsilon}$.
2. **Vertex:** each vertex gives $-i\lambda$ (or $-ig$ in $\varphi^3$), and momentum is conserved there.
3. **Loops:** integrate $\displaystyle\int\frac{d^4k}{(2\pi)^4}$ over each momentum not fixed by conservation.
4. **Symmetry:** divide by $S$.
5. **External lines:** each external point $x$ joined by a line of momentum $p$ gives a propagator and a factor $e^{-ip\cdot x}$. For scattering, these external propagators are removed, and the diagram is called **amputated** (:term[amputation], [Chapter 5](/chapter/scattering#the-formula)).

How many momentum integrals remain? A connected diagram with $I$ internal lines and $V$ vertices has $I$ momenta and $V$ delta functions. One combination of the deltas is overall momentum conservation, which fixes nothing inside. So the number of free integrals, the number of loops, is

$$
L = I - V + 1 .
$$

A diagram with $L = 0$ is at :term[tree level]: every internal momentum is fixed by the external ones. Each loop adds a factor of the coupling and an integral over all of $k$-space.

### Two examples

**Tree level in $\varphi^4$.** Two particles in, two out, at first order: one vertex, no internal lines. Remove the external lines and the amplitude is just the vertex,

$$
i\mathcal M = -i\lambda .
$$

It does not depend on the energies or angles. [Chapter 5](/chapter/scattering#scattering-in-φ⁴-theory) turns it into a cross section.

**One loop.** The loop on the line from the first-order calculation, in momentum space, is

$$
\frac{-i\lambda}{2}\int\frac{d^4k}{(2\pi)^4}\,\frac{i}{k^2-m^2+i\epsilon}
$$

times the two external propagators. The loop momentum $k$ is not fixed: the loop starts and ends at the same vertex. After the Wick rotation of [Chapter 3](/chapter/causality-propagators#wick-rotation-a-first-look) the integral is $\int\frac{d^4k_E}{(2\pi)^4}\frac{1}{k_E^2+m^2}$. At large $k_E$ it behaves like $\int k_E^3\,dk_E/k_E^2$, which grows like the square of the cutoff. It is infinite. This diagram shifts the mass of the particle, the effect seen in the six-site spectrum, where the lattice spacing made it finite. Making sense of such infinities is the subject of [Chapter 7](/chapter/renormalisation#mass-renormalisation).

:::key
In momentum space: a propagator $i/(p^2-m^2+i\epsilon)$ for each internal line, $-i\lambda$ for each vertex, momentum conservation at every vertex, an integral $\int d^4k/(2\pi)^4$ for each of the $L = I - V + 1$ loops, and a factor $1/S$. Tree diagrams are finite algebraic expressions; loop diagrams are integrals, and some of them diverge.
:::

## Check your understanding

:::::exercise{#ch4-six-fields title="Six fields"}
::::step{type="number" answer="15" tol="0"}
How many terms does Wick's theorem give for $\langle0|T\varphi_1\varphi_2\varphi_3\varphi_4\varphi_5\varphi_6|0\rangle$?
::explain[$5!! = 5\times3\times1 = 15$. In the baby problem, $\langle\varphi^6\rangle_0 = 15$; check with the applet, order 0 and $n = 6$.]
::::
:::::

:::::exercise{#ch4-symmetry-factors title="Three symmetry factors"}
::::step{type="number" answer="4" tol="0" prefix="S ="}
A second-order diagram of $\langle\varphi(x)\varphi(y)\rangle$ in $\varphi^4$: two loops on the line, one at each vertex.

::feynman{nodes="x:-1.8,0 u:-0.6,0 w:0.6,0 y:1.8,0" edges="x-u u-w w-y u-u w-w" height=80}

What is its symmetry factor?
::explain[Each loop can be flipped: $2\times2 = 4$. The two vertices cannot be swapped, because one is attached to $x$ and the other to $y$.]
::::

::::step{type="number" answer="48" tol="0" prefix="S ="}
The vacuum "melon": two vertices joined by four lines.

::feynman{nodes="a:0,0 b:1.2,0" edges="a-b a-b a-b a-b" height=80}

What is its symmetry factor?
::explain[$4! = 24$ permutations of the four equivalent lines, times 2 for swapping the two vertices: 48.]
::::

::::step{type="number" answer="2" tol="0" prefix="S ="}
In $\varphi^3$ theory, the one-loop correction to the propagator: two vertices joined by two lines.

::feynman{nodes="x:-1.7,0 u:-0.6,0 w:0.6,0 y:1.7,0" edges="x-u u-w u-w w-y" height=80}

What is its symmetry factor?
::explain[The two lines between the vertices can be swapped: $2! = 2$. Check in the applet: $g\varphi^3$, $n = 2$, order 2.]
::::
:::::

:::::exercise{#ch4-baby-orders title="The baby integral at second order"}
::::step{type="latex" prefix="Z(\lambda) = 1 - \frac{\lambda}{8} + c_2\lambda^2 + \dots,\quad c_2 =" answer="\frac{35}{384}"}
Use $c_2 = \frac{1}{2!}\big(\frac{1}{4!}\big)^2\langle\varphi^8\rangle_0$, with $\langle\varphi^8\rangle_0 = 7!!$.
::::

::::step{type="latex" prefix="\log Z(\lambda) = -\frac{\lambda}{8} + d_2\lambda^2 + \dots,\quad d_2 =" answer="\frac{1}{12}"}
Expand $\log(1+u) = u - \frac{u^2}{2}+\dots$ with $u = -\frac{\lambda}{8} + c_2\lambda^2$. What is the coefficient of $\lambda^2$?
::explain[$\frac{35}{384} - \frac12\cdot\frac{1}{64} = \frac{32}{384} = \frac{1}{12} = \frac{1}{16}+\frac{1}{48}$: the double eight and the melon. The disconnected pair of figure-eights has dropped out, as it must: $\log Z$ is the sum of connected diagrams.]
::::
:::::

::::::exercise{#ch4-phi3-tree title="Exchange in φ³ theory"}
Two particles scatter in $\varphi^3$ theory at order $g^2$: momenta $p_1, p_2$ in, $p_3, p_4$ out.

:::::step{type="choice"}
How many connected tree diagrams are there?

- [x] Three: the exchanged particle carries $p_1+p_2$, $p_1-p_3$ or $p_1-p_4$
- [ ] One
- [ ] Two: one for each incoming particle
::::explain
:::diagrams
::feynman[$s$ channel]{nodes="a:-1.4,0.8 b:-1.4,-0.8 u:-0.5,0 w:0.5,0 c:1.4,0.8 d:1.4,-0.8" edges="a>u:p₁ b>u:p₂ u>w w>c:p₃ w>d:p₄" labels="a:_ b:_ c:_ d:_" height=90}

::feynman[$t$ channel]{nodes="a:-1,0.9 u:0,0.5 c:1,0.9 b:-1,-0.9 w:0,-0.5 d:1,-0.9" edges="a>u:p₁ u>c:p₃ u-w b>w:p₂ w>d:p₄" labels="a:_ b:_ c:_ d:_" height=90}

::feynman[$u$ channel]{nodes="a:-1,0.9 u:0,0.5 c:1,0.9 b:-1,-0.9 w:0,-0.5 d:1,-0.9" edges="a>u:p₁ u>d:p₄ u-w b>w:p₂ w>c:p₃" labels="a:_ b:_ c:_ d:_" height=90}
:::
The exchanged momenta squared, $s = (p_1+p_2)^2$, $t = (p_1-p_3)^2$, $u = (p_1-p_4)^2$, are the Mandelstam variables of [Chapter 5](/chapter/scattering#three-invariants).
::::
:::::

:::::step{type="latex" prefix="(-ig)^2\,\frac{i}{s-m^2} =" answer="-\frac{ig^2}{s-m^2}"}
Write the $s$-channel diagram (two vertices, one propagator with $p^2 = s$, external lines removed). Simplify.
::::explain
Adding the three channels,
$$
i\mathcal M = -ig^2\Big(\frac{1}{s-m^2} + \frac{1}{t-m^2} + \frac{1}{u-m^2}\Big).
$$
In the $s$ channel the exchanged particle can be on shell: $s = m^2$ is a pole of $\mathcal M$, a resonance. In the $t$ and $u$ channels it is always off shell for physical momenta.
::::
:::::
::::::

:::::exercise{#ch4-loops title="Counting loops"}
::::step{type="number" answer="2" tol="0" prefix="L ="}
A connected diagram has $V = 4$ vertices and $I = 5$ internal lines. How many loops does it have?
::explain[$L = I - V + 1 = 2$: two momenta are left unfixed by conservation, so the diagram is a two-loop integral.]
::::

::::step{type="choice"}
Which diagrams contribute to $\langle\Omega|T\varphi(x_1)\varphi(x_2)|\Omega\rangle$?

- [x] Diagrams with two external points and no vacuum bubbles
- [ ] All diagrams with two external points, bubbles included
- [ ] Only tree diagrams
::explain[Bubbles cancel against the denominator of the Gell-Mann–Low formula. Loop diagrams contribute; they are the higher-order corrections.]
::::
:::::

## Summary

| Object | Meaning | Formula |
|---|---|---|
| $\varphi_I(x)$ | interaction-picture field | free field, evolved with $H_0$ |
| $U(t,t_0)$ | Dyson series | $T\exp\big(-i\int H_I\,dt\big)$ |
| $\langle\Omega\vert T\varphi\cdots\varphi\vert\Omega\rangle$ | correlation function | Gell-Mann–Low: free fields over $\langle0\vert T e^{-i\int H_I}\vert0\rangle$ |
| Contraction | a pair in Wick's theorem | $D_F(x-y)$ |
| Line | propagator | $\dfrac{i}{p^2-m^2+i\epsilon}$ |
| Vertex | interaction | $-i\lambda$ ($\varphi^4$), $-ig$ ($\varphi^3$); momentum conserved |
| Loop | unfixed momentum | $\int\frac{d^4k}{(2\pi)^4}$; $L = I - V + 1$ |
| Symmetry factor | leftover permutations | divide by $S$ |

Three ideas to carry forward:

1. Perturbation theory turns an interacting theory into free averages. The interaction picture puts the free evolution into the fields and the interaction into a time-ordered exponential. The Gell-Mann–Low formula then writes every correlation function with free fields and the free vacuum.
2. Wick's theorem reduces each free average to a sum over pairings, with a Feynman propagator for each pair. Drawn as pictures, the pairings are Feynman diagrams, and each diagram comes with $1/S$. Vacuum bubbles cancel, and the connected diagrams carry the physics.
3. The expansion is asymptotic, as the baby integral shows: superb at weak coupling, and never convergent. Loop diagrams contain integrals over all momenta, and some of them are infinite.

**Next ([Chapter 5](/chapter/scattering)):** correlation functions are not yet what an experiment measures. Chapter 5 defines the S-matrix, connects it to amputated, connected correlation functions through the LSZ formula, and turns the tree-level amplitude $i\mathcal M = -i\lambda$ into a cross section.
