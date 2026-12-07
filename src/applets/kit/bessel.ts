/**
 * Bessel functions of order 1, which numeric-2 does not provide:
 * J1, Y1 (ordinary) and K1 (modified, second kind).
 *
 * Rational/polynomial approximations from Abramowitz & Stegun §9.4 and §9.8
 * (in the form popularised by Numerical Recipes); relative accuracy ~1e-7,
 * far below anything visible in an applet. Tested in `bessel.test.ts`
 * against Bessel's integral representations.
 */

/** J1(x), the ordinary Bessel function of the first kind. */
export function besselJ1(x: number): number {
  const ax = Math.abs(x);
  if (ax < 8) {
    const y = x * x;
    const n = x * (72362614232.0 + y * (-7895059235.0 + y * (242396853.1 + y * (-2972611.439 + y * (15704.4826 + y * -30.16036606)))));
    const d = 144725228442.0 + y * (2300535178.0 + y * (18583304.74 + y * (99447.43394 + y * (376.9991397 + y))));
    return n / d;
  }
  const { p, q, xx, z } = asymptotic(ax);
  const r = Math.sqrt(0.636619772 / ax) * (Math.cos(xx) * p - z * Math.sin(xx) * q);
  return x < 0 ? -r : r;
}

/** Y1(x), the ordinary Bessel function of the second kind (x > 0). */
export function besselY1(x: number): number {
  if (x < 8) {
    const y = x * x;
    const n = x * (-0.4900604943e13 + y * (0.127527439e13 + y * (-0.5153438139e11 + y * (0.7349264551e9 + y * (-0.4237922726e7 + y * 0.8511937935e4)))));
    const d = 0.249958057e14 + y * (0.4244419664e12 + y * (0.3733650367e10 + y * (0.2245904002e8 + y * (0.102042605e6 + y * (0.3549632885e3 + y)))));
    return n / d + 0.636619772 * (besselJ1(x) * Math.log(x) - 1 / x);
  }
  const { p, q, xx, z } = asymptotic(x);
  return Math.sqrt(0.636619772 / x) * (Math.sin(xx) * p + z * Math.cos(xx) * q);
}

function asymptotic(ax: number) {
  const z = 8 / ax, y = z * z, xx = ax - 2.356194491;
  const p = 1 + y * (0.183105e-2 + y * (-0.3516396496e-4 + y * (0.2457520174e-5 + y * -0.240337019e-6)));
  const q = 0.04687499995 + y * (-0.2002690873e-3 + y * (0.8449199096e-5 + y * (-0.88228987e-6 + y * 0.105787412e-6)));
  return { p, q, xx, z };
}

/** I1(x), the modified Bessel function of the first kind (needed for K1 at small x). */
export function besselI1(x: number): number {
  const ax = Math.abs(x);
  let r: number;
  if (ax < 3.75) {
    const y = (x / 3.75) ** 2;
    r = ax * (0.5 + y * (0.87890594 + y * (0.51498869 + y * (0.15084934 + y * (0.2658733e-1 + y * (0.301532e-2 + y * 0.32411e-3))))));
  } else {
    const y = 3.75 / ax;
    let s = 0.2282967e-1 + y * (-0.2895312e-1 + y * (0.1787654e-1 - y * 0.420059e-2));
    s = 0.39894228 + y * (-0.3988024e-1 + y * (-0.362018e-2 + y * (0.163801e-2 + y * (-0.1031555e-1 + y * s))));
    r = (s * Math.exp(ax)) / Math.sqrt(ax);
  }
  return x < 0 ? -r : r;
}

/** e^x K1(x): K1 without its exponential decay, safe for large x (x > 0). */
export function besselK1Scaled(x: number): number {
  if (x <= 2) return Math.exp(x) * besselK1(x);
  const y = 2 / x;
  return (1 / Math.sqrt(x)) * (1.25331414 + y * (0.23498619 + y * (-0.0365562 + y * (0.01504268 + y * (-0.00780353 + y * (0.00325614 + y * -0.00068245))))));
}

/** K1(x), the modified Bessel function of the second kind (x > 0). */
export function besselK1(x: number): number {
  if (x <= 2) {
    const y = (x * x) / 4;
    return (
      Math.log(x / 2) * besselI1(x) +
      (1 / x) * (1 + y * (0.15443144 + y * (-0.67278579 + y * (-0.18156897 + y * (-0.01919402 + y * (-0.00110404 + y * -0.4686e-4))))))
    );
  }
  return Math.exp(-x) * besselK1Scaled(x);
}
