import { Locator, Page } from "@playwright/test";
import { BasePage } from "../../BasePage";

export class DDGSearchPage extends BasePage {
  readonly searchInput: Locator;

  constructor(page: Page) {
    super(page);
    this.searchInput = page.getByPlaceholder("Search privately");
  }
  async search(searchText: string) {
    await this.searchInput.fill(searchText);
    await this.searchInput.press("Enter");
  }
}
