import { test, expect } from "@playwright/test";
import { readExcel } from "./helper/excelReader";
import { trickyFormPage } from "./helper/trickyFormPage";

test.describe("Tricky Forms", () => {
  test("Submit form data from Excel and verify table entries @tricky", async ({
    page,
  }) => {
    const users = readExcel();
    const form = trickyFormPage(page);

    await page.goto(form.URL);
    // Iterate through all users from the Excel file
    for (let i = 0; i < users.length; i++) {
      const startIndex = i * 7;
      await form.phoneNumber.fill(users[i]["Phone Number"].toString());
      await form.firstName.fill(users[i]["First Name"]);
      await form.lastName.fill(users[i]["Last Name "]);
      await form.address.fill(users[i]["Address"]);
      await form.companyName.fill(users[i]["Company Name"]);
      await form.email.fill(users[i]["Email"]);
      await form.roleInCompany.fill(users[i]["Role in Company"]);
      await form.submitButton.click();
      // Verify the submitted data in the table
      await expect(form.tableCells.nth(startIndex)).toHaveText(
        users[i]["First Name"],
      );
      await expect(form.tableCells.nth(startIndex + 1)).toHaveText(
        users[i]["Last Name "],
      );
      await expect(form.tableCells.nth(startIndex + 2)).toHaveText(
        users[i]["Address"],
      );
      await expect(form.tableCells.nth(startIndex + 3)).toHaveText(
        users[i]["Company Name"],
      );
      await expect(form.tableCells.nth(startIndex + 4)).toHaveText(
        users[i]["Email"],
      );
      // Known issue: Phone Number and Role in Company are occasionally swapped.
      // Soft assertions allow the test to continue checking the remaining users.
      await expect
        .soft(form.tableCells.nth(startIndex + 5))
        .toHaveText(users[i]["Phone Number"].toString(), { timeout: 500 }); // a soft azert kerult bele mert az oldalon olyan hiba van ami felcsereli neha a phonenumber es a roleincompany ertekeket
      await expect
        .soft(form.tableCells.nth(startIndex + 6))
        .toHaveText(users[i]["Role in Company"], { timeout: 500 });
    }
  });
});
