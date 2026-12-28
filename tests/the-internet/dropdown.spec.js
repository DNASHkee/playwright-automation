//===================TC001=====================
import { test, expect } from "@playwright/test";
test("TC001 - Verify that the dropdown is available and can select option 1", async ({
  page,
}) => {
  await page.goto("https://the-internet.herokuapp.com/dropdown");
  const checkDropdownAvailable = page.locator("#dropdown");
  await expect(checkDropdownAvailable).toBeVisible();
  await checkDropdownAvailable.selectOption("1");
  await expect(checkDropdownAvailable).toHaveValue("1");
});
//===================TC002=====================
test("TC002 - Verify that the dropdown is available and can select option 2", async ({
  page,
}) => {
  await page.goto("https://the-internet.herokuapp.com/dropdown");
  const checkDropdownAvailable = page.locator("#dropdown");
  await expect(checkDropdownAvailable).toBeVisible();
  await checkDropdownAvailable.selectOption("2");
  await expect(checkDropdownAvailable).toHaveValue("2");
});
