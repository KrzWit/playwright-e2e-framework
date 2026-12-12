import { type Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  protected readonly path = '/';

  readonly username: Locator = this.byTestId('username');
  readonly password: Locator = this.byTestId('password');
  readonly submit: Locator = this.byTestId('login-button');
  readonly error: Locator = this.byTestId('error');

  async login(username: string, password: string): Promise<void> {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.submit.click();
  }

  async expectError(message: string | RegExp): Promise<void> {
    await expect(this.error).toContainText(message);
  }
}
