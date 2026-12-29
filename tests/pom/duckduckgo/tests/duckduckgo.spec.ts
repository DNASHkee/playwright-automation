import { test, expect } from "@playwright/test";
import { DDGSearchPage } from "../pages/duckduckgo-search.page";
const URL = "https://duckduckgo.com/";

// Headless execution may trigger DuckDuckGo's 418 error page.
test.use({ headless: false });
test.describe("DuckDuckGo Search @ddgsearch", () => {
  let ddgPage: DDGSearchPage;

  test.beforeEach(async ({ page }) => {
    ddgPage = new DDGSearchPage(page);
    await ddgPage.navigate(URL);
  });
  test("Verify search functionality", async ({ page }) => {
    const searchText = "Playwright";
    await ddgPage.search(searchText);
    await expect(page).toHaveURL(/[?&]q=Playwright/);
  });
});
