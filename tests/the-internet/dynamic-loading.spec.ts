/**
 * Dynamic Loading Tests
 *
 * Coverage:
 * - Asynchronous content loading
 * - Dynamic text validation
 */

import { test, expect } from "@playwright/test";
import { TIMEOUT } from "node:dns";
const BASE_URL = "https://practice.expandtesting.com/dynamic-loading/2";

test.describe("Dynamic Loading", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" }); // Skip waiting for full page load
  });
  test("Verify dynamically loaded Hello World text @helloworld", async ({
    page,
  }) => {
    test.slow();
    const startButton = page.getByRole("button", { name: "Start" });
    await expect(startButton).toBeVisible();
    await startButton.click();
    const startTime = Date.now();
    console.log(startTime);

    const helloWorldText = page.getByRole("heading", { name: "Hello World!" });

    await expect(helloWorldText).toBeVisible({ timeout: 10000 });
    console.log(Date.now());

    const loadTime = Date.now() - startTime;
    console.log(loadTime + "ms");
  });
});
