import { expect, test } from '../fixtures/test-fixtures';
import { MOBILE_VIEWPORT } from '../utils/test-data';

test.describe('Diseño Responsive e Internacionalización', () => {
  test(
    'TC-E2E-014 @regression Viewport mobile renderiza sin desbordamiento horizontal y despliega menú y filtros',
    async ({ homePage, page }) => {
      await page.setViewportSize(MOBILE_VIEWPORT);
      await homePage.open();

      const layoutMetrics = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }));
      expect(layoutMetrics.scrollWidth).toBeLessThanOrEqual(
        layoutMetrics.clientWidth,
      );

      await expect(homePage.mobileMenuToggleButton).toBeVisible();
      await homePage.openMobileMenu();
      await expect(homePage.navContactLink).toBeVisible();
      await expect(homePage.navSignInLink).toBeVisible();

      await expect(homePage.mobileFiltersToggleButton).toBeVisible();
      await homePage.mobileFiltersToggleButton.click();
      await expect(homePage.sortSelect).toBeVisible();
    },
  );

  test(
    'TC-E2E-015 @regression Cambio de idioma a español actualiza la barra de navegación',
    async ({ homePage }) => {
      await homePage.open();
      await homePage.switchLanguage('es');

      await expect(homePage.navHomeLink).toHaveText(/inicio/i);
      await expect(homePage.navContactLink).toHaveText(/contacto/i);
      await expect(homePage.languageSelectorButton).toHaveText(/es/i);
    },
  );
});
