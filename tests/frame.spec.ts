import { test, expect } from "@playwright/test";
const URL = "https://demoqa.com/frames";

test.describe("frame group", () => {
  test("framelocator1", async ({ page }) => {
    test.beforeEach(async ({ page }) => {
      await page.goto(URL);
    });
  });
});
