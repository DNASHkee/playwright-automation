/*
Feladat: Trial of the Stones játék automatizálása

Automatizáljuk le a játék kitöltését - az egész folyamat egy tesztesetként jelenjen meg.
https://techstepacademy.com/trial-of-the-stones

Figyeljünk arra, hogy a szkriptünk az oldalról olvasson be MINDENT!
(Pl. a gazdagabb kereskedő meghatározásához az oldalról olvassuk be az egyes kereskedők nevét és vagyonát,
az értékeket hasonlítsuk össze és a gazdagabb kereskedő nevét írja be a szkript a megfelelő inputmezőbe)

Ellenőrzésre asserteket használjunk!

Tippek:
- Az első kérdés válasza: "rock" ("stone "szinonima)
- A második kérdés válasza az oldalon jelenik meg (#passwordBanner h4)
- A harmadik kérdésnél ki kell olvasni két kereskedő nevét és vagyonát, majd a gazdagabbat beírni
  * A kereskedők adatai div elemekben vannak, amikben span > b tartalmazza a nevet és p tag a vagyont
  * Fontos: használd a 'div:has(> span > b)' selectort a pontos találathoz
- A végén egy "Trial Complete" üzenet jelenik meg
- Használj beszédes változóneveket (firstTraderName, secondTraderWealth, stb.)

Fontos:
- Az oldal JavaScript alapú, dinamikus tartalmat használ, ezért várakozni kell az elemek megjelenésére
- A második válasz után várni kell, amíg a harmadik kérdés megjelenik (waitForTimeout)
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
    // TODO: Navigálj a https://techstepacademy.com/trial-of-the-stones oldalra
    // TODO: Első kérdés megválaszolása
    // Input mező: #r1Input
    // Gomb: #r1Btn
    // Válasz: "rock" (stone szinonimája)
    const secondAnswer = await page.locator("#passwordBanner").innerText();
    const secondInput = page.locator("#r2Input");
    await secondInput.fill(secondAnswer);
    const secondAnswerBtn = page.locator("#r2Butn");
    await secondAnswerBtn.click();
    await expect(page.locator("#successBanner1")).toHaveText("Success!");
    // TODO: Második kérdés megválaszolása
    // Olvasd ki a jelszót: #passwordBanner h4
    // Input mező: #r2Input
    // Gomb: #r2Butn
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
    //
    const checkAnswer = page.locator("#checkButn");
    await checkAnswer.click();
    await expect(page.locator("#trialCompleteBanner h4")).toHaveText(
      "Trial Complete",
    );

    // TODO: Harmadik kérdés megválaszolása
    // Olvasd ki a két kereskedő nevét: 'div span b' (első két elem)
    // Olvasd ki a két kereskedő vagyonát: számokat tartalmazó bekezdések
    // Hasonlítsd össze őket és a gazdagabbat írd be
    // Input mező: #r3Input
    // Gomb: #r3Butn
    // TODO: Befejezés
    // Nyomd meg a befejező gombot: #checkButn
    // TODO: Ellenőrizd, hogy megjelent-e a "Trial Complete" üzenet
    // #trialCompleteBanner h4
  });
});

/*
Teszt futtatása:
- npx playwright test weekly_homeworks/weekly_homework_4/trialOfTheStones.spec.ts
*/
