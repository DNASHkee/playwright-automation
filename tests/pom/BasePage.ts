import { Page } from "@playwright/test";

export class BasePage {
  constructor(protected readonly page: Page) {}
  async navigate(url: string) {
    await this.page.goto(url);
  }

  async getTitle() {
    return await this.page.title();
  }

  getCurrentUrl(): string {
    return this.page.url();
  }

  async refresh() {
    await this.page.reload();
  }
}
