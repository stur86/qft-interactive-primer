---
number: 5
slug: scattering
title: "Scattering: from amplitudes to cross sections"
short: Scattering
part: II. Interactions
summary: S-matrix, LSZ reduction, Mandelstam variables, phase space, decay rates and cross sections.
---

[Chapter 4](/chapter/feynman-diagrams) ended with correlation functions and the Feynman rules that compute them. An experiment does not measure a correlation function. It counts events: how many particles decay per second, how many collisions per second send particles into a detector at a given angle. This chapter connects the two:

- what an experiment measures: **decay rates** and **cross sections**;
- the **S-matrix**, the amplitude for an initial state to become a final state, and the **scattering amplitude** $\mathcal M$ inside it;
- the **LSZ formula**, which reads $\mathcal M$ off the correlation functions of Chapter 4;
- the **Mandelstam variables** $s$, $t$, $u$, the natural language of two-to-two scattering;
- **phase space**: how to sum over final states, with Monte Carlo integration for three or more particles;
- the first complete calculations: a **decay rate**, and the **tree-level cross section** of $\varphi^4$ theory.

## What an experiment measures

### Counting events

Two kinds of experiment cover most of particle physics.

**Decays.** Prepare many unstable particles and count how many survive. The number falls exponentially, $N(t) = N(0)\,e^{-\Gamma t}$. The :term[decay rate] $\Gamma$ is the probability per unit time that one particle decays. The lifetime is $\tau = 1/\Gamma$. In natural units $\Gamma$ is an energy: $1\ \text{GeV}$ corresponds to a lifetime of $6.6\times10^{-25}$ s (see *Constants*).

**Collisions.** Send a beam of particles at a target, or two beams at each other, and count the collisions of a given kind per second. The count is proportional to how many particles cross each unit area per second, the *flux*. The constant of proportionality is the :term[cross section] $\sigma$:

$$
\text{events per second} = \sigma \times \text{flux} \times \text{number of targets}.
$$

$\sigma$ has the dimensions of an area. Picture each target as a small disc of area $\sigma$: a beam particle that hits the disc scatters, one that misses passes by. The disc is not a real object; it is the scattering probability expressed as an area. Cross sections are quoted in barns, $1\ \text{b} = 10^{-28}\ \text{m}^2$, and $1\ \text{GeV}^{-2} = 0.389\ \text{mb}$.

A detector also sees *where* the particles go. The number scattered into a small solid angle $d\Omega$ defines the differential cross section $d\sigma/d\Omega$.

:::key
Both measured quantities are probabilities per unit time, normalised: $\Gamma$ per particle, $\sigma$ per unit flux. Theory must therefore supply the probability that a given initial state ends up as a given final state.
:::

### Particles far apart

A scattering experiment has a simple shape in time. Long before the collision, the incoming particles are far apart, in wave packets that do not overlap. Long after it, the outgoing particles are far apart again. In both limits the particles do not interact, so they behave as free particles.

This is what makes scattering computable. The initial and final states can be labelled with free-particle momenta, $|p_1p_2\rangle$ and $|p_3p_4\cdots\rangle$, as in [Chapter 2](/chapter/canonical-quantisation#relativistically-normalised-states). All the complicated physics happens in between, and the theory has to supply only one thing: the amplitude that connects the two.

## The S-matrix

### In and out

Write $|k_1k_2\,\text{in}\rangle$ for the state that looks like two free particles with momenta $k_1, k_2$ in the far past, and $|p_1\cdots p_n\,\text{out}\rangle$ for the state that looks like $n$ free particles in the far future. These are the :term[in and out states]. The probability amplitude for the process is their overlap,

$$
\langle p_1\cdots p_n\,\text{out}\,|\,k_1k_2\,\text{in}\rangle \equiv \langle p_1\cdots p_n|\,S\,|k_1k_2\rangle .
$$

The right-hand side defines the :term[S-matrix] $S$, an operator on free-particle states. Roughly, $S$ is the time evolution from $t=-\infty$ to $t=+\infty$, in the interaction picture of [Chapter 4](/chapter/feynman-diagrams#the-dyson-series):

$$
S = U_I(+\infty, -\infty) = T\exp\Big(-i\int_{-\infty}^{\infty}dt\,H_I(t)\Big).
$$

$S$ is unitary, $S^\dagger S = 1$: the probabilities of all possible final states add up to 1.

### Taking out the trivial part

Most of the time, nothing happens: two particles in a beam miss each other. Split that part off,

$$
S = 1 + iT .
$$

The operator $T$ contains the interactions. Its matrix elements always contain a delta function, because the theory is the same at every point of space and time, and so total energy and momentum are conserved. Pull that factor out too:

$$
\langle p_1\cdots p_n|\,iT\,|k_1k_2\rangle = (2\pi)^4\,\delta^4\Big(k_1+k_2-\sum_f p_f\Big)\;i\mathcal M(k_1,k_2\to p_1,\ldots,p_n).
$$

$\mathcal M$ is the :term[scattering amplitude]. It is a Lorentz-invariant function of the momenta, and everything the dynamics has to say about the process is in it. The rest of this chapter does two things: computes $\mathcal M$ from Feynman diagrams, and turns $|\mathcal M|^2$ into rates.

:::key
$S = 1 + iT$, and $\langle f|iT|i\rangle = (2\pi)^4\delta^4(P_i - P_f)\,i\mathcal M$. The "1" is the part where nothing happens, the delta function is momentum conservation, and $\mathcal M$ carries the physics.
:::

## The LSZ formula

### The field makes one particle

How do correlation functions, built from fields, give amplitudes between particle states? The link is the overlap of [Chapter 2](/chapter/canonical-quantisation#relativistically-normalised-states):

$$
\langle0|\varphi(x)|p\rangle = e^{-ip\cdot x}.
$$

:::::exercise{#ch5-one-particle title="The field and one particle" kind="derivation"}
Use the mode expansion $\varphi(x) = \int\frac{d^3q}{(2\pi)^3}\frac{1}{\sqrt{2E_{\mathbf q}}}\big(a_{\mathbf q}e^{-iq\cdot x} + a^\dagger_{\mathbf q}e^{iq\cdot x}\big)$ and $|p\rangle = \sqrt{2E_{\mathbf p}}\,a^\dagger_{\mathbf p}|0\rangle$.

::::step{type="choice"}
Which part of $\varphi(x)$ contributes to $\langle0|\varphi(x)|p\rangle$?

- [x] The $a_{\mathbf q}$ term: it removes the particle and leaves the vacuum
- [ ] The $a^\dagger_{\mathbf q}$ term: it adds a particle
- [ ] Both terms equally
::explain[$\langle0|a^\dagger_{\mathbf q} = 0$, so the $a^\dagger$ term gives nothing. The $a$ term gives $\langle0|a_{\mathbf q}a^\dagger_{\mathbf p}|0\rangle = (2\pi)^3\delta^3(\mathbf q-\mathbf p)$.]
::::

::::step{type="latex" prefix="\langle0|\varphi(x)|p\rangle =" answer="e^{-ip\cdot x}"}
Do the $\mathbf q$ integral with the delta function. The factors $1/\sqrt{2E_{\mathbf q}}$ and $\sqrt{2E_{\mathbf p}}$ meet at $\mathbf q = \mathbf p$.
::explain[The $\sqrt{2E}$ factors cancel, and what is left is a plane wave with unit amplitude. The field, acting on the vacuum, makes exactly one particle, spread over all of space.]
::::
:::::

In an interacting theory two things change. The vacuum is the interacting vacuum $|\Omega\rangle$, and $\varphi$ acting on it makes the one-particle state only *partly*: it also makes states of three or more particles. So

$$
\langle\Omega|\varphi(x)|p\rangle = \sqrt Z\;e^{-ip\cdot x}, \qquad 0 < Z \le 1 .
$$

$Z$ is the :term[field-strength renormalisation]. You have seen it: it is the spectral weight of the one-particle level in the six-site spectrum of [Chapter 2](/chapter/canonical-quantisation#seeing-particles-in-a-spectrum), $Z\approx0.996$ even at strong coupling. At tree level, $Z = 1$.

### Poles mark particles

A particle that travels freely for a long time leaves a mark in Fourier space: a pole. Here is the simplest version. A wave $e^{-iE_{\mathbf p}t}$ that exists from $t = 0$ onwards, Fourier transformed in time, gives

:::::exercise{#ch5-pole title="Why a long journey makes a pole" kind="derivation"}
::::step{type="latex" prefix="\int_0^\infty dt\;e^{i(E-E_{\mathbf p}+i\epsilon)t} =" answer="\frac{i}{E-E_{\mathbf p}+i\epsilon}"}
The small $\epsilon > 0$ makes the integral converge at large $t$. Do the integral.
::explain[The antiderivative is $e^{i(E-E_{\mathbf p}+i\epsilon)t}/\big(i(E-E_{\mathbf p}+i\epsilon)\big)$; it vanishes at $t=\infty$, and at $t=0$ it gives $-1/(i(\ldots)) = i/(\ldots)$.]
::::

::::step{type="choice"}
Where does the result become large, and why?

- [x] At $E = E_{\mathbf p}$: there the wave stays in phase with $e^{iEt}$ for the whole, infinitely long, time
- [ ] At $E = 0$: the particle is at rest
- [ ] Nowhere: $\epsilon$ keeps it finite for every $E$
::explain[As $\epsilon\to0$ the result blows up at $E = E_{\mathbf p}$, the energy of a real particle. Only an infinitely long journey gives a true pole. A particle that exists only briefly, inside a collision, gives a finite bump.]
::::
:::::

The same happens in four dimensions. The Fourier transform of the two-point function has a pole at $p^2 = m^2$,

$$
\int d^4x\,e^{ip\cdot x}\langle\Omega|T\varphi(x)\varphi(0)|\Omega\rangle = \frac{iZ}{p^2-m^2+i\epsilon} + (\text{terms with no pole at } p^2 = m^2).
$$

For a free field this is the Feynman propagator of [Chapter 3](/chapter/causality-propagators#time-ordering-and-the-feynman-propagator), with $Z = 1$ and nothing else. In an interacting theory the pole is still there. Its position defines the physical mass $m$, and its residue is $Z$.

### The formula

Now take a correlation function with one field for each particle in the process, and Fourier transform every field. Each external particle that comes in from far away, or leaves to far away, gives one pole. The **LSZ formula** (for Lehmann, Symanzik and Zimmermann) says that the coefficient of the product of all these poles is the S-matrix element. With $k_j$ incoming and $p_i$ outgoing,

$$
\prod_i\int d^4x_i\,e^{ip_i\cdot x_i}\prod_j\int d^4y_j\,e^{-ik_j\cdot y_j}\;\langle\Omega|T\varphi(x_1)\cdots\varphi(y_1)\cdots|\Omega\rangle
\;\sim\;
\prod_i\frac{i\sqrt Z}{p_i^2-m^2}\prod_j\frac{i\sqrt Z}{k_j^2-m^2}\;\langle p_1\cdots|S|k_1\cdots\rangle ,
$$

where "$\sim$" means: as every $p_i^2$ and $k_j^2$ approaches $m^2$. This is :term[LSZ reduction]. The full proof follows the wave packets carefully, but the idea is the one above. A pole needs a long journey, and only particles that really arrive from, and leave to, far away make long journeys. Parts of the correlation function in which some particle never travels far have fewer poles, and they drop out.

In terms of diagrams, the formula says:

1. **Only connected diagrams.** In a disconnected diagram some particles do not take part. Those diagrams belong to the "1" in $S = 1 + iT$, or to a simpler process, not to $\mathcal M$.
2. **Amputate.** The product of poles on the right is the external propagators. Dividing by it removes the external lines. What is left is the :term[amputation] of [Chapter 4](/chapter/feynman-diagrams#the-rules).
3. **Put the external momenta on shell**, $p^2 = m^2$, and multiply by $\sqrt Z$ for each external particle. At tree level $Z = 1$.

Loops on an external line are not amputated diagrams of the process: they are part of the full external propagator, and go into $Z$ and the physical mass ([Chapter 7](/chapter/renormalisation#mass-renormalisation)).

:::key
$i\mathcal M\,(2\pi)^4\delta^4(P_i - P_f)$ is the sum of all **connected, amputated** diagrams, with on-shell external momenta (and a $\sqrt Z$ per external line, 1 at tree level). Everything else in Chapter 4's Feynman rules stays as it was.
:::

### Two amplitudes

The momentum-space rules of Chapter 4 now give $\mathcal M$ directly. External lines contribute a factor 1.

**$\varphi^4$ at tree level.** One vertex, four external lines:

::feynman[$i\mathcal M = -i\lambda$]{nodes="a:-1,0.75 b:-1,-0.75 v:0,0 c:1,0.75 d:1,-0.75" edges="a>v:k₁ b>v:k₂ v>c:p₁ v>d:p₂" labels="a:_ b:_ c:_ d:_" height=100}

$$
i\mathcal M = -i\lambda, \qquad \mathcal M = -\lambda .
$$

**$\varphi^3$ at tree level.** Three diagrams, one for each way to route the exchanged particle (the exercise at the end of [Chapter 4](/chapter/feynman-diagrams#check-your-understanding)):

$$
i\mathcal M = -ig^2\Big(\frac{1}{s-m^2} + \frac{1}{t-m^2} + \frac{1}{u-m^2}\Big),
$$

with $s$, $t$, $u$ the squared momenta carried by the exchanged particle. They are the subject of the next section.

## Mandelstam variables

### Three invariants

Label two-to-two scattering as $p_1 + p_2 \to p_3 + p_4$. Three Lorentz-invariant combinations of the momenta appear everywhere:

$$
s = (p_1+p_2)^2, \qquad t = (p_1-p_3)^2, \qquad u = (p_1-p_4)^2 .
$$

These are the :term[Mandelstam variables]. In the :term[centre-of-mass frame] the total momentum is zero, so $s = (E_1+E_2)^2$ is the square of the total energy, $E_{\rm cm} = \sqrt s$. The variable $t$ is minus the squared momentum transferred from particle 1 to particle 3. The variable $u$ is the same with 3 and 4 swapped.

They are not independent.

:::::exercise{#ch5-stu title="s + t + u" kind="derivation"}
Let the masses be $m_1,\ldots,m_4$, so $p_i^2 = m_i^2$, and use momentum conservation $p_1 + p_2 = p_3 + p_4$.

::::step{type="latex" prefix="t = (p_1-p_3)^2 = m_1^2 + m_3^2 -" answer="2p_1\cdot p_3"}
Expand $t$.
::explain[Likewise $s = m_1^2 + m_2^2 + 2p_1\cdot p_2$ and $u = m_1^2 + m_4^2 - 2p_1\cdot p_4$.]
::::

::::step{type="choice"}
Adding them, $s + t + u = 3m_1^2 + m_2^2 + m_3^2 + m_4^2 + 2p_1\cdot(p_2 - p_3 - p_4)$. What is $p_2 - p_3 - p_4$?

- [x] $-p_1$
- [ ] $0$
- [ ] $p_1 + p_2$
::explain[From $p_1 + p_2 = p_3 + p_4$: $p_2 - p_3 - p_4 = -p_1$, so the last term is $-2p_1^2 = -2m_1^2$.]
::::

::::step{type="latex" prefix="s + t + u =" answer="m_1^2+m_2^2+m_3^2+m_4^2"}
Finish.
::explain[The sum is fixed by the masses alone. A two-to-two process at fixed masses has only two independent variables, the energy and the angle, and $s$ and $t$ are a Lorentz-invariant way to write them.]
::::
:::::

### The physical region

For four particles of the same mass $m$, in the centre-of-mass frame, every particle has the same $|\mathbf p|$, with $|\mathbf p|^2 = s/4 - m^2$. If $\theta$ is the angle between $\mathbf p_1$ and $\mathbf p_3$,

$$
t = -2|\mathbf p|^2(1-\cos\theta), \qquad u = -2|\mathbf p|^2(1+\cos\theta).
$$

So a real collision has $s \ge 4m^2$ (enough energy to make the particles) and $t, u \le 0$. Forward scattering, $\theta = 0$, is $t = 0$; backward scattering is $u = 0$. In the $(s,t)$ plane the physical region is a wedge.

Now look at the $\varphi^3$ amplitude. It has poles at $s = m^2$, $t = m^2$ and $u = m^2$, where the exchanged particle would be on shell. None of them is in the physical region, so $\mathcal M$ stays finite. If the exchanged particle were heavier than $2m$, the $s$-channel pole would lie inside the physical region. The cross section would then show a sharp peak, a :term[resonance], at $\sqrt s$ equal to the exchanged mass: the two particles merge into one, which later decays.

:::applet{#mandelstam title="Mandelstam variables and the physical region"}
- **Energy and angle.** The top view shows the collision in the centre-of-mass frame. Move $\theta$: the point $(s,t)$ moves along a vertical segment of the wedge, from $t = 0$ (forward) to $u = 0$ (backward). :preset[Try it]{rs=5 theta=0}
- **Threshold.** At $\sqrt s = 2m$ the particles are at rest, $|\mathbf p| = 0$, and $t = u = 0$ whatever the angle: the segment shrinks to the corner of the wedge. :preset[Try it]{rs=2 theta=90}
- **A fixed sum.** Whatever you do, the readout $s+t+u$ stays at $4m^2$.
- **$\varphi^4$ is flat.** Its amplitude is the constant $-\lambda$, so $|\mathcal M|^2$ does not depend on the angle. :preset[Try it]{theory=phi4 rs=4}
- **$\varphi^3$ peaks forward and backward.** At high energy the $t$-channel term dominates near $\theta = 0$, where $t\to0$ is as close as the exchanged particle gets to being on shell, and the $u$-channel term dominates near $\theta = 180°$. :preset[Try it]{theory=phi3 rs=8 theta=10}
- **The poles are outside.** The dashed lines $s = m^2$, $t = m^2$ and $u = m^2$ never meet the shaded region. That is why the tree-level $\varphi^3$ amplitude is finite everywhere.
:::

## Phase space

### From amplitude to probability

The probability for $|i\rangle$ to become $|f\rangle$ is $|\langle f|S|i\rangle|^2$, divided by the norms $\langle f|f\rangle\langle i|i\rangle$. Two infinities appear: the square of a delta function, and the norm $\langle p|p\rangle = 2E(2\pi)^3\delta^3(0)$. Both come from idealising: plane waves fill all of space and last forever.

The honest fix uses wave packets. A shortcut gives the same answer: put the experiment in a box of volume $V$ and let it run for a time $T$. Then

$$
(2\pi)^4\delta^4(0) = VT, \qquad \langle p|p\rangle = 2E\,V,
$$

and the number of one-particle states with momentum in $d^3p$ is $V\,d^3p/(2\pi)^3$.

:::::exercise{#ch5-decay-rate title="The decay-rate formula" kind="derivation"}
One particle of mass $M$, at rest, decays into $n$ particles. The squared amplitude is $|\langle f|iT|i\rangle|^2 = (2\pi)^4\delta^4(P-\sum p_f)\;VT\;|\mathcal M|^2$: one delta function stays, the other becomes $VT$.

::::step{type="choice"}
Divide by the norm $2E_fV$ of each final particle, and multiply by the number of its states, $V\,d^3p_f/(2\pi)^3$. What happens to the volumes $V$ of the final particles?

- [x] They cancel: each final particle brings one $V$ up and one down
- [ ] They multiply: the probability grows like $V^n$
- [ ] They give $1/V$ per particle
::explain[Each final particle contributes $\frac{d^3p_f}{(2\pi)^3\,2E_f}$, the invariant measure of [Chapter 2](/chapter/canonical-quantisation#the-invariant-measure), with no $V$ left.]
::::

::::step{type="latex" prefix="\frac{VT}{\langle i|i\rangle} = \frac{VT}{2MV} =" answer="\frac{T}{2M}"}
Now divide by the norm of the initial state. What is left of $VT$?
::explain[The probability is $\frac{T}{2M}\int|\mathcal M|^2\,d\Pi_n$. It grows in proportion to $T$, as a decay probability should for short times, and the rate is the coefficient of $T$.]
::::
:::::

Dividing by $T$ gives the decay rate,

$$
\Gamma = \frac{1}{2M}\int d\Pi_n\,|\mathcal M|^2, \qquad
d\Pi_n = \prod_f\frac{d^3p_f}{(2\pi)^3\,2E_f}\;(2\pi)^4\delta^4\Big(P - \sum_f p_f\Big).
$$

$d\Pi_n$ is the (Lorentz-invariant) :term[phase space]: the measure for summing over final states that conserve energy and momentum. For a moving particle, $2M$ becomes $2E$, so $\Gamma$ falls by $M/E$: time dilation.

Two initial particles $A$ and $B$ work the same way, with $\langle i|i\rangle = (2E_AV)(2E_BV)$. The number of collisions per unit time in the box is $\sigma$ times the flux $|\mathbf v_A-\mathbf v_B|/V$, which gives

$$
\sigma = \frac{1}{2E_A\,2E_B\,|\mathbf v_A-\mathbf v_B|}\int d\Pi_n\,|\mathcal M|^2 .
$$

One more rule. If the final state contains $k$ identical particles, the integral over their momenta counts each state $k!$ times, so divide by $k!$.

:::key
Rates are $|\mathcal M|^2$ integrated over phase space, divided by $2M$ for a decay, or by $2E_A\,2E_B\,|\mathbf v_A-\mathbf v_B|$ for a collision. The amplitude carries the dynamics; phase space only counts the final states.
:::

### Two bodies

For two particles in the final state, the delta functions leave only the direction free.

:::::exercise{#ch5-two-body title="Two-body phase space" kind="derivation"}
Work in the centre-of-mass frame, $P = (\sqrt s, \mathbf 0)$, with final masses $m_1, m_2$ and $E_i = \sqrt{p^2+m_i^2}$, $p = |\mathbf p_1|$.

::::step{type="choice"}
What does the $\delta^3$ in $d\Pi_2$ do?

- [x] It fixes $\mathbf p_2 = -\mathbf p_1$ and removes the $d^3p_2$ integral
- [ ] It fixes the angle between $\mathbf p_1$ and $\mathbf p_2$
- [ ] It sets $E_1 = E_2$
::explain[What is left is $\int\frac{p^2\,dp\,d\Omega}{16\pi^2E_1E_2}\,\delta(\sqrt s - E_1 - E_2)$: the $(2\pi)^4$ of the delta function against $(2\pi)^6$ and $2E_1\,2E_2$.]
::::

::::step{type="latex" prefix="\frac{d(E_1+E_2)}{dp} =" answer="\frac{p}{E_1}+\frac{p}{E_2}"}
The remaining delta function is in the variable $p$. To use it, you need the derivative of its argument.
::explain[This is $p(E_1+E_2)/E_1E_2 = p\sqrt s/E_1E_2$ where the delta function fires. Integrating $\delta(f(p))$ gives $1/|f'(p)|$.]
::::

::::step{type="latex" prefix="\int d\Pi_2 = \int\frac{d\Omega}{4\pi}\times" answer="\frac{p}{4\pi\sqrt{s}}"}
Combine $\frac{p^2}{16\pi^2E_1E_2}\cdot\frac{E_1E_2}{p\sqrt s}$, and write $d\Omega = 4\pi\cdot\frac{d\Omega}{4\pi}$.
::explain[For massless particles $p = \sqrt s/2$, so $\int d\Pi_2 = 1/8\pi$. Near threshold $p\to0$ and the phase space closes: there is no room for the products to move.]
::::
:::::

$$
\int d\Pi_2 = \frac{|\mathbf p|}{4\pi\sqrt s}\int\frac{d\Omega}{4\pi} .
$$

Every direction has the same weight. All the angular dependence of a two-body rate comes from $|\mathcal M|^2$.

### Three bodies and the Dalitz plot

With three particles in the final state, $9 - 4 = 5$ variables are left. For a decay at rest, three of them are angles that fix the orientation of the event as a whole. If $|\mathcal M|^2$ does not depend on them, they integrate to a constant. The two that remain can be taken as :term[invariant mass] squares of pairs, $m_{12}^2 = (p_1+p_2)^2$ and $m_{23}^2 = (p_2+p_3)^2$, and in these variables the phase space is flat:

$$
d\Pi_3 = \frac{1}{128\pi^3M^2}\,dm_{12}^2\,dm_{23}^2 .
$$

A scatter plot of events in these variables is a :term[Dalitz plot]. Its outline is fixed by kinematics. If $|\mathcal M|^2$ is constant, the events fill it uniformly; any structure inside it is dynamics. A resonance in the 1–2 channel, for example, shows up as a band at $m_{12} = M_R$.

Beyond two bodies, phase-space integrals over awkward regions are done by :term[Monte Carlo integration]: draw random points, keep those inside the region, and average $|\mathcal M|^2$ over them. The statistical error falls like $1/\sqrt N$ for $N$ points, whatever the number of dimensions, which is why every event generator in particle physics works this way.

:::aside{title="In code"}
`x, y = rng.uniform(lo, hi, (2, N)); f = inside(x, y) * M2(x)` then `area = (hi - lo)**2 * f.mean()` with error `(hi - lo)**2 * f.std() / np.sqrt(N)`.
:::

:::applet{#phase-space-mc title="Three-body phase space by Monte Carlo"}
- **The error falls like $1/\sqrt N$.** The shaded band is $\pm1\sigma$. A hundred times more samples make it ten times narrower; the readout "$\sqrt N\times$" stays roughly constant. :preset[Try it]{N=100 me=flat m=0.1}
- **A flat Dalitz plot.** With constant $|\mathcal M|^2$, the kept points fill the region uniformly, and the $m_{12}$ histogram follows the length of the region at each $m_{12}$. :preset[Try it]{N=20000 me=flat m=0.1}
- **Massless products.** The region becomes the triangle $m_{12}^2 + m_{23}^2 \le M^2$, with area $M^4/2$, and $\int d\Pi_3 = M^2/256\pi^3$. :preset[Try it]{N=100000 me=flat m=0}
- **Heavy products.** As $m$ grows, the region shrinks. At $m = M/3$ it closes: all the energy goes into the masses and the products are at rest. :preset[Try it]{N=20000 me=flat m=0.3}
- **A resonance.** With a resonance in the 1–2 channel, the events crowd into a band at $m_{12} = M_R$ and the histogram has a peak. Move the resonance mass and watch the band move. :preset[Try it]{N=50000 me=res mr=0.6 m=0.1}
- **Wasted samples.** With the resonance, most uniform samples land where $|\mathcal M|^2$ is tiny, so at the same $N$ the relative error is larger than for the flat case. Real generators sample more densely near the peak (importance sampling). :preset[Try it]{N=1000 me=res mr=0.5 m=0.1}
:::

## Decay rates

### A first decay

Take two scalar fields: $\varphi$ with mass $M$, and $\chi$ with mass $m$, coupled by

$$
\Lag \supset -\frac{\mu}{2}\,\varphi\,\chi^2 .
$$

The coupling $\mu$ has the dimension of a mass. If $M > 2m$, a $\varphi$ particle can decay into two $\chi$ particles.

:::::exercise{#ch5-decay title="The rate of φ → χχ" kind="derivation"}
::::step{type="latex" prefix="i\mathcal M =" answer="-i\mu"}
The vertex comes from $-i\int d^4x\,\frac{\mu}{2}\varphi\chi^2$. The two outgoing $\chi$ particles can be matched to the two $\chi$ fields in two ways. What is $i\mathcal M$ at tree level?
::explain[The 2 ways cancel the $\frac12$, as the $4!$ did for $\varphi^4$. So $\mathcal M = -\mu$, a constant.]
::::

::::step{type="latex" prefix="|\mathbf p| =" answer="\sqrt{\frac{M^2}{4}-m^2}"}
In the rest frame of $\varphi$, each $\chi$ has energy $M/2$. What is its momentum?
::::

::::step{type="choice"}
The two $\chi$ particles are identical. What does that change?

- [x] A factor $\frac12$: integrating over both momenta counts each final state twice
- [ ] Nothing: phase space treats all particles alike
- [ ] A factor 2: there are two ways to label them
::::

::::step{type="latex" prefix="\Gamma = \frac12\cdot\frac{1}{2M}\cdot\mu^2\cdot\frac{|\mathbf p|}{4\pi M} =" answer="\frac{\mu^2}{32\pi M}\sqrt{1-\frac{4m^2}{M^2}}"}
Put it together, with $\int d\Pi_2 = |\mathbf p|/4\pi\sqrt s$ and $\sqrt s = M$.
::explain[The rate vanishes at threshold, $M = 2m$, where the products have no room to move, and tends to $\mu^2/32\pi M$ for light products. Its dimension is $[\mu]^2/[M] = 1$: an energy, as a rate must be.]
::::
:::::

$$
\Gamma(\varphi\to\chi\chi) = \frac{\mu^2}{32\pi M}\sqrt{1-\frac{4m^2}{M^2}} .
$$

### Width and resonances

An unstable particle has no sharp energy: by the uncertainty principle, a lifetime $\tau = 1/\Gamma$ smears its energy by about $\Gamma$. For this reason $\Gamma$ is also called the *width*. When such a particle is exchanged in the $s$ channel, its propagator near the pole becomes

$$
\frac{i}{s - M^2 + iM\Gamma} ,
$$

and $|\mathcal M|^2$ has a peak of width $\Gamma$ in $\sqrt s$, the Breit–Wigner shape of the resonance in the Monte Carlo applet. Deriving the $iM\Gamma$ needs loop diagrams, summed to all orders: [Chapter 7](/chapter/renormalisation#mass-renormalisation) does it. Measuring the width of a peak is how the lifetimes of very short-lived particles, such as the $Z$ boson ($\tau\approx3\times10^{-25}$ s), are found.

## Cross sections

### The flux factor

For $2\to2$ scattering in the centre-of-mass frame, the flux factor simplifies.

:::::exercise{#ch5-flux title="Differential cross section in the CM frame" kind="derivation"}
In the CM frame both incoming particles have momentum $p_i$, so $|\mathbf v_A - \mathbf v_B| = p_i/E_A + p_i/E_B$.

::::step{type="latex" prefix="E_AE_B|\mathbf v_A-\mathbf v_B| = E_AE_B\Big(\frac{p_i}{E_A}+\frac{p_i}{E_B}\Big) =" answer="p_i(E_A+E_B)||p_i\sqrt{s}"}
Simplify.
::explain[$E_A + E_B = \sqrt s$, so the flux factor $2E_A\,2E_B\,|\mathbf v_A-\mathbf v_B|$ is $4p_i\sqrt s$.]
::::

::::step{type="latex" prefix="\frac{d\sigma}{d\Omega} = \frac{1}{4p_i\sqrt s}\cdot\frac{p_f}{4\pi\sqrt s}\cdot\frac{1}{4\pi}\,|\mathcal M|^2 = |\mathcal M|^2\times" answer="\frac{p_f}{64\pi^2 s\,p_i}"}
Use the two-body phase space with final momentum $p_f$: $d\Pi_2 = \frac{p_f}{4\pi\sqrt s}\frac{d\Omega}{4\pi}$.
::::
:::::

$$
\left(\frac{d\sigma}{d\Omega}\right)_{\rm cm} = \frac{|\mathcal M|^2}{64\pi^2 s}\,\frac{p_f}{p_i},
$$

and $p_f = p_i$ when the final masses equal the initial ones.

## Two-to-two at tree level

### Scattering in φ⁴ theory

Now the milestone. With $\mathcal M = -\lambda$,

$$
\frac{d\sigma}{d\Omega} = \frac{\lambda^2}{64\pi^2 s} .
$$

It does not depend on the angle: the interaction happens at a single point, and two-body phase space gives every direction the same weight. The two final particles are identical, so the total cross section has a factor $\frac12$:

$$
\sigma = \frac12\int d\Omega\,\frac{\lambda^2}{64\pi^2 s} = \frac{\lambda^2}{32\pi s} .
$$

Check the dimensions: $\lambda$ is a pure number, so $\sigma\propto1/s$ is an area, as it must be. It also explains the energy dependence: with no other scale in the problem, an area can only be $1/s$ times a number.

:::key
Tree-level $\varphi^4$ scattering: $\mathcal M = -\lambda$, $d\sigma/d\Omega = \lambda^2/64\pi^2s$, isotropic, and $\sigma = \lambda^2/32\pi s$ for identical particles. From a Lagrangian to a number an experiment can check, in one chapter.
:::

### Scattering in φ³ theory

With the $\varphi^3$ amplitude,

$$
\frac{d\sigma}{d\Omega} = \frac{g^4}{64\pi^2 s}\left(\frac{1}{s-m^2} + \frac{1}{t-m^2} + \frac{1}{u-m^2}\right)^2 .
$$

Now the angle matters, through $t$ and $u$. At high energy the cross section peaks forward and backward, where $t$ or $u$ goes to zero and the exchanged particle is closest to on shell. If the exchanged particle were massless, the $t$-channel term would blow up at $\theta\to0$. That is Rutherford scattering, and it returns with the photon in Chapter 10. Try both theories in the Mandelstam applet above.

### Scattering as a microscope

Now turn the problem round. An experiment does not start from a Lagrangian. It has a beam, a target, and counts of particles at each angle. What can it learn about the force?

Take the simplest case: a light particle of momentum $p$ hits a target so heavy that it hardly recoils. The two exchange a particle of mass $m$. The beam and the target are different particles, so only the $t$-channel diagram contributes, $\mathcal M\propto1/(t-m^2)$. The heavy target absorbs momentum but almost no energy, so $t = -\mathbf q^2$, where $\mathbf q$ is the :term[momentum transfer], the change in the momentum of the beam particle.

The beam particle keeps its energy, so it also keeps the *size* of its momentum. Only the direction changes, by the angle $\theta$. With $\mathbf p$ before, $\mathbf p'$ after, and $|\mathbf p'| = |\mathbf p| = p$,

$$
\mathbf q^2 = |\mathbf p-\mathbf p'|^2 = 2p^2 - 2\,\mathbf p\cdot\mathbf p' = 2p^2(1-\cos\theta), \qquad\text{or}\qquad |\mathbf q| = 2p\sin\tfrac\theta2 .
$$

So the angle tells you the momentum transfer. A particle that goes almost straight on has $\mathbf q\approx0$. One that comes straight back has the largest possible transfer, $|\mathbf q| = 2p$.

The CM energy is almost all target mass, so $s$ is constant, and all the constants can be collected into one, $\kappa$, with the dimension of an energy:

$$
\frac{d\sigma}{d\Omega} = \frac{\kappa^2}{(\mathbf q^2+m^2)^2} .
$$

The same $1/(\mathbf q^2+m^2)$ is the Fourier transform of the :term[Yukawa potential] of [Chapter 3](/chapter/causality-propagators#forces-from-exchange). The amplitude at momentum transfer $\mathbf q$ is the Fourier component of the force at wavelength $2\pi/|\mathbf q|$. Scattering is a microscope, and the momentum transfer sets its resolution. A transfer $|\mathbf q|$ resolves details of size about $1/|\mathbf q|$, so the finest detail a beam can see is about $1/2p$.

:::::exercise{#ch5-heavy-target title="The total cross section of a heavy target" kind="derivation"}
::::step{type="latex" prefix="\int_{-1}^{1}\frac{dc}{\big(2p^2(1-c)+m^2\big)^2} =" answer="\frac{2}{m^2(m^2+4p^2)}"}
Let $c = \cos\theta$. Do the integral over $c$.
::hint[The antiderivative is $\frac{1}{2p^2}\,\frac{1}{2p^2(1-c)+m^2}$. Put the two limits over a common denominator.]
::explain[The limits give $\frac{1}{2p^2}\Big(\frac{1}{m^2} - \frac{1}{m^2+4p^2}\Big)$, and the factor $4p^2$ in the numerator cancels the $2p^2$ in front.]
::::

::::step{type="latex" prefix="\sigma = 2\pi\kappa^2\int_{-1}^1\frac{dc}{(\ldots)^2} =" answer="\frac{4\pi\kappa^2}{m^2(m^2+4p^2)}"}
The angle around the beam gives $2\pi$. What is the total cross section?
::explain[For a slow beam, $\sigma\to4\pi\kappa^2/m^4$. It depends only on the ratio $\kappa/m^2$: a heavy particle with a strong coupling and a light one with a weak coupling look the same.]
::::

::::step{type="choice"}
What does the angular distribution look like when $p\ll m$?

- [x] Equal in all directions, as in $\varphi^4$ theory
- [ ] Peaked forward, as in Rutherford scattering
- [ ] Peaked backward
::explain[The largest possible $\mathbf q^2$ is $4p^2$, which is then negligible next to $m^2$. The beam cannot resolve the range $1/m$, and the force looks like a contact interaction at a point.]
::::
:::::

The applet runs the experiment. What decides where a particle goes? No single outcome can be predicted: each scattered particle gets a random angle. But the *probability* of each angle is fixed by the two formulas above. Together they say

$$
\frac{d\sigma}{d\Omega} \propto \frac{1}{(\mathbf q^2+m^2)^2}, \qquad |\mathbf q| = 2p\sin\tfrac\theta2 .
$$

Read them in this order. The beam momentum $p$ and the angle $\theta$ give the momentum transfer $|\mathbf q|$. Then $|\mathbf q|$, compared with the mass $m$ of the exchanged particle, gives the probability. As long as $|\mathbf q|\ll m$, the angle hardly matters. Once $|\mathbf q|$ is larger than $m$, the probability falls quickly.

For example, take $m = 140$ MeV, about the mass of a pion, a particle that carries part of the force between protons and neutrons. This table compares each direction with straight ahead:

| Beam momentum $p$ | $\lvert\mathbf q\rvert$ at $90°$ | $d\sigma/d\Omega$ at $90°$ | $\lvert\mathbf q\rvert$ at $180°$ | $d\sigma/d\Omega$ at $180°$ |
|---|---|---|---|---|
| 20 MeV | 28 MeV | 0.92 | 40 MeV | 0.85 |
| 200 MeV | 283 MeV | 0.039 | 400 MeV | 0.012 |

The slow beam scatters almost equally in all directions, and the faster one mostly forward. The applet draws random hits from this cross section, and measures $\sigma$ by counting, exactly as [at the start of the chapter](#counting-events). Its lower plot shows $|\mathbf q|$ under each angle, and marks the angle where $|\mathbf q| = m$.

:::applet{#scattering-lab title="What can you learn by throwing things?"}
- **An area from counting.** Beam particles cross an area of 1,000 fm², and only a few of them scatter. The fraction that does, times that area, is $\sigma$. Fire more hits: the estimate closes in on the tree-level value, and its error shrinks. :preset[Try it]{mode=open m=140 p=200 hits=2000}
- **A slow beam sees a point.** At $p = 20$ MeV and $m = 140$ MeV, the hits are almost equal in all directions. The finest detail the beam resolves, 4.9 fm, is larger than the range of the force, 1.4 fm. :preset[Try it]{mode=open m=140 p=20 hits=2000}
- **A fast beam sees the force.** Raise $p$ to 1,000 MeV. From front to back the pattern falls by more than four powers of ten. Large momentum transfers are rare, because the exchanged particle is then far off shell. :preset[Try it]{mode=open m=140 p=1000 hits=5000}
- **Lighter means more forward.** With $m = 50$ MeV at the same energy, the force has a long range, and most particles are barely deflected. For $m\to0$ the curve becomes Rutherford's $1/\sin^4(\theta/2)$. :preset[Try it]{mode=open m=50 p=1000 hits=5000}
- **Now find a hidden mass.** In *Mystery target* the mass is secret. Move your guess until the curve goes through the points and the misfit is near 1, then reveal. Start with a slow beam: almost every guess fits. :preset[Try it]{mode=mystery m=300 p=10 hits=5000}
- **Choose the beam to suit the question.** Keep the same target and raise $p$ until wrong guesses stop fitting. You need $2p$ comparable to $m$ or larger. All mystery targets have the same $\kappa/m^2$, so at low energy nothing at all tells them apart, not even $\sigma$. Physicists had this problem with the weak force: at low energy it looks like a contact interaction, and the $W$ boson behind it shows only at higher energy ([Chapter 7](/chapter/renormalisation#fermis-theory)).
:::

The ring in the picture is a simplification. Real hits spread over a sphere, and there are more directions near $90°$ than near $0°$, so even equal scattering fills the sides of the ring more densely. The plot corrects for this by dividing by the solid angle.

:::key
The momentum transfer sets the resolution of a scattering experiment. When $|\mathbf q|\ll m$, the exchange of a particle of mass $m$ looks like a contact interaction. To see the particle behind a force, you need momentum transfers of about its mass.
:::

## A first look at loops

At order $\lambda^2$, $\varphi^4$ scattering gets one-loop corrections. There are three, one per channel. Here is the $s$-channel one:

::feynman[One-loop correction in the $s$ channel]{nodes="a:-1.5,0.75 b:-1.5,-0.75 u:-0.5,0 w:0.5,0 c:1.5,0.75 d:1.5,-0.75" edges="a-u b-u u-w u-w w-c w-d" labels="a:_ b:_ c:_ d:_" height=100}

The two lines between the vertices give a symmetry factor 2, and the loop momentum $k$ is free:

$$
\frac{(-i\lambda)^2}{2}\int\frac{d^4k}{(2\pi)^4}\,\frac{i}{k^2-m^2+i\epsilon}\,\frac{i}{(P-k)^2-m^2+i\epsilon}, \qquad P^2 = s .
$$

At large $k$ the integrand falls like $1/k^4$ and $d^4k$ grows like $k^3dk$, so the integral grows like $\log\Lambda$ with a momentum cutoff $\Lambda$: it diverges, slowly. Two observations make this less alarming than it looks.

- The divergent part does not depend on $s$, $t$ or $u$. It only shifts the constant $\lambda$. If $\lambda$ is *defined* as the measured amplitude at some reference energy, the divergence disappears from every prediction.
- What is left depends on the energy through $\log(s/s_0)$, with $s_0$ the reference energy. The strength of the interaction effectively changes with the energy of the collision, by a relative amount of order $\frac{\lambda}{16\pi^2}\log(s/s_0)$.

Both are the start of renormalisation and the running coupling, the subject of [Chapter 7](/chapter/renormalisation).

## Check your understanding

:::::exercise{#ch5-dimensions title="Dimensions"}
::::step{type="number" answer="0" tol="0" prefix="[\mathcal M] ="}
For $2\to2$ scattering in $\varphi^4$ theory, $\mathcal M = -\lambda$. What is the dimension of $\mathcal M$ (as a power of energy)?
::::

::::step{type="number" answer="1" tol="0" prefix="[\mathcal M] ="}
For the decay $\varphi\to\chi\chi$, $\mathcal M = -\mu$. What is its dimension?
::explain[In general $[\mathcal M] = 4 - n$ for $n$ external particles: $\mathcal M$ for three particles has dimension 1, for four 0.]
::::

::::step{type="choice"}
What are the dimensions of a decay rate $\Gamma$ in natural units?

- [x] Energy, the same as inverse time
- [ ] None: it is a probability
- [ ] Inverse energy, the same as a length
::explain[$\Gamma = \frac{1}{2M}\int d\Pi_2|\mathcal M|^2$ with $[d\Pi_2] = 0$ and $[|\mathcal M|^2] = 2$: dimension 1. A rate of $1$ GeV means a lifetime of $6.6\times10^{-25}$ s.]
::::
:::::

:::::exercise{#ch5-stu-masses title="s + t + u with two masses"}
::::step{type="latex" prefix="s + t + u =" answer="2m_e^2+2m_\mu^2"}
Electron–muon scattering, $e^-\mu^-\to e^-\mu^-$, with masses $m_e$ and $m_\mu$. What is $s + t + u$?
::::
:::::

:::::exercise{#ch5-lifetime title="A lifetime from a coupling"}
A scalar of mass $M = 1$ GeV decays into two much lighter scalars, $m\ll M$, through $\Lag\supset-\frac{\mu}{2}\varphi\chi^2$ with $\mu = 0.1$ GeV.

::::step{type="number" answer="9.95" tol="2%" prefix="\Gamma =" suffix="\times10^{-5}\ \text{GeV}"}
What is $\Gamma$?
::explain[$\Gamma = \mu^2/32\pi M = 0.01/(32\pi)$ GeV $= 9.95\times10^{-5}$ GeV.]
::::

::::step{type="number" answer="6.62" tol="2%" prefix="\tau =" suffix="\times10^{-21}\ \text{s}"}
What is the lifetime? ($1\ \text{GeV}^{-1} = 6.582\times10^{-25}$ s.)
::explain[$\tau = 1/\Gamma = 1.005\times10^4\ \text{GeV}^{-1} = 6.62\times10^{-21}$ s.]
::::
:::::

:::::exercise{#ch5-isotropic title="Why φ⁴ scattering is isotropic"}
::::step{type="choice"}
Why does tree-level $\varphi^4$ scattering send particles equally in all directions (in the CM frame)?

- [x] $\mathcal M = -\lambda$ does not depend on the momenta, and two-body phase space gives every direction the same weight
- [ ] The particles are spinless, and spinless particles always scatter isotropically
- [ ] Momentum conservation forces the final particles to be back to back
::explain[Spin is not the reason: $\varphi^3$ scattering of the same spinless particles is not isotropic. The contact interaction is. Momentum conservation makes the particles back to back, but does not choose the direction.]
::::
:::::

:::::exercise{#ch5-sigma-number title="A cross section in nanobarns"}
::::step{type="number" answer="38.7" tol="2%" prefix="\sigma =" suffix="\ \text{nb}"}
Take $\lambda = 1$ and $\sqrt s = 10$ GeV. What is the total cross section $\sigma = \lambda^2/32\pi s$? ($1\ \text{GeV}^{-2} = 0.3894$ mb $= 3.894\times10^5$ nb.)
::explain[$\sigma = 1/(32\pi\times100)\ \text{GeV}^{-2} = 9.95\times10^{-5}\ \text{GeV}^{-2} = 38.7$ nb.]
::::
:::::

:::::exercise{#ch5-amputated title="Which diagrams make M"}
::::step{type="choice" multiple}
Which of these contribute to $i\mathcal M$ for $2\to2$ scattering in $\varphi^4$ theory, to order $\lambda^2$?

- [x] The tree-level vertex
- [x] The one-loop diagrams in the $s$, $t$ and $u$ channels
- [ ] The tree-level vertex with a loop on one external line
- [ ] Two separate lines, each particle flying past the other
::explain[Loops on external lines belong to the full external propagator: they go into $Z$ and the physical mass, not into $\mathcal M$. The two separate lines are disconnected: that is the "1" in $S = 1 + iT$.]
::::
:::::

:::::exercise{#ch5-monte-carlo title="Monte Carlo errors"}
::::step{type="number" answer="10" tol="0"}
A Monte Carlo estimate with $10^4$ samples has an error of 1%. By what factor does the error shrink with $10^6$ samples?
::explain[The error falls like $1/\sqrt N$: $\sqrt{100} = 10$, so the error becomes 0.1%. Each extra digit of precision costs a hundred times more samples.]
::::
:::::

## Summary

| Object | Meaning | Formula |
|---|---|---|
| $S$ | S-matrix: in-states to out-states | $S = 1 + iT$ |
| $\mathcal M$ | scattering amplitude | $\langle f\vert iT\vert i\rangle = (2\pi)^4\delta^4(P_i-P_f)\,i\mathcal M$ |
| LSZ | $\mathcal M$ from correlation functions | connected, amputated diagrams, on shell, $\sqrt Z$ per leg |
| $s, t, u$ | Mandelstam variables | $s + t + u = \sum m_i^2$; $s = E_{\rm cm}^2$ |
| $d\Pi_n$ | phase space | $\prod\frac{d^3p}{(2\pi)^32E}(2\pi)^4\delta^4(P-\sum p)$; $\int d\Pi_2 = \frac{\vert\mathbf p\vert}{4\pi\sqrt s}\int\frac{d\Omega}{4\pi}$ |
| $\Gamma$ | decay rate | $\frac{1}{2M}\int d\Pi_n\vert\mathcal M\vert^2$ |
| $\sigma$ | cross section | $\frac{1}{4E_AE_B\vert\mathbf v_A-\mathbf v_B\vert}\int d\Pi_n\vert\mathcal M\vert^2$ |
| $d\sigma/d\Omega$ | $2\to2$, CM frame | $\frac{\vert\mathcal M\vert^2}{64\pi^2s}\frac{p_f}{p_i}$ |

Three ideas to carry forward:

1. Experiments measure rates, and rates are $|\mathcal M|^2$ integrated over phase space. The amplitude carries the dynamics, and phase space counts the final states. For two bodies that counting is one line; for more, it is Monte Carlo.
2. The LSZ formula connects the correlation functions of Chapter 4 to $\mathcal M$. Each particle that travels far gives a pole, and the coefficient of the poles is the amplitude. In diagrams: keep the connected, amputated ones, with the external momenta on shell.
3. Tree-level results are finite and simple: $\sigma = \lambda^2/32\pi s$ in $\varphi^4$, $\Gamma = \mu^2/32\pi M$ for a light two-body decay. Loops add corrections that diverge, but the divergence only shifts the coupling, and what remains makes the coupling depend on energy.

**Next ([Chapter 6](/chapter/path-integrals)):** everything so far started from operators and states. Chapter 6 rebuilds quantum field theory from the path integral, a sum over field configurations. It makes the symmetry factors of Chapter 4 automatic, and links quantum fields to statistical mechanics through Euclidean time.
