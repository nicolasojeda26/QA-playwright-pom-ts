import { expect, test } from '../fixtures/test-fixtures';
import { AUTH_CREDENTIALS } from '../utils/test-data';

test.describe('The Internet — Autenticación (Login y Logout)', () => {
  test(
    'TC-E2E-008 @smoke Login exitoso accede al área segura y permite cerrar sesión',
    async ({ loginPage, page }) => {
      await loginPage.open();
      await loginPage.login(
        AUTH_CREDENTIALS.valid.username,
        AUTH_CREDENTIALS.valid.password,
      );

      await expect(page).toHaveURL(/\/secure$/);
      await expect(loginPage.secureAreaHeading).toBeVisible();
      await expect(loginPage.flashBanner).toContainText(
        /you logged into a secure area!/i,
      );

      await loginPage.logout();
      await expect(page).toHaveURL(/\/login$/);
      await expect(loginPage.flashBanner).toContainText(
        /you logged out of the secure area!/i,
      );
    },
  );

  test(
    'TC-E2E-009 @regression Login con usuario inexistente rechaza acceso con error descriptivo',
    async ({ loginPage, page }) => {
      await loginPage.open();
      await loginPage.login(
        AUTH_CREDENTIALS.invalidUsername.username,
        AUTH_CREDENTIALS.invalidUsername.password,
      );

      await expect(page).toHaveURL(/\/login$/);
      await expect(loginPage.flashBanner).toContainText(
        /your username is invalid!/i,
      );
    },
  );

  test(
    'TC-E2E-010 @regression Login con contraseña incorrecta rechaza acceso con error descriptivo',
    async ({ loginPage, page }) => {
      await loginPage.open();
      await loginPage.login(
        AUTH_CREDENTIALS.invalidPassword.username,
        AUTH_CREDENTIALS.invalidPassword.password,
      );

      await expect(page).toHaveURL(/\/login$/);
      await expect(loginPage.flashBanner).toContainText(
        /your password is invalid!/i,
      );
    },
  );
});
