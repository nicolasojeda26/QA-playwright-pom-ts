import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

export class CartPage extends BasePage {
  readonly productTitles: Locator;
  readonly productQuantities: Locator;
  readonly productUnitPrices: Locator;
  readonly linePrices: Locator;
  readonly cartTotal: Locator;
  readonly proceedButton: Locator;
  readonly continueShoppingButton: Locator;
  readonly emptyCartMessage: Locator;
  /**
   * Workaround documentado en docs/bugs/BUG-E2E-001.md:
   * El control de eliminación del carrito está renderizado como `<a class="btn btn-danger">`
   * sin `href`, sin `role="button"`, sin `aria-label` y sin `data-test`.
   */
  readonly removeItemButtons: Locator;

  constructor(page: Page) {
    super(page);
    this.productTitles = page.getByTestId('product-title');
    this.productQuantities = page.getByTestId('product-quantity');
    this.productUnitPrices = page.getByTestId('product-price');
    this.linePrices = page.getByTestId('line-price');
    this.cartTotal = page.getByTestId('cart-total');
    this.proceedButton = page.getByTestId('proceed-1');
    this.continueShoppingButton = page.getByTestId('continue-shopping');
    this.emptyCartMessage = page.getByText(
      /the cart is empty\. nothing to display\./i,
    );
    this.removeItemButtons = page.locator('tbody a.btn-danger');
  }

  async waitForItemsVisible(): Promise<void> {
    await expect(this.productTitles.first()).toBeVisible();
  }

  async updateFirstItemQuantity(quantity: number): Promise<void> {
    const quantityInput = this.productQuantities.first();
    const responsePromise = this.page.waitForResponse(
      (response) =>
        response.url().includes('/carts/') &&
        response.request().method() === 'PUT' &&
        response.status() === 200,
    );
    await quantityInput.fill(String(quantity));
    await quantityInput.press('Enter');
    await responsePromise;
  }

  async removeFirstItem(): Promise<void> {
    const responsePromise = this.page.waitForResponse(
      (response) =>
        response.url().includes('/carts/') &&
        response.request().method() === 'DELETE' &&
        response.status() >= 200 &&
        response.status() < 300,
    );
    await this.removeItemButtons.first().click();
    await responsePromise;
  }
}
