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

  test("1. Random ID-jű szöveg ellenőrzése (5 karakter és változik) @elso", async ({
    page,
  }) => {
    const idLength = page.getByText("This text has random id");
    const firstID = await idLength.getAttribute("id");
    console.log(firstID);
    await expect(firstID).toHaveLength(5);
  });

  test("2. Betöltéskor az első gomb tiltott @masodik", async ({ page }) => {
    const isBlocked = page.getByRole("button", {
      name: "Will enable 5 seconds",
    });
    await expect(isBlocked).toBeDisabled();
  });

  test("3. Betöltéskor a harmadik gomb nem látható @hiddenbutton", async ({
    page,
  }) => {
    const afterButton = expect(
      page.getByRole("button", { name: "Visible After 5 Seconds" }),
    );
    await afterButton.toBeHidden();
  });

  test("4. A harmadik gomb láthatóvá válik @aftervisible", async ({ page }) => {
    const afterButton = expect(
      page.getByRole("button", { name: "Visible After 5 Seconds" }),
    );
    await afterButton.toBeVisible({ timeout: 6000 });
  });

  test("5. A második gomb piros lesz @textdangerclass", async ({ page }) => {
    const afterRed = page.getByRole("button", { name: "Color Change" });
    await expect(afterRed).not.toHaveClass(/text-danger/);
    await expect(afterRed).toHaveClass(/text-danger/, { timeout: 6000 });
  });

  test("6. Az első gomb aktív lesz (időméréssel) @isactive", async ({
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
