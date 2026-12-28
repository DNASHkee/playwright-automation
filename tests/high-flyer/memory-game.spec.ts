/**
 * Memory Game Tests
 *
 * Coverage:
 * - Dynamic card collection
 * - Card matching using data attributes
 * - Iterative user interactions
 * - Game completion validation
 */

import { test, expect } from "@playwright/test";

test.describe("Memory Game Tests @memorygame", () => {
  test("should complete the memory game successfully", async ({ page }) => {
    await page.goto("https://high-flyer.hu/selenium/memory-game.html");
    const cards = page.locator(".card");
    const cardsNumber = await cards.count();
    const pairsNumber = cardsNumber / 2;
    for (let i = 1; i <= pairsNumber; i++) {
      await page.locator(`.card[data-id="${i}"]`).first().click();
      await page.locator(`.card[data-id="${i}"]`).last().click();
      await expect(
        page.locator(`.card[data-id="${i}"] .inside`).first(),
      ).toHaveClass("inside picked matched");
      await expect(
        page.locator(`.card[data-id="${i}"] .inside`).last(),
      ).toHaveClass("inside picked matched");
      console.log(i);
    }
    const rock = page.getByRole("heading", { name: "You Rock!" });
    await expect(rock).toBeVisible();

  });
});
