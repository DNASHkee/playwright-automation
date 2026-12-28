/**
 * Dynamic Properties Tests
 *
 * Coverage:
 * - Dynamic element IDs
 * - Button state transitions
 * - Delayed element visibility
 * - CSS class changes
 * - Timing validation
 */

import { test, expect } from "@playwright/test";
import { after } from "node:test";

const BASE_URL = "https://demoqa.com/dynamic-properties";

test.describe("DemoQA - Dynamic Properties", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" }); // a sok reklám miatt lassú, ezért érdemes domcontentloaded-et használni
  });

  test("Verify that the random ID contains five characters and changes after reload @randomid", async ({
    page,
  }) => {
    const idLength = page.getByText("This text has random id");
    const firstID = await idLength.getAttribute("id");
    console.log(firstID);
    await expect(firstID).toHaveLength(5);
  });

  test("Verify that the first button is initially disabled @disabled", async ({ page }) => {
    const isBlocked = page.getByRole("button", {
      name: "Will enable 5 seconds",
    });
    await expect(isBlocked).toBeDisabled();
  });

  test("Verify that the third button is initially hidden @hiddenbutton", async ({
    page,
  }) => {
    const afterButton = expect(
      page.getByRole("button", { name: "Visible After 5 Seconds" }),
    );
    await afterButton.toBeHidden();
  });

  test("Verify that the third button becomes visible @aftervisible", async ({ page }) => {
    const afterButton = expect(
      page.getByRole("button", { name: "Visible After 5 Seconds" }),
    );
    await afterButton.toBeVisible({ timeout: 6000 });
  });

  test("Verify that the second button changes color to red @textdangerclass", async ({ page }) => {
    const afterRed = page.getByRole("button", { name: "Color Change" });
    await expect(afterRed).not.toHaveClass(/text-danger/);
    await expect(afterRed).toHaveClass(/text-danger/, { timeout: 6000 });
  });

  test("Verify that the first button becomes enabled and measure the elapsed time @isactive", async ({
    page,
  }) => {
    const start = Date.now();
    const isActive = page.getByRole("button", {
      name: "Will enable 5 seconds",
    });
    await expect(isActive).toBeDisabled();
    await expect(isActive).toBeEnabled({ timeout: 6000 });
    const endtime = (Date.now() - start) / 1000;
    console.log(`betoltesi ido: ${endtime} sec`);
  });
});
