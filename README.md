# QA-playwright-pom-ts

[![Playwright E2E CI](https://github.com/nicolasojeda26/QA-playwright-pom-ts/actions/workflows/playwright.yml/badge.svg?branch=main)](https://github.com/nicolasojeda26/QA-playwright-pom-ts/actions/workflows/playwright.yml)

Suite de automatización **End-to-End (E2E)** construida con **Playwright + TypeScript (strict) + Page Object Model (POM) + Custom Fixtures**, ejecutada en **Chromium y Firefox** sobre [Playwright TodoMVC](https://demo.playwright.dev/todomvc/) y [The Internet](https://the-internet.herokuapp.com), con documentación QA nativa en español y pipeline **GitHub Actions CI**.

---

## Resumen Ejecutivo (Revisión en 2 minutos)

- **Targets verificados sin bloqueos en CI:** `https://demo.playwright.dev/todomvc/` + `https://the-internet.herokuapp.com` *(seleccionados tras comprobar que `practicesoftwaretesting.com` dispara verificación anti-bot de Cloudflare en runners headless de CI)*.
- **Cobertura automatizada:** **15 casos E2E** (`5 @smoke` + `10 @regression`) ejecutados en **Chromium y Firefox** (**30 ejecuciones en verde**, ~35s).
- **Arquitectura profesional:** Page Object Model con herencia (`BasePage`), inyección de dependencias vía `base.extend` (`fixtures/test-fixtures.ts`) y locators resilientes (`getByRole`, `getByLabel`, `getByPlaceholder`, `getByTestId`).
- **Cero flakiness:** sin `waitForTimeout`; aserciones auto-reintentables de Playwright, sincronización explícita de controles asíncronos y manejo nativo de eventos `dialog`.
- **Documentación QA completa:** plan de pruebas, matriz CSV ejecutada y reporte de defecto real de accesibilidad/UX (`BUG-E2E-001`) con captura generada por Playwright.

---

## Arquitectura del Proyecto (POM + Custom Fixtures)

```mermaid
flowchart TD
    CI["GitHub Actions CI (.github/workflows/playwright.yml)"] --> CFG["playwright.config.ts (Chromium + Firefox, trace & screenshots)"]
    CFG --> TESTS["tests/*.spec.ts (15 casos @smoke y @regression)"]
    TESTS --> FIX["fixtures/test-fixtures.ts (base.extend -> Inyección de POMs)"]
    TESTS --> DATA["utils/test-data.ts (Datos tipados)"]
    FIX --> BASE["pages/base.page.ts (Navegación y métricas responsive)"]
    BASE --> TODO["pages/todomvc.page.ts"]
    BASE --> LOGIN["pages/login.page.ts"]
    BASE --> DYN["pages/dynamic-controls.page.ts"]
    BASE --> FORM["pages/form-controls.page.ts"]
    BASE --> ALERT["pages/alerts.page.ts"]
    TODO --> AUT1["demo.playwright.dev/todomvc"]
    LOGIN --> AUT2["the-internet.herokuapp.com"]
    DYN --> AUT2
    FORM --> AUT2
    ALERT --> AUT2
```

### Estructura de carpetas

```text
QA-playwright-pom-ts/
├── .github/workflows/
│   └── playwright.yml            # CI: npm ci, Chromium + Firefox, typecheck, tests y artifact HTML
├── docs/
│   ├── test-plan-e2e.md          # Plan de pruebas E2E en español y criterio de selección de targets
│   ├── casos-de-prueba-e2e.csv   # Matriz de 15 casos ejecutados en Chromium y Firefox
│   └── bugs/
│       ├── BUG-E2E-001.md        # Defecto real de accesibilidad/UX (WCAG 2.1 Nivel A)
│       └── assets/
│           └── BUG-E2E-001-checkboxes-a11y.png
├── fixtures/
│   └── test-fixtures.ts          # Custom fixtures extendiendo @playwright/test
├── pages/
│   ├── base.page.ts              # Navegación común y utilidades de layout responsive
│   ├── todomvc.page.ts           # CRUD de tareas, edición inline, filtros y persistencia
│   ├── login.page.ts             # Autenticación (/login y /secure)
│   ├── dynamic-controls.page.ts  # Controles dinámicos asíncronos (/dynamic_controls)
│   ├── form-controls.page.ts     # Dropdown, Checkboxes y Add/Remove Elements
│   └── alerts.page.ts            # JS Alert, JS Confirm y JS Prompt
├── tests/
│   ├── todomvc.spec.ts           # TC-E2E-001 a TC-E2E-007
│   ├── auth.spec.ts              # TC-E2E-008 a TC-E2E-010
│   ├── dynamic-and-controls.spec.ts # TC-E2E-011 a TC-E2E-013
│   └── dialogs.spec.ts           # TC-E2E-014 a TC-E2E-015
├── utils/
│   └── test-data.ts              # URLs, credenciales y datos de prueba tipados
├── playwright.config.ts          # Configuración cross-browser, retries, trace y reportes
├── tsconfig.json                 # TypeScript en modo strict
└── package.json                  # Scripts de ejecución y validación
```

---

## Cobertura de Pruebas E2E

| ID | Módulo | Tag | Escenario Validado | Chromium | Firefox |
| --- | --- | --- | --- | :---: | :---: |
| `TC-E2E-001` | TodoMVC | `@smoke` | Alta de múltiples tareas, renderizado exacto y contador (`3 items left`) | Passed | Passed |
| `TC-E2E-002` | TodoMVC | `@regression` | Validación negativa: entradas vacías o solo espacios no crean tareas | Passed | Passed |
| `TC-E2E-003` | TodoMVC | `@smoke` | Completado individual y masivo (`Mark all as complete`) | Passed | Passed |
| `TC-E2E-004` | TodoMVC | `@regression` | Edición inline con doble clic y cancelación con tecla `Escape` | Passed | Passed |
| `TC-E2E-005` | TodoMVC | `@regression` | Filtros (`All`, `Active`, `Completed`) y limpieza con `Clear completed` | Passed | Passed |
| `TC-E2E-006` | TodoMVC | `@regression` | Persistencia de tareas y estados en `localStorage` tras `page.reload()` | Passed | Passed |
| `TC-E2E-007` | Responsive | `@regression` | Viewport mobile (`375x812`) sin overflow horizontal y operación completa | Passed | Passed |
| `TC-E2E-008` | Login | `@smoke` | Login válido hacia `/secure` y cierre de sesión (`Logout`) | Passed | Passed |
| `TC-E2E-009` | Login | `@regression` | Validación negativa: usuario inexistente (`Your username is invalid!`) | Passed | Passed |
| `TC-E2E-010` | Login | `@regression` | Validación negativa: contraseña incorrecta (`Your password is invalid!`) | Passed | Passed |
| `TC-E2E-011` | Dinámicos | `@smoke` | Remoción/re-agregado asíncrono de checkbox y habilitación de input | Passed | Passed |
| `TC-E2E-012` | Formularios | `@regression` | Selección de opciones en `Dropdown` (`Option 1` y `Option 2`) | Passed | Passed |
| `TC-E2E-013` | Formularios | `@regression` | Toggle de `Checkboxes` y alta/baja dinámica en `Add/Remove Elements` | Passed | Passed |
| `TC-E2E-014` | Diálogos JS | `@smoke` | Manejo de `JS Alert` y `JS Confirm` (Aceptar y Cancelar) | Passed | Passed |
| `TC-E2E-015` | Diálogos JS | `@regression` | Manejo de `JS Prompt` validando el texto ingresado en el resultado | Passed | Passed |

---

## Instalación y Comandos

### Requisitos previos
- Node.js 20 o superior (probado en Node 22 / 24)
- npm 10 o superior

### Puesta en marcha

```bash
git clone https://github.com/nicolasojeda26/QA-playwright-pom-ts.git
cd QA-playwright-pom-ts
npm ci
npx playwright install chromium firefox
```

### Scripts disponibles

| Comando | Descripción |
| --- | --- |
| `npm run typecheck` | Verifica tipado estricto de TypeScript (`tsc --noEmit`) |
| `npm test` | Ejecuta los 15 tests en Chromium y Firefox (30 ejecuciones) |
| `npm run test:smoke` | Ejecuta únicamente la suite crítica `@smoke` |
| `npm run test:regression` | Ejecuta los casos etiquetados con `@regression` |
| `npm run test:chromium` | Ejecuta la suite completa solo en Chromium |
| `npm run test:firefox` | Ejecuta la suite completa solo en Firefox |
| `npm run test:headed` | Ejecuta la suite con navegador visible |
| `npm run report` | Abre el último reporte HTML interactivo de Playwright |

---

## Documentación QA y Hallazgos

- **Plan de Pruebas E2E:** [docs/test-plan-e2e.md](./docs/test-plan-e2e.md)
- **Casos de Prueba (CSV):** [docs/casos-de-prueba-e2e.csv](./docs/casos-de-prueba-e2e.csv)
- **Defecto real documentado (`BUG-E2E-001`):** [docs/bugs/BUG-E2E-001.md](./docs/bugs/BUG-E2E-001.md) — Checkboxes sin `<label>`, `id` ni `aria-label` en `/checkboxes` (WCAG 2.1 SC 1.3.1 y SC 4.1.2).

---

## Autor

**Nicolás Ojeda** — QA Tester Manual & QA Automation Jr
GitHub: [@nicolasojeda26](https://github.com/nicolasojeda26)
