//===================TC001=====================
import { test, expect } from "@playwright/test";
test("TC001 - Verify that the Username and Password field is available.", async ({
  page,
}) => {
  await page.goto("https://the-internet.herokuapp.com/login");
  const checkUsernameIsAvailable = page.locator("#username");
  await expect(checkUsernameIsAvailable).toBeVisible();
  const checkPasswordIsAvailable = page.locator("#password");
  await expect(checkPasswordIsAvailable).toBeVisible();
});
//===================TC002=====================
test("TC002 - Login with valid credentials", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/login"); // open login page
  const checkUsernameIsAvailable = page.locator("#username"); // locate username field
  const checkPasswordIsAvailable = page.locator("#password"); // locate password field
  await checkUsernameIsAvailable.fill("tomsmith"); // enter valid username
  await checkPasswordIsAvailable.fill("SuperSecretPassword!"); // enter valid password
  const loginButton = page.getByRole("button", { name: "Login" }); // locate the Login button
  await loginButton.click(); // click the Login button
  await expect(page).toHaveURL("https://the-internet.herokuapp.com/secure"); // verify successful login by checking the URL
});
