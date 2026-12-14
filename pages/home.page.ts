import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

export type SortOption =
  | 'name,asc'
  | 'name,desc'
  | 'price,asc'
  | 'price,desc'
  | 'co2_rating,asc'
  | 'co2_rating,desc';

export class HomePage extends BasePage {
  readonly productNames: Locator;
  readonly productPrices: Locator;
  readonly searchInput: Locator;
  readonly searchSubmitButton: Locator;
  readonly searchResetButton: Locator;
  readonly sortSelect: Locator;
  readonly noResultsMessage: Locator;
  readonly mobileFiltersToggleButton: Locator;
  readonly filtersPanel: Locator;

  constructor(page: Page) {
    super(page);
    this.productNames = page.getByTestId('product-name');
    this.productPrices = page.getByTestId('product-price');
    this.searchInput = page.getByTestId('search-query');
    this.searchSubmitButton = page.getByTestId('search-submit');
    this.searchResetButton = page.getByTestId('search-reset');
    this.sortSelect = page.getByTestId('sort');
    this.noResultsMessage = page.getByTestId('no-results');
    this.mobileFiltersToggleButton = page.getByRole('button', {
      name: /filters/i,
    });
    this.filtersPanel = page.locator('#filters');
  }

  async open(): Promise<void> {
    await this.goto('/');
    await this.waitForCatalogLoaded();
  }

  async waitForCatalogLoaded(): Promise<void> {
    await expect(this.productNames.first()).toBeVisible();
  }

  private isProductsApiResponse(url: string, status: number): boolean {
    return (
      url.startsWith('https://api.practicesoftwaretesting.com/products') &&
      status === 200
    );
  }

  async searchProduct(term: string): Promise<void> {
    const responsePromise = this.page.waitForResponse((response) =>
      this.isProductsApiResponse(response.url(), response.status()),
    );
    await this.searchInput.fill(term);
    await this.searchSubmitButton.click();
    await responsePromise;
  }

  async resetSearch(): Promise<void> {
    const responsePromise = this.page.waitForResponse((response) =>
      this.isProductsApiResponse(response.url(), response.status()),
    );
    await this.searchResetButton.click();
    await responsePromise;
  }

  async sortBy(option: SortOption): Promise<void> {
    const responsePromise = this.page.waitForResponse((response) =>
      this.isProductsApiResponse(response.url(), response.status()),
    );
    await this.sortSelect.selectOption(option);
    await responsePromise;
  }

  async filterByCategory(categoryName: string): Promise<void> {
    const checkbox = this.page.getByLabel(categoryName, { exact: true });
    const responsePromise = this.page.waitForResponse((response) =>
      this.isProductsApiResponse(response.url(), response.status()),
    );
    await checkbox.check();
    await responsePromise;
  }

  async goToPage(pageNumber: number): Promise<void> {
    const pageButton = this.page.getByRole('button', {
      name: `Page-${pageNumber}`,
    });
    const responsePromise = this.page.waitForResponse((response) =>
      this.isProductsApiResponse(response.url(), response.status()),
    );
    await pageButton.click();
    await responsePromise;
    await expect(pageButton.locator('..')).toHaveClass(/active/);
  }

  async openProductByName(name: string): Promise<void> {
    await this.productNames.filter({ hasText: name }).first().click();
  }

  async getVisibleProductNames(): Promise<string[]> {
    const texts = await this.productNames.allInnerTexts();
    return texts.map((text) => text.trim());
  }

  async getVisibleProductPrices(): Promise<number[]> {
    const rawPrices = await this.productPrices.allInnerTexts();
    return rawPrices.map((price) => Number(price.replace(/[^0-9.]/g, '')));
  }
}
