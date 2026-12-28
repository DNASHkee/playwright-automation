/**
 * Trial of the Stones Tests
 *
 * Coverage:
 * - Multi-step challenge automation
 * - Dynamic password extraction
 * - Structured data collection
 * - Numerical comparison
 * - Challenge completion validation
 */

import { test, expect } from "@playwright/test";

test.describe("Trial of the Stones Tests", () => {
  test("should complete the trial successfully @trialofthestones", async ({
    page,
  }) => {
    await page.goto("https://techstepacademy.com/trial-of-the-stones");
    const firstInput = page.locator("#r1Input");
    await firstInput.fill("rock");
    const firstAnswerBtn = page.locator("#r1Btn");
    await firstAnswerBtn.click();
    await expect(page.locator("#passwordBanner")).toHaveText("bamboo");
    const secondAnswer = await page.locator("#passwordBanner").innerText();
    const secondInput = page.locator("#r2Input");
    await secondInput.fill(secondAnswer);
    const secondAnswerBtn = page.locator("#r2Butn");
    await secondAnswerBtn.click();
    await expect(page.locator("#successBanner1")).toHaveText("Success!");
    const merchants = await page.locator("div:has(> span > b)").all();
    const merchantsName: { name: string; wealth: number }[] = [];
    for (const merchant of merchants) {
      const name = await merchant.locator("span > b").innerText();
      const wealth = Number(await merchant.locator("p").innerText());
      merchantsName.push({
        name: name,
        wealth: wealth,
      });
    }
    console.log(merchantsName);
    let highestWealth = 0;
    let richestName = "";
    for (const merchant of merchantsName) {
      if (merchant.wealth > highestWealth) {
        highestWealth = merchant.wealth;
        richestName = merchant.name;
      }
    }
    console.log(richestName);
    console.log(highestWealth);
    const thirdInput = page.locator("#r3Input");
    await thirdInput.fill(richestName);
    const thirdAnswerBtn = page.locator("#r3Butn");
    await thirdAnswerBtn.click();
    await expect(page.locator("#successBanner2")).toHaveText("Success!");
    const checkAnswer = page.locator("#checkButn");
    await checkAnswer.click();
    await expect(page.locator("#trialCompleteBanner h4")).toHaveText(
      "Trial Complete",
    );

  });
});
