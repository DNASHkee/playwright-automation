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
  const successMessage = page.locator("#flash"); // locate the success message
  await expect(successMessage).toContainText("You logged into a secure area!"); // verify successful login by checking the text
});
//===================TC003=====================
test("TC003 - Login with invalid username", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/login"); // open login page
  const checkUsernameIsAvailable = page.locator("#username"); // locate username field
  const checkPasswordIsAvailable = page.locator("#password"); // locate password field
  await checkUsernameIsAvailable.fill("invaliduser"); // enter invalid username
  await checkPasswordIsAvailable.fill("SuperSecretPassword!"); // enter valid password
  const loginButton = page.getByRole("button", { name: "Login" }); // locate the Login button
  await loginButton.click(); // click the Login button
  const errorMessage = page.locator("#flash"); // locate the error message
  await expect(errorMessage).toContainText("Your username is invalid!"); // verify unsuccessful login by checking the text
  await expect(page).toHaveURL("https://the-internet.herokuapp.com/login"); // verify that the user remains on the login page after an unsuccessful login
});
//===================TC004=====================
test("TC004 - Login with invalid password", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/login"); // open login page
  const checkUsernameIsAvailable = page.locator("#username"); // locate username field
  const checkPasswordIsAvailable = page.locator("#password"); // locate password field
  await checkUsernameIsAvailable.fill("tomsmith"); // enter valid username
  await checkPasswordIsAvailable.fill("wrongpassword"); // enter invalid password
  const loginButton = page.getByRole("button", { name: "Login" }); // locate the Login button
  await loginButton.click(); // click the Login button
  const errorMessage = page.locator("#flash"); // locate the error message
  await expect(errorMessage).toContainText("Your password is invalid!"); // verify unsuccessful login by checking the text
  await expect(page).toHaveURL("https://the-internet.herokuapp.com/login"); // verify that the user remains on the login page after an unsuccessful login
});
//===================TC005=====================
test("TC005 - Login with empty fields", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/login"); // open login page
  const checkUsernameIsAvailable = page.locator("#username"); // locate username field
  const checkPasswordIsAvailable = page.locator("#password"); // locate password field
  await checkUsernameIsAvailable.fill(""); // leave username field empty
  await checkPasswordIsAvailable.fill(""); // leave password field empty
  const loginButton = page.getByRole("button", { name: "Login" }); // locate the Login button
  await loginButton.click(); // click the Login button
  const errorMessage = page.locator("#flash"); // locate the error message
  await expect(errorMessage).toContainText("Your username is invalid!"); // verify unsuccessful login by checking the text
  await expect(page).toHaveURL("https://the-internet.herokuapp.com/login"); // verify that the user remains on the login page after an unsuccessful login
});
//===================TC006=====================
test("TC006 - Logout after successful login", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/login"); // open login page
  const checkUsernameIsAvailable = page.locator("#username"); // locate username field
  const checkPasswordIsAvailable = page.locator("#password"); // locate password field
  await checkUsernameIsAvailable.fill("tomsmith"); // enter valid username
  await checkPasswordIsAvailable.fill("SuperSecretPassword!"); // enter valid password
  const loginButton = page.getByRole("button", { name: "Login" }); // locate the Login button
  await loginButton.click(); // click the Login button
  await expect(page).toHaveURL("https://the-internet.herokuapp.com/secure"); // verify successful login by checking the URL
  const successMessage = page.locator("#flash"); // locate the success message
  await expect(successMessage).toContainText("You logged into a secure area!"); // verify successful login by checking the text
  const logoutButton = page.getByRole("link", { name: "Logout" }); // locate the Logout link
  await logoutButton.click(); // click the Logout button
  await expect(page).toHaveURL("https://the-internet.herokuapp.com/login"); // verify successful logout by checking the URL
  const logoutMessage = page.locator("#flash"); // locate the successful logout message
  await expect(logoutMessage).toContainText(
    "You logged out of the secure area!",
  ); // verify successful logout by checking the text
});
