import { expect, test } from '../fixtures/test-fixtures';
import { TEST_PRODUCTS } from '../utils/test-data';

test.describe('Catálogo, Búsqueda, Filtros y Paginación', () => {
  test(
    'TC-E2E-001 @smoke Carga inicial del catálogo muestra productos con nombre y precio',
    async ({ homePage }) => {
      await homePage.open();

      const names = await homePage.getVisibleProductNames();
      const prices = await homePage.getVisibleProductPrices();

      expect(names.length).toBeGreaterThanOrEqual(9);
      expect(prices.length).toBe(names.length);
      expect(prices.every((price) => Number.isFinite(price) && price > 0)).toBe(
        true,
      );
    },
  );

  test(
    'TC-E2E-002 @smoke Búsqueda de producto existente y limpieza con botón Reset',
    async ({ homePage }) => {
      await homePage.open();
      const initialCount = await homePage.productNames.count();

      await homePage.searchProduct(TEST_PRODUCTS.searchTerm);
      const filteredNames = await homePage.getVisibleProductNames();

      expect(filteredNames.length).toBeGreaterThan(0);
      expect(
        filteredNames.every((name) =>
          name.toLowerCase().includes(TEST_PRODUCTS.searchTerm.toLowerCase()),
        ),
      ).toBe(true);

      await homePage.resetSearch();
      await expect(homePage.productNames).toHaveCount(initialCount);
    },
  );

  test(
    'TC-E2E-003 @regression Búsqueda sin coincidencias muestra estado vacío',
    async ({ homePage }) => {
      await homePage.open();
      await homePage.searchProduct(TEST_PRODUCTS.nonExistentSearch);

      await expect(homePage.noResultsMessage).toBeVisible();
      await expect(homePage.noResultsMessage).toContainText(
        /there are no products found/i,
      );
      await expect(homePage.productNames).toHaveCount(0);
    },
  );

  test(
    'TC-E2E-004 @regression Filtrado por categoría y ordenamiento ascendente por precio',
    async ({ homePage }) => {
      await homePage.open();
      await homePage.filterByCategory('Hammer');
      await homePage.sortBy('price,asc');

      const names = await homePage.getVisibleProductNames();
      const prices = await homePage.getVisibleProductPrices();

      expect(names.length).toBeGreaterThan(1);
      expect(
        names.some((name) => name.toLowerCase().includes('hammer')),
      ).toBe(true);

      const sortedPrices = [...prices].sort((a, b) => a - b);
      expect(prices).toEqual(sortedPrices);
    },
  );

  test(
    'TC-E2E-005 @regression Paginación navega a la página 2 y actualiza los productos mostrados',
    async ({ homePage }) => {
      await homePage.open();
      const pageOneProducts = await homePage.getVisibleProductNames();

      await homePage.goToPage(2);
      const pageTwoProducts = await homePage.getVisibleProductNames();

      expect(pageTwoProducts.length).toBeGreaterThan(0);
      expect(pageTwoProducts).not.toEqual(pageOneProducts);
    },
  );
});
