import { test, expect } from "@playwright/test";
import { DDGSearchPage } from "../pages/duckduckgo-search.page";
const URL = "https://duckduckgo.com/";

test.describe("DuckDuckGo Search @pom", () => {
  let ddgPage: DDGSearchPage;

  test.beforeEach(async ({ page }) => {
    ddgPage = new DDGSearchPage(page);
    await ddgPage.navigate(URL);
  });
  test("Verify search functionality", async ({ page }) => {
    const searchText = "Playwright";
    await ddgPage.search(searchText);
    await expect(page).toHaveURL(/Playwright/i);
  });
});
