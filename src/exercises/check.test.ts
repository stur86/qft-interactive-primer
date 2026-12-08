import { test, expect } from "bun:test";
import { checkLatex, checkNumber, checkText, parseNumber, normaliseLatex } from "./check";

test("equivalent algebraic forms are accepted", async () => {
  expect(await checkLatex("\\omega n+\\frac{\\omega}{2}", ["\\omega\\left(n+\\tfrac12\\right)"])).toBe(true);
  expect(await checkLatex("\\omega(n+1/2)", ["\\omega\\left(n+\\tfrac12\\right)"])).toBe(true);
  expect(await checkLatex("-4\\sin^2\\frac{q}{2}", ["2\\cos q - 2"])).toBe(true);
  expect(await checkLatex("e^{-i\\omega t}", ["\\cos(\\omega t) - i\\sin(\\omega t)"])).toBe(true);
});

test("log is the natural logarithm, as in the text", async () => {
  expect(await checkLatex("\\ln\\frac{Q^2}{\\mu^2}", ["\\log\\frac{Q^2}{\\mu^2}"])).toBe(true);
  expect(await checkLatex("2\\log Q-2\\ln\\mu", ["\\log\\frac{Q^2}{\\mu^2}"])).toBe(true);
  expect(await checkLatex("\\log\\frac{\\mu^2}{Q^2}", ["\\log\\frac{Q^2}{\\mu^2}"])).toBe(false);
});

test("wrong answers are rejected", async () => {
  expect(await checkLatex("\\omega n", ["\\omega\\left(n+\\tfrac12\\right)"])).toBe(false);
  expect(await checkLatex("2", ["1"])).toBe(false);
  expect(await checkLatex("", ["1"])).toBe(false);
  expect(await checkLatex("\\frac{k}{\\omega}", ["\\frac{\\omega}{k}"])).toBe(false);
});

test("operator decorations and daggers", async () => {
  expect(normaliseLatex("\\hat a^\\dagger \\hat a")).toBe("a_{dag} a");
  expect(await checkLatex("\\omega(\\hat a^\\dagger\\hat a+\\frac12)", ["\\omega\\hat a^{\\dagger}\\hat a + \\omega/2"])).toBe(true);
  expect(await checkLatex("\\hat a^\\dagger\\hat a", ["\\hat a\\hat a"])).toBe(false);
});

test("equations: user may include a left-hand side", async () => {
  expect(await checkLatex("E_n=\\omega(n+\\frac12)", ["\\omega(n+\\tfrac12)"])).toBe(true);
  expect(await checkLatex("\\omega^2=k^2+m^2", ["\\omega^2 = m^2 + k^2"])).toBe(true);
  expect(await checkLatex("k^2+m^2=\\omega^2", ["\\omega^2 = m^2 + k^2"])).toBe(true);
  expect(await checkLatex("\\omega^2=k^2", ["\\omega^2 = m^2 + k^2"])).toBe(false);
});

test("numbers", () => {
  expect(parseNumber("3.0e-10")).toBeCloseTo(3e-10);
  expect(parseNumber("3×10^-10")).toBeCloseTo(3e-10);
  expect(parseNumber("1,87")).toBeCloseTo(1.87);
  expect(parseNumber("1/2")).toBe(0.5);
  expect(checkNumber("1.87", ["1.867"], "2%")).toBe(true);
  expect(checkNumber("1.5", ["1.867"], "2%")).toBe(false);
  expect(checkNumber("0.71", ["0.7071"], "0.01")).toBe(true);
});

test("text", () => {
  expect(checkText(" Bosons ", ["boson|bosons"])).toBe(true);
  expect(checkText("fermion", ["boson|bosons"])).toBe(false);
  expect(checkText("space-like", ["spacelike|space like"])).toBe(true);
});

test("differential operators as symbols", async () => {
  expect(await checkLatex("-\\frac{1}{2m}\\nabla^2\\psi", ["-\\frac{\\nabla^2\\psi}{2m}"])).toBe(true);
  expect(await checkLatex("\\frac{1}{2m}\\nabla^2\\psi", ["-\\frac{\\nabla^2\\psi}{2m}"])).toBe(false);
  expect(await checkLatex("(m_1^2-m_2^2)\\varphi_1\\varphi_2", ["(m_1^2-m_2^2)\\varphi_1\\varphi_2"])).toBe(true);
  expect(await checkLatex("m_1^2\\varphi_1\\varphi_2-m_2^2\\varphi_2\\varphi_1", ["(m_1^2-m_2^2)\\varphi_1\\varphi_2"])).toBe(true);
  expect(await checkLatex("\\frac{d-2}{2}", ["\\frac{d}{2}-1"])).toBe(true);
});

test("tolerance description matches checkNumber", async () => {
  const { describeTolerance } = await import("./check");
  expect(describeTolerance("")).toBe("±1%");
  expect(describeTolerance("5%")).toBe("±5%");
  expect(describeTolerance("0.01")).toBe("±0.01");
  expect(describeTolerance("0")).toBe("exact");
  expect(checkNumber("1.0099", ["1"], "")).toBe(true);
  expect(checkNumber("1.02", ["1"], "")).toBe(false);
});
