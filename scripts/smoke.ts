/**
 * Smoke test: loads pages in headless Chromium, reports console errors, takes screenshots.
 * Usage: bun scripts/smoke.ts [baseUrl] [outDir]
 */
import { chromium } from "playwright";

const base = process.argv[2] ?? "http://localhost:3000";
const out = process.argv[3] ?? "/tmp/qft-shots";
const paths = (process.env.PATHS ?? "/,/chapter/units-spacetime-oscillators,/glossary").split(",");
const browser = await chromium.launch();
for (const theme of (process.env.THEMES ?? "light").split(",")) {
  const page = await browser.newPage({ viewport: { width: Number(process.env.W ?? 1280), height: Number(process.env.H ?? 900) }, colorScheme: theme as "light" | "dark" });
  const errors: string[] = [];
  page.on("console", (m) => (m.type() === "error" || m.type() === "warning") && errors.push(`[${m.type()}] ${m.text()}`));
  page.on("pageerror", (e) => errors.push(`[pageerror] ${e.message}`));
  for (const p of paths) {
    await page.goto(base + p, { waitUntil: "networkidle" });
    await page.waitForTimeout(800);
    const name = `${out}/${theme}${p.replace(/\W+/g, "_") || "_home"}.png`;
    await page.screenshot({ path: name, fullPage: process.env.FULL === "1" });
    console.log("shot", name);
  }
  if (process.env.EVAL) console.log(await page.evaluate(process.env.EVAL));
  console.log(errors.length ? errors.join("\n") : "no console errors");
  await page.close();
}
await browser.close();
