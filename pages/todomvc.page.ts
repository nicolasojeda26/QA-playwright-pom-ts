import { expect, type Locator, type Page } from '@playwright/test';
import { APP_URLS } from '../utils/test-data';
import { BasePage } from './base.page';

export type TodoFilter = 'All' | 'Active' | 'Completed';

export class TodoMvcPage extends BasePage {
  readonly newTodoInput: Locator;
  readonly todoItems: Locator;
  readonly todoTitles: Locator;
  readonly todoCount: Locator;
  readonly toggleAllCheckbox: Locator;
  readonly clearCompletedButton: Locator;
  readonly footer: Locator;

  constructor(page: Page) {
    super(page);
    this.newTodoInput = page.getByPlaceholder('What needs to be done?');
    this.todoItems = page.getByTestId('todo-item');
    this.todoTitles = page.getByTestId('todo-title');
    this.todoCount = page.getByTestId('todo-count');
    this.toggleAllCheckbox = page.getByLabel('Mark all as complete');
    this.clearCompletedButton = page.getByRole('button', {
      name: 'Clear completed',
    });
    this.footer = page.locator('.footer');
  }

  async open(): Promise<void> {
    await this.goto(APP_URLS.todoMvc);
    await expect(this.newTodoInput).toBeVisible();
  }

  async addTodo(text: string): Promise<void> {
    await this.newTodoInput.fill(text);
    await this.newTodoInput.press('Enter');
  }

  async addTodos(items: readonly string[]): Promise<void> {
    for (const item of items) {
      await this.addTodo(item);
    }
  }

  todoItemByText(text: string): Locator {
    return this.todoItems.filter({ hasText: text });
  }

  async toggleTodo(text: string): Promise<void> {
    await this.todoItemByText(text)
      .getByRole('checkbox', { name: 'Toggle Todo' })
      .click();
  }

  async toggleAll(): Promise<void> {
    await this.toggleAllCheckbox.check();
  }

  async editTodo(currentText: string, newText: string): Promise<void> {
    const item = this.todoItemByText(currentText);
    await item.getByTestId('todo-title').dblclick();
    const editInput = item.getByRole('textbox', { name: 'Edit' });
    await editInput.fill(newText);
    await editInput.press('Enter');
  }

  async cancelEditTodo(currentText: string, draftText: string): Promise<void> {
    const item = this.todoItemByText(currentText);
    await item.getByTestId('todo-title').dblclick();
    const editInput = item.getByRole('textbox', { name: 'Edit' });
    await editInput.fill(draftText);
    await editInput.press('Escape');
  }

  async deleteTodo(text: string): Promise<void> {
    const item = this.todoItemByText(text);
    await item.hover();
    await item.getByRole('button', { name: 'Delete' }).click();
  }

  async filterBy(filter: TodoFilter): Promise<void> {
    await this.page.getByRole('link', { name: filter, exact: true }).click();
  }

  async clearCompleted(): Promise<void> {
    await this.clearCompletedButton.click();
  }
}
