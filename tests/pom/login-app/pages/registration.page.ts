import { Locator, Page } from "@playwright/test";
import { BasePage } from "../../BasePage";

export class RegistrationPage extends BasePage {
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly userName: Locator;
  readonly password: Locator;
  readonly registerButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    super(page);
    this.firstName = page.locator("#firstName");
    this.lastName = page.locator("#Text1");
    this.userName = page.locator("#username");
    this.password = page.locator("#password");
    this.registerButton = page.getByRole("button", { name: "Register" });
    this.cancelButton = page.getByRole("link", { name: "Cancel" });
  }
  async registration(
    firstName: string,
    lastName: string,
    username: string,
    password: string,
  ) {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.userName.fill(username);
    await this.password.fill(password);

    await this.registerButton.click();
  }
  async cancel() {
    await this.cancelButton.click();
  }
}
