/* 
Feladat: Többlépéses űrlap - Eredmény validálás

Tölts ki egy többlépéses űrlapot és ellenőrizd le az alert ablakban megjelenő üzenetet.
A feladat célja, hogy az űrlap kitöltése után megjelenő alert tartalmát validáljuk.

Az elvárt eredmény formátuma:
{"0":{},"1":{},"2":{},"3":{},"4":{},"5":{},"6":{},"7":{},"8":{},"9":{},"10":{},"11":{},"12":{}}

URL: https://high-flyer.hu/selenium/multistepform.html

Bónusz feladat:
- vissza gombokkal való navigáció tesztelése
- teszteld különbözó adatokkal az űrlapot


Tipp:
- Használj Playwright page.on('dialog') eseményt az alert kezeléséhez
- Az alert szövegét el tudod menteni és utána assert-elheted
- Figyelj arra, hogy az alert kezelőt az alert megjelenése ELŐTT kell beállítani
*/

import { test, expect } from "@playwright/test";

test.describe("Multi-Step Form Validation", () => {
  test("Verify multi-step form completion and alert message", async ({ page }) => {
    // Navigálj az oldalra
    // Állítsd be az alert kezelőt (mielőtt az alert megjelenne!)
    // Töltsd ki az űrlap mezőit lépésről lépésre
    // Küld be az űrlapot
    // Ellenőrizd az alert üzenet tartalmát
  });
});

/*
Teszt futtatása:
- npx playwright test weekly_homeworks/weekly_homework_5/multistepForm.spec.ts
*/
