//============== TC001 ================
import { test, expect } from "@playwright/test";
test("TC001 - Verify that the cookie banner is available", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/cookie_consent");
  const checkBannerTitle = page.locator("#cookie-banner-title");
  await expect(checkBannerTitle).toBeVisible();
  await expect(checkBannerTitle).toContainText("We use cookies");
});
//============= TC002 =================
test("TC002 - Verify that the banner buttons are available", async ({
  page,
}) => {
  await page.goto("https://the-internet.herokuapp.com/cookie_consent");
  const checkAcceptAllButton = page.locator("#accept-all");
  await expect(checkAcceptAllButton).toBeVisible();
  const checkOnlyNecessaryButton = page.locator("#reject-all");
  await expect(checkOnlyNecessaryButton).toBeVisible();
  const checkCustomizeButton = page.locator("#customize");
  await expect(checkCustomizeButton).toBeVisible();
});
//============= TC003 =================
test("TC003 - Banner section's Accept all button workability test", async ({
  page,
}) => {
  await page.goto("https://the-internet.herokuapp.com/cookie_consent"); // open page
  const checkAcceptAllButton = page.locator("#accept-all"); // search accept-all id
  await checkAcceptAllButton.click(); // click
  const checkStatus = page.locator("#consent-status"); // search content-status id
  await expect(checkStatus).toContainText("allowed"); // verify that the cookie status is allowed text is visible
  const cookies = await page.context().cookies(); //
  //console.log(cookies);
  let statusValue = "";
  for (let cookie of cookies) {
    if (cookie.name === "cookie_consent") {
      console.log("COOKIE VALUE: " + cookie.value);
      statusValue = cookie.value;
      console.log(statusValue);
    }
  }
  expect(statusValue).toBe("all");
});
//============= TC004 =================
test("TC004 - Verify that the page saved the cookie after reload", async ({
  page,
}) => {
  await page.goto("https://the-internet.herokuapp.com/cookie_consent"); // open page
  const checkAcceptAllButton = page.locator("#accept-all"); // search accept-all id
  await checkAcceptAllButton.click(); // click
  await page.reload(); // reload page
  const cookies = await page.context().cookies(); //
  //console.log(cookies);
  let statusValue = "";
  for (let cookie of cookies) {
    if (cookie.name === "cookie_consent") {
      statusValue = cookie.value;
    }
  }
  expect(statusValue).toBe("all");
});
//============= TC005 ================
test("TC005 - Verify that the cookie banner is not visible after reload page", async ({
  page,
}) => {
  await page.goto("https://the-internet.herokuapp.com/cookie_consent"); // open page
  const checkAcceptAllButton = page.locator("#accept-all"); // search accept-all id
  await checkAcceptAllButton.click(); // click
  await page.reload(); // reload page
  const checkBannerTitle = page.locator("#cookie-banner-title");
  await expect(checkBannerTitle).not.toBeVisible();
});

//============= TC006 ================
test("TC006 - Verify that the only necessary button is working and save the page the right cookie value", async ({
  page,
}) => {
  await page.goto("https://the-internet.herokuapp.com/cookie_consent"); // open page
  const checkOnlyNecessaryButton = page.locator("#reject-all"); // search reject-all id
  await checkOnlyNecessaryButton.click(); // click
  const checkStatus = page.locator("#consent-status"); // search content-status id
  await expect(checkStatus).toContainText("blocked"); // verify that the cookie status is blocked text is visible
  const cookies = await page.context().cookies(); //
  //console.log(cookies);
  let statusValue = "";
  for (let cookie of cookies) {
    if (cookie.name === "cookie_consent") {
      console.log("COOKIE VALUE: " + cookie.value);
      statusValue = cookie.value;
      console.log(statusValue);
    }
  }
  expect(statusValue).toBe("necessary");
});
