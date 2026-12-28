/**
 * Advanced Dynamic Loading Tests
 *
 * Coverage:
 * - Dynamically rendered content
 * - Initially hidden elements
 * - Loading indicator state transitions
 * - DOM attachment and visibility validation
 */

import { test, expect } from "@playwright/test";

test.describe("Dynamic Content Loading Tests", () => {
  test("should load content after rendering (Example 2) @example2", async ({
    page,
  }) => {
    test.slow();
    await page.goto("https://the-internet.herokuapp.com/dynamic_loading/2");
    const heading = page.getByRole("heading", {
      name: "Dynamically Loaded Page Elements",
    });
    await expect(heading).toContainText("Dynamically Loaded Page Elements");
    const startButton = page.getByRole("button", { name: "Start" });
    await startButton.click();
    const loadingGIF = page.locator("#loading");
    await expect(loadingGIF).toBeVisible();
    await expect(loadingGIF).toBeHidden({ timeout: 6000 });

    const helloWorldText = page.locator("#finish");
    await expect(helloWorldText).toBeVisible({ timeout: 7000 });
    await expect(helloWorldText).toHaveText("Hello World!");

  });

  test("should load hidden content (Example 1) @example1", async ({ page }) => {
    await page.goto("https://the-internet.herokuapp.com/dynamic_loading/1");
    const startButton = page.getByRole("button", { name: "Start" });
    await expect(startButton).toBeVisible();
    await startButton.click();
    const loadingGIF = page.locator("#loading img");
    await loadingGIF.waitFor({ state: "visible" });
    await expect(loadingGIF).toBeVisible();
    await loadingGIF.waitFor({ state: "hidden", timeout: 6000 });
    await expect(loadingGIF).toBeHidden();
    const helloWorldText = page.locator("#finish");
    await helloWorldText.waitFor({ state: "visible", timeout: 7000 });
    await expect(helloWorldText).toBeVisible();
    await expect(helloWorldText).toHaveText("Hello World!");
  });

  test("should verify loading states and transitions @bonus", async ({
    page,
  }) => {
    await page.goto("https://the-internet.herokuapp.com/dynamic_loading/2");
    const startButton = page.getByRole("button", { name: "Start" });
    await expect(startButton).toBeVisible();
    const helloWorldText = page.locator("#finish");
    await expect(helloWorldText).not.toBeAttached();
    await startButton.click();
    const loadingGIF = page.locator("#loading");
    await expect(loadingGIF).toBeVisible();
    await expect(startButton).toBeHidden();
    await loadingGIF.waitFor({ state: "hidden" });
    await expect(loadingGIF).toBeHidden();
    await expect(helloWorldText).toBeVisible();
    await expect(helloWorldText).toHaveText("Hello World!");

  });
});
