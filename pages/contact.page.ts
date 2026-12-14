import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

export interface ContactFormPayload {
  firstName: string;
  lastName: string;
  email: string;
  subject: string;
  message: string;
}

export class ContactPage extends BasePage {
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly emailInput: Locator;
  readonly subjectSelect: Locator;
  readonly messageTextarea: Locator;
  readonly submitButton: Locator;
  readonly firstNameError: Locator;
  readonly lastNameError: Locator;
  readonly emailError: Locator;
  readonly subjectError: Locator;
  readonly messageError: Locator;
  readonly successAlert: Locator;

  constructor(page: Page) {
    super(page);
    this.firstNameInput = page.getByTestId('first-name');
    this.lastNameInput = page.getByTestId('last-name');
    this.emailInput = page.getByTestId('email');
    this.subjectSelect = page.getByTestId('subject');
    this.messageTextarea = page.getByTestId('message');
    this.submitButton = page.getByTestId('contact-submit');
    this.firstNameError = page.getByTestId('first-name-error');
    this.lastNameError = page.getByTestId('last-name-error');
    this.emailError = page.getByTestId('email-error');
    this.subjectError = page.getByTestId('subject-error');
    this.messageError = page.getByTestId('message-error');
    this.successAlert = page.getByRole('alert');
  }

  async open(): Promise<void> {
    await this.goto('/contact');
    await expect(this.submitButton).toBeVisible();
  }

  async fillForm(payload: ContactFormPayload): Promise<void> {
    await this.firstNameInput.fill(payload.firstName);
    await this.lastNameInput.fill(payload.lastName);
    await this.emailInput.fill(payload.email);
    await this.subjectSelect.selectOption(payload.subject);
    await this.messageTextarea.fill(payload.message);
  }

  async submit(): Promise<void> {
    await this.submitButton.click();
  }

  async submitValidForm(payload: ContactFormPayload): Promise<void> {
    await this.fillForm(payload);
    const responsePromise = this.page.waitForResponse(
      (response) =>
        response.url().includes('/messages') &&
        response.request().method() === 'POST' &&
        response.status() === 200,
    );
    await this.submit();
    await responsePromise;
  }
}
