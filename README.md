# QA-playwright-pom-ts

[![Playwright E2E CI](https://github.com/nicolasojeda26/QA-playwright-pom-ts/actions/workflows/playwright.yml/badge.svg?branch=main)](https://github.com/nicolasojeda26/QA-playwright-pom-ts/actions/workflows/playwright.yml)

Suite de automatización **End-to-End (E2E)** diseñada con **Playwright + TypeScript (strict) + Page Object Model (POM) + Custom Fixtures**, ejecutada en **Chromium y Firefox** sobre el e-commerce real [Practice Software Testing — Toolshop v5.0](https://practicesoftwaretesting.com), con documentación QA completa y pipeline de integración continua en **GitHub Actions**.

---

## Resumen Ejecutivo (Revisión en 2 minutos)

- **Aplicación bajo prueba (AUT):** `https://practicesoftwaretesting.com` (Toolshop v5.0 — catálogo, carrito, autenticación, contacto e i18n).
- **Cobertura automatizada:** **15 casos E2E** (`5 @smoke` + `10 @regression`) ejecutados en **Chromium y Firefox** (**30 ejecuciones en verde**).
- **Arquitectura escalable:** Page Object Model con herencia (`BasePage`), inyección de dependencias vía `base.extend` (`fixtures/test-fixtures.ts`) y locators resilientes (`getByTestId` configurado con `data-test`, `getByRole`, `getByLabel`).
- **Sincronización determinista:** cero `waitForTimeout`; espera explícita a respuestas HTTP reales de `api.practicesoftwaretesting.com` y aserciones auto-reintentables.
- **Documentación QA real:** plan de pruebas, matriz CSV ejecutada y reporte de defecto real de accesibilidad (`BUG-E2E-001`) con captura generada por Playwright.

---

## Arquitectura del Proyecto (POM + Custom Fixtures)

```mermaid
flowchart TD
    CI["GitHub Actions CI (.github/workflows/playwright.yml)"] --> CFG["playwright.config.ts (Chromium + Firefox, data-test, trace & screenshots)"]
    CFG --> TESTS["tests/*.spec.ts (15 casos @smoke y @regression)"]
    TESTS --> FIX["fixtures/test-fixtures.ts (base.extend -> Inyección de POMs)"]
    TESTS --> DATA["utils/test-data.ts (Datos tipados)"]
    FIX --> BASE["pages/base.page.ts (Navegación, Carrito, Idioma, Mobile)"]
    BASE --> HOME["pages/home.page.ts"]
    BASE --> PROD["pages/product-detail.page.ts"]
    BASE --> CART["pages/cart.page.ts"]
    BASE --> CONTACT["pages/contact.page.ts"]
    BASE --> LOGIN["pages/login.page.ts"]
    HOME --> AUT["Toolshop v5.0 (practicesoftwaretesting.com)"]
    PROD --> AUT
    CART --> AUT
    CONTACT --> AUT
    LOGIN --> AUT
```

### Estructura de carpetas

```text
QA-playwright-pom-ts/
├── .github/workflows/
│   └── playwright.yml          # CI: npm ci, Chromium + Firefox, typecheck, tests y artifact HTML
├── docs/
│   ├── test-plan-e2e.md        # Plan de pruebas E2E en español
│   ├── casos-de-prueba-e2e.csv # Matriz de 15 casos con resultados reales en Chromium y Firefox
│   └── bugs/
│       ├── BUG-E2E-001.md      # Defecto real de accesibilidad (WCAG 2.1 Nivel A) en /checkout
│       └── assets/
│           └── BUG-E2E-001-cart-remove-a11y.png
├── fixtures/
│   └── test-fixtures.ts        # Custom fixtures extendiendo @playwright/test
├── pages/
│   ├── base.page.ts            # Navegación compartida y controles globales
│   ├── home.page.ts            # Catálogo, búsqueda, filtros, ordenamiento y paginación
│   ├── product-detail.page.ts  # Ficha de producto, cantidad, stock y alta al carrito
│   ├── cart.page.ts            # Carrito (/checkout), recálculo, persistencia y eliminación
│   ├── contact.page.ts         # Formulario de contacto y validaciones
│   └── login.page.ts           # Autenticación y mensajes de error
├── tests/
│   ├── catalog.spec.ts         # TC-E2E-001 a TC-E2E-005
│   ├── product-and-cart.spec.ts# TC-E2E-006 a TC-E2E-009
│   ├── contact.spec.ts         # TC-E2E-010 a TC-E2E-011
│   ├── auth.spec.ts            # TC-E2E-012 a TC-E2E-013
│   └── responsive-i18n.spec.ts # TC-E2E-014 a TC-E2E-015
├── utils/
│   └── test-data.ts            # Datos de prueba centralizados y tipados
├── playwright.config.ts        # Configuración cross-browser, retries, trace y reportes
├── tsconfig.json               # TypeScript en modo strict
└── package.json                # Scripts de ejecución y validación
```

---

## Cobertura de Pruebas E2E

| ID | Módulo | Tag | Escenario Validado | Chromium | Firefox |
| --- | --- | --- | --- | :---: | :---: |
| `TC-E2E-001` | Catálogo | `@smoke` | Carga inicial del catálogo con productos, nombres y precios válidos | Passed | Passed |
| `TC-E2E-002` | Catálogo | `@smoke` | Búsqueda de producto existente (`Hammer`) y limpieza con Reset | Passed | Passed |
| `TC-E2E-003` | Catálogo | `@regression` | Búsqueda sin coincidencias muestra mensaje de estado vacío | Passed | Passed |
| `TC-E2E-004` | Catálogo | `@regression` | Filtrado por categoría (`Hammer`) + ordenamiento ascendente por precio | Passed | Passed |
| `TC-E2E-005` | Catálogo | `@regression` | Paginación a página 2 actualiza listado y estado activo | Passed | Passed |
| `TC-E2E-006` | Carrito | `@smoke` | Detalle de producto y agregado de múltiples unidades (toast + badge) | Passed | Passed |
| `TC-E2E-007` | Producto | `@regression` | Producto sin stock (`Long Nose Pliers`) deshabilita `Add to cart` | Passed | Passed |
| `TC-E2E-008` | Carrito | `@regression` | Cambio de cantidad en carrito recalcula total y persiste tras `reload()` | Passed | Passed |
| `TC-E2E-009` | Carrito | `@regression` | Eliminación de ítem desde el carrito muestra estado vacío | Passed | Passed |
| `TC-E2E-010` | Contacto | `@regression` | Validación negativa de campos obligatorios y mínimo de 50 caracteres | Passed | Passed |
| `TC-E2E-011` | Contacto | `@smoke` | Envío exitoso del formulario de contacto con confirmación 200 OK | Passed | Passed |
| `TC-E2E-012` | Login | `@regression` | Validación de campos obligatorios en envío vacío de Login | Passed | Passed |
| `TC-E2E-013` | Login | `@smoke` | Rechazo de credenciales inválidas con mensaje descriptivo | Passed | Passed |
| `TC-E2E-014` | Responsive | `@regression` | Viewport mobile (`375x812`) sin overflow horizontal, menú hamburguesa y filtros | Passed | Passed |
| `TC-E2E-015` | i18n | `@regression` | Cambio de idioma (`EN` → `ES`) actualiza etiquetas de navegación | Passed | Passed |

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
- **Defecto real documentado (`BUG-E2E-001`):** [docs/bugs/BUG-E2E-001.md](./docs/bugs/BUG-E2E-001.md) — Botón de eliminar producto en `/checkout` implementado como `<a>` sin `href`, `role="button"`, `aria-label` ni foco por teclado (WCAG 2.1 Nivel A).

---

## Autor

**Nicolás Ojeda** — QA Tester Manual & QA Automation Jr
GitHub: [@nicolasojeda26](https://github.com/nicolasojeda26)
