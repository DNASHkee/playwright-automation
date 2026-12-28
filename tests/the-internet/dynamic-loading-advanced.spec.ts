/*
Feladat: Dinamikus tartalom betöltésének tesztelése

Ez a teszt két különböző dinamikus tartalom betöltési forgatókönyvet tesztel:
1. Elem render után jelenik meg (dynamic_loading/2)
2. Elem el van rejtve és később megjelenik (dynamic_loading/1)

Tippek:
- A Start gomb megnyomása után loading spinner jelenik meg
- A loading után egy "Hello World!" szöveg jelenik meg
- Használj megfelelő waitFor stratégiákat
- A loading időtartama változhat, ezért várakozási logika kell
- Az első tesztnél az elem render után jön létre
- A második tesztnél az elem már létezik, de el van rejtve (display: none)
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

    // TODO: Navigálj a https://the-internet.herokuapp.com/dynamic_loading/2 oldalra
    // TODO: Ellenőrizd, hogy a címben szerepel "Dynamically Loaded Page Elements"
    // TODO: Kattints a "Start" gombra
    // TODO: Várj, amíg megjelenik a loading indicator (#loading)
    // TODO: Várj, amíg eltűnik a loading indicator
    // TODO: Ellenőrizd, hogy megjelent a "Hello World!" szöveg (#finish)
    // TODO: Ellenőrizd, hogy a szöveg valóban "Hello World!"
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
    // TODO: Navigálj a https://the-internet.herokuapp.com/dynamic_loading/1 oldalra
    // TODO: Ellenőrizd, hogy a Start gomb látható
    // TODO: Kattints a "Start" gombra
    // TODO: Várj a loading spinner megjelenésére és eltűnésére
    // TODO: Ellenőrizd, hogy a #finish elem mostmár visible státuszú
    // TODO: Olvasd ki és ellenőrizd a megjelenő szöveget
  });

  test("should verify loading states and transitions @bonus", async ({
    page,
  }) => {
    // SZORGALMI BÓNUSZ FELADAT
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

    // TODO: Navigálj az Example 2 oldalra
    // TODO: Ellenőrizd, hogy a Start gomb kezdetben látható
    // TODO: Ellenőrizd, hogy a finish elem kezdetben NEM létezik a DOM-ban
    // TODO: Kattints Start-ra
    // TODO: Ellenőrizd, hogy a loading elem visible
    // TODO: Ellenőrizd, hogy a Start gomb eltűnt vagy disabled
    // TODO: Várj a loading befejezésére
    // TODO: Ellenőrizd, hogy a loading elem már nem visible
    // TODO: Ellenőrizd, hogy a finish elem visible és helyes szöveggel
  });
});

/*
Teszt futtatása:
- npx playwright test weekly_homeworks/weekly_homework_4/dynamicLoading.spec.ts
*/
