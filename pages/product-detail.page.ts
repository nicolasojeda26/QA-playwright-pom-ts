import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

export class ProductDetailPage extends BasePage {
  readonly productName: Locator;
  readonly unitPrice: Locator;
  readonly productDescription: Locator;
  readonly quantityInput: Locator;
  readonly increaseQuantityButton: Locator;
  readonly decreaseQuantityButton: Locator;
  readonly addToCartButton: Locator;
  readonly outOfStockBadge: Locator;
  readonly toastAlert: Locator;

  constructor(page: Page) {
    super(page);
    this.productName = page.getByTestId('product-name');
    this.unitPrice = page.getByTestId('unit-price');
    this.productDescription = page.getByTestId('product-description');
    this.quantityInput = page.getByTestId('quantity');
    this.increaseQuantityButton = page.getByTestId('increase-quantity');
    this.decreaseQuantityButton = page.getByTestId('decrease-quantity');
    this.addToCartButton = page.getByTestId('add-to-cart');
    this.outOfStockBadge = page.getByTestId('out-of-stock');
    this.toastAlert = page.getByRole('alert');
  }

  async waitForLoaded(): Promise<void> {
    await expect(this.productName).toBeVisible();
    await expect(this.addToCartButton).toBeVisible();
  }

  async increaseQuantity(times = 1): Promise<void> {
    for (let i = 0; i < times; i += 1) {
      await this.increaseQuantityButton.click();
    }
  }

  async addToCart(): Promise<void> {
    const responsePromise = this.page.waitForResponse(
      (response) =>
        /\/carts\/[^/]+$/.test(response.url()) &&
        response.request().method() === 'POST' &&
        response.status() >= 200 &&
        response.status() < 300,
    );
    await this.addToCartButton.click();
    await responsePromise;
  }
}
