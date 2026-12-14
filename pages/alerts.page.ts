import { expect, type Locator, type Page } from '@playwright/test';
import { APP_URLS } from '../utils/test-data';
import { BasePage } from './base.page';

export class AlertsPage extends BasePage {
  readonly jsAlertButton: Locator;
  readonly jsConfirmButton: Locator;
  readonly jsPromptButton: Locator;
  readonly resultText: Locator;

  constructor(page: Page) {
    super(page);
    this.jsAlertButton = page.getByRole('button', {
      name: 'Click for JS Alert',
    });
    this.jsConfirmButton = page.getByRole('button', {
      name: 'Click for JS Confirm',
    });
    this.jsPromptButton = page.getByRole('button', {
      name: 'Click for JS Prompt',
    });
    this.resultText = page.locator('#result');
  }

  async open(): Promise<void> {
    await this.goto(`${APP_URLS.theInternet}/javascript_alerts`);
    await expect(this.jsAlertButton).toBeVisible();
  }

  async triggerAndAcceptAlert(): Promise<string> {
    let dialogMessage = '';
    this.page.once('dialog', async (dialog) => {
      dialogMessage = dialog.message();
      await dialog.accept();
    });
    await this.jsAlertButton.click();
    return dialogMessage;
  }

  async triggerConfirm(action: 'accept' | 'dismiss'): Promise<string> {
    let dialogMessage = '';
    this.page.once('dialog', async (dialog) => {
      dialogMessage = dialog.message();
      if (action === 'accept') {
        await dialog.accept();
      } else {
        await dialog.dismiss();
      }
    });
    await this.jsConfirmButton.click();
    return dialogMessage;
  }

  async triggerPrompt(inputText: string): Promise<string> {
    let dialogMessage = '';
    this.page.once('dialog', async (dialog) => {
      dialogMessage = dialog.message();
      await dialog.accept(inputText);
    });
    await this.jsPromptButton.click();
    return dialogMessage;
  }
}
