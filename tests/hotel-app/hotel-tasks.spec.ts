/**
 * Hotel Application Tests
 *
 * Coverage:
 * - Hotel list navigation
 * - Filter checkbox interactions
 * - Hotel details navigation
 * - Description length validation
 * - User authentication
 * - Environment-based test data
 */

import { test, expect } from "@playwright/test";
import { TEST_DATA } from "./data/test_data";
import { navigateToHotelList, selectHotel } from "./helper/hotel-navigation";
const URL = "http://hotel-v3.progmasters.hu/";

test.describe("Hotel Application Tests @hotel", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(URL);
  });
  test("Verify navigation to the hotel list @navtohotellist", async ({
    page,
  }) => {
    await navigateToHotelList(page);
  });

  test("Verify hotel filter checkbox functionality @checkbox", async ({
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
  });

  test("Verify navigation to a hotel details page @hoteldetails", async ({
    page,
  }) => {
    await navigateToHotelList(page);
    await selectHotel(page);
  });

  test("Verify the length of the hotel description @textlength", async ({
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
  });

  test("Verify successful login @login", async ({ page }) => {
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
  });
});
