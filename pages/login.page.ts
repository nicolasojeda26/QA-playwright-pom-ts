import { expect, type Locator, type Page } from '@playwright/test';
import { APP_URLS } from '../utils/test-data';
import { BasePage } from './base.page';

export class LoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly logoutLink: Locator;
  readonly flashBanner: Locator;
  readonly secureAreaHeading: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.getByLabel('Username');
    this.passwordInput = page.getByLabel('Password');
    this.loginButton = page.getByRole('button', { name: /login/i });
    this.logoutLink = page.getByRole('link', { name: /logout/i });
    this.flashBanner = page.locator('#flash');
    this.secureAreaHeading = page.getByRole('heading', {
      name: 'Secure Area',
      exact: true,
    });
  }

  async open(): Promise<void> {
    await this.page.goto(`${APP_URLS.theInternet}/login`, {
      waitUntil: 'load',
    });
    await expect(this.loginButton).toBeVisible();
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await Promise.all([
      this.page.waitForLoadState('load'),
      this.loginButton.click(),
    ]);
  }

  async logout(): Promise<void> {
    await Promise.all([
      this.page.waitForLoadState('load'),
      this.logoutLink.click(),
    ]);
  }
}
