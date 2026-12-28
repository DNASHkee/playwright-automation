import { Locator, Page } from "@playwright/test";
import { BasePage } from "../../BasePage";

export class LoggedInPage extends BasePage {
  readonly deleteButton: Locator;
  readonly logoutButton: Locator;
  readonly welcomeHeader: Locator;

  constructor(page: Page) {
    super(page);
    this.deleteButton = page.getByRole("link", { name: "Delete" });
    this.logoutButton = page.getByRole("link", { name: "Logout" });
    this.welcomeHeader = page.getByRole("heading", { level: 1 });
  }

  async logout() {
    await this.logoutButton.click();
  }
  async delete() {
    await this.deleteButton.click();
  }
}
