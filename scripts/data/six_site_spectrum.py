"""
Exact spectrum of a six-site lattice scalar field (Chapter 2, applet `spectrum`).

    H = sum_j [ pi_j^2/2 + (phi_{j+1} - phi_j)^2/2 + m^2 phi_j^2/2 + lam/24 phi_j^4 ]

on a ring of N = 6 sites, in a basis of on-site oscillator states |n_1 ... n_6>
(on-site frequency w0 = sqrt(m^2 + 2), the harmonic part of one site) truncated to
n_1 + ... + n_6 <= ntot. Nothing about particles or modes goes into H.

For every momentum sector k = 2 pi q / 6 (q = 0..3; q and -q are mirror images)
and every level below the top of the applet's plot, it records:

  E    energy above the ground state E0
  N    <N>, the number of free particles of the *bare* mass m in the level,
       N = sum_k a_k^dag a_k with a_k built from phi~_k, pi~_k and omega_k(m).
       Within a degenerate group the eigenvectors are chosen to diagonalise N.
  rho  spectral weight 2 (E_n - E0) |<n| phi~_k |0>|^2, phi~_k = 6^{-1/2} sum_j e^{-ikj} phi_j.
       The rho's of a sector obey the sum rule sum_n rho_n = <0|[phi~_k^dag, [H, phi~_k]]|0> = 1
       (exactly in the untruncated theory): rho is the share of "the field creates
       a particle" that lands in each level.

Run from the repository root:
    uv run --project scripts/data python scripts/data/six_site_spectrum.py
It writes src/applets/ch2/spectra.json.
"""

from __future__ import annotations

import itertools
import json
import math
import time
from pathlib import Path

import numpy as np
import scipy.sparse as sp
from scipy.linalg import eigh
from scipy.sparse.linalg import eigsh

NS = 6
MS = [0.5, 1.0, 1.5, 2.0]
LAMS = [0, 2, 6, 12]
NTOTS = [2, 4, 6, 8, 10, 12]
QS = [0, 1, 2, 3]
OUT = Path(__file__).resolve().parents[2] / "src/applets/ch2/spectra.json"


def ymax(m: float) -> float:
    """Top of the applet's energy axis; levels above it are not stored."""
    return 2 * math.sqrt(m * m + 4) + 0.5


def lattice_omega(m: float, q: int) -> float:
    return math.sqrt(m * m + 4 * math.sin(math.pi * q / NS) ** 2)


# ---------------------------------------------------------------- basis


def basis(ntot: int) -> tuple[list[tuple[int, ...]], dict[tuple[int, ...], int]]:
    states = [s for n in range(ntot + 1) for s in compositions(n)]
    return states, {s: i for i, s in enumerate(states)}


def compositions(n: int):
    """All 6-tuples of non-negative integers with sum n."""
    for cuts in itertools.combinations(range(n + NS - 1), NS - 1):
        parts, prev = [], -1
        for c in cuts:
            parts.append(c - prev - 1)
            prev = c
        parts.append(n + NS - 2 - prev)
        yield tuple(parts)


def single_site(w0: float, cutoff: int):
    """phi, pi and the on-site pieces as dense matrices in Fock space |0..cutoff>."""
    a = np.diag(np.sqrt(np.arange(1, cutoff + 1)), 1)
    ad = a.T
    phi = (a + ad) / math.sqrt(2 * w0)
    pi = 1j * math.sqrt(w0 / 2) * (ad - a)
    return phi, pi


# ---------------------------------------------------------------- Hamiltonian


def build(m: float, ntot: int):
    """H0 (free part) and V (sum_j phi_j^4 / 24) as sparse matrices on the truncated basis."""
    states, index = basis(ntot)
    dim = len(states)
    w0 = math.sqrt(m * m + 2)
    phi, pi = single_site(w0, ntot + 4)
    # Products are taken in the larger space, so P (phi^2) P is exact.
    h_site = (0.5 * (pi @ pi) + 0.5 * (m * m + 2) * (phi @ phi)).real
    v_site = np.linalg.matrix_power(phi, 4) / 24

    def site_terms(mat):
        rows, cols, vals = [], [], []
        for i, s in enumerate(states):
            tot = sum(s)
            for j in range(NS):
                n = s[j]
                for n2 in range(max(0, n - 4), n + 5):
                    v = mat[n2, n]
                    if abs(v) < 1e-14 or tot - n + n2 > ntot:
                        continue
                    t = list(s)
                    t[j] = n2
                    rows.append(index[tuple(t)])
                    cols.append(i)
                    vals.append(v)
        return sp.csr_matrix((vals, (rows, cols)), shape=(dim, dim))

    # Hopping: -phi_j phi_{j+1}  (from the gradient term; the +phi_j^2 parts are in h_site)
    rows, cols, vals = [], [], []
    ph = phi.real
    for i, s in enumerate(states):
        tot = sum(s)
        for j in range(NS):
            jp = (j + 1) % NS
            for dj in (-1, 1):
                for dk in (-1, 1):
                    a2, b2 = s[j] + dj, s[jp] + dk
                    if a2 < 0 or b2 < 0 or tot + dj + dk > ntot:
                        continue
                    t = list(s)
                    t[j], t[jp] = a2, b2
                    rows.append(index[tuple(t)])
                    cols.append(i)
                    vals.append(-ph[a2, s[j]] * ph[b2, s[jp]])
    hop = sp.csr_matrix((vals, (rows, cols)), shape=(dim, dim))
    H0 = site_terms(h_site) + hop
    V = site_terms(v_site.real)
    return states, index, H0, V, w0


def extension_ops(states, w0: float, ntot: int):
    """phi_j and pi_j from the truncated basis into the basis with one more quantum (exact)."""
    big, big_index = basis(ntot + 1)
    phi, pi = single_site(w0, ntot + 2)
    out_phi, out_pi = [], []
    for j in range(NS):
        r, c, vphi, vpi = [], [], [], []
        for i, s in enumerate(states):
            n = s[j]
            for n2 in (n - 1, n + 1):
                if n2 < 0:
                    continue
                t = list(s)
                t[j] = n2
                r.append(big_index[tuple(t)])
                c.append(i)
                vphi.append(phi[n2, n])
                vpi.append(pi[n2, n])
        shape = (len(big), len(states))
        out_phi.append(sp.csr_matrix((np.array(vphi, dtype=complex), (r, c)), shape=shape))
        out_pi.append(sp.csr_matrix((np.array(vpi, dtype=complex), (r, c)), shape=shape))
    return out_phi, out_pi


# ---------------------------------------------------------------- momentum sectors


def translate(s):
    """T: the content of site j moves to site j+1."""
    return (s[-1],) + s[:-1]


def sector_projectors(states, index):
    """For each q, a (dim x d_q) matrix whose columns are normalised momentum states."""
    dim = len(states)
    seen = set()
    cols = {q: [] for q in QS}
    for s in states:
        if s in seen:
            continue
        orbit = [s]
        t = translate(s)
        while t != s:
            orbit.append(t)
            t = translate(t)
        seen.update(orbit)
        p = len(orbit)
        for q in QS:
            if (q * p) % NS:
                continue
            idx = [index[o] for o in orbit]
            vals = [np.exp(2j * np.pi * q * k / NS) / math.sqrt(p) for k in range(p)]
            cols[q].append((idx, vals))
    out = {}
    for q, cs in cols.items():
        r, c, v = [], [], []
        for col, (idx, vals) in enumerate(cs):
            r += idx
            c += [col] * len(idx)
            v += vals
        out[q] = sp.csr_matrix((v, (r, c)), shape=(dim, len(cs)))
    return out


def lowest(Hq, emax_abs: float | None, k_min: int):
    """Eigenpairs of a sector Hamiltonian: all of them up to emax_abs (or the lowest k_min)."""
    d = Hq.shape[0]
    if d <= 1500:
        w, v = eigh(Hq.toarray())
    else:
        k = max(k_min, 40)
        while True:
            w, v = eigsh(Hq, k=min(k, d - 2), which="SA", tol=1e-10)
            order = np.argsort(w)
            w, v = w[order], v[:, order]
            if emax_abs is None or w[-1] > emax_abs or k >= d - 2:
                break
            k *= 2
        # ARPACK may return non-orthogonal vectors inside a degenerate group.
        # Gram-Schmidt in energy order fixes that and only mixes within groups.
        v, _ = np.linalg.qr(v)
    if emax_abs is not None:
        keep = w <= emax_abs + 1e-9
        w, v = w[keep], v[:, keep]
    return w, v


# ---------------------------------------------------------------- observables


def correlators(Ephi, Epi, va, vb):
    """G(r) = <a| phi_0 phi_r |b> and P(r) = <a| pi_0 pi_r |b> for r = 0..5."""
    pa, qa = Ephi[0] @ va, Epi[0] @ va
    G = np.array([np.vdot(pa, Ephi[r] @ vb) for r in range(NS)])
    P = np.array([np.vdot(qa, Epi[r] @ vb) for r in range(NS)])
    return G, P


def number_matrix(Ephi, Epi, vecs, m: float) -> np.ndarray:
    """Matrix of the free-particle number N between the given vectors of one sector."""
    n = vecs.shape[1]
    M = np.zeros((n, n), dtype=complex)
    ks = [2 * np.pi * q / NS for q in range(NS)]
    ws = [lattice_omega(m, q) for q in range(NS)]
    for a in range(n):
        for b in range(a, n):
            G, P = correlators(Ephi, Epi, vecs[:, a], vecs[:, b])
            tot = 0
            for k, w in zip(ks, ws):
                phase = np.exp(1j * k * np.arange(NS))
                tot += 0.5 * w * np.dot(phase, G) + np.dot(phase, P) / (2 * w)
            M[a, b] = tot - (NS / 2 if a == b else 0)
            M[b, a] = np.conj(M[a, b])
    return M


def solve(m: float, lam: float, ntot: int, built, P, Ephi, Epi):
    states, index, H0, V, w0 = built
    H = (H0 + lam * V).tocsr()
    top = ymax(m)
    sectors = {q: (P[q].conj().T @ H @ P[q]).tocsr() for q in QS}
    w0vals, v0 = lowest(sectors[0], None, 1)
    E0 = w0vals[0]
    vac = P[0] @ v0[:, 0]
    N0 = number_matrix(Ephi, Epi, vac[:, None], m)[0, 0].real

    # phi~_{+-q}|0> in the truncated space (projection does not change overlaps with it)
    big_to_small = None
    out_lv, out_rho_total = {}, {}
    for q in QS:
        w, v = lowest(sectors[q], E0 + top, 1)
        full = P[q] @ v
        if q == 0:
            full, w = full[:, 1:], w[1:]  # drop the vacuum itself
        # Diagonalise N inside (near-)degenerate groups.
        i = 0
        while i < len(w):
            j = i + 1
            while j < len(w) and abs(w[j] - w[i]) < 1e-6:
                j += 1
            if j - i > 1:
                M = number_matrix(Ephi, Epi, full[:, i:j], m)
                _, U = np.linalg.eigh(M)
                full[:, i:j] = full[:, i:j] @ U
            i = j
        Ns = [number_matrix(Ephi, Epi, full[:, n : n + 1], m)[0, 0].real for n in range(full.shape[1])]
        # Spectral weights
        # phi~_{q}|0> and phi~_{-q}|0>: one lies in this sector, the other in its mirror
        # (for q = 0 and 3 they are the same operator, so use one).
        if big_to_small is None:
            big, _ = basis(ntot + 1)
            big_to_small = np.array([sum(s) <= ntot for s in big])
        signs = (1,) if q in (0, 3) else (1, -1)
        uq = [
            (sum(np.exp(-2j * np.pi * sg * q * jj / NS) * (Ephi[jj] @ vac) for jj in range(NS)) / math.sqrt(NS))[big_to_small]
            for sg in signs
        ]
        rho = []
        for n in range(full.shape[1]):
            amp2 = sum(abs(np.vdot(full[:, n], u)) ** 2 for u in uq)
            rho.append(2 * (w[n] - E0) * amp2)
        # Sum rule over every level of the truncated sector: 2 <0|phi~^dag P (H - E0) P phi~|0>.
        # The two signs give the same value (reflection), so take the first.
        u = uq[0]
        tot = 2 * np.vdot(u, H @ u - E0 * u).real
        out_lv[str(q)] = [[round(float(w[n] - E0), 4), round(float(Ns[n]), 3), round(float(rho[n]), 4)] for n in range(len(w))]
        out_rho_total[str(q)] = round(float(tot), 4)
    return {"E0": round(float(E0), 5), "N0": round(float(N0), 4), "lv": out_lv, "rhoTotal": out_rho_total}


def main():
    spec = {}
    t0 = time.time()
    for ntot in NTOTS:
        for m in MS:
            built = build(m, ntot)
            states, index = built[0], built[1]
            P = sector_projectors(states, index)
            Ephi, Epi = extension_ops(states, built[4], ntot)
            for lam in LAMS:
                key = f"{m:.1f}|{lam}|{ntot}"
                spec[key] = solve(m, lam, ntot, built, P, Ephi, Epi)
            print(f"ntot={ntot} m={m}: dim {len(states)}  ({time.time() - t0:.0f} s)", flush=True)
    OUT.write_text(json.dumps({"N": NS, "ms": MS, "lams": LAMS, "ntots": NTOTS, "spec": spec}, separators=(",", ":")))
    print(f"wrote {OUT} ({OUT.stat().st_size / 1024:.0f} KB)")


if __name__ == "__main__":
    main()
