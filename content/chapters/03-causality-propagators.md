---
number: 3
slug: causality-propagators
title: Causality and propagators
short: Propagators
part: I. Free scalar fields
summary: Commutators vanish outside the light cone; antiparticles are needed for this; Green's functions, the Feynman propagator, the iε prescription, and the Yukawa force.
---

[Chapter 2](/chapter/canonical-quantisation) quantised the field on a slice of constant time. That choice singles out a frame, so we owe a check: is the quantum theory really relativistic? In particular, can anything travel faster than light? This chapter answers the question, and on the way it builds the objects that the rest of the book is made of:

- the **amplitude** $D(x-y)$ for a particle created at $y$ to be found at $x$, which is *not* zero outside the light cone;
- **microcausality**: field operators at spacelike separation commute, so no measurement can send a signal faster than light;
- the reason a relativistic theory of charged particles **needs antiparticles**;
- **Green's functions**, the choice of contour around a pole, and the **Feynman propagator** $D_F$, the line in every Feynman diagram;
- a first look at **Euclidean time**, and the **Yukawa force** that comes from exchanging a massive particle.

## What causal must mean

Pick an event, say the origin. The events that a light signal from the origin can reach, or that can reach it, form the :term[light cone] $x^2 = t^2 - \mathbf x^2 = 0$. Inside it ($x^2>0$, :term[timelike]) are the future and the past of the origin. Outside it ($x^2<0$, :term[spacelike]) are the events no signal can connect to the origin. Chapter 0 showed that observers disagree about the time order of spacelike-separated events. If a cause at one could produce an effect at the other, some observer would see the effect first.

The obvious requirement is "a particle cannot get from one event to a spacelike-separated one". That fails already in ordinary quantum mechanics. Put a free particle at the point $\mathbf y$ at $t=0$. The amplitude to find it at $\mathbf x$ a moment later, $\langle\mathbf x|e^{-iHt}|\mathbf y\rangle$, is nonzero at every $\mathbf x$, however far away. With $H = \mathbf p^2/2m$ that is no surprise. Below we will see that the relativistic energy $H = \sqrt{\mathbf p^2+m^2}$ does not cure it.

But an amplitude is not a signal. To send a signal, Alice at $y$ must do something that changes the statistics of what Bob measures at $x$. In quantum mechanics "doing something" means measuring (or acting with) an observable $B$, and Bob measures an observable $A$. Suppose $A$ and $B$ commute. Bob's probability for outcome $a$ (projector $P_a$), after Alice measures $B$ (projectors $P_b$) on the state $\rho$, is

$$
\sum_b \operatorname{Tr}\big(P_a\,P_b\,\rho\,P_b\big) = \sum_b \operatorname{Tr}\big(P_b\,P_a\,P_b\,\rho\big) = \sum_b \operatorname{Tr}\big(P_a\,P_b\,\rho\big) = \operatorname{Tr}(P_a\,\rho) .
$$

The middle step moves $P_b$ through $P_a$, which is allowed because they commute; then $\sum_b P_b = 1$. Bob's statistics are exactly what they would have been if Alice had done nothing. If $A$ and $B$ do not commute, the middle step fails and Alice can, in general, signal.

:::key
In quantum mechanics, causality is a statement about **commutators**, not amplitudes: observables at spacelike separation must commute. Amplitudes may leak outside the light cone, as long as no measurement can detect the leak.
:::

## The amplitude to propagate

### Definition

The field operator $\varphi(y)$ acting on the vacuum creates a particle at $y$ ([Chapter 2](/chapter/canonical-quantisation#where-is-the-particle)), and $\langle0|\varphi(x)$ absorbs one at $x$. So the amplitude for a particle created at $y$ to be found at $x$ is

$$
D(x-y) \equiv \langle0|\varphi(x)\,\varphi(y)|0\rangle .
$$

This is our first :term[propagator]. Substitute the mode expansion. Only the $a\,a^\dagger$ term survives between two vacua, and $\langle0|a_{\mathbf p}a^\dagger_{\mathbf q}|0\rangle = (2\pi)^3\delta^3(\mathbf p-\mathbf q)$ removes one integral:

$$
D(x-y) = \int\frac{d^3p}{(2\pi)^3}\,\frac{1}{2E_{\mathbf p}}\;e^{-ip\cdot(x-y)}, \qquad p^0 = E_{\mathbf p}.
$$

The measure is the invariant one, $d^3p/2E$, and $p\cdot(x-y)$ is a scalar. So $D$ is Lorentz invariant: it can depend only on the invariant $(x-y)^2$ and, inside the light cone, on whether $x$ is later or earlier than $y$ (no boost changes that). To evaluate it, pick the most convenient frame for each kind of separation.

### Outside the light cone

If $x-y$ is spacelike, there is a frame in which $x^0 = y^0$. Then $x-y = (0,\mathbf r)$, and only the spatial integral is left.

:::::exercise{#ch3-equal-time title="D at equal times" kind="derivation"}
Use spherical coordinates around $\mathbf r$, with $\mathbf p\cdot\mathbf r = pr\cos\theta$.

::::step{type="choice"}
What does the angular integral $\int d\Omega\; e^{ipr\cos\theta}$ give?

- [x] $4\pi\,\dfrac{\sin pr}{pr}$
- [ ] $4\pi$
- [ ] $2\pi\,\dfrac{\cos pr}{pr}$
:::explain
$\int_0^{2\pi}d\phi\int_{-1}^{1}d(\cos\theta)\,e^{ipr\cos\theta} = 2\pi\,\frac{e^{ipr}-e^{-ipr}}{ipr} = 4\pi\,\frac{\sin pr}{pr}$. So
$$
D(0,\mathbf r) = \frac{1}{(2\pi)^3}\int_0^\infty p^2\,dp\;\frac{4\pi\sin pr}{pr}\,\frac{1}{2E_{\mathbf p}} = \frac{1}{4\pi^2 r}\int_0^\infty dp\;\frac{p\,\sin pr}{\sqrt{p^2+m^2}} .
$$
:::
::::

::::step{type="latex" prefix="D(0,\mathbf r)\big|_{m=0} = \frac{1}{4\pi^2 r}\int_0^\infty \sin(pr)\,dp =" answer="\frac{1}{4\pi^2r^2}"}
For a massless field the integrand is just $\sin pr$. With a gentle damping factor $e^{-\epsilon p}$ (and $\epsilon\to0$ at the end), $\int_0^\infty\sin(pr)\,dp = 1/r$. What is $D$?
:::explain
$D = 1/(4\pi^2r^2)$: positive, real, and falling only as a power of the distance. For $m>0$ the integral is a standard one:
$$
D(x-y) = \frac{m}{4\pi^2 r}\,K_1(mr), \qquad r = \sqrt{-(x-y)^2}.
$$
$K_1$ is a *modified Bessel function*. All we need is how it behaves: $K_1(z)\approx 1/z$ for small $z$ (so $D\approx 1/4\pi^2r^2$, as for $m=0$), and $K_1(z)\approx\sqrt{\pi/2z}\,e^{-z}$ for large $z$.
:::
::::
:::::

At large distance,

$$
D(x-y) \;\approx\; \frac{m^{1/2}}{2(2\pi r)^{3/2}}\;e^{-mr} \qquad (mr\gg1).
$$

The amplitude outside the light cone is **not zero**. It is real, positive, and dies off exponentially over one :term[Compton wavelength] $1/m$. This is the same smearing as in [Chapter 2](/chapter/canonical-quantisation#where-is-the-particle): a relativistic particle cannot be localised better than about $1/m$, so a particle created at $y$ already has a tail reaching that far, in every frame.

:::aside{title="In code"}
At spacelike separation, `D = m * scipy.special.k1(m * r) / (4 * np.pi**2 * r)`. The applet below uses the same closed forms, with `k1`, `j1` and `y1` from a small TypeScript module.
:::

### Inside the light cone

If $x-y$ is timelike, pick the frame in which $\mathbf x = \mathbf y$, so $x-y = (t,\mathbf 0)$ with $\tau = |t|$ the proper time between the events. The integral is now over $e^{-iE_{\mathbf p}t}$, and the answer involves the ordinary Bessel functions $J_1$ and $Y_1$, which oscillate like damped cosines:

$$
D(x-y) = \frac{m}{8\pi\tau}\Big[\,Y_1(m\tau) + i\,\operatorname{sgn}(t)\,J_1(m\tau)\Big], \qquad \tau = \sqrt{(x-y)^2}.
$$

For $m\tau\gg1$ this behaves like $e^{-imt}/t^{3/2}$: a particle at rest has energy $m$, so its amplitude rotates at frequency $m$ while it spreads. Two features matter below. Inside the cone $D$ has an **imaginary part**, and that part changes sign between the future ($t>0$) and the past ($t<0$). On the cone itself there is also a singular term proportional to $\delta\big((x-y)^2\big)$, again imaginary and odd in $t$.

:::applet{#propagator-map title="The amplitude D(x) over spacetime"}
- **Re D leaks out.** With "Re D" shown, the colour extends outside the dashed light cone and fades over a distance of about $1/m$. Raise $m$: the leak shrinks. On the slice plot at $t=0$, the curve at large $|x|$ runs parallel to the dashed $e^{-m\rho}$ slope. :preset[Try it]{part=re m=1 t=0 x=2.5}
- **Im D does not.** Switch to "Im D". Outside the cone it is exactly zero: background colour, and no curve on the slice. All of it sits inside the cone and on the cone itself (the solid line). :preset[Try it]{part=im m=1 t=0 x=2.5}
- **Future versus past.** Put the probe inside the cone at $t>0$, then move the slice to $-t$. Re D is the same; Im D flips sign. The readout $2i\,\mathrm{Im}\,D$ is the commutator of the next section. :preset[Try it]{part=im m=1 t=3 x=1}
- **Massless field.** Set $m=0$. Outside the cone Re D falls only like $1/x^2$. Im D vanishes everywhere except *on* the cone: a massless disturbance travels exactly at the speed of light and leaves nothing behind. :preset[Try it]{part=re m=0 t=0 x=2.5}
- **Rings inside the cone.** With $m=2$ or more, Re D and Im D oscillate along the time axis at frequency $m$ (the dips on the log plot are the zeros of $J_1$ and $Y_1$). :preset[Try it]{part=re m=2 t=4 x=0}
:::

## Microcausality

Measurements are made with observables built from the field, so the question from the first section becomes: what is $[\varphi(x),\varphi(y)]$ at spacelike separation?

:::::exercise{#ch3-commutator title="The commutator is 2i Im D" kind="derivation"}
::::step{type="choice"}
Substitute the mode expansions into $[\varphi(x),\varphi(y)]$. Only commutators $[a_{\mathbf p},a^\dagger_{\mathbf q}]$ and $[a^\dagger_{\mathbf p},a_{\mathbf q}]$ survive, and these are numbers. What does that imply?

- [x] The commutator is a number (times the identity), so it equals its vacuum expectation value $\langle0|[\varphi(x),\varphi(y)]|0\rangle = D(x-y) - D(y-x)$
- [ ] The commutator vanishes everywhere
- [ ] The commutator depends on which state the system is in
:::explain
Because it is a number, the same answer holds in *every* state, not just the vacuum.
:::
::::

::::step{type="choice"}
How is $D(y-x)$ related to $D(x-y)$?

- [x] $D(y-x) = D(x-y)^*$, because $\langle0|\varphi(y)\varphi(x)|0\rangle$ is the complex conjugate of $\langle0|\varphi(x)\varphi(y)|0\rangle$ for a Hermitian field
- [ ] $D(y-x) = D(x-y)$ always
- [ ] $D(y-x) = -D(x-y)$
::::

::::step{type="latex" prefix="D(x-y) = u + iv \;\Rightarrow\; [\varphi(x),\varphi(y)] = D - D^* =" answer="2iv"}
Write $D(x-y) = u+iv$ with $u$, $v$ real. What is the commutator?
:::explain
$$
[\varphi(x),\varphi(y)] = 2i\,\operatorname{Im}D(x-y).
$$
Only the imaginary part of the amplitude matters for causality.
:::
::::

::::step{type="choice"}
Why does $\operatorname{Im}D$ vanish at spacelike separation?

- [x] For spacelike $x-y$, a continuous Lorentz transformation turns $x-y$ into $-(x-y)$. $D$ is invariant, so $D(x-y) = D(y-x) = D(x-y)^*$: it is real
- [ ] Because $D$ itself is zero outside the light cone
- [ ] Because the field has a mass
:::explain
In the equal-time frame this is just a rotation by $180°$, which sends $\mathbf r\to-\mathbf r$. Inside the cone, no boost or rotation reverses the sign of $t$, so $D(x-y)\neq D(y-x)$ and the commutator survives.
:::
::::
:::::

The result is called :term[microcausality]:

$$
[\varphi(x),\varphi(y)] = 0 \qquad\text{whenever } (x-y)^2<0 .
$$

The conjugate momentum $\pi = \dot\varphi$ and every local product of fields inherit it. So *every* local observable at $x$ commutes with every local observable at a spacelike-separated $y$, and by the argument of the first section no measurement can signal outside the light cone. Two things deserve stress.

- The amplitude $D$ is nonzero outside the cone, yet the commutator vanishes. The two pieces $D(x-y)$ and $D(y-x)$ are each nonzero, and they **cancel**.
- Chapter 2 imposed only the *equal-time* commutator $[\varphi(\mathbf x),\varphi(\mathbf y)] = 0$. Lorentz invariance of $D$ promotes it to every spacelike separation, in every frame. The frame we chose for quantisation left no trace.

:::key
The amplitude for a particle to propagate outside the light cone is nonzero, but the commutator of the fields there is exactly zero: $[\varphi(x),\varphi(y)] = 2i\,\mathrm{Im}\,D(x-y)$, and $D$ is real at spacelike separation. Microcausality, not vanishing amplitudes, is what makes QFT causal.
:::

## Why antiparticles are required

For a real field the cancellation was between $D(x-y)$ and $D(y-x)$, both made from the same ladder operators. A complex field shows what each piece means. With the expansion of [Chapter 2](/chapter/canonical-quantisation#complex-fields-and-antiparticles),

$$
\psi(x) = \int\frac{d^3p}{(2\pi)^3}\,\frac{1}{\sqrt{2E_{\mathbf p}}}\Big(b_{\mathbf p}\,e^{-ip\cdot x} + c^\dagger_{\mathbf p}\,e^{+ip\cdot x}\Big),
$$

the same steps give

$$
[\psi(x),\psi^\dagger(y)] = \underbrace{\int\frac{d^3p}{(2\pi)^3\,2E_{\mathbf p}}\,e^{-ip\cdot(x-y)}}_{\text{from }[b,\,b^\dagger]:\;D(x-y)} \;-\; \underbrace{\int\frac{d^3p}{(2\pi)^3\,2E_{\mathbf p}}\,e^{+ip\cdot(x-y)}}_{\text{from }[c,\,c^\dagger]:\;D(y-x)} .
$$

The first term is the amplitude for a **particle** to go from $y$ to $x$. The second is the amplitude for an **antiparticle** to go from $x$ to $y$. Both carry charge in the same direction: a $+1$ charge arriving at $x$ and a $-1$ charge leaving $x$ change the charge at $x$ in the same way. Outside the light cone the two amplitudes are equal, so they cancel.

Now try to build a charged field without antiparticles: keep only the $b$ term. Then $[\psi(x),\psi^\dagger(y)] = D(x-y)$, which is nonzero outside the light cone, and so is the commutator of the charge densities at spacelike points. A measurement of charge here would disturb a measurement of charge over there, faster than light. The only way to restore causality is to add a second set of quanta with **opposite charge** and **exactly the same mass**, so that their amplitude cancels the first.

:::key
For a charged field, microcausality needs the antiparticle amplitude to cancel the particle amplitude outside the light cone. Antiparticles, with opposite charge and identical mass, are not optional extras: they are required by relativity plus quantum mechanics.
:::

## How a field responds to a source

### Green's functions

So far the field has been free. The simplest way to disturb it is an external source, $\Lag\supset J(x)\varphi(x)$, where $J$ is a given function (a classical charge density, or a laser that drives the field). The field equation becomes

$$
(\Box + m^2)\,\varphi(x) = J(x) .
$$

The equation is linear, so the response to any source is a sum of responses to point-like kicks. A :term[Green's function] is the response to a kick at a single event: $(\Box+m^2)\,G(x) = \delta^4(x)$. Then

$$
\varphi(x) = \varphi_0(x) + \int d^4y\;G(x-y)\,J(y),
$$

where $\varphi_0$ is any free solution.

:::aside{title="In code"}
A Green's function is the impulse response of a linear filter. The response to any input is the convolution, as in `np.convolve(J, G)` or `scipy.signal.lfilter`.
:::

### A pole on the real axis

In momentum space, $\Box\to-p^2$, so $\tilde G(p) = -1/(p^2-m^2)$. Doing the $p^0$ integral first,

$$
G(x) = \int\frac{d^3p}{(2\pi)^3}\,e^{i\mathbf p\cdot\mathbf x}\int\frac{dp^0}{2\pi}\;\frac{-\,e^{-ip^0t}}{(p^0-E_{\mathbf p})(p^0+E_{\mathbf p})} .
$$

The $p^0$ integral runs straight into two poles, at $p^0 = \pm E_{\mathbf p}$: these are the free oscillation frequencies of the mode. As written, it is undefined. To make sense of it, the contour must pass either above or below each pole, and there are four choices. They are not equally good approximations to one answer; they are four different answers. Any two differ by the contributions of the poles, which are $e^{\mp iE_{\mathbf p}t}$, solutions of the *free* equation. Adding a free solution to a Green's function gives another Green's function. So:

:::key
The choice of contour around the poles **is** the choice of boundary condition: which free waves are present before and after the kick. The equation $(\Box+m^2)G=\delta^4$ alone does not fix it.
:::

### The retarded propagator

The physical choice for a classical response is "nothing happens before the kick". For $t<0$, $e^{-ip^0t}$ decays in the *upper* half plane (where $\operatorname{Im}p^0>0$), so we may close the contour there. If the contour passes **above both poles**, the closed loop contains no pole and the integral is zero for every $t<0$. For $t>0$ we close below and pick up both poles. Mode by mode the result is

$$
G_{\mathbf p}(t) = \theta(t)\,\frac{\sin E_{\mathbf p}t}{E_{\mathbf p}} ,
$$

which is exactly the motion of a unit-mass oscillator of frequency $E_{\mathbf p}$ after a unit kick at $t=0$. Kick the field, and every mode rings.

In the quantum theory the same object appears as a commutator. Define the :term[retarded propagator]

$$
D_R(x-y) = \theta(x^0-y^0)\,\langle0|[\varphi(x),\varphi(y)]|0\rangle = \int\frac{d^4p}{(2\pi)^4}\;\frac{i\,e^{-ip\cdot(x-y)}}{p^2-m^2}\Bigg|_{\text{contour above both poles}} .
$$

It satisfies $(\Box+m^2)D_R = -i\delta^4$, so $G_R = iD_R$. In a free theory with a source, the expectation value of the field is exactly

$$
\langle\varphi(x)\rangle = i\int d^4y\;D_R(x-y)\,J(y).
$$

The response of the quantum field to a push is the commutator of the field with itself. This is the first example of a general rule, *linear response*: response functions are retarded commutators.

Now combine this with microcausality. $D_R$ contains $\theta(x^0-y^0)$, so it vanishes in the past of the source; it contains the commutator, so it vanishes outside the light cone. **The response to a source at $y$ is confined to the future light cone of $y$.** This is the rigorous version of the claim at the end of [Chapter 1](/chapter/classical-fields#what-actually-limits-the-speed) that the front of any disturbance moves at exactly the speed of light. In position space,

$$
G_R(x) = \frac{\theta(t)}{2\pi}\,\delta(x^2) \;-\; \theta(t)\,\theta(x^2)\,\frac{m\,J_1(m\tau)}{4\pi\tau} .
$$

The first term is a sharp front on the light cone. The second is a wake *inside* the cone that rings at frequency $m$. For $m=0$ the wake is absent: a flash of light passes and is gone. This is the ringing tail you saw behind the pulse in the [lattice applet](/chapter/classical-fields#wave-packets-and-why-they-spread).

:::applet{#contour title="Contours, poles and boundary conditions"}
- **Retarded.** Choose "Retarded". For $t<0$ the closing arc is above, and no pole is inside: $G=0$. For $t>0$ both poles are inside, and $G = -i\sin(Et)/E$, the kicked oscillator (times $-i$, because this is $D_R$ and $G_R = iD_R$). :preset[Try it]{presc=retarded view=contour t=2}
- **Advanced.** The mirror image: the field rings *before* the kick and is silent afterwards. A valid solution of the equation, but not a sensible response. :preset[Try it]{presc=advanced view=contour t=-2}
- **Feynman.** Pass above $+E$ and below $-E$. For $t>0$ only $e^{-iEt}$ survives (positive frequency, moving forward in time); for $t<0$ only $e^{+iEt}$. $|G|$ is constant: no switching on and off. :preset[Try it]{presc=feynman view=contour t=2}
- **Flip one pole at a time.** Every pair of choices differs by one pole's contribution, $e^{\mp iEt}/2E$: a free solution. The jump in slope at $t=0$ is the same for all four, which is what makes each of them a Green's function.
- **Shifted poles.** Switch "Draw as" to "Shifted poles". Passing *above* a pole is the same as moving the pole slightly *below* the real axis and integrating straight along it. That is the $i\epsilon$ trick of the next section. :preset[Try it]{presc=feynman view=ieps}
:::

## Time ordering and the Feynman propagator

### Why another propagator

Chapter 4 builds perturbation theory. There, interactions act one after another in time, and the quantities that appear are not plain products of fields but :term[time-ordered products]: operators sorted so that later times stand to the left,

$$
T\,\varphi(x)\varphi(y) = \theta(x^0-y^0)\,\varphi(x)\varphi(y) + \theta(y^0-x^0)\,\varphi(y)\varphi(x).
$$

Its vacuum expectation value is the :term[Feynman propagator]

$$
D_F(x-y) \equiv \langle0|T\,\varphi(x)\varphi(y)|0\rangle = \theta(x^0-y^0)\,D(x-y) + \theta(y^0-x^0)\,D(y-x).
$$

Read it as: whichever event is earlier, the particle is created there and absorbed at the later one. It always travels forward in time. For a complex field, $\langle0|T\psi(x)\psi^\dagger(y)|0\rangle$ is a particle going from $y$ to $x$ when $y$ is earlier, and an *antiparticle* going from $x$ to $y$ when $x$ is earlier.

Is time ordering Lorentz invariant? For timelike separation every observer agrees on the order. For spacelike separation they do not, but there the two orderings give the same answer, because the fields commute. Microcausality is what makes $D_F$ a Lorentz-invariant object.

### The iε prescription

The Feynman propagator has a compact form in momentum space:

$$
D_F(x-y) = \int\frac{d^4p}{(2\pi)^4}\;\frac{i\,e^{-ip\cdot(x-y)}}{p^2-m^2+i\epsilon}, \qquad \epsilon\to0^+ .
$$

The small $+i\epsilon$ is the :term[iε prescription]{#i-epsilon-prescription}. It moves the poles off the real axis, which picks the contour without drawing one.

:::::exercise{#ch3-residue title="D_F from its poles" kind="derivation"}
Take $x-y = (t,\mathbf x)$ and do the $p^0$ integral first: $I(t) = \int\frac{dp^0}{2\pi}\,\frac{i\,e^{-ip^0t}}{(p^0)^2-E_{\mathbf p}^2+i\epsilon}$.

::::step{type="choice"}
Where are the poles? (Solve $(p^0)^2 = E^2 - i\epsilon$ for small $\epsilon$.)

- [x] At $p^0 = E - i\epsilon'$ (just below the axis) and $p^0 = -E + i\epsilon'$ (just above), with $\epsilon' = \epsilon/2E$
- [ ] Both just below the axis
- [ ] Both just above the axis
:::explain
So the real-axis contour passes *above* the pole at $+E$ and *below* the pole at $-E$: the Feynman contour of the applet.
:::
::::

::::step{type="latex" prefix="\operatorname{Res}_{p^0=E}\;\frac{1}{(p^0-E)(p^0+E)} =" answer="\frac{1}{2E}"}
What is the residue of $\frac{1}{(p^0)^2-E^2}$ at $p^0 = E$ (with $\epsilon\to0$)?
::::

::::step{type="choice"}
For $t>0$, in which half plane can the contour be closed with a large arc that contributes nothing?

- [x] The lower half plane: with $p^0 = -iR$, $e^{-ip^0t} = e^{-Rt}\to0$. It encloses the pole at $+E$
- [ ] The upper half plane: it encloses the pole at $-E$
- [ ] Either: the arc never contributes
::::

::::step{type="latex" prefix="I(t>0) = (-2\pi i)\cdot\frac{i}{2\pi}\cdot\frac{1}{2E}\,e^{-iEt} = C\,e^{-iEt},\quad C =" answer="\frac{1}{2E}"}
The lower loop runs clockwise, so it gives $-2\pi i$ times the residue of the integrand. What is the coefficient $C$?
:::explain
So $I(t) = e^{-iE_{\mathbf p}t}/2E_{\mathbf p}$ for $t>0$, and the remaining $\int d^3p/(2\pi)^3\,e^{i\mathbf p\cdot\mathbf x}$ turns this into $\int\frac{d^3p}{(2\pi)^3 2E}e^{-ip\cdot x} = D(x)$. For $t<0$, close above around $-E$; the loop runs anticlockwise and gives $e^{+iE_{\mathbf p}t}/2E_{\mathbf p}$, which turns into $D(-x)$. Together:
$$
\int\frac{d^4p}{(2\pi)^4}\;\frac{i\,e^{-ip\cdot x}}{p^2-m^2+i\epsilon} = \theta(x^0)D(x) + \theta(-x^0)D(-x) = D_F(x).
$$
:::
::::
:::::

That is the milestone of the chapter. In momentum space the propagator is simply

$$
\tilde D_F(p) = \frac{i}{p^2-m^2+i\epsilon},
$$

with poles at $p^0 = \pm(E_{\mathbf p}-i\epsilon')$: the positive-energy pole just below the real axis, the negative-energy pole just above. Every internal line of every Feynman diagram in Part II is this expression.

:::::exercise{#ch3-green title="D_F is a Green's function" kind="derivation"}
::::step{type="choice"}
Using $\Box = \partial_t^2 - \nabla^2$ and $p^2 = (p^0)^2-\mathbf p^2$, what is $(\Box+m^2)\,e^{-ip\cdot x}$?

- [x] $-(p^2-m^2)\,e^{-ip\cdot x}$
- [ ] $(p^2+m^2)\,e^{-ip\cdot x}$
- [ ] $(p^2-m^2)\,e^{-ip\cdot x}$
::::

::::step{type="choice"}
So $(\Box+m^2)D_F(x) = -i\int\frac{d^4p}{(2\pi)^4}\,\frac{p^2-m^2}{p^2-m^2+i\epsilon}\,e^{-ip\cdot x}$. As $\epsilon\to0$, this is:

- [x] $-i\,\delta^4(x)$
- [ ] $0$, because $D_F$ is built from free solutions
- [ ] $i\,\delta^4(x)$
:::explain
The ratio tends to 1, and $\int\frac{d^4p}{(2\pi)^4}e^{-ip\cdot x} = \delta^4(x)$. So $(\Box+m^2)D_F = -i\delta^4$: $D_F$ is a Green's function, with the Feynman boundary condition. In position space the delta comes from the time derivatives hitting the step functions in $T$: they produce $\delta(x^0)$ times the equal-time commutator $[\pi,\varphi] = -i\delta^3$. The Green's-function property is the canonical commutator in disguise.
:::
::::
:::::

### Off shell

In $\tilde D_F(p)$ the 4-momentum $p$ is integrated over *all* values, not only those with $p^2 = m^2$. A real particle is always :term[on shell]. The momentum on an internal line of a diagram generally is not: it is :term[off shell], and the line is often called a *virtual particle*. The propagator is largest near the shell, $p^2\approx m^2$, where it has its pole. Far off shell it is small, so virtual particles far from the shell contribute little. The [last section](/chapter/causality-propagators#forces-from-exchange) shows a virtual particle at work: one that carries momentum but no energy.

### Four prescriptions

All four have the form $\int\frac{d^4p}{(2\pi)^4}\frac{i\,e^{-ip\cdot x}}{\text{denominator}}$, and all satisfy $(\Box+m^2)G = -i\delta^4$. "Poles" says where the poles sit once the $i\epsilon$ has moved them off the axis.

| Prescription and poles | Denominator | Position space | Used for |
|---|---|---|---|
| Retarded: both below | $(p^0+i\epsilon)^2 - \mathbf p^2 - m^2$ | $\theta(t)\,\langle[\varphi(x),\varphi(0)]\rangle$ | response to sources |
| Advanced: both above | $(p^0-i\epsilon)^2 - \mathbf p^2 - m^2$ | $-\theta(-t)\,\langle[\varphi(x),\varphi(0)]\rangle$ | final-state conditions (rarely) |
| Feynman: $+E$ below, $-E$ above | $p^2-m^2+i\epsilon$ | $\langle T\varphi(x)\varphi(0)\rangle$ | Feynman diagrams |
| Anti-Feynman: $+E$ above, $-E$ below | $p^2-m^2-i\epsilon$ | $-D_F^*$ | complex-conjugate amplitudes |

The retarded propagator vanishes for $t<0$ and the advanced one for $t>0$; the Feynman pair vanish for neither.

:::key
A propagator is a Green's function of the Klein–Gordon operator plus a boundary condition, and the boundary condition is the route around the poles. Retarded: causal response, zero before the source. Feynman: positive frequencies forward in time, negative frequencies backward; in momentum space $i/(p^2-m^2+i\epsilon)$.
:::

## Wick rotation: a first look

Look again at where the Feynman poles sit: $+E-i\epsilon'$ in the fourth quadrant of the complex $p^0$ plane, $-E+i\epsilon'$ in the second. The first and third quadrants are empty. So the contour along the real axis can be swung anticlockwise by $90°$, onto the imaginary axis, without crossing a pole. On the imaginary axis write $p^0 = ip^4$, with $p^4$ real. Then

$$
p^2 = (p^0)^2 - \mathbf p^2 = -\big((p^4)^2 + \mathbf p^2\big) \equiv -p_E^2, \qquad dp^0 = i\,dp^4,
$$

and the momentum-space Feynman propagator becomes

$$
\int\frac{dp^0\,d^3p}{(2\pi)^4}\;\frac{i}{p^2-m^2+i\epsilon}\;\longrightarrow\;\int\frac{d^4p_E}{(2\pi)^4}\;\frac{1}{p_E^2+m^2} .
$$

This is the :term[Wick rotation]. The result has no poles, no $i\epsilon$ and no oscillating signs. It is the propagator of a field in four-dimensional *Euclidean* space, where all four directions are alike. Rotating time as well, $t = -i\tau$, turns the whole quantum field theory into something that looks like statistical mechanics. [Chapter 6](/chapter/path-integrals#euclidean-time) uses this to turn path integrals into sums over configurations with positive weights, which a computer can sample.

The $i\epsilon$ is exactly the information that says which way to rotate. The other prescriptions cannot be rotated this way: the retarded poles, for instance, sit in the third and fourth quadrants, and the rotation would sweep through one of them.

## Forces from exchange

### Two static sources

Put two fixed, point-like sources in the field, $J(\mathbf x) = g\,\delta^3(\mathbf x-\mathbf x_1) + g\,\delta^3(\mathbf x-\mathbf x_2)$, constant in time. Each one disturbs the field around it; each feels the disturbance made by the other. The result is a force between them.

For static $J$ the field is static too, and the field equation reduces to $(-\nabla^2+m^2)\varphi = J$. In Fourier space, $\nabla\to i\mathbf k$:

$$
\tilde\varphi(\mathbf k) = \frac{\tilde J(\mathbf k)}{\mathbf k^2+m^2} .
$$

Compare with the Feynman propagator at $p = (0,\mathbf k)$: $\frac{i}{p^2-m^2} = \frac{-i}{\mathbf k^2+m^2}$. The same denominator appears. The field between the sources is the propagator for a quantum that carries momentum $\mathbf k$ but **no energy**: $p^2 = -\mathbf k^2 < 0$, so it is far off shell. No real particle could do this; a virtual one does.

:::::exercise{#ch3-yukawa title="The field of a point source" kind="derivation"}
For a single source $g\,\delta^3(\mathbf x)$, $\tilde J = g$, and $\varphi(\mathbf r) = g\,G(r)$ with $G(r) = \int\frac{d^3k}{(2\pi)^3}\frac{e^{i\mathbf k\cdot\mathbf r}}{\mathbf k^2+m^2}$. The angular integral (as in the first derivation) gives
$$
G(r) = \frac{1}{2\pi^2 r}\int_0^\infty\frac{k\sin kr}{k^2+m^2}\,dk = \frac{1}{4\pi^2 i\,r}\int_{-\infty}^{\infty}\frac{k\,e^{ikr}}{(k-im)(k+im)}\,dk ,
$$
where the integrand is even, which allows the range to be doubled and $\sin$ to be replaced by $e^{ikr}/i$.

::::step{type="choice"}
For $r>0$, where should the contour be closed, and which pole does it pick up?

- [x] Upper half plane ($e^{ikr}$ decays when $\operatorname{Im}k>0$); the pole at $k = im$
- [ ] Lower half plane; the pole at $k=-im$
- [ ] Neither: the integrand has no poles
::::

::::step{type="latex" prefix="e^{ikr}\big|_{k=im} = e^{\,\square},\qquad \square =" answer="-mr"}
What is the exponent of $e^{ikr}$ at the pole?
::explain[This is where the exponential decay of the force comes from: a pole at imaginary momentum $im$.]
::::

::::step{type="latex" prefix="G(r) = \frac{1}{4\pi^2 i\,r}\cdot 2\pi i\cdot\frac{im\,e^{-mr}}{2im} =" answer="\frac{e^{-mr}}{4\pi r}"}
The residue of $\frac{k\,e^{ikr}}{(k-im)(k+im)}$ at $k=im$ is $\frac{im\,e^{-mr}}{2im}$, and the loop runs anticlockwise. Simplify.
:::explain
$$
\varphi(\mathbf r) = \frac{g}{4\pi r}\,e^{-mr}.
$$
For $m=0$ this is the Coulomb field of a point charge, $g/4\pi r$. The mass makes it die off over a distance $1/m$.
:::
::::
:::::

### The energy, and the Yukawa potential

For static fields the energy is $E = -L = \int d^3x\big[\tfrac12(\nabla\varphi)^2 + \tfrac12m^2\varphi^2 - J\varphi\big]$. Integrate the gradient term by parts and use the field equation, $(-\nabla^2+m^2)\varphi = J$:

$$
E = \int d^3x\,\Big[\tfrac12\,\varphi\,(-\nabla^2+m^2)\varphi - J\varphi\Big] = -\frac12\int d^3x\;J\,\varphi .
$$

Write $\varphi = \varphi_1 + \varphi_2$, the fields of the two sources. The terms $J_1\varphi_1$ and $J_2\varphi_2$ are each source's energy in its own field. They do not depend on the separation (and are infinite for point sources: another divergence for [Chapter 7](/chapter/renormalisation)). The cross terms are equal, and give the interaction energy

$$
V(r) = -\int d^3x\,J_1\varphi_2 = -g\,\varphi_2(\mathbf x_1) = -\frac{g^2}{4\pi r}\,e^{-mr}, \qquad r = |\mathbf x_1-\mathbf x_2| .
$$

This is the :term[Yukawa potential]. It is attractive, and it has a **range** $1/m$, the Compton wavelength of the exchanged particle.

### What the range tells you

- **The nuclear force.** In 1935 Yukawa turned this argument around. The force between nucleons has a range of about $1.4$ fm, so the particle exchanged should have a mass of about $\hbar c/1.4\text{ fm}\approx140$ MeV. The pion was found in 1947, with mass $139.6$ MeV.
- **The weak force.** It is carried by the W and Z bosons, with masses of about 80 and 91 GeV. The range is $1/m_W\approx2.5\times10^{-3}$ fm, less than a hundredth of a proton radius. At the energies of nuclear decays the weak force looks like a contact interaction between particles at the same point. It is "weak" mostly because it is short-ranged.
- **Massless exchange.** For $m = 0$, $V = -g^2/4\pi r$: a long-range $1/r$ potential, like Coulomb's law and Newton's gravity. Long-range forces need massless carriers.

A popular heuristic says the same: to emit a particle of mass $m$ the sources must "borrow" energy $m$, which the uncertainty principle allows for a time $1/m$, in which it travels at most a distance $1/m$. The calculation above is the precise version: the decay comes from the pole of the propagator at $k = im$.

One more fact, for later: the sign depends on the spin of the exchanged particle. Exchanging a scalar (spin 0) makes like sources **attract**, as found here. Exchanging a vector (spin 1), such as the photon, makes like charges **repel**. Chapter 10 shows where the extra sign comes from.

:::applet{#yukawa title="The Yukawa potential"}
- **Range on a log scale.** The top plot shows $V/V_{\text{massless}} = e^{-r/\text{range}}$ against $\log r$. Choose "pion": the force switches off around $1.4$ fm. Choose "W boson": it switches off almost 600 times closer in. :preset[Try it]{mass=139.57}
- **Same shape, different scale.** Drag the mass slider. On the log axis the curve only slides sideways: every Yukawa potential is the same function of $r/\text{range}$.
- **Massless.** Choose "massless": the curve is flat at 1, the potential is the pure $1/r$ of the dashed line, and the range readout is infinite. :preset[Try it]{mass=0}
- **Short distances.** In the bottom plot, at $r\ll1/m$ the Yukawa potential and force track the $1/r$ curve closely. At short distances the mass of the exchanged particle does not matter: the same lesson as $D(x)$ at short distances.
:::

## Check your understanding

:::::exercise{#ch3-real-outside title="Why D is real outside the light cone"}
::::step{type="choice"}
At spacelike separation, $D(x-y) = \frac{m}{4\pi^2 r}K_1(mr)$ is real. Which argument proves that it must be real, without computing it?

- [x] Lorentz invariance lets us map $x-y$ to $-(x-y)$, so $D(x-y) = D(y-x)$; and $D(y-x) = D(x-y)^*$
- [ ] All amplitudes in a Hermitian theory are real
- [ ] Because $K_1$ is a real function
- [ ] Because the measure $d^3p/2E$ is real
::explain[The third option only checks the answer. The first one explains it, and it is also why the commutator vanishes there.]
::::
:::::

:::::exercise{#ch3-im-timelike title="The imaginary part inside the cone"}
::::step{type="choice"}
Take $x$ inside the future light cone of the origin, so $-x$ is inside the past cone. How are $\operatorname{Im}D(x)$ and $\operatorname{Im}D(-x)$ related? (Try it with the probe in the applet.)

- [x] They have opposite signs, so $[\varphi(x),\varphi(0)] = 2i\,\mathrm{Im}\,D(x)$ is odd under $x\to-x$ and nonzero inside the cone
- [ ] They are equal, so the commutator vanishes inside the cone too
- [ ] Both are zero
:::explain
Inside the cone no Lorentz transformation reverses the time order, so nothing forces $\operatorname{Im}D$ to vanish, and it does not. Events in each other's light cones can influence each other, as they must.
:::
::::
:::::

:::::exercise{#ch3-which-vanishes title="Which propagator respects cause and effect?"}
::::step{type="choice"}
Which propagator is zero for all $t<0$, so that nothing happens before the source acts?

- [x] Retarded
- [ ] Advanced
- [ ] Feynman
- [ ] Anti-Feynman
::explain[The retarded contour passes above both poles; for $t<0$ the contour is closed above and encloses nothing. The Feynman propagator is nonzero for both signs of $t$: it is not a causal response function, but an amplitude with time-ordered boundary conditions.]
::::

::::step{type="choice"}
In the $i\epsilon$ language, where are the retarded poles?

- [x] Both slightly below the real axis: $p^0 = \pm E - i\epsilon$
- [ ] Both slightly above the real axis
- [ ] One above and one below
::::
:::::

:::::exercise{#ch3-why-both title="Particles alone are not enough"}
::::step{type="choice"}
Why does a causal complex field need both $b$ (particles) and $c$ (antiparticles)?

- [x] With $b$ alone, $[\psi(x),\psi^\dagger(y)] = D(x-y)$, which is nonzero outside the light cone. The $c$ term contributes $-D(y-x)$, which cancels it there
- [ ] Because charge must be conserved
- [ ] Because the Hamiltonian would otherwise be unbounded below
::::

::::step{type="choice"}
Why must the antiparticle have exactly the same mass as the particle for this to work?

- [x] The cancellation needs the two amplitudes $D(x-y)$ and $D(y-x)$ to be built with the same $E_{\mathbf p}$; with different masses they would not cancel outside the cone
- [ ] It does not need to; the masses only have to be close
- [ ] Because of energy conservation
::::
:::::

:::::exercise{#ch3-ranges title="Ranges of forces"}
Use $\hbar c = 197.3$ MeV fm, so a mass $m$ in MeV has range $1/m = (197.3/m)$ fm.

::::step{type="number" answer="1.413" tol="2%" unit="fm"}
What is the range of the force from pion exchange, $m_\pi = 139.6$ MeV?
::explain[About $1.4$ fm, comparable to the size of a nucleon. The pion is the lightest hadron, so it sets the longest range of the nuclear force.]
::::

::::step{type="number" answer="2.455e-3" tol="2%" unit="fm"}
What is the range of the force from W exchange, $m_W = 80.4$ GeV?
::::
:::::

:::::exercise{#ch3-massless-limit title="The massless limit"}
::::step{type="latex" prefix="\lim_{m\to0}V(r) =" answer="-\frac{g^2}{4\pi r}"}
Take $m\to0$ in the Yukawa potential $V(r) = -\frac{g^2}{4\pi r}e^{-mr}$.
::explain[A pure $1/r$ potential with infinite range. With $g^2\to e^2$ and the opposite sign (spin 1), it is Coulomb's law, $e^2/4\pi r = \alpha/r$.]
::::
:::::

:::::exercise{#ch3-wick-retarded title="Which propagators can be Wick-rotated?"}
::::step{type="choice"}
The Wick rotation swings the $p^0$ contour anticlockwise from the real axis onto the imaginary axis, sweeping through the first and third quadrants. Can the retarded propagator be rotated in the same way?

- [x] No: its pole at $-E-i\epsilon$ lies in the third quadrant, so the rotation would cross it
- [ ] Yes: any prescription can be rotated
- [ ] Yes, but only for $m=0$
:::explain
Only the Feynman prescription leaves the first and third quadrants empty. That is why Euclidean methods ([Chapter 6](/chapter/path-integrals#euclidean-time)) compute time-ordered correlators, and why real-time response functions must be recovered from them by a separate, harder analytic continuation.
:::
::::
:::::

## Summary

| Object | Definition | Momentum space | Role |
|---|---|---|---|
| $D(x-y)$ | $\langle0\vert\varphi(x)\varphi(y)\vert0\rangle$ | $2\pi\,\delta(p^2-m^2)\,\theta(p^0)$ | amplitude to propagate; nonzero outside the cone |
| $[\varphi(x),\varphi(y)]$ | $D(x-y)-D(y-x) = 2i\,\mathrm{Im}\,D$ | | zero outside the cone: microcausality |
| $D_R(x-y)$ | $\theta(x^0-y^0)\,\langle[\varphi(x),\varphi(y)]\rangle$ | $\dfrac{i}{(p^0+i\epsilon)^2-\mathbf p^2-m^2}$ | response to a source, confined to the future cone |
| $D_F(x-y)$ | $\langle0\vert T\varphi(x)\varphi(y)\vert0\rangle$ | $\dfrac{i}{p^2-m^2+i\epsilon}$ | internal lines of Feynman diagrams |
| Euclidean $D_F$ | after Wick rotation | $\dfrac{1}{p_E^2+m^2}$ | path integrals and the lattice ([Chapter 6](/chapter/path-integrals#the-free-field-is-a-gaussian)) |
| Static exchange | $p^0 = 0$ | $\dfrac{1}{\mathbf k^2+m^2}$ | Yukawa potential $-\dfrac{g^2}{4\pi r}e^{-mr}$ |

Three ideas to carry forward:

1. Amplitudes leak outside the light cone over a Compton wavelength, but field commutators vanish there exactly. Causality in QFT is microcausality, and for a charged field it needs antiparticles with the same mass to cancel the particle amplitude.
2. A propagator is a Green's function plus a boundary condition, and the boundary condition is the route around the poles at $p^0 = \pm E_{\mathbf p}$. The retarded propagator is the causal response, a commutator. The Feynman propagator, $i/(p^2-m^2+i\epsilon)$, is the time-ordered amplitude, and its $i\epsilon$ allows the rotation to Euclidean time.
3. Exchanging a quantum of mass $m$ between static sources produces a force of range $1/m$. The exchanged quantum is off shell: it carries momentum but no energy. Internal lines of diagrams are of this kind.

**Next ([Chapter 4](/chapter/feynman-diagrams)):** so far every field has been free. Chapter 4 adds interactions such as $\frac{\lambda}{4!}\varphi^4$ and expands in powers of $\lambda$. Each term in the expansion is a vacuum expectation value of time-ordered fields. Wick's theorem reduces it to products of Feynman propagators, and drawing each product as a picture gives the Feynman diagrams.
