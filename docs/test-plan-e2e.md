# Plan de Pruebas E2E — TodoMVC & The Internet

| Campo | Detalle |
| --- | --- |
| **Proyecto** | `QA-playwright-pom-ts` |
| **Aplicaciones bajo prueba (AUT)** | Playwright TodoMVC (`https://demo.playwright.dev/todomvc/`) + The Internet (`https://the-internet.herokuapp.com`) |
| **Autor** | Nicolás Ojeda — QA Tester Manual & QA Automation Jr |
| **Fecha de creación / ejecución** | 2026-12-14 |
| **Stack de automatización** | Playwright 1.52 + TypeScript 5.8 (strict) + Page Object Model + Custom Fixtures |
| **Navegadores objetivo** | Chromium (Desktop Chrome) y Firefox (Desktop Firefox) en modo headless |
| **Integración Continua** | GitHub Actions (`push` a `main`, `pull_request` y `workflow_dispatch`) |

---

## 1. Objetivo y Selección del Entorno Bajo Prueba

Validar de punta a punta flujos funcionales críticos, casos negativos y de borde, persistencia de estado en navegador, sincronización asíncrona, diálogos nativos y adaptabilidad responsive mediante una suite automatizada mantenible, determinista y 100% estable en CI.

### Criterio técnico de selección de targets
Previo a definir el alcance final, se evaluó `https://practicesoftwaretesting.com` (Toolshop v5.0). Aunque funcionó en local, durante la ejecución real en runners headless de GitHub Actions activó desafíos anti-bot de Cloudflare (`Performing security verification`), generando bloqueos intermitentes incompatibles con una suite CI determinista.

En consecuencia, se seleccionó la combinación estable y libre de bloqueos anti-bot:
- **`https://demo.playwright.dev/todomvc/`** (GitHub Pages): ideal para validar CRUD completo, validaciones de borde, edición inline por teclado (`Enter`/`Escape`), filtros de estado, persistencia en `localStorage` y comportamiento responsive en viewport mobile.
- **`https://the-internet.herokuapp.com`** (Heroku): ideal para validar autenticación completa (`Login`/`Logout` y escenarios negativos), controles dinámicos asíncronos (eliminación/alta de nodos DOM y habilitación de inputs), formularios (`Dropdown`, `Checkboxes`, `Add/Remove Elements`) y diálogos nativos de JavaScript (`alert`, `confirm`, `prompt`).

---

## 2. Alcance

### En alcance (In-Scope)
- **Gestión de tareas (TodoMVC):** creación múltiple, rechazo de entradas vacías o solo espacios en blanco, completado individual y masivo (`Mark all as complete`), edición inline con doble clic y cancelación con `Escape`, filtros (`All`, `Active`, `Completed`), `Clear completed`, persistencia en `localStorage` tras `page.reload()` y validación responsive mobile (`375x812`).
- **Autenticación (The Internet `/login`):** acceso exitoso al área segura (`/secure`) con cierre de sesión (`Logout`), y rechazo descriptivo ante usuario inválido y contraseña incorrecta.
- **Controles dinámicos y formularios (The Internet):** remoción y re-agregado asíncrono de checkbox, habilitación asíncrona de input de texto, selección en `Dropdown`, toggle de `Checkboxes` y alta/baja dinámica en `Add/Remove Elements`.
- **Diálogos nativos (The Internet `/javascript_alerts`):** aceptación de `JS Alert`, aceptación y cancelación de `JS Confirm`, e ingreso de texto personalizado en `JS Prompt`.

### Fuera de alcance (Out-of-Scope)
- Pruebas de rendimiento, carga o estrés sobre infraestructura pública compartida.
- Pruebas de seguridad ofensiva (penetration testing).

---

## 3. Estrategia de Pruebas y Arquitectura

1. **Page Object Model (POM):** cada módulo funcional se encapsula en una clase dedicada bajo `pages/`, extendiendo utilidades comunes desde `BasePage`.
2. **Custom Fixtures (`fixtures/test-fixtures.ts`):** los cinco Page Objects (`todoMvcPage`, `loginPage`, `dynamicControlsPage`, `formControlsPage`, `alertsPage`) se inyectan directamente en los tests extendiendo `base.extend`.
3. **Locators resilientes:** uso prioritario de `getByRole`, `getByLabel`, `getByPlaceholder` y `getByTestId` (evitando XPath frágiles).
4. **Sincronización determinista:** cero esperas fijas (`waitForTimeout`); únicamente aserciones auto-reintentables de Playwright y manejo explícito de eventos (`page.once('dialog')`).
5. **Estrategia de etiquetado (Tagging):**
   - `@smoke` (5 casos): verificación rápida de rutas críticas (alta de tareas, completado, login/logout, controles dinámicos, alertas nativas).
   - `@regression` (10 casos): casos negativos, bordes, edición inline, filtros, `localStorage`, mobile viewport, credenciales inválidas, dropdown, checkboxes, add/remove y prompt.
6. **Observabilidad y CI:** `trace: 'on-first-retry'`, `screenshot: 'only-on-failure'`, `retries: process.env.CI ? 2 : 0` y publicación del reporte HTML como artifact en GitHub Actions.

---

## 4. Criterios de Entrada y Salida

- **Entrada:** `npm run typecheck` (`tsc --noEmit`) sin errores y disponibilidad de ambos entornos de prueba.
- **Salida:** 100% de los 15 casos en estado `Passed` tanto en Chromium como en Firefox (30/30 ejecuciones), sin flakiness y con pipeline de GitHub Actions en estado `success`.

---

## 5. Hallazgos Reales Detectados en Exploración

1. **`BUG-E2E-001` (Accesibilidad / UX — Severidad Media-Alta):** en `https://the-internet.herokuapp.com/checkboxes`, los elementos `<input type="checkbox">` carecen de `<label>`, `id` y `aria-label`; sus etiquetas visibles son nodos de texto plano no clicables y sin asociación semántica (incumple WCAG 2.1 SC 1.3.1 y SC 4.1.2). Reportado con evidencia real en [docs/bugs/BUG-E2E-001.md](./bugs/BUG-E2E-001.md).
2. **Observación UX en TodoMVC:** la aplicación permite agregar tareas duplicadas idénticas consecutivas sin advertencia visual ni validación de duplicados.
3. **Observación de accesibilidad en `/dropdown`:** el control `<select id="dropdown">` tampoco posee una etiqueta `<label for="dropdown">` ni `aria-label`.

---

## 6. Resumen de Ejecución Verificada

- **Fecha de ejecución:** 2026-12-14
- **Total de casos:** 15 (`5 @smoke` + `10 @regression`)
- **Resultados Cross-Browser:** 30/30 `Passed` (15 en Chromium + 15 en Firefox)
- **TypeScript strict (`tsc --noEmit`):** 0 errores
- **Matriz detallada:** ver [casos-de-prueba-e2e.csv](./casos-de-prueba-e2e.csv)
