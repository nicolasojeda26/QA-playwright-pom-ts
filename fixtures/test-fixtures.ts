import { test as base } from '@playwright/test';
import { AlertsPage } from '../pages/alerts.page';
import { DynamicControlsPage } from '../pages/dynamic-controls.page';
import { FormControlsPage } from '../pages/form-controls.page';
import { LoginPage } from '../pages/login.page';
import { TodoMvcPage } from '../pages/todomvc.page';

export interface AppFixtures {
  todoMvcPage: TodoMvcPage;
  loginPage: LoginPage;
  dynamicControlsPage: DynamicControlsPage;
  formControlsPage: FormControlsPage;
  alertsPage: AlertsPage;
}

export const test = base.extend<AppFixtures>({
  todoMvcPage: async ({ page }, use) => {
    await use(new TodoMvcPage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  dynamicControlsPage: async ({ page }, use) => {
    await use(new DynamicControlsPage(page));
  },
  formControlsPage: async ({ page }, use) => {
    await use(new FormControlsPage(page));
  },
  alertsPage: async ({ page }, use) => {
    await use(new AlertsPage(page));
  },
});

export { expect } from '@playwright/test';
