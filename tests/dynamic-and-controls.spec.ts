import { expect, test } from '../fixtures/test-fixtures';

test.describe('The Internet — Controles Dinámicos y Formularios', () => {
  test(
    'TC-E2E-011 @smoke Controles dinámicos asíncronos eliminan/agregan checkbox y habilitan input',
    async ({ dynamicControlsPage }) => {
      await dynamicControlsPage.open();

      await dynamicControlsPage.removeCheckbox();
      await expect(dynamicControlsPage.statusMessage).toHaveText("It's gone!");

      await dynamicControlsPage.addCheckbox();
      await expect(dynamicControlsPage.statusMessage).toHaveText("It's back!");

      await expect(dynamicControlsPage.textInput).toBeDisabled();
      await dynamicControlsPage.enableInput();
      await expect(dynamicControlsPage.statusMessage).toHaveText(
        "It's enabled!",
      );

      await dynamicControlsPage.textInput.fill('Playwright POM');
      await expect(dynamicControlsPage.textInput).toHaveValue('Playwright POM');
    },
  );

  test(
    'TC-E2E-012 @regression Selección de opciones en Dropdown actualiza el valor activo',
    async ({ formControlsPage }) => {
      await formControlsPage.openDropdown();

      await formControlsPage.selectDropdownOption('Option 1');
      await expect(formControlsPage.dropdown).toHaveValue('1');

      await formControlsPage.selectDropdownOption('Option 2');
      await expect(formControlsPage.dropdown).toHaveValue('2');
    },
  );

  test(
    'TC-E2E-013 @regression Interacción con Checkboxes y alta/baja dinámica de elementos',
    async ({ formControlsPage }) => {
      await formControlsPage.openCheckboxes();

      const firstCheckbox = formControlsPage.checkboxes.nth(0);
      const secondCheckbox = formControlsPage.checkboxes.nth(1);

      await expect(firstCheckbox).not.toBeChecked();
      await expect(secondCheckbox).toBeChecked();

      await firstCheckbox.check();
      await secondCheckbox.uncheck();

      await expect(firstCheckbox).toBeChecked();
      await expect(secondCheckbox).not.toBeChecked();

      await formControlsPage.openAddRemoveElements();
      await formControlsPage.addElements(3);
      await expect(formControlsPage.deleteElementButtons).toHaveCount(3);

      await formControlsPage.deleteElementButtons.first().click();
      await expect(formControlsPage.deleteElementButtons).toHaveCount(2);
    },
  );
});
