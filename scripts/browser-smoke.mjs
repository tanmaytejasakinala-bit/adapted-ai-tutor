import assert from "node:assert/strict";
import { mkdir, readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { join } from "node:path";

const toolDir = process.env.PLAYWRIGHT_TOOL_DIR;
if (!toolDir) throw new Error("Set PLAYWRIGHT_TOOL_DIR to the isolated Playwright install directory.");
const require = createRequire(join(toolDir, "package.json"));
const { chromium } = require("playwright");
const base = process.env.DEMO_BASE_URL || "http://127.0.0.1:8123/adapted-ai-tutor/";
const output = process.env.SMOKE_OUTPUT_DIR || "browser-smoke";
await mkdir(output, { recursive: true });

const browser = await chromium.launch({ headless: true });
const diagnostics = ["3/4", "5/4", "7", "20", "45°"];
const practice = ["5/4", "17/12", "1/3"];

async function ensureVisible(locator) {
  await locator.waitFor({ state: "visible", timeout: 10000 });
}
async function runFlow(viewport, label) {
  const context = await browser.newContext({ viewport, acceptDownloads: true });
  const page = await context.newPage();
  page.setDefaultTimeout(10000);
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("response", response => {
    if (response.status() >= 400 && response.url().includes("/_next/")) {
      errors.push(`Asset response ${response.status()}: ${response.url()}`);
    }
  });
  const navigation = page.getByRole("navigation", { name: "Prototype views" });
  const chat = page.getByRole("log", { name: "Chat with AdaptEd tutor" });
  const chips = page.locator(".chips");
  try {
    const response = await page.goto(base, { waitUntil: "networkidle" });
    assert.ok(response?.ok(), "Static demo responds successfully");
    await ensureVisible(page.getByRole("heading", { name: "Student chat" }));
    await ensureVisible(chips.getByRole("button", { name: "Start my 2-min diagnostic" }));
    const width = await page.evaluate(() => ({
      viewport: window.innerWidth,
      document: document.documentElement.scrollWidth
    }));
    assert.ok(width.document <= width.viewport + 1, `${label}: horizontal overflow ${width.document} > ${width.viewport}`);
    await page.screenshot({ path: join(output, `${label}-start.png`), fullPage: true });
    await chips.getByRole("button", { name: "Start my 2-min diagnostic" }).click();
    for (const answer of diagnostics) {
      await chips.getByRole("button", { name: answer, exact: true }).click();
    }
    await chat.getByText(/Diagnostic complete!/).waitFor({ state: "attached" });
    await chips.getByRole("button", { name: "Start 5-min lesson" }).click();
    await ensureVisible(chat.getByRole("button", { name: "Play voice explanation" }));
    await chips.getByRole("button", { name: "I'm ready — practice" }).click();
    for (const answer of practice) {
      await chips.getByRole("button", { name: answer, exact: true }).click();
    }
    await chat.getByText(/Lesson complete!/).waitFor({ state: "attached" });
    await ensureVisible(chips.getByRole("button", { name: "Next lesson" }));
    await page.waitForFunction(() => JSON.parse(localStorage.getItem("adapted-prototype-v1") || "{}").stats?.lessons === 1);
    await page.getByRole("textbox", { name: "Ask any maths doubt" }).fill("Solve 3(x - 2) = 12");
    await page.getByRole("button", { name: "Send doubt" }).click();
    await chat.getByText(/Answer: x = 6/).waitFor({ state: "attached" });
    await page.waitForFunction(() => (JSON.parse(localStorage.getItem("adapted-prototype-v1") || "{}").messages || []).some(m => m.text.includes("Answer: x = 6")));

    await navigation.getByRole("button", { name: "Teacher dashboard" }).click();
    await ensureVisible(page.getByRole("heading", { name: "Teacher dashboard" }));
    await ensureVisible(page.getByText("Aarav (this device)", { exact: false }).first());
    const downloadPromise = page.waitForEvent("download");
    await page.getByRole("button", { name: "Export CSV" }).click();
    const download = await downloadPromise;
    assert.equal(download.suggestedFilename(), "adapted-class8b-mastery.csv");
    const csv = await readFile(await download.path(), "utf8");
    assert.ok(csv.includes("Aarav (this device)"), "CSV includes synthetic learner");
    await page.screenshot({ path: join(output, `${label}-teacher.png`), fullPage: true });

    await navigation.getByRole("button", { name: "Parent report" }).click();
    await ensureVisible(page.getByRole("heading", { name: "Parent report" }));
    const report = await page.locator(".wa-bubble").innerText();
    assert.match(report, /Lessons completed: 1/);
    await ensureVisible(page.getByRole("button", { name: "Share on WhatsApp" }));

    await page.reload({ waitUntil: "networkidle" });
    await ensureVisible(chips.getByRole("button", { name: "Next lesson" }));
    await chat.getByText(/Answer: x = 6/).waitFor({ state: "attached" });
    assert.deepEqual(errors, [], `${label}: no unhandled browser errors or missing assets`);
    console.log(`${label}: diagnostic, lesson, practice, math reply, CSV, parent report and reload passed`);
  } finally {
    await context.close();
  }
}
try {
  await runFlow({ width: 1440, height: 900 }, "desktop");
  await runFlow({ width: 390, height: 844 }, "mobile");
} finally {
  await browser.close();
}
