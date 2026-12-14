import { expect, test } from '../fixtures/test-fixtures';
import { INVALID_CREDENTIALS } from '../utils/test-data';

test.describe('Autenticación (Login)', () => {
  test(
    'TC-E2E-012 @regression Envío vacío de Login muestra errores de campos obligatorios',
    async ({ loginPage }) => {
      await loginPage.open();
      await loginPage.submitEmpty();

      await expect(loginPage.emailError).toContainText(/email is required/i);
      await expect(loginPage.passwordError).toContainText(
        /password is required/i,
      );
    },
  );

  test(
    'TC-E2E-013 @smoke Credenciales inválidas rechazan el acceso con mensaje de error',
    async ({ loginPage }) => {
      await loginPage.open();
      await loginPage.login(
        INVALID_CREDENTIALS.email,
        INVALID_CREDENTIALS.password,
      );

      await expect(loginPage.loginError).toBeVisible();
      await expect(loginPage.loginError).toContainText(
        /invalid email or password/i,
      );
    },
  );
});
