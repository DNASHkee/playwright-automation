// Futtatás:
//   npx playwright test tests/day06/5_dynamic-properties.spec.ts
//   npx playwright test tests/day06/5_dynamic-properties.spec.ts --headed
//   npx playwright test tests/day06/5_dynamic-properties.spec.ts --ui

/*
Önálló gyakorlat: késve változó elemek a demoqa.com oldalon.

1 feladat: Keressünk valami módszert a random id-jű szöveg megragadására és ellenőrizzük, hogy 5 karakter hosszú az ID,
           valamint azt is, hogy minden betoltesnel valtozik

2 feladat: Ellenőrizzük, hogy az első gomb valóban disabled az oldal betöltődésekor.

3 feladat: Ellenőrizzük, hogy a harmadik gomb valóban nem látható az oldal betöltődésekor.

4 feladat: Ellenőrizzük, hogy a harmadik gomb láthatóvá válik-e 5 másodperc után.

5 feladat: Ellenőrizzük, hogy a második gomb attribútumai hogyan módosulnak 5 másodperc után.

6 feladat: Ellenőrizzük, hogy az első gomb valóban enabled lesz 5 másodperc után.

A tesztek most test.fixme-vel vannak jelölve, hogy az üres törzs ne adjon HAMIS ZÖLDET.
Amikor egy tesztet megírsz, a .fixme-t töröld le róla.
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
