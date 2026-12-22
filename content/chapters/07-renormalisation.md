---
number: 7
slug: renormalisation
title: Loops and renormalisation
short: Renormalisation
part: II. Interactions
summary: Divergent loops, regularisation, counterterms, running couplings and the renormalisation group. One-loop scattering in φ⁴ theory and its beta function, then Wilson's picture of a theory as a flow between scales.
---

[Chapter 5](/chapter/scattering#a-first-look-at-loops) stopped at the first loop correction to scattering. The integral diverged, but two hints suggested the divergence was harmless: it did not depend on the momenta, and it could be hidden in the coupling. This chapter follows those hints all the way:

- the **one-loop amplitude** of $\varphi^4$ scattering, computed with Feynman parameters, and the precise way it diverges;
- **power counting**: which diagrams diverge, using only the dimensions of fields and couplings from Chapter 1;
- **regularisation**, with a cutoff and with dimensional regularisation, as tools for handling infinite integrals;
- **renormalisation**: the couplings in the Lagrangian are not the measured ones, and once predictions are written in terms of measured quantities the infinities disappear;
- the **running coupling** and its **beta function**, $\beta = 3\lambda^2/16\pi^2$, and the **Landau pole**;
- **Wilson's picture**: a theory changes as you look at it on longer length scales, with the lattice of [Chapter 6](/chapter/path-integrals#fields-on-a-lattice) as a working example;
- **effective field theories**, and why the laws of physics at accessible energies look renormalisable.

## The first loop

### Three diagrams

Take $\varphi^4$ theory, $\Lag \supset -\frac{\lambda}{4!}\varphi^4$, and scatter two particles, $p_1 + p_2 \to p_3 + p_4$. At tree level $\mathcal M = -\lambda$. At order $\lambda^2$ there are three one-loop diagrams, one for each way to split the four external particles into two pairs. Each pair meets at one vertex, and the two vertices are joined by two propagators:

:::diagrams
::feynman[$s$ channel: $P = p_1 + p_2$]{nodes="a:-1.5,0.75 b:-1.5,-0.75 u:-0.5,0 w:0.5,0 c:1.5,0.75 d:1.5,-0.75" edges="a-u b-u u-w u-w w-c w-d" labels="a:1 b:2 c:3 d:4" height=100}
::feynman[$t$ channel: $P = p_1 - p_3$]{nodes="a:-1.5,0.75 c:-1.5,-0.75 u:-0.5,0 w:0.5,0 b:1.5,0.75 d:1.5,-0.75" edges="a-u c-u u-w u-w w-b w-d" labels="a:1 c:3 b:2 d:4" height=100}
::feynman[$u$ channel: $P = p_1 - p_4$]{nodes="a:-1.5,0.75 d:-1.5,-0.75 u:-0.5,0 w:0.5,0 b:1.5,0.75 c:1.5,-0.75" edges="a-u d-u u-w u-w w-b w-c" labels="a:1 d:4 b:2 c:3" height=100}
:::

The momentum $P$ flowing through the loop is fixed by the external momenta, so $P^2$ is $s$, $t$ or $u$. The loop momentum $k$ is free. As in Chapter 5, each diagram has symmetry factor 2, from swapping the two internal lines. The rules of [Chapter 4](/chapter/feynman-diagrams#the-rules) give, for the $s$ channel,

$$
\frac{(-i\lambda)^2}{2}\int\frac{d^4k}{(2\pi)^4}\,\frac{i}{k^2-m^2+i\epsilon}\,\frac{i}{(P-k)^2-m^2+i\epsilon} .
$$

The integral is easier in Euclidean space. Wick-rotate as in [Chapter 3](/chapter/causality-propagators#wick-rotation-a-first-look): each propagator $\frac{i}{k^2-m^2}$ becomes $\frac{-i}{k_E^2+m^2}$, and $d^4k = i\,d^4k_E$. Collecting the factors of $i$, the diagram is $\frac{i\lambda^2}{2}B(P)$, with the **bubble**

$$
B(P) = \int\frac{d^4k}{(2\pi)^4}\,\frac{1}{(k^2+m^2)\big((P-k)^2+m^2\big)} ,
$$

now with every vector Euclidean. Adding the three channels,

$$
\mathcal M = -\lambda + \frac{\lambda^2}{2}\Big(B(s) + B(t) + B(u)\Big) + O(\lambda^3),
$$

where $B(s)$ means the bubble with $P_E^2 = -s$, the Euclidean version of $P^2 = s$. Everything is now in $B$. It is a single integral over four-dimensional $k$-space, and it is all this chapter needs to compute.

### Feynman parameters

$B$ has two denominators centred at different points of $k$-space, $k = 0$ and $k = P$. A trick due to Feynman merges them into one, at the price of a new integral over a number $x$ between 0 and 1.

:::::exercise{#ch7-feynman-parameters title="Combining two denominators" kind="derivation"}
::::step{type="latex" prefix="\int_0^1\frac{dx}{\big(xA+(1-x)B\big)^2} =" answer="\frac{1}{AB}"}
Take two positive numbers $A$ and $B$. Do the integral over $x$.
::hint[The denominator is $\big(B + x(A-B)\big)^2$. An antiderivative of $1/(B + x(A-B))^2$ is $-1/\big((A-B)(B + x(A-B))\big)$.]
::explain[At $x = 1$ the antiderivative is $-\frac{1}{(A-B)A}$, at $x = 0$ it is $-\frac{1}{(A-B)B}$. The difference is $\frac{1}{A-B}\big(\frac1B - \frac1A\big) = \frac{1}{AB}$. This is a :term[Feynman parameter] integral.]
::::

::::step{type="latex" prefix="x\big((P-k)^2+m^2\big) + (1-x)\big(k^2+m^2\big) = (k-xP)^2 + \Delta,\quad \Delta =" answer="m^2+x(1-x)P^2"}
Now set $A = (P-k)^2 + m^2$ and $B = k^2 + m^2$. Expand, and complete the square in $k$. What is left over?
::hint[The left side is $k^2 - 2x\,k\cdot P + xP^2 + m^2$, and $(k - xP)^2 = k^2 - 2x\,k\cdot P + x^2P^2$.]
::::

::::step{type="choice"}
Next, substitute $\ell = k - xP$ in the $k$ integral. Why is that allowed?

- [x] The integral runs over all of $k$-space, and shifting the variable by a constant vector does not change it
- [ ] Because $xP$ is small
- [ ] Because $\ell$ and $k$ have the same length
::explain[After the shift the integrand depends only on $\ell^2$: it is the same in every direction, and the four-dimensional integral reduces to one over $|\ell|$.]
::::
:::::

The result is

$$
B(P) = \int_0^1 dx\int\frac{d^4\ell}{(2\pi)^4}\,\frac{1}{(\ell^2+\Delta)^2}, \qquad \Delta = m^2 + x(1-x)P^2 .
$$

The parameter $x$ slides the centre of the combined denominator from one propagator to the other. All the dependence on the external momentum sits in $\Delta$.

### Where it diverges

The $\ell$ integral is now a function of $|\ell|$ alone. The surface of the unit sphere in four dimensions has area $2\pi^2$, so $d^4\ell = 2\pi^2\ell^3\,d\ell$. At large $\ell$ the integrand falls like $1/\ell^4$, and the measure grows like $\ell^3$. The integral behaves like $\int d\ell/\ell$, which grows without limit. To see how fast, stop it at a largest momentum $\Lambda$, the :term[cutoff] of [Chapter 2](/chapter/canonical-quantisation#two-infinities-in-one-term).

:::::exercise{#ch7-log-divergence title="The bubble with a cutoff" kind="derivation"}
::::step{type="latex" prefix="\int_{|\ell|<\Lambda}\frac{d^4\ell}{(2\pi)^4}\,\frac{1}{(\ell^2+\Delta)^2} = \frac{1}{8\pi^2}\int_0^\Lambda\frac{\ell^3\,d\ell}{(\ell^2+\Delta)^2} \approx C\log\Lambda,\quad C =" answer="\frac{1}{8\pi^2}"}
The first equality uses $d^4\ell = 2\pi^2\ell^3\,d\ell$ and $2\pi^2/(2\pi)^4 = 1/8\pi^2$. For $\ell^2\gg\Delta$, the integrand is close to $\frac{1}{8\pi^2}\frac{1}{\ell}$. What is the coefficient $C$ of $\log\Lambda$ at large $\Lambda$?
::explain[$\int^\Lambda d\ell/\ell = \log\Lambda + \text{const}$. Every factor of 10 in $\Lambda$ adds the same amount, $\log10/8\pi^2$. This slow growth is a **logarithmic divergence**.]
::::

::::step{type="latex" prefix="\frac{1}{16\pi^2}\int_0^{\Lambda^2}\frac{u\,du}{(u+\Delta)^2} \approx \frac{1}{16\pi^2}\Big(" answer="\log\frac{\Lambda^2}{\Delta}-1" suffix="\Big)"}
Now do the integral exactly, with $u = \ell^2$ (so $\ell^3d\ell = \frac12u\,du$), and keep only the terms that survive at large $\Lambda$.
::hint[$\frac{u}{(u+\Delta)^2} = \frac{1}{u+\Delta} - \frac{\Delta}{(u+\Delta)^2}$.]
::explain[The exact result is $\frac{1}{16\pi^2}\big(\log\frac{\Lambda^2+\Delta}{\Delta} + \frac{\Delta}{\Lambda^2+\Delta} - 1\big)$. The terms dropped vanish like $\Delta/\Lambda^2$.]
::::

::::step{type="choice"}
In $B(P) \approx \frac{1}{16\pi^2}\int_0^1dx\,\big(\log\Lambda^2 - \log\Delta - 1\big)$, which part depends on the external momentum $P$?

- [x] Only $\log\Delta$, which is finite; the divergent $\log\Lambda^2$ is the same for every $P$
- [ ] Only $\log\Lambda^2$
- [ ] Both, so the divergence is different for every process
::explain[So $B(P_1) - B(P_2) = -\frac{1}{16\pi^2}\int_0^1dx\,\log\frac{\Delta_1}{\Delta_2}$ is finite: the cutoff drops out of every difference.]
::::
:::::

The bubble is

$$
B(P) \approx \frac{1}{16\pi^2}\int_0^1 dx\,\Big(\log\frac{\Lambda^2}{m^2 + x(1-x)P^2} - 1\Big).
$$

This is the precise form of Chapter 5's remark. The infinity is a single number, $\frac{1}{16\pi^2}\log\Lambda^2$, the same in every channel and at every energy. What depends on the energy is finite.

:::key
The one-loop bubble grows like $\frac{1}{16\pi^2}\log\Lambda^2$ as the cutoff is removed. The divergent part does not depend on the external momenta, so the difference between two bubbles at different momenta is finite and independent of $\Lambda$.
:::

:::aside{title="In code"}
After the angular integral the bubble is one radial integral, `B = quad(lambda k: k**3/(k**2+m**2)/(a(k)+np.sqrt(a(k)**2-(2*k*p)**2))/(4*np.pi**2), 0, Lam)` with `a(k) = k**2+p**2+m**2`. Increase `Lam` tenfold and `B` grows by `np.log(10)/(8*np.pi**2)`.
:::

:::applet{#loop-integral title="The bubble integral with a cutoff"}
- **The log is visible.** The top panel shows how much each scale of loop momentum contributes. Above $k\approx p$ it is flat: every factor of $e$ in $k$ contributes the same, $\frac{1}{8\pi^2}$ (2 in the units of the plot). A flat contribution per factor of $e$ is exactly what makes a logarithm. :preset[Try it]{p1=0 p2=10 L=3}
- **No limit.** In the middle panel both curves keep rising in a straight line on the log scale, by $2\log10\approx4.6$ (in units of $\frac{1}{16\pi^2}$) per factor of 10 in $\Lambda$. Drag $\Lambda$ to $10^6$: the bubble is still growing. The dashed curves are the large-$\Lambda$ form $\log(\Lambda^2/\Delta) - 1$, averaged over $x$, and they meet the numerical curves once $\Lambda$ is a few times $p$.
- **The difference converges.** The bottom panel is the difference between the two bubbles. It settles to the dashed line, $-\int_0^1dx\log(\Delta_1/\Delta_2)$, as soon as $\Lambda$ is well above both momenta. Whatever happens at very large $k$ is the same for both, and cancels. :preset[Try it]{p1=2 p2=20 L=6}
- **Equal momenta, no difference.** Set $p_1 = p_2$: the difference is zero at every $\Lambda$. With $p_1$ and $p_2$ close, the difference is small and still finite. Any physical prediction will be built out of such differences. :preset[Try it]{p1=5 p2=6 L=4}
- **High momentum looks massless.** With $p\gg m$ the mass hardly matters, and $B \approx \frac{1}{16\pi^2}\big(\log\frac{\Lambda^2}{p^2} + 1\big)$: the difference between $p_1 = 10$ and $p_2 = 30$ is close to $-\log 9 = -2.20$. :preset[Try it]{p1=10 p2=30 L=6}
:::

## Counting divergences

### Power counting

Which diagrams diverge, and how badly? A quick estimate counts powers of momentum. At large loop momenta every propagator behaves like $1/k^2$, and every loop integral adds $d^4k$, four powers of $k$. If all loop momenta are scaled up together, a diagram with $L$ loops and $I$ internal lines behaves like $\Lambda^D$, with

$$
D = 4L - 2I .
$$

$D$ is the :term[superficial degree of divergence]. If $D > 0$, the diagram diverges like $\Lambda^D$; if $D = 0$, like $\log\Lambda$; if $D < 0$, it looks convergent. The bubble has $L = 1$ and $I = 2$, so $D = 0$: a logarithm, as found above. The loop on the line of [Chapter 4](/chapter/feynman-diagrams#two-examples) has $L = 1$, $I = 1$, so $D = 2$: it grows like $\Lambda^2$.

:::::exercise{#ch7-power-counting title="Divergences in φ⁴ theory" kind="derivation"}
Take a connected diagram in $\varphi^4$ theory with $V$ vertices, $I$ internal lines and $E$ external lines.

::::step{type="latex" prefix="4V =" answer="2I+E"}
Count line ends. Each vertex has four. Each internal line has two ends at vertices, and each external line has one.
::::

::::step{type="latex" prefix="D = 4L - 2I =" answer="4-E"}
Use $L = I - V + 1$ from Chapter 4 to eliminate $L$, then $4V = 2I + E$ to eliminate $V$. What is $D$?
::hint[$4L - 2I = 4I - 4V + 4 - 2I = 2I - 4V + 4$.]
::explain[The number of loops has dropped out. However complicated the diagram, its superficial degree of divergence depends only on how many external lines it has.]
::::
:::::

So in $\varphi^4$ theory in four dimensions,

$$
D = 4 - E .
$$

Only three kinds of amplitude can diverge, at any order:

| External lines $E$ | $D$ | What it corrects |
|---|---|---|
| 0 | 4 | the vacuum energy (a constant, invisible except to gravity) |
| 2 | 2 | the propagator: the mass, and the normalisation $Z$ of the field |
| 4 | 0 | the four-point vertex: the coupling $\lambda$ |

Amplitudes with six or more external lines are convergent, although they may contain divergent pieces inside, such as a bubble on one of their lines. Those pieces are the same divergent two- and four-point functions, inserted in a larger diagram. The theory has only a finite number of divergent quantities, and each matches a parameter already in the Lagrangian. That is what will make the divergences removable.

The word *superficial* is a warning. $D$ counts what happens when all loop momenta grow together. A diagram with $D < 0$ can still diverge if a smaller loop inside it diverges on its own, and symmetries can make a diagram less divergent than $D$ suggests. The counting is still the right guide to which quantities need care.

### What the dimension of a coupling says

The same counting works for any interaction. In $d$ dimensions, a coupling $g$ in front of an interaction has a mass dimension $[g]$, found in [Chapter 1](/chapter/classical-fields#units-the-field-has-a-dimension). Repeating the count gives

$$
D = d - [\varphi]\,E - [g]\,V .
$$

For $\varphi^4$ in $d = 4$, $[\varphi] = 1$ and $[\lambda] = 0$, which gives back $D = 4 - E$. The last term decides everything:

- **$[g] > 0$.** Each extra vertex lowers $D$. Only a few low-order diagrams diverge. Example: $\varphi^3$ in $d = 4$, with $[g] = 1$. Such theories are called *super-renormalisable*.
- **$[g] = 0$.** $D$ does not depend on the order. A fixed, finite set of amplitudes diverges, at every order. Example: $\varphi^4$ in $d = 4$.
- **$[g] < 0$.** Each extra vertex *raises* $D$. At high enough order every amplitude diverges, including ones with any number of external lines. Example: $g\varphi^6$ in $d = 4$, with $[g] = -2$.

A theory is :term[renormalisable] if all its couplings have $[g]\ge0$. Then a finite number of measured quantities absorbs every divergence. In a non-renormalisable theory, new divergences appear at each order in amplitudes with more and more external lines, and each needs a new parameter. The last section of this chapter shows that such theories are still useful, at low energies.

:::key
Power counting gives the superficial degree of divergence, $D = d - [\varphi]E - [g]V$. In $\varphi^4$ theory in four dimensions, $D = 4 - E$: only the vacuum energy, the two-point function and the four-point function diverge. Couplings with negative mass dimension make divergences multiply with each order.
:::

### Infrared divergences

Divergences at large momentum are called :term[ultraviolet divergences]. There is a second kind. If the particle in a loop is massless, the integrand can blow up at *small* $k$, where a propagator $1/k^2$ has nothing to stop it. These are :term[infrared divergences]. In the bubble with $m = 0$ and $P = 0$, $\int d^4k/k^4$ diverges at $k\to0$ as well as at $k\to\infty$. Infrared divergences mean that a question was asked badly, for example the probability of a process with no soft massless particles emitted at all, which no detector could check. They return with the photon in Chapter 11. In this chapter the particle has a mass, or the external momenta keep $\Delta$ away from zero.

## Regularisation

### A cutoff

Before a divergent integral can be handled, it must be made finite in some temporary way. This is called :term[regularisation]. The cutoff above is the simplest example: drop all loop momenta above $\Lambda$. Its physical meaning is clear. A lattice with spacing $a$ has no momenta beyond the edge of the Brillouin zone, $|k| \le \pi/a$ ([Chapter 1](/chapter/classical-fields#what-the-limit-throws-away)), so the lattice of Chapter 6 is a cutoff with $\Lambda\approx\pi/a$. For the six-site field of [Chapter 2](/chapter/canonical-quantisation#seeing-particles-in-a-spectrum) the lattice did exactly this job: every quantity was finite.

A sharp cutoff has drawbacks for real calculations. It is not Lorentz invariant, since "$|k| < \Lambda$" is a statement in one frame; in gauge theories (Chapter 10) it breaks the gauge symmetry. Results come out right in the end, but only after extra work to repair the damage.

### Dimensional regularisation

A cleverer regulator changes the number of dimensions. The integral $\int d^d\ell/(\ell^2+\Delta)^2$ converges for $d < 4$, because the measure $\ell^{d-1}d\ell$ then grows more slowly than $\ell^4$. Its value can be worked out for any $d$, using the area of the unit sphere in $d$ dimensions:

$$
\int\frac{d^d\ell}{(2\pi)^d}\,\frac{1}{(\ell^2+\Delta)^2} = \frac{\Gamma\big(2 - \frac d2\big)}{(4\pi)^{d/2}}\,\Delta^{d/2-2} .
$$

The right side is a smooth function of $d$, and makes sense for any $d$ that is not an even integer of 4 or more. Treat $d$ as a continuous parameter, set $d = 4 - \varepsilon$, and expand in small $\varepsilon$. With $\Gamma(\varepsilon/2) \approx 2/\varepsilon - \gamma$, where $\gamma = 0.577$ is a constant,

$$
\int\frac{d^d\ell}{(2\pi)^d}\,\frac{1}{(\ell^2+\Delta)^2} \approx \frac{1}{16\pi^2}\Big(\frac{2}{\varepsilon} - \gamma + \log4\pi - \log\Delta\Big).
$$

Compare with the cutoff result, $\frac{1}{16\pi^2}\big(\log\Lambda^2 - \log\Delta - 1\big)$. The dependence on $\Delta$, which carries all the physics, is identical. The divergence appears as a pole $2/\varepsilon$ in place of $\log\Lambda^2$, and the constant differs. This is :term[dimensional regularisation]. Nobody claims that spacetime has $4 - \varepsilon$ dimensions. It is a bookkeeping device that keeps Lorentz and gauge symmetry intact at every step, and it is how almost all loop calculations in particle physics are done.

:::aside{title="In code"}
`scipy.special.gamma(2 - d/2) / (4*np.pi)**(d/2) * Delta**(d/2 - 2)` is finite for `d = 3.9`, `3.99`, `3.999`, and grows like `2/(16*np.pi**2*(4 - d))`.
:::

One more difference matters later. A cutoff gives power divergences, such as the $\Lambda^2$ of the loop on the line. Dimensional regularisation has no large momentum scale to make them from, and it sets them to zero. Only logarithms show up, as poles in $\varepsilon$. Physical predictions come out the same either way, as the next section shows.

:::key
Regularisation makes divergent integrals finite for a while: a cutoff $\Lambda$ (a lattice is one), or dimensional regularisation, $d = 4 - \varepsilon$. The divergence becomes $\log\Lambda^2$ or $2/\varepsilon$, and the finite, momentum-dependent part is the same in both. Physical results must not depend on the choice.
:::

## Renormalisation

### Bare and measured couplings

The amplitude to order $\lambda^2$ is

$$
\mathcal M = -\lambda + \frac{\lambda^2}{2}\Big(B(s) + B(t) + B(u)\Big),
$$

and each $B$ contains $\frac{1}{16\pi^2}\log\Lambda^2$. What does it mean for $\mathcal M$ to depend on a cutoff that is not part of the physics?

The resolution is that $\lambda$ is not a measured number. It is the parameter in the Lagrangian, called the :term[bare coupling], and it has never been measured by anyone. What is measured is the scattering amplitude. So define the coupling by a measurement. Pick a reference point, and declare that the coupling *is* the amplitude there, with a sign:

$$
\lambda(\mu) \equiv -\mathcal M\big|_{s = t = u = -\mu^2} .
$$

This is a :term[renormalisation condition], and $\lambda(\mu)$ is a *renormalised coupling*. The reference point $s = t = u = -\mu^2$ is a Euclidean one: all three Mandelstam variables negative, with the external particles off shell. A real collision does not reach it, but the amplitude is a function that can be evaluated there, and it keeps the formulas short. Any other reference point would do. The scale $\mu$ is the energy at which the coupling is defined.

From now on take the particles massless, $m = 0$, or equivalently look at momenta much larger than $m$. Then $\Delta = x(1-x)P_E^2$ and the bubble at a Euclidean momentum of size $Q$ is

$$
B(Q) = \frac{1}{16\pi^2}\Big(\log\frac{\Lambda^2}{Q^2} + 1\Big),
$$

using $\int_0^1dx\,\log\big(x(1-x)\big) = -2$. Write the bare coupling as $\lambda_0$, to tell it apart from $\lambda(\mu)$.

### A finite prediction

:::::exercise{#ch7-renormalise title="Trading the bare coupling for a measured one" kind="derivation"}
At the reference point all three channels have $P_E^2 = \mu^2$, so each bubble is $B(\mu)$.

::::step{type="latex" prefix="\lambda(\mu) = \lambda_0 -" answer="\frac{3}{2}\lambda_0^2B(\mu)"}
Apply the renormalisation condition to $\mathcal M = -\lambda_0 + \frac{\lambda_0^2}{2}\big(B(s) + B(t) + B(u)\big)$.
::::

::::step{type="latex" prefix="\lambda_0 = \lambda +" answer="\frac{3}{2}\lambda^2B(\mu)" suffix="+ O(\lambda^3)"}
Invert this to order $\lambda^2$, writing $\lambda$ for $\lambda(\mu)$.
::explain[At this order $\lambda_0^2$ and $\lambda^2$ differ only at order $\lambda^3$, so they can be swapped in the correction term.]
::::

::::step{type="latex" prefix="-\mathcal M(Q) = \lambda + \frac{3\lambda^2}{2}\big(B(\mu) - B(Q)\big) = \lambda +" answer="\frac{3\lambda^2}{32\pi^2}\log\frac{Q^2}{\mu^2}"}
Now predict the amplitude at another symmetric point, where all three channels have $P_E^2 = Q^2$. Substitute $\lambda_0$ into $\mathcal M(Q) = -\lambda_0 + \frac{3\lambda_0^2}{2}B(Q)$ and use the massless bubble.
::hint[$B(\mu) - B(Q) = \frac{1}{16\pi^2}\big(\log\frac{\Lambda^2}{\mu^2} - \log\frac{\Lambda^2}{Q^2}\big)$.]
::::

::::step{type="choice"}
What happened to the cutoff?

- [x] It cancelled: the prediction involves only $B(\mu) - B(Q)$, which is finite
- [ ] It was set to infinity at the end
- [ ] It is hidden in $\lambda$, which is now infinite
::explain[The bare coupling $\lambda_0$ depends on $\Lambda$, and it must, to keep the measured $\lambda(\mu)$ fixed. But it never appears in a prediction. Written in terms of $\lambda(\mu)$, the amplitude at any other momentum is finite and independent of $\Lambda$.]
::::
:::::

The result is the milestone of this chapter:

$$
-\mathcal M(Q) = \lambda(\mu) + \frac{3\lambda(\mu)^2}{32\pi^2}\log\frac{Q^2}{\mu^2} + O(\lambda^3).
$$

With physical, rather than Euclidean, kinematics, the same steps give

$$
\mathcal M = -\lambda(\mu) - \frac{\lambda(\mu)^2}{32\pi^2}\Big(\log\frac{-s}{\mu^2} + \log\frac{-t}{\mu^2} + \log\frac{-u}{\mu^2}\Big).
$$

In a real collision $s > 0$, so $\log(-s) = \log s - i\pi$: the amplitude gets an imaginary part. It comes from the $s$-channel loop, where the two internal particles can both be real, on-shell particles. The imaginary part of an amplitude counts the real intermediate states. This link between loops and real particles returns in the subsection on mass renormalisation.

This is **renormalisation**. The infinities were never in the physics. They came from expressing predictions in terms of a parameter, $\lambda_0$, that no experiment measures. Expressed in terms of a measured coupling, predictions are finite. The same holds in a fully renormalisable theory at every order: the divergences of the finite set of amplitudes found by power counting are absorbed by the finite set of measured parameters.

:::key
The bare coupling $\lambda_0$ depends on the cutoff, and is not observable. Define a renormalised coupling $\lambda(\mu)$ by a measurement at a scale $\mu$, and every prediction becomes finite: $-\mathcal M(Q) = \lambda(\mu) + \frac{3\lambda^2}{32\pi^2}\log\frac{Q^2}{\mu^2}$. The cutoff drops out.
:::

### Counterterms

There is an equivalent way to organise the same calculation, used in practice. Split the bare coupling into the renormalised one and the rest:

$$
\lambda_0 = \lambda + \delta_\lambda .
$$

Then the Lagrangian contains $-\frac{\lambda}{4!}\varphi^4 - \frac{\delta_\lambda}{4!}\varphi^4$. The second term is a :term[counterterm]. It is treated as an extra vertex, $-i\delta_\lambda$, of order $\lambda^2$, and its value is chosen to make the renormalisation condition hold. Here $\delta_\lambda = \frac32\lambda^2B(\mu)$, which diverges as $\Lambda\to\infty$. The same is done for the mass, $m_0^2 = m^2 + \delta_m$, and for the normalisation of the field, $\varphi_0 = \sqrt Z\,\varphi$, with the $Z$ of [Chapter 5](/chapter/scattering#the-field-makes-one-particle). In $\varphi^4$ theory these three counterterms are all that is needed, at every order: one for each divergent amplitude in the power-counting table.

The counterterms are not new physics. They are bookkeeping that keeps track of the difference between the parameters you wrote down and the ones you measure.

### Mass renormalisation

The two-point function is corrected too. The first correction is the loop on the line of Chapter 4. In Euclidean space it has a simple meaning.

:::::exercise{#ch7-mass-shift title="The mass shift from the loop on the line" kind="derivation"}
In the Euclidean action, the interaction is $\frac{\lambda}{4!}\varphi^4$. Pick two of the four fields and replace them by their average, the propagator at zero separation, $\langle\varphi^2\rangle = \int\frac{d^4k}{(2\pi)^4}\frac{1}{k^2+m^2}$. The other two fields stay, and form a new mass term.

::::step{type="number" answer="6" tol="0"}
In how many ways can two fields be chosen out of four?
::::

::::step{type="latex" prefix="\frac{\lambda}{4!}\times6\,\langle\varphi^2\rangle\,\varphi^2 = \frac12\,\delta m^2\varphi^2,\quad \delta m^2 =" answer="\frac{\lambda}{2}\langle\varphi^2\rangle"}
What is the shift of the mass squared?
::explain[The field feels the average fluctuation of the field around it, and that stiffens the potential. The shift is positive: the measured mass is larger than $m$, as in the six-site spectrum of [Chapter 2](/chapter/canonical-quantisation#seeing-particles-in-a-spectrum).]
::::

::::step{type="latex" prefix="\delta m^2 \approx" answer="\frac{\lambda\Lambda^2}{32\pi^2}"}
For $\Lambda\gg m$, $\langle\varphi^2\rangle \approx \frac{1}{8\pi^2}\int_0^\Lambda k\,dk$. What is $\delta m^2$?
::explain[$\langle\varphi^2\rangle\approx\frac{1}{8\pi^2}\cdot\frac{\Lambda^2}{2} = \frac{\Lambda^2}{16\pi^2}$. The mass shift grows like $\Lambda^2$, as power counting said ($D = 2$).]
::::
:::::

So the physical mass is $m^2 = m_0^2 + \frac{\lambda}{2}\langle\varphi^2\rangle + O(\lambda^2)$. This is :term[mass renormalisation]. The mass parameter in the Lagrangian, $m_0$, is not the mass of the particle. To get a particle of a given mass, $m_0^2$ must be chosen to cancel most of the shift. On a lattice, $\langle\varphi^2\rangle$ is finite but of order $1/a^2$.

You have seen this in [Chapter 6](/chapter/path-integrals#a-magnet-in-disguise). There, the field ordered not at $m^2 = 0$, where the classical potential changes shape, but at $m^2\approx-1.26$. The fluctuations shift the effective mass upwards, and a negative bare $m^2$ is needed to bring it back to zero. The transition happens where the *renormalised* mass vanishes.

**Summing the corrections.** The loop on the line is the first of many insertions in a propagator. Call $-i\Sigma(p^2)$ the sum of all insertions that cannot be cut in two by cutting one line. The full propagator is a chain of them,

$$
\frac{i}{p^2-m_0^2} + \frac{i}{p^2-m_0^2}(-i\Sigma)\frac{i}{p^2-m_0^2} + \ldots = \frac{i}{p^2 - m_0^2 - \Sigma(p^2)},
$$

a geometric series. The pole, the physical mass, sits where $p^2 = m_0^2 + \Sigma$. If the particle can decay, $\Sigma$ gets an imaginary part from the loop in which the decay products are real, in the same way as the imaginary part of $\mathcal M$ above. Near the pole, with $\operatorname{Im}\Sigma = -m\Gamma$, the propagator becomes

$$
\frac{i}{p^2 - m^2 + im\Gamma} ,
$$

the Breit–Wigner form used for resonances in [Chapter 5](/chapter/scattering#width-and-resonances). The width of a resonance is the imaginary part of its self-energy.

## The running coupling

### The beta function

The renormalised coupling $\lambda(\mu)$ depends on the scale $\mu$ where it is defined. The physics does not: the amplitude at a given $Q$ is the same whatever $\mu$ is used to describe it. So if $\mu$ changes, $\lambda(\mu)$ must change to compensate. The rate is the :term[beta function]:

$$
\beta(\lambda) = \mu\frac{d\lambda}{d\mu} .
$$

:::::exercise{#ch7-beta title="The beta function of φ⁴ theory" kind="derivation"}
From the previous section, with the massless bubble, $\lambda(\mu) = \lambda_0 - \frac{3\lambda_0^2}{32\pi^2}\Big(\log\frac{\Lambda^2}{\mu^2} + 1\Big)$.

::::step{type="latex" prefix="\mu\frac{d\lambda}{d\mu} =" answer="\frac{3\lambda_0^2}{16\pi^2}||\frac{3\lambda^2}{16\pi^2}"}
Keep the bare coupling $\lambda_0$ and the cutoff $\Lambda$ fixed, and differentiate with respect to $\log\mu$.
::hint[$\mu\frac{d}{d\mu}\log\frac{\Lambda^2}{\mu^2} = -2$.]
::explain[To this order $\lambda_0^2 = \lambda^2$, so $\beta(\lambda) = \frac{3\lambda^2}{16\pi^2}$. The cutoff has gone: the beta function is finite.]
::::

::::step{type="choice"}
Check it another way. The prediction $-\mathcal M(Q) = \lambda(\mu) + \frac{3\lambda^2}{32\pi^2}\log\frac{Q^2}{\mu^2}$ must not depend on $\mu$. What does that give?

- [x] $\mu\frac{d\lambda}{d\mu} - \frac{3\lambda^2}{16\pi^2} = 0$ to this order: the same beta function
- [ ] $\mu\frac{d\lambda}{d\mu} = 0$: the coupling cannot change
- [ ] $\mu\frac{d\lambda}{d\mu} = -\frac{3\lambda^2}{16\pi^2}$
::explain[$\mu\frac{d}{d\mu}\log\frac{Q^2}{\mu^2} = -2$, so the second term changes by $-\frac{3\lambda^2}{16\pi^2}$ per unit of $\log\mu$. The first term must make up for it.]
::::
:::::

$$
\beta(\lambda) = \frac{3\lambda^2}{16\pi^2} .
$$

Read it physically. $\beta > 0$, so $\lambda(\mu)$ grows with $\mu$. The amplitude at momentum $Q$ is $-\mathcal M(Q) \approx \lambda(Q)$, up to small terms: set $\mu = Q$ in the milestone formula and the logarithm vanishes. So $\lambda(\mu)$ is the strength of the interaction as seen in collisions at energy $\mu$. In $\varphi^4$ theory, particles interact more strongly the harder they hit each other. $\lambda(\mu)$ is called a :term[running coupling].

This also explains why the scale $\mu$ is chosen near the energy of the process. With $\mu$ far from $Q$, the logarithm $\log(Q^2/\mu^2)$ is large, and the "small" correction may not be small. With $\mu\approx Q$, the large logarithms are absorbed into $\lambda(Q)$.

### Solving the flow

The beta function is a differential equation for $\lambda$ as a function of $\log\mu$. Write it as $\mu\frac{d\lambda}{d\mu} = b\lambda^2$ with $b = \frac{3}{16\pi^2}$, and $t = \log(\mu/\mu_0)$.

:::::exercise{#ch7-solve-running title="Solving the running" kind="derivation"}
::::step{type="latex" prefix="\frac{d}{dt}\Big(\frac1\lambda\Big) =" answer="-b"}
Rewrite $\frac{d\lambda}{dt} = b\lambda^2$ as an equation for $1/\lambda$.
::hint[$\frac{d}{dt}\frac1\lambda = -\frac{1}{\lambda^2}\frac{d\lambda}{dt}$.]
::::

::::step{type="latex" prefix="\lambda(t) =" answer="\frac{g}{1-bgt}"}
Integrate from $t = 0$, where $\lambda$ has its measured value $g = \lambda(\mu_0)$.
::explain[$\frac1\lambda = \frac1g - bt$, so $\lambda = \frac{g}{1 - bgt}$.]
::::

::::step{type="latex" prefix="\log\frac{\mu_{\text{pole}}}{\mu_0} =" answer="\frac{1}{bg}"}
At what scale $\mu_{\text{pole}}$ does $\lambda(\mu)$ become infinite?
::explain[The denominator vanishes at $t = 1/(bg)$, so $\mu_{\text{pole}} = \mu_0\,e^{1/(bg)}$.]
::::
:::::

$$
\lambda(\mu) = \frac{\lambda(\mu_0)}{1 - \frac{3\lambda(\mu_0)}{16\pi^2}\log\frac{\mu}{\mu_0}} .
$$

Expand the denominator and the first two terms are the one-loop result, $\lambda + b\lambda^2\log(\mu/\mu_0)$. The rest, $b^2\lambda^3\log^2 + \ldots$, is a sum of the *leading logarithms* of every order in perturbation theory, collected by solving the differential equation. It stays accurate when $b\lambda\log(\mu/\mu_0)$ is no longer small, as long as $\lambda$ itself stays small.

The solution blows up at

$$
\mu_{\text{pole}} = \mu_0\,e^{16\pi^2/3\lambda(\mu_0)},
$$

the :term[Landau pole]. Long before it, $\lambda$ is large and one loop is not enough, so the pole itself is not a reliable prediction. What it does say is that the theory cannot be valid to arbitrarily high energies with a nonzero coupling at low energies. For small $\lambda$ the pole is absurdly far away: with $\lambda = 1$, it is 23 orders of magnitude above $\mu_0$.

### The sign of the beta function

The sign of $\beta$ is the most important thing about a theory.

- **$\beta > 0$**, as in $\varphi^4$ theory and in QED. The coupling grows at high energy and shrinks at low energy. In QED, $\alpha$ runs from $1/137$ at the electron mass to about $1/128$ at 91 GeV, the mass of the $Z$ boson. The physical picture, derived in Chapter 11, is screening: virtual electron–positron pairs around a charge partly hide it, and a probe that comes closer sees more of the bare charge.
- **$\beta < 0$**, as in QCD, the theory of quarks and gluons. The coupling *shrinks* at high energy, :term[asymptotic freedom]: quarks inside a proton hit hard behave almost as free particles. At low energy the coupling grows, until perturbation theory fails at a few hundred MeV, the scale of the proton. Chapter 12 explains where the opposite sign comes from.

:::applet{#running-coupling title="Running couplings"}
- **φ⁴ grows slowly.** Start at $\lambda = 3$. Over three orders of magnitude in $\mu$ the coupling grows only to about 5. At low $\mu$ it falls, slowly, towards zero. :preset[Try it]{theory=phi4 g=3 mu=3}
- **The Landau pole.** Move $\mu$ up: the solid curve turns up steeply and ends at the red line, where $1 - b\lambda(\mu_0)\log(\mu/\mu_0) = 0$. The dashed curve, the first correction alone, grows only linearly in $\log\mu$. The two agree while $b\lambda(\mu_0)\log(\mu/\mu_0)$ is small, and part company as it approaches 1: there the leading logarithms of every order matter. :preset[Try it]{theory=phi4 g=3 mu=7}
- **Weak coupling pushes the pole away.** With $\lambda = 0.5$ the pole is $10^{46}$ times the reference scale. The pole moves exponentially, as $e^{16\pi^2/3\lambda}$. :preset[Try it]{theory=phi4 g=0.5 mu=20}
- **QED barely runs.** With the electron as the only charged particle, $\alpha$ goes from $1/137.04$ at 0.511 MeV to $1/134.5$ at the $Z$ mass. The measured value there, $1/128$, is larger because the muon, the tau and the quarks screen the charge too. The Landau pole is at about $10^{277}$ GeV, far beyond any scale where QED is the whole story. :preset[Try it]{theory=qed mu=1.96}
- **QCD runs the other way.** From $\alpha_s = 0.118$ at the $Z$ mass, the coupling falls at higher energy and grows at lower energy. At one loop it blows up near 0.09 GeV: below a few hundred MeV quarks are bound into hadrons, and perturbation theory does not apply. :preset[Try it]{theory=qcd mu=0}
:::

:::key
The renormalised coupling depends on the scale where it is defined, $\mu\,d\lambda/d\mu = \beta(\lambda)$, with $\beta = \frac{3\lambda^2}{16\pi^2}$ in $\varphi^4$ theory. Solving it sums the leading logarithms of all orders. A positive $\beta$ makes the coupling grow at high energy towards a Landau pole; a negative one, as in QCD, makes it weaken: asymptotic freedom.
:::

## Wilson's picture

### Integrating out short distances

So far, renormalisation has looked like a technique for removing infinities. Kenneth Wilson saw it differently, in terms of the lattice. Take a field on a lattice with spacing $a$, so the cutoff is $\Lambda\approx\pi/a$. Suppose you only care about physics at distances much larger than $a$, or momenta much smaller than $\Lambda$. Then do the path integral in two steps:

1. Split each field into slow modes, with $|k| < \Lambda/b$, and fast modes, with $\Lambda/b < |k| < \Lambda$, for some factor $b > 1$.
2. Integrate over the fast modes only. What is left is a path integral over the slow modes, with a new action.

The new action describes the same physics at long distances, with a smaller cutoff $\Lambda/b$. Its couplings are different: the fast modes, now gone, affected the slow ones, and their effect is folded into new values of $m^2$, $\lambda$, and also of couplings that were zero before, such as $\varphi^6$ or $(\partial\varphi)^4$. Repeat, and the couplings change step by step. This is the :term[renormalisation group]: the flow of the couplings of a theory as the cutoff is lowered.

Seen this way, the running of $\lambda(\mu)$ is the same flow seen from the other side. The infinities of the previous sections are not a disease. They are the statement that a coupling defined at one scale depends on everything between that scale and the cutoff.

### Block spins

On a lattice, the simplest way to look at longer distances is to replace each $2\times2$ block of sites by the average of its four values. The new lattice has half as many sites in each direction, and spacing $2a$. This is a :term[block-spin] transformation, a lattice version of step 2. After each step, the blocked configuration is drawn from some new distribution, with some new effective action. Repeating it reveals the flow.

It is hard to measure all the couplings of the new action. A simple stand-in is the correlation between neighbouring blocks, $r = \langle\varphi_x\varphi_{x+1}\rangle/\langle\varphi_x^2\rangle$, measured after each step. If the effective coupling between neighbours is strong, $r$ is close to 1. If neighbours are independent, $r$ is close to 0.

:::applet{#block-spin title="Block-spin renormalisation of a lattice field"}
- **Disordered flows to noise.** At $m^2 = -0.8$ the correlation length is a few sites. After each blocking, neighbouring blocks are further apart in units of the original lattice, so they are less correlated: $r$ falls step by step, and the maps look more and more like random noise. The flow runs towards the *high-temperature fixed point*, where neighbours are independent. :preset[Try it]{m2=-0.8 start=hot}
- **Ordered flows to uniform.** At $m^2 = -1.8$, starting from an ordered field, the field keeps one sign. Blocking averages away the small ripples and keeps the sign: $r$ rises towards 1, and the maps become a single colour. This is the *low-temperature fixed point*. From a random start, two domains of opposite sign can survive for a long time, and the wall between them pulls $r$ down at the coarsest levels. :preset[Try it]{m2=-1.8 start=cold}
- **The critical point stays put.** At $m^2 = -1.26$, wait for ten thousand sweeps or so: near the critical point large patches change slowly, and the averages need time. From $32^2$ to $8^2$, $r$ stays near 0.7 to 0.75, and the four maps look alike: patches of every size at every scale. The configuration is self-similar. This is the *critical fixed point*: blocking does not change the theory. The $4^2$ level, a lattice of 16 blocks, wanders most from run to run: it is close to the size of the whole box. :preset[Try it]{m2=-1.26 start=hot}
- **The first step is different.** Even at the critical point, $r$ changes between the original lattice and the first blocking. The first step washes out details at the scale of one lattice spacing. After that, only what survives at long distances is left.
- **Flows leave the critical point.** Change $m^2$ by small steps on either side of $-1.26$; earlier runs stay on the plot in grey. At $-1.2$, $r$ falls from about 0.64 at $32^2$ to 0.5 at $8^2$; at $-1.32$ it rises from 0.82 to 0.92. A small change of $m^2$ near the critical point grows with each blocking. :preset[Try it]{m2=-1.2 start=hot}
:::

### Fixed points

A :term[fixed point] of the renormalisation group is an action that the flow leaves unchanged. A theory at a fixed point looks the same at every scale, so it has no length scale of its own: the correlation length is either zero or infinite. There are three in the applet. The high-temperature one ($\xi = 0$, neighbours independent) and the ordered one are not very interesting. The critical one has $\xi = \infty$, and it is the critical point of [Chapter 6](/chapter/path-integrals#mass-is-an-inverse-length).

Near the critical fixed point, the couplings separate into two kinds. Some flow back towards the fixed point when you block, and their effect fades at long distances. Others flow away from it. In the applet, $m^2$ is of the second kind: a small distance from $-1.26$ grows with each blocking, until the theory is clearly ordered or disordered.

This is why the continuum limit of Chapter 6 needed tuning. A continuum quantum field theory, with a particle of mass $m \ll 1/a$, has a correlation length of very many lattice spacings. It lives close to the critical fixed point, and only the couplings that flow away from it need to be tuned to get there, here one: $m^2$. Everything else is forgotten by the flow. It is also why very different systems, such as a magnet, a liquid at its critical point and the lattice field of Chapter 6, can share the same long-distance behaviour: they flow to the same fixed point. This is called :term[universality].

### Relevant and irrelevant

Near a free theory, how each coupling flows follows from its dimension. Measure a coupling $g$ of mass dimension $[g]$ in units of the cutoff: $\hat g = g/\Lambda^{[g]}$ is a pure number. Lowering the cutoff by a factor $b$, with $g$ fixed, multiplies $\hat g$ by $b^{[g]}$.

- **$[g] > 0$: relevant.** $\hat g$ grows at long distances. The mass term, $[m^2] = 2$, is relevant. Its growth is the flow away from the critical point.
- **$[g] < 0$: irrelevant.** $\hat g$ shrinks at long distances, like $(E/\Lambda)^{-[g]}$ at energy $E$. A $\varphi^6$ coupling in $d = 4$ ($[g] = -2$) is irrelevant.
- **$[g] = 0$: marginal.** The dimension alone decides nothing, and the loops do: the beta function. In $\varphi^4$ theory $\beta > 0$, so at long distances $\lambda$ shrinks, slowly, as a logarithm.

These are :term[relevant operators] and irrelevant ones. Compare with power counting: the relevant and marginal couplings are exactly the ones allowed in a renormalisable theory. The two classifications are the same statement, seen from high energy (which couplings make divergences grow) and from low energy (which couplings survive).

:::key
Wilson's renormalisation group integrates out short-distance modes step by step, and follows how the couplings change. Fixed points are scale-invariant theories. Near one, relevant couplings ($[g] > 0$) grow at long distances and must be tuned, irrelevant ones ($[g] < 0$) fade away, and marginal ones are decided by the beta function.
:::

## Effective field theories

### Why the world looks renormalisable

Turn Wilson's picture around. Suppose the true theory of nature, at some very high scale $M$, is complicated and contains couplings of every kind. Run it down to an energy $E\ll M$. The irrelevant couplings shrink like powers of $E/M$, and what remains are the relevant and marginal ones: a renormalisable theory. The laws of physics at accessible energies look renormalisable not because nature requires it, but because they are seen from far below the scale of whatever lies underneath.

A theory written for energies below some scale, with all the couplings allowed by its symmetries, each suppressed by the appropriate power of $1/M$, is an :term[effective field theory]. In $\varphi^4$ language,

$$
\Lag = \frac12(\partial\varphi)^2 - \frac12m^2\varphi^2 - \frac{\lambda}{4!}\varphi^4 - \frac{c_6}{M^2}\varphi^6 - \ldots,
$$

with numbers $c_6, \ldots$ of order one. At energy $E$, the $\varphi^6$ term contributes in proportion to $(E/M)^2$. For most purposes it can be dropped. When precision demands, it is kept, with one more measured parameter. A non-renormalisable theory is useful as long as one stays well below $M$.

:::::exercise{#ch7-irrelevant title="How small is an irrelevant coupling?"}
::::step{type="number" answer="1e-6" tol="1%" prefix="\Big(\frac EM\Big)^2 ="}
A $\varphi^6$ interaction comes from new physics at $M = 1$ TeV. By what factor, relative to the renormalisable interactions, is its effect suppressed in an experiment at $E = 1$ GeV?
::explain[$(10^{-3})^2 = 10^{-6}$. Such effects are not zero, and precision experiments look for them, as hints of what lies at $M$.]
::::
:::::

### Fermi's theory

The first example in history is the weak interaction. Fermi described beta decay with a four-fermion contact interaction, of strength $G_F = 1.166\times10^{-5}$ GeV$^{-2}$. The coupling has dimension $-2$: Fermi's theory is non-renormalisable. It works very well at low energies, and its amplitudes grow like $G_FE^2$, which signals that it must fail near $E\sim G_F^{-1/2}\approx300$ GeV. Nature replaced it before then: at 80 GeV the $W$ boson appears, and the contact interaction turns out to be the exchange of a heavy particle, $G_F \propto g^2/m_W^2$, exactly as the propagator $1/(p^2 - m_W^2)\approx -1/m_W^2$ suggests for $p^2\ll m_W^2$. Gravity is in the same situation, with Newton's constant $G = 1/M_{\text{Pl}}^2$ and $M_{\text{Pl}}\approx10^{19}$ GeV: an effective field theory that works at all energies we can reach.

:::key
At energies well below a heavy scale $M$, irrelevant interactions are suppressed by powers of $E/M$. An effective field theory keeps all interactions allowed by symmetry and drops those too small to matter. Renormalisable theories are what is left at low energy. Non-renormalisable ones, such as Fermi's theory and gravity, are effective theories that announce the scale where they fail.
:::

## Check your understanding

:::::exercise{#ch7-degree title="Superficial degrees of divergence"}
Use $D = 4 - E$ for $\varphi^4$ theory in four dimensions.

::::step{type="number" answer="2" tol="0" prefix="D ="}
The two-loop "sunset" diagram corrects the propagator: two vertices joined by three lines. What is $D$?
::explain[$E = 2$, so $D = 2$. Check: $L = 2$ and $I = 3$ give $4\cdot2 - 2\cdot3 = 2$.]
::::

::::step{type="number" answer="-2" tol="0" prefix="D ="}
A one-loop diagram with six external lines: three vertices around a loop, two external lines at each. What is $D$?
::explain[$E = 6$, $D = -2$: the integral converges, like $\int d^4k/k^6$. It is a finite prediction of the theory.]
::::

::::step{type="number" answer="0" tol="0" prefix="D ="}
A two-loop correction to $2\to2$ scattering, two bubbles in a row. What is $D$?
::explain[$E = 4$, so $D = 0$: logarithmic, and absorbed by the same coupling renormalisation as at one loop.]
::::
:::::

:::::exercise{#ch7-renormalisable title="Which theories are renormalisable?"}
::::step{type="choice" multiple}
In $d = 4$ dimensions, which interactions are renormalisable?

- [x] $g\varphi^3$, with $[g] = 1$
- [x] $\lambda\varphi^4$, with $[\lambda] = 0$
- [ ] $c\,\varphi^6$, with $[c] = -2$
- [ ] Fermi's four-fermion interaction, with $[G_F] = -2$
::explain[Renormalisable means no coupling with negative mass dimension. $\varphi^3$ is even super-renormalisable. $\varphi^6$ and Fermi's theory are effective theories, valid below some scale.]
::::

::::step{type="number" answer="2" tol="0" prefix="[\lambda] ="}
In $d = 2$, as on the lattice of Chapter 6, what is the dimension of $\lambda$ in $\lambda\varphi^4$?
::explain[$[\lambda] = 4 - d = 2 > 0$. In two dimensions $\varphi^4$ is super-renormalisable, and $\lambda$ is relevant. Any $\varphi^{n}$ is renormalisable in $d = 2$, because $[\varphi] = 0$.]
::::
:::::

:::::exercise{#ch7-sign-beta title="Reading a beta function"}
::::step{type="choice"}
A theory has $\beta(g) = -\frac{7g^3}{16\pi^2}$. What does it do?

- [x] $g$ shrinks at high energy, where perturbation theory works better and better; it grows at low energy
- [ ] $g$ grows at high energy and has a Landau pole
- [ ] $g$ does not run, because $\beta$ is of order $g^3$
::explain[This is the form of the QCD beta function, with $7 = 11 - \frac23n_f$ for $n_f = 6$ quark flavours: asymptotic freedom.]
::::
:::::

:::::exercise{#ch7-landau-number title="How far is the Landau pole?"}
::::step{type="number" answer="22.9" tol="1%" prefix="\log_{10}\frac{\mu_{\text{pole}}}{\mu_0} ="}
In $\varphi^4$ theory, $\lambda(\mu_0) = 1$. At one loop, how many orders of magnitude above $\mu_0$ is the Landau pole?
::explain[$\log(\mu_{\text{pole}}/\mu_0) = 16\pi^2/3 = 52.6$, and $52.6/\log10 = 22.9$.]
::::
:::::

:::::exercise{#ch7-qed-number title="QED with one charged particle"}
With only the electron, QED gives $\frac{1}{\alpha(\mu)} = \frac{1}{\alpha(m_e)} - \frac{2}{3\pi}\log\frac{\mu}{m_e}$, with $1/\alpha(m_e) = 137.04$ and $m_e = 0.511$ MeV.

::::step{type="number" answer="134.5" tol="0.2%" prefix="\frac{1}{\alpha(m_Z)} ="}
What is $1/\alpha$ at $m_Z = 91.19$ GeV?
::explain[$\log(91.19/0.000511) = 12.09$, times $2/3\pi = 0.212$, gives 2.57. So $1/\alpha = 134.5$. The measured 128 includes all the other charged particles.]
::::
:::::

:::::exercise{#ch7-tuning title="How finely tuned is a light scalar?"}
A scalar with $\lambda = 1$ lives in a theory valid up to $\Lambda = 10^{19}$ GeV. Its mass shift is $\delta m^2 = \lambda\Lambda^2/32\pi^2$, and its physical mass is $m = 125$ GeV.

::::step{type="number" answer="31.3" tol="1%" prefix="\log_{10}\frac{\delta m^2}{m^2} ="}
How many orders of magnitude larger than $m^2$ is the shift?
::explain[$\delta m^2 = 10^{38}/316 = 3.2\times10^{35}$ GeV², and $m^2 = 1.56\times10^4$ GeV², so the ratio is $2\times10^{31}$. The bare $m_0^2$ must cancel the shift to 31 digits. The Higgs boson is such a scalar: why its mass is so small compared with $\Lambda$ is the *hierarchy problem*, one of the open questions of Chapter 12.]
::::
:::::

:::::exercise{#ch7-fermi-scale title="Where Fermi's theory breaks"}
::::step{type="number" answer="293" tol="1%" prefix="G_F^{-1/2} =" suffix="\text{ GeV}"}
With $G_F = 1.166\times10^{-5}$ GeV$^{-2}$, at what energy does $G_FE^2$ reach 1?
::explain[$E = (1.166\times10^{-5})^{-1/2}$ GeV $= 293$ GeV. Long before that, at 80 GeV, the $W$ boson appears.]
::::
:::::

## Summary

| Object | Meaning | Formula |
|---|---|---|
| $B(P)$ | one-loop bubble | $\frac{1}{16\pi^2}\int_0^1dx\big(\log\frac{\Lambda^2}{\Delta} - 1\big)$, $\Delta = m^2 + x(1-x)P_E^2$ |
| $\mathcal M$ at one loop | $2\to2$ in $\varphi^4$ | $-\lambda + \frac{\lambda^2}{2}\big(B(s) + B(t) + B(u)\big)$ |
| $D$ | superficial degree of divergence | $4L - 2I$; $4 - E$ in $\varphi^4$; $d - [\varphi]E - [g]V$ in general |
| $\Lambda$, $\varepsilon$ | regulators | $\log\Lambda^2 \leftrightarrow \frac{2}{\varepsilon} + \text{const}$ |
| $\lambda(\mu)$ | renormalised coupling | $-\mathcal M$ at $s = t = u = -\mu^2$ |
| $\delta m^2$ | mass shift | $\frac{\lambda}{2}\langle\varphi^2\rangle \approx \frac{\lambda\Lambda^2}{32\pi^2}$ |
| $\beta(\lambda)$ | beta function | $\mu\frac{d\lambda}{d\mu} = \frac{3\lambda^2}{16\pi^2}$ |
| $\lambda(\mu)$ solved | running coupling | $\frac{\lambda(\mu_0)}{1 - (3\lambda(\mu_0)/16\pi^2)\log(\mu/\mu_0)}$ |
| $[g]$ | coupling dimension | $> 0$ relevant, $= 0$ marginal, $< 0$ irrelevant |

Three ideas to carry forward:

1. Loops diverge, but only in a few amplitudes, fixed by power counting, and in a way that does not depend on the external momenta. Expressed in terms of measured couplings, predictions are finite and independent of the regulator.
2. Couplings depend on the scale at which they are measured. The beta function gives the rate: $\varphi^4$ and QED grow at high energy, QCD weakens. Solving the flow sums the large logarithms of every order.
3. Renormalisation is the physics of scales. Integrating out short distances makes couplings flow. Relevant couplings must be tuned, irrelevant ones fade, and what survives at low energy is a renormalisable effective theory.

**Next ([Chapter 8](/chapter/symmetry-breaking)):** the ordered phase of the lattice field, where $\langle\varphi\rangle\ne0$, is a vacuum that breaks a symmetry of the action. Chapter 8 develops spontaneous symmetry breaking for continuous symmetries: the Mexican-hat potential, massless Goldstone bosons, and the Higgs mechanism, in which a gauge field absorbs the Goldstone boson and becomes massive.
