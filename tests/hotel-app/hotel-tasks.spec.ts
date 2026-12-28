/*
FELADAT: Hotel Oldal Automatizálás Playwright-tel

Ebben a feladatban egy hotel foglalási weboldalon végzünk különböző automatizálási teszteket.
A feladatokat sorban oldd meg a Playwright keretrendszer használatával!

URL: http://hotel-v3.progmasters.hu/

Az alábbi feladatokat kell megoldanod:
1. Navigálj el a hotelek listájához
2. Ellenőrizd a checkboxok működését:
   - Kattintsd be az összes checkboxot
   - Kattints a "Szoba szolgáltatás szűrések törlése" gombra
   - Ellenőrizd, hogy a kiválasztások törlődtek
3. Navigálj el egy tetszőleges hotel oldalára
4. Ellenőrizd asserttel, hogy a hotel hosszú leírása 500 karakternél hosszabb
5. Jelentkezz be az oldalra és ellenőrizd, hogy sikeres volt a bejelentkezés
   - Email: yfbbgienmkswuxwzvx@tmmwj.com
   - Jelszó: 1234
   - (Tipp: a bejelentkezés után megjelenik a kilépés link)

FONTOS: Ez a fájl csak a feladat váz! Töltsd ki a test eseteket a saját megoldásoddal!
*/

import { test, expect } from "@playwright/test";
import { TEST_DATA } from "./data/test_data";
import { navigateToHotelList, selectHotel } from "./helper/hotel-navigation";
const URL = "http://hotel-v3.progmasters.hu/";

test.describe("Hotel Oldal Tesztek @navtomainpage", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(URL);
  });
  test("1. feladat - Navigálás a hotelek listájához @navtohotellist", async ({
    page,
  }) => {
    await navigateToHotelList(page);
  });

  test("2. feladat - Checkboxok működésének ellenőrzése @checkbox", async ({
    page,
  }) => {
    await navigateToHotelList(page);
    const checkboxes = page.getByRole("checkbox");
    await expect(checkboxes).toHaveCount(10);
    for (const checkbox of await checkboxes.all()) {
      await expect(checkbox).toBeVisible();
      await checkbox.check();
    }
    for (const checkbox of await checkboxes.all()) {
      await expect(checkbox).toBeChecked();
    }
    const filterRemove = page.locator("#redstar");
    await filterRemove.click();
    for (const checkbox of await checkboxes.all()) {
      await expect(checkbox).not.toBeChecked();
    }
    // Előbb navigálj a hotelek listájához!
    // Megoldás helye:
    // - Kattintsd be az összes checkboxot
    // - Ellenőrizd, hogy be vannak-e jelölve
    // - Kattints a "Szoba szolgáltatás szűrések törlése" gombra
    // - Ellenőrizd, hogy a kijelölések törlődtek
  });

  test("3. feladat - Navigálás egy hotel oldalára @clickbutton", async ({
    page,
  }) => {
    await navigateToHotelList(page);
    await selectHotel(page);
    // Előbb navigálj a hotelek listájához!
    // Megoldás helye:
    // - Válassz ki egy hotelt és kattints rá
  });

  test("4. feladat - Hotel leírás hosszának ellenőrzése @textlength", async ({
    page,
  }) => {
    await navigateToHotelList(page);
    await selectHotel(page);

    const cardText = await page
      .locator(".card-text")
      .filter({ hasText: "Ez egy módosított adat." })
      .innerText();
    expect(cardText.length).toBeGreaterThan(500);
    console.log(cardText.length);
    // Előbb navigálj egy hotel oldalára!
    // Megoldás helye:
    // - Keresd meg a hotel hosszú leírását
    // - Ellenőrizd asserttel, hogy 500 karakternél hosszabb
  });

  test("5. feladat - Bejelentkezés @login", async ({ page }) => {
    // Megoldás helye:
    const login = page.getByText("Bejelentkezés");
    await login.click();
    const mail = page.getByRole("textbox", { name: "Email cím *" });
    await mail.fill(TEST_DATA.validLoginDatas.email);
    const password = page.getByRole("textbox", { name: "Jelszó *" });
    await password.fill(TEST_DATA.validLoginDatas.password.toString());
    const loginAsRegistered = page.getByRole("button", { name: "Belépés" });
    await loginAsRegistered.click();
    const checkLogoutText = page.getByText("Kilépés");
    await expect(checkLogoutText).toBeVisible();
    // - Kattints a "Bejelentkezés" linkre
    // - Töltsd ki az email és jelszó mezőket
    // - Kattints a bejelentkezés gombra
    // - Ellenőrizd, hogy megjelent a "Kilépés" link
  });
});

/*
Teszt futtatása:
- npx playwright test weekly_homeworks/weekly_homework_3/hotelTasks.spec.ts
*/
