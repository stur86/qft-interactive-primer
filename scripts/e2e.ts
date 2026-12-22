/**
 * End-to-end check in headless Chromium (needs a running server).
 *   bun scripts/e2e.ts [baseUrl]        default http://localhost:3000
 * Loads every chapter, opens every applet, answers one LaTeX step wrong then
 * right, and fails on any console error. Screenshots go to $SHOTS if set.
 */
import { chromium } from "playwright";
import { chapters } from "../content";

const base = process.argv[2] ?? "http://localhost:3000";
const shots = process.env.SHOTS;
const browser = await chromium.launch();
const failures: string[] = [];

for (const theme of ["light", "dark"] as const) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, colorScheme: theme });
  page.on("console", (m) => m.type() === "error" && failures.push(`[${theme}] console: ${m.text()}`));
  page.on("pageerror", (e) => failures.push(`[${theme}] pageerror: ${e.message}`));

  for (const ch of chapters) {
    await page.goto(`${base}/chapter/${ch.slug}`, { waitUntil: "networkidle" });
    const title = await page.locator("h1").textContent();
    if (title?.trim() !== ch.title) failures.push(`${ch.slug}: title is "${title}"`);
    const cards = page.locator(".applet-card");
    for (let i = 0; i < (await cards.count()); i++) {
      await cards.nth(i).getByRole("button", { name: "Open" }).click();
      const dialog = page.locator("dialog[open]");
      await dialog.waitFor({ timeout: 5000 }).catch(() => failures.push(`${ch.slug}: applet ${i} did not open`));
      await page.waitForTimeout(1200);
      const drawn = await dialog.locator("canvas, .applet-view svg, svg.MafsView, .MafsView svg, svg.feynman").count();
      if (!drawn) failures.push(`${ch.slug}: applet ${i} drew nothing`);
      if (shots) await page.screenshot({ path: `${shots}/${theme}-${ch.slug}-applet${i}.png` });
      await page.keyboard.press("Escape");
      await page.waitForTimeout(200);
    }
  }

  if (theme === "light") {
    await page.goto(`${base}/chapter/${chapters[0]!.slug}`, { waitUntil: "networkidle" });
    const ex = page.locator("#ch0-ladder");
    await ex.scrollIntoViewIfNeeded();
    const mf = ex.locator("math-field").first();
    const answer = async (s: string) => {
      await mf.click();
      await page.waitForTimeout(250);
      await page.keyboard.press("Control+A");
      await page.keyboard.type(s);
      await ex.getByRole("button", { name: "Check" }).click();
      await page.waitForTimeout(1500);
    };
    await answer("2");
    if (!(await ex.getByText("Not quite").count())) failures.push("wrong LaTeX answer was not rejected");
    await answer("1");
    if (!(await ex.locator(".badge-success").count())) failures.push("correct LaTeX answer was not accepted");
  }
  await page.close();
}
await browser.close();

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}
console.log("e2e: all checks passed");
