import { test, expect } from "@playwright/test";
import { RegistrationPage } from "../pages/registration.page";
import { LoginPage } from "../pages/login.page";
import { LoggedInPage } from "../pages/logged-in.page";
import TESTDATA from "../testdata/registration-data.json";

const URL =
  "https://globalsqa.com/angularJs-protractor/registration-login-example/#/login";

test.describe("Login Application @pom @e2e", () => {
  let loginPage: LoginPage;
  let registrationPage: RegistrationPage;
  let loggedInPage: LoggedInPage;
  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    registrationPage = new RegistrationPage(page);
    loggedInPage = new LoggedInPage(page);

    await loginPage.navigate(URL);
  });
  test("Verify registration, login, account deletion and logout @loginapp", async ({
    page,
  }) => {
    await loginPage.clickRegisterButton();
    await registrationPage.registration(
      TESTDATA.firstname,
      TESTDATA.lastname,
      TESTDATA.username,
      TESTDATA.password,
    );

    await expect(loginPage.registerLink).toBeVisible();

    await loginPage.login(TESTDATA.username, TESTDATA.password);

    await expect(page).toHaveURL(/#\/$/);

    await expect(loggedInPage.logoutButton).toBeVisible();

    await loggedInPage.delete();

    await loggedInPage.logout();

    await expect(loginPage.loginButton).toBeVisible();
  });
});
