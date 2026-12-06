import { test, expect } from "bun:test";
import { normalModes } from "./chainModel";

test("numerical modes match the analytic chain modes", () => {
  for (const [N, mu] of [[2, 0], [24, 0], [80, 1.3]] as const) {
    const { om, U } = normalModes(N, mu);
    const norm = Math.sqrt(2 / (N + 1));
    for (let n = 1; n <= N; n++) {
      const q = (n * Math.PI) / (N + 1);
      expect(om[n - 1]!).toBeCloseTo(Math.sqrt(mu * mu + 4 * Math.sin(q / 2) ** 2), 10);
      // compare up to sign: |<u_analytic, u_numeric>| = 1
      let dot = 0;
      for (let j = 1; j <= N; j++) dot += norm * Math.sin(q * j) * U[n - 1]![j - 1]!;
      expect(Math.abs(dot)).toBeCloseTo(1, 8);
    }
  }
});
