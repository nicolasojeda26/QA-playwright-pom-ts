import { type Locator, type Page } from '@playwright/test';

export type SupportedLanguage = 'de' | 'el' | 'en' | 'es' | 'fr' | 'nl' | 'tr';

export abstract class BasePage {
  readonly page: Page;
  readonly navHomeLink: Locator;
  readonly navContactLink: Locator;
  readonly navSignInLink: Locator;
  readonly navCartLink: Locator;
  readonly cartQuantityBadge: Locator;
  readonly languageSelectorButton: Locator;
  readonly mobileMenuToggleButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.navHomeLink = page.getByTestId('nav-home');
    this.navContactLink = page.getByTestId('nav-contact');
    this.navSignInLink = page.getByTestId('nav-sign-in');
    this.navCartLink = page.getByTestId('nav-cart');
    this.cartQuantityBadge = page.getByTestId('cart-quantity');
    this.languageSelectorButton = page.getByTestId('language-select');
    this.mobileMenuToggleButton = page.getByRole('button', {
      name: /toggle navigation/i,
    });
  }

  async goto(path = '/'): Promise<void> {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  }

  async goToHome(): Promise<void> {
    await this.navHomeLink.click();
  }

  async goToContact(): Promise<void> {
    await this.navContactLink.click();
  }

  async goToLogin(): Promise<void> {
    await this.navSignInLink.click();
  }

  async goToCart(): Promise<void> {
    await this.navCartLink.click();
  }

  async switchLanguage(language: SupportedLanguage): Promise<void> {
    await this.languageSelectorButton.click();
    await this.page.getByTestId(`lang-${language}`).click();
  }

  async openMobileMenu(): Promise<void> {
    await this.mobileMenuToggleButton.click();
  }
}
