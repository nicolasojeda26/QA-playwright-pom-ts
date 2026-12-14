import { expect, type Locator, type Page } from '@playwright/test';
import { APP_URLS } from '../utils/test-data';
import { BasePage } from './base.page';

export class DynamicControlsPage extends BasePage {
  readonly checkbox: Locator;
  readonly removeButton: Locator;
  readonly addButton: Locator;
  readonly enableButton: Locator;
  readonly disableButton: Locator;
  readonly textInput: Locator;
  readonly statusMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.checkbox = page.getByRole('checkbox');
    this.removeButton = page.getByRole('button', { name: 'Remove' });
    this.addButton = page.getByRole('button', { name: 'Add' });
    this.enableButton = page.getByRole('button', { name: 'Enable' });
    this.disableButton = page.getByRole('button', { name: 'Disable' });
    this.textInput = page.getByRole('textbox');
    this.statusMessage = page.locator('#message');
  }

  async open(): Promise<void> {
    await this.goto(`${APP_URLS.theInternet}/dynamic_controls`);
    await expect(this.removeButton).toBeVisible();
  }

  async removeCheckbox(): Promise<void> {
    await this.removeButton.click();
    await expect(this.checkbox).toBeHidden();
  }

  async addCheckbox(): Promise<void> {
    await this.addButton.click();
    await expect(this.checkbox).toBeVisible();
  }

  async enableInput(): Promise<void> {
    await this.enableButton.click();
    await expect(this.textInput).toBeEnabled();
  }

  async disableInput(): Promise<void> {
    await this.disableButton.click();
    await expect(this.textInput).toBeDisabled();
  }
}
