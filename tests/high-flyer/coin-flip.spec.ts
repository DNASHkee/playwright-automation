/*
Feladat - Pénzfeldobás

Készíts egy Playwright tesztet, amely automatizálja a pénzfeldobás alkalmazás tesztelését.

A program töltse be a pénzfeldobás app-ot:
https://high-flyer.hu/hetihazi/feladat3_penzfeldobas.html

Feladatod, hogy automatizáld Playwright segítségével a pénzfeldobás app tesztelését.

Az alkalmazás akkor működik helyesen, ha 100 gombnyomásból legalább 30 fej van.

Elvégzendő lépések:
1. Navigálj a megadott URL-re X
2. Kattints 100x a dobás gombra (ID: "submit")
3. Minden kattintás után olvasd ki az eredményt (ID: "lastResult")
4. Számold meg, hány alkalommal volt az eredmény "fej"
5. Ellenőrizd, hogy a fejek száma legalább 30

Tippek:
- Használj ciklust a 100 dobáshoz
- Tárolj egy számlálót a fejek számára
- Használj Playwright expect() metódust az ellenőrzéshez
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

// Ide írd a megoldást

/*
Teszt futtatása:
- npx playwright test weekly_homeworks/weekly_homework_7/coinFlip.spec.ts
*/
