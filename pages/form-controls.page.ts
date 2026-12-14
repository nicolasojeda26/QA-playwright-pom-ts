import { expect, type Locator, type Page } from '@playwright/test';
import { APP_URLS } from '../utils/test-data';
import { BasePage } from './base.page';

export class FormControlsPage extends BasePage {
  readonly dropdown: Locator;
  /**
   * Workaround documentado en docs/bugs/BUG-E2E-001.md:
   * En /checkboxes los inputs no poseen <label>, id ni aria-label asociados,
   * por lo que se localizan mediante su rol semántico `checkbox`.
   */
  readonly checkboxes: Locator;
  readonly addElementButton: Locator;
  readonly deleteElementButtons: Locator;

  constructor(page: Page) {
    super(page);
    this.dropdown = page.locator('#dropdown');
    this.checkboxes = page.getByRole('checkbox');
    this.addElementButton = page.getByRole('button', { name: 'Add Element' });
    this.deleteElementButtons = page.getByRole('button', { name: 'Delete' });
  }

  async openDropdown(): Promise<void> {
    await this.goto(`${APP_URLS.theInternet}/dropdown`);
    await expect(this.dropdown).toBeVisible();
  }

  async selectDropdownOption(label: 'Option 1' | 'Option 2'): Promise<void> {
    await this.dropdown.selectOption({ label });
  }

  async openCheckboxes(): Promise<void> {
    await this.goto(`${APP_URLS.theInternet}/checkboxes`);
    await expect(this.checkboxes.first()).toBeVisible();
  }

  async openAddRemoveElements(): Promise<void> {
    await this.goto(`${APP_URLS.theInternet}/add_remove_elements/`);
    await expect(this.addElementButton).toBeVisible();
  }

  async addElements(count: number): Promise<void> {
    for (let i = 0; i < count; i += 1) {
      await this.addElementButton.click();
    }
  }
}
