import { type Locator, type Page, expect } from '@playwright/test';

export abstract class BasePage {
  /** Path relative to baseURL, e.g. '/inventory.html'. */
  protected abstract readonly path: string;

  constructor(protected readonly page: Page) {}

  async goto(): Promise<void> {
    await this.page.goto(this.path);
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(`${this.path.replace('.', '\\.')}$`));
  }

  protected byTestId(id: string): Locator {
    return this.page.getByTestId(id);
  }
}
