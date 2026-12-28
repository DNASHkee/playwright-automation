/*
Feladat: Form Validation

Készíts egy Playwright tesztet, amely az alábbi URL-en található űrlap validálását teszteli.
A program töltse be a megadott oldalt és teszteld le az űrlap mezőinek validálását.
A megoldáshoz próbálj meg különböző selectorokat használni az elemek beazonosításához.

Az űrlap kitöltése akkor sikeres, ha az oldal alján lévő gomb aktív lesz (isEnabled).

URL: https://high-flyer.hu/selenium/simplevalidation.html

Bónusz feladat:
- üres mezők esetén validációs hibák jelennek meg
- hibás adatok esetén a gomb inaktív marad
Tipp:
- Használj Playwright teszt keretet (test.describe, test, await expect)
- A gomb állapotát az isEnabled() metódussal ellenőrizheted
- Próbálj ki különböző CSS, XPath és text-based selectorokat
*/
import { test, expect } from "@playwright/test";
import { formLocators } from "./helper/formLocators";

test.describe("Form Validation", () => {
  test("Verify that the sign-up button becomes enabled after completing the form @formvalidation", async ({
    page,
  }) => {
    const URL = await page.goto(
      "https://high-flyer.hu/selenium/simplevalidation.html",
    );
    await expect(page).toHaveURL(
      "https://high-flyer.hu/selenium/simplevalidation.html",
    );
    await expect(
      page.getByRole("heading", { name: "Mega Test Form" }),
    ).toBeVisible();
    const form = formLocators(page);
    await form.emailAddress.fill("yardy@yarr.com");
    await expect(form.emailAddress).toHaveValue("yardy@yarr.com");
    await form.desiredPassword.fill("123456");
    await form.confirmPassword.fill("123456");
    await form.customerNumber.fill("123");
    await expect(form.customerNumber).toHaveValue("123");
    await form.dealerNumber.fill("1234");
    await expect(form.dealerNumber).toHaveValue("1234");
    await form.randomfield.fill("twelve");
    await expect(form.randomfield).toHaveValue("twelve");
    await form.dateField.fill("1111-11-11");
    await expect(form.dateField).toHaveValue("1111-11-11");
    await form.urlField.fill("http://yarr.com");
    await expect(form.urlField).toHaveValue("http://yarr.com");
    await form.randomTextarea.fill("ihearttextareas");
    await expect(form.randomTextarea).toHaveValue("ihearttextareas");
    await form.cardType.selectOption(`Visa`);
    await expect(form.cardType.locator("option:checked")).toHaveText(`Visa`);
    await form.cardNumber.fill("11111111111111111111");
    await expect(form.cardNumber).toHaveValue("11111111111111111111");
    await form.cardCVV.fill("123");
    await expect(form.cardCVV).toHaveValue("123");
    await form.expirationMonth.selectOption(`May`);
    await expect(form.expirationMonth.locator("option:checked")).toHaveText(
      `May`,
    );
    await form.expirationYear.selectOption(`2027`);
    await expect(form.expirationYear.locator("option:checked")).toHaveText(
      `2027`,
    );
    await form.regularCheckbox.check();
    await expect(form.regularCheckbox).toBeChecked();

    await form.receiveMailYes.check();
    await expect(form.receiveMailYes).toBeChecked();
    await form.termsOfService.check();
    await expect(form.termsOfService).toBeChecked();
    await form.moreStuff.check();
    await expect(form.moreStuff).toBeChecked();
    await expect(form.signUpBTN).toBeEnabled();
    // Töltsd be az oldalt
    // Töltsd ki az űrlap mezőit
    // Ellenőrizd, hogy a gomb aktív-e
  });
});

/*
Teszt futtatása:
- npx playwright test weekly_homeworks/weekly_homework_5/formValidation.spec.ts
*/
