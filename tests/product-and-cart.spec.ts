import { expect, test } from '../fixtures/test-fixtures';
import { TEST_PRODUCTS } from '../utils/test-data';

test.describe('Detalle de Producto y Carrito de Compras', () => {
  test(
    'TC-E2E-006 @smoke Agregar producto con múltiples unidades actualiza badge del carrito y muestra confirmación',
    async ({ homePage, productDetailPage }) => {
      await homePage.open();
      await homePage.openProductByName(TEST_PRODUCTS.inStock.name);
      await productDetailPage.waitForLoaded();

      await expect(productDetailPage.productName).toHaveText(
        TEST_PRODUCTS.inStock.name,
      );
      await expect(productDetailPage.unitPrice).toHaveText(
        TEST_PRODUCTS.inStock.unitPrice.toFixed(2),
      );

      await productDetailPage.increaseQuantity(1);
      await expect(productDetailPage.quantityInput).toHaveValue('2');

      await productDetailPage.addToCart();

      await expect(productDetailPage.toastAlert.first()).toContainText(
        /product added to shopping cart/i,
      );
      await expect(productDetailPage.cartQuantityBadge).toHaveText('2');
    },
  );

  test(
    'TC-E2E-007 @regression Producto sin stock muestra etiqueta Out of stock y deshabilita Add to cart',
    async ({ homePage, productDetailPage }) => {
      await homePage.open();
      await homePage.searchProduct(TEST_PRODUCTS.outOfStock.name);
      await homePage.openProductByName(TEST_PRODUCTS.outOfStock.name);
      await productDetailPage.waitForLoaded();

      await expect(productDetailPage.outOfStockBadge).toBeVisible();
      await expect(productDetailPage.outOfStockBadge).toHaveText(/out of stock/i);
      await expect(productDetailPage.addToCartButton).toBeDisabled();
    },
  );

  test(
    'TC-E2E-008 @regression Actualizar cantidad en carrito recalcula el total y persiste tras recargar',
    async ({ homePage, productDetailPage, cartPage, page }) => {
      await homePage.open();
      await homePage.openProductByName(TEST_PRODUCTS.inStock.name);
      await productDetailPage.waitForLoaded();
      await productDetailPage.addToCart();

      await expect(productDetailPage.cartQuantityBadge).toHaveText('1');
      await productDetailPage.goToCart();
      await cartPage.waitForItemsVisible();

      await cartPage.updateFirstItemQuantity(3);

      const expectedTotal = `$${(TEST_PRODUCTS.inStock.unitPrice * 3).toFixed(2)}`;
      await expect(cartPage.linePrices.first()).toHaveText(expectedTotal);
      await expect(cartPage.cartTotal).toHaveText(expectedTotal);
      await expect(cartPage.cartQuantityBadge).toHaveText('3');

      await page.reload({ waitUntil: 'domcontentloaded' });
      await cartPage.waitForItemsVisible();

      await expect(cartPage.productQuantities.first()).toHaveValue('3');
      await expect(cartPage.cartTotal).toHaveText(expectedTotal);
    },
  );

  test(
    'TC-E2E-009 @regression Eliminar un producto del carrito muestra el mensaje de carrito vacío',
    async ({ homePage, productDetailPage, cartPage }) => {
      await homePage.open();
      await homePage.openProductByName(TEST_PRODUCTS.inStock.name);
      await productDetailPage.waitForLoaded();
      await productDetailPage.addToCart();

      await productDetailPage.goToCart();
      await cartPage.waitForItemsVisible();

      await cartPage.removeFirstItem();

      await expect(cartPage.emptyCartMessage).toBeVisible();
      await expect(cartPage.productTitles).toHaveCount(0);
    },
  );
});
