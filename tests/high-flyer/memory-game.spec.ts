/*
Feladat: Memory Game automatizálása

Automatizáljuk a játékot, majd a végén ellenőrizzük a 'You Rock!' felirat megjelenését.
A feladatot Playwright teszt keretében oldjuk meg.
https://high-flyer.hu/selenium/memory-game.html

Tippek:
- A kártyák 'data-id' attribútummal vannak ellátva, ami a párt jelzi
- Minden data-id értékhez két kártya tartozik
- Először számold meg, hány különböző pár van
- Végigiterálásnál találd meg az azonos data-id-jú kártyákat és kattints rájuk
- A játék végén egy 'You Rock!' üzenet jelenik meg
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

    // TODO: Navigálj a https://high-flyer.hu/selenium/memory-game.html oldalra
    // TODO: Keresd meg az összes kártyát (.card osztály)
    // TODO: Számold ki, hány különböző pár van (összes kártya / 2)
    // TODO: Végigiterálva minden páron (1-től pairs_number-ig):
    //       - Keress rá a data-id alapján a két kártyára
    //       - Kattints az első kártyára
    //       - Kattints a második kártyára
    //       - Várj egy kicsit (wait), hogy a kártyák visszaforduljanak, ha nem párok
    // TODO: Ellenőrizd, hogy megjelent-e a győzelmi üzenet ('You Rock!')
  });
});

/*
Teszt futtatása:
- npx playwright test weekly_homeworks/weekly_homework_4/memoryGame.spec.ts
*/
