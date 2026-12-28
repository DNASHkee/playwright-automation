/*
Feladat: Trükkös űrlap kitöltése és ellenőrzése - MEGOLDÁS

Töltsd ki az alábbi URL-en található formot tetszőleges adatokkal, majd kattints a Submit gombra.
Ellenőrizd, hogy az adatok bekerültek-e a Submit gomb alatti táblázatba.

FONTOS: Figyeljünk arra, hogy az oldal betöltődésekor a beviteli mezők id-ja megváltozik!
Ez azt jelenti, hogy nem használhatsz fix ID selectorokat a mezők megtalálásához.

URL: https://high-flyer.hu/selenium/trickyforms.html

Megoldás: A mezőket label szöveg alapján keressük meg a getByLabel() metódussal.
A HTML struktúra: <label for="randomID">Field Name: </label><input id="randomID">

Mezők az űrlapon:
- First Name
- Last Name
- Address
- Company Name
- Email
- Phone Number
- Role in Company

***
Szorgalmi feladat:
Töltsd ki a táblázatot az oldalról letölthető fájl adataival és ellenőrizd,
hogy az összes adat helyesen szerepel a Submit gomb alatti táblázatban.
Figyeljünk arra, hogy betöltéskor illetve a gomb megnyomásakor a beviteli mezők 
sorrendje és id-ja megváltozik!
*/

import { test, expect } from "@playwright/test";

test.describe("Tricky Form Tests", () => {
  test("Verify form completion and validation", async ({ page }) => {
    // TODO: Navigálj az oldalra
    // TODO: Töltsd ki az űrlap mezőit tetszőleges adatokkal
    // FIGYELEM: Az ID-k változnak! Használj más selectort!
    // TODO: Kattints a Submit gombra
    // TODO: Ellenőrizd, hogy az adatok megjelennek a táblázatban
  });
});

/*
Teszt futtatása:
- npx playwright test weekly_homeworks/weekly_homework_6/trickyForm.spec.ts
*/
