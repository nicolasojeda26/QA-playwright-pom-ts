import { expect, test } from '../fixtures/test-fixtures';
import { PROMPT_TEXT } from '../utils/test-data';

test.describe('The Internet — Diálogos Nativos de JavaScript', () => {
  test(
    'TC-E2E-014 @smoke Manejo de JS Alert y JS Confirm (Aceptar y Cancelar)',
    async ({ alertsPage }) => {
      await alertsPage.open();

      const alertMessage = await alertsPage.triggerAndAcceptAlert();
      expect(alertMessage).toBe('I am a JS Alert');
      await expect(alertsPage.resultText).toHaveText(
        'You successfully clicked an alert',
      );

      const confirmAcceptMessage = await alertsPage.triggerConfirm('accept');
      expect(confirmAcceptMessage).toBe('I am a JS Confirm');
      await expect(alertsPage.resultText).toHaveText('You clicked: Ok');

      const confirmDismissMessage = await alertsPage.triggerConfirm('dismiss');
      expect(confirmDismissMessage).toBe('I am a JS Confirm');
      await expect(alertsPage.resultText).toHaveText('You clicked: Cancel');
    },
  );

  test(
    'TC-E2E-015 @regression Manejo de JS Prompt refleja el texto ingresado por el usuario',
    async ({ alertsPage }) => {
      await alertsPage.open();

      const promptMessage = await alertsPage.triggerPrompt(PROMPT_TEXT);
      expect(promptMessage).toBe('I am a JS prompt');
      await expect(alertsPage.resultText).toHaveText(
        `You entered: ${PROMPT_TEXT}`,
      );
    },
  );
});
