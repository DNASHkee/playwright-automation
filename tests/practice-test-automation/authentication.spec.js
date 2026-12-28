/**
 * Authentication Tests
 *
 * Coverage:
 * - Successful login
 * - Logout functionality
 */

import { test, expect } from "@playwright/test";
test("TC001 - Logout after successful login", async ({ page }) => {
  await page.goto("https://practicetestautomation.com/practice-test-login/"); // open login page
  const checkUsernameIsAvailable = page.locator("#username"); // locate username field
  const checkPasswordIsAvailable = page.locator("#password"); // locate password field
  await checkUsernameIsAvailable.fill("student"); // enter valid username
  await checkPasswordIsAvailable.fill("Password123"); // enter valid password
  const submitButton = page.getByRole("button", { name: "Submit" }); // locate the Submit button
  await submitButton.click(); // click the Submit button
  await expect(page).toHaveURL(
    "https://practicetestautomation.com/logged-in-successfully/",
  ); // verify successful login by checking the URL
  const successMessage = page.locator("h1"); // locate the success message
  await expect(successMessage).toContainText("Logged In Successfully"); // verify successful login by checking the text
  const logoutButton = page.getByRole("link", { name: "Log out" }); // locate the Logout link
  await logoutButton.click(); // click the Logout button
  await expect(page).toHaveURL(
    "https://practicetestautomation.com/practice-test-login/",
  ); // verify successful logout by checking the URL
});
