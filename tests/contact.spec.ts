import { expect, test } from '../fixtures/test-fixtures';
import { CONTACT_DATA } from '../utils/test-data';

test.describe('Formulario de Contacto', () => {
  test(
    'TC-E2E-010 @regression Validación negativa de campos obligatorios y longitud mínima del mensaje',
    async ({ contactPage }) => {
      await contactPage.open();
      await contactPage.submit();

      await expect(contactPage.firstNameError).toContainText(
        /first name is required/i,
      );
      await expect(contactPage.lastNameError).toContainText(
        /last name is required/i,
      );
      await expect(contactPage.emailError).toContainText(/email is required/i);
      await expect(contactPage.subjectError).toContainText(
        /subject is required/i,
      );
      await expect(contactPage.messageError).toContainText(
        /message is required/i,
      );

      await contactPage.fillForm({
        ...CONTACT_DATA.valid,
        message: CONTACT_DATA.shortMessage,
      });
      await contactPage.submit();

      await expect(contactPage.messageError).toContainText(/50 characters/i);
    },
  );

  test(
    'TC-E2E-011 @smoke Envío exitoso del formulario de contacto con datos válidos',
    async ({ contactPage }) => {
      await contactPage.open();
      await contactPage.submitValidForm(CONTACT_DATA.valid);

      await expect(contactPage.successAlert).toBeVisible();
      await expect(contactPage.successAlert).toContainText(
        /thanks for your message/i,
      );
    },
  );
});
