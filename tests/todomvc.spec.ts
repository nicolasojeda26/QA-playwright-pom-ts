import { expect, test } from '../fixtures/test-fixtures';
import { MOBILE_VIEWPORT, TODO_ITEMS } from '../utils/test-data';

test.describe('TodoMVC — Gestión de Tareas, Filtros, Persistencia y Responsive', () => {
  test(
    'TC-E2E-001 @smoke Agregar múltiples tareas muestra ítems y actualiza el contador',
    async ({ todoMvcPage }) => {
      await todoMvcPage.open();
      await todoMvcPage.addTodos(TODO_ITEMS.initial);

      await expect(todoMvcPage.todoTitles).toHaveText([...TODO_ITEMS.initial]);
      await expect(todoMvcPage.todoCount).toHaveText('3 items left');
      await expect(todoMvcPage.newTodoInput).toBeEmpty();
    },
  );

  test(
    'TC-E2E-002 @regression Entradas vacías o solo espacios no crean tareas',
    async ({ todoMvcPage }) => {
      await todoMvcPage.open();
      for (const invalidInput of TODO_ITEMS.blankInputs) {
        await todoMvcPage.addTodo(invalidInput);
      }

      await expect(todoMvcPage.todoItems).toHaveCount(0);
      await expect(todoMvcPage.footer).toBeHidden();
    },
  );

  test(
    'TC-E2E-003 @smoke Completar tarea individual y marcar todas actualiza estado y contador',
    async ({ todoMvcPage }) => {
      await todoMvcPage.open();
      await todoMvcPage.addTodos(TODO_ITEMS.initial);

      await todoMvcPage.toggleTodo(TODO_ITEMS.initial[0]);
      await expect(
        todoMvcPage.todoItemByText(TODO_ITEMS.initial[0]),
      ).toHaveClass(/completed/);
      await expect(todoMvcPage.todoCount).toHaveText('2 items left');

      await todoMvcPage.toggleAll();
      await expect(todoMvcPage.todoCount).toHaveText('0 items left');
      await expect(todoMvcPage.clearCompletedButton).toBeVisible();
    },
  );

  test(
    'TC-E2E-004 @regression Edición inline por doble clic y cancelación con tecla Escape',
    async ({ todoMvcPage }) => {
      await todoMvcPage.open();
      await todoMvcPage.addTodos([TODO_ITEMS.initial[0], TODO_ITEMS.initial[1]]);

      await todoMvcPage.editTodo(TODO_ITEMS.initial[1], TODO_ITEMS.edited);
      await expect(todoMvcPage.todoTitles).toHaveText([
        TODO_ITEMS.initial[0],
        TODO_ITEMS.edited,
      ]);

      await todoMvcPage.cancelEditTodo(
        TODO_ITEMS.initial[0],
        TODO_ITEMS.cancelledEdit,
      );
      await expect(todoMvcPage.todoTitles).toHaveText([
        TODO_ITEMS.initial[0],
        TODO_ITEMS.edited,
      ]);
    },
  );

  test(
    'TC-E2E-005 @regression Filtros All/Active/Completed y Clear completed gestionan la lista',
    async ({ todoMvcPage }) => {
      await todoMvcPage.open();
      await todoMvcPage.addTodos(TODO_ITEMS.initial);
      await todoMvcPage.toggleTodo(TODO_ITEMS.initial[0]);

      await todoMvcPage.filterBy('Active');
      await expect(todoMvcPage.todoTitles).toHaveText([
        TODO_ITEMS.initial[1],
        TODO_ITEMS.initial[2],
      ]);

      await todoMvcPage.filterBy('Completed');
      await expect(todoMvcPage.todoTitles).toHaveText([TODO_ITEMS.initial[0]]);

      await todoMvcPage.filterBy('All');
      await expect(todoMvcPage.todoItems).toHaveCount(3);

      await todoMvcPage.clearCompleted();
      await expect(todoMvcPage.todoItems).toHaveCount(2);
      await expect(todoMvcPage.clearCompletedButton).toBeHidden();
    },
  );

  test(
    'TC-E2E-006 @regression Persistencia en localStorage mantiene tareas y estados tras recargar',
    async ({ todoMvcPage, page }) => {
      await todoMvcPage.open();
      await todoMvcPage.addTodos([TODO_ITEMS.initial[0], TODO_ITEMS.initial[1]]);
      await todoMvcPage.toggleTodo(TODO_ITEMS.initial[0]);

      await page.reload({ waitUntil: 'domcontentloaded' });

      await expect(todoMvcPage.todoTitles).toHaveText([
        TODO_ITEMS.initial[0],
        TODO_ITEMS.initial[1],
      ]);
      await expect(
        todoMvcPage.todoItemByText(TODO_ITEMS.initial[0]),
      ).toHaveClass(/completed/);
      await expect(todoMvcPage.todoCount).toHaveText('1 item left');
    },
  );

  test(
    'TC-E2E-007 @regression Viewport mobile renderiza sin desbordamiento horizontal y permite operar',
    async ({ todoMvcPage, page }) => {
      await page.setViewportSize(MOBILE_VIEWPORT);
      await todoMvcPage.open();
      await todoMvcPage.addTodos([TODO_ITEMS.initial[0], TODO_ITEMS.initial[1]]);
      await todoMvcPage.toggleTodo(TODO_ITEMS.initial[0]);

      const metrics = await todoMvcPage.getLayoutOverflowMetrics();
      expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.clientWidth);

      await expect(todoMvcPage.todoCount).toBeVisible();
      await expect(todoMvcPage.clearCompletedButton).toBeVisible();
      await todoMvcPage.deleteTodo(TODO_ITEMS.initial[1]);
      await expect(todoMvcPage.todoItems).toHaveCount(1);
    },
  );
});
