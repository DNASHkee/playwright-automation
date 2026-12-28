/**
 * Coin Flip Tests
 *
 * Coverage:
 * - Repeated user interactions
 * - Dynamic result collection
 * - Statistical threshold validation
 */

import { test, expect } from "@playwright/test";

const URL = "https://high-flyer.hu/hetihazi/feladat3_penzfeldobas.html";
test.describe("Coin Flip Tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(URL, { waitUntil: "domcontentloaded" });
  });
  test("Verify that at least 30 out of 100 coin flips result in heads @coinflip", async ({ page }) => {
    const button = page.locator("#submit");
    const result = page.locator("#lastResult");
    let headCount = 0;
    let clickCount = 0;

    for (let i = 0; i < 100; i++) {
      await button.click();
      clickCount++;
      const actualResult = await result.innerText();
      if (actualResult === "fej") {
        headCount++;
      }
    }
    console.log(`Osszes kattintas: ${clickCount}`);
    console.log(`Osszes fej: ${headCount}`);

    expect(headCount).toBeGreaterThanOrEqual(30);
  });
});
