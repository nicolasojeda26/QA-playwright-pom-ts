# Plan de Pruebas E2E — Practice Software Testing (Toolshop v5.0)

| Campo | Detalle |
| --- | --- |
| **Proyecto** | `QA-playwright-pom-ts` |
| **Aplicación bajo prueba (AUT)** | Practice Software Testing — Toolshop v5.0 (`https://practicesoftwaretesting.com`) |
| **Autor** | Nicolás Ojeda — QA Tester Manual & QA Automation Jr |
| **Fecha de creación / ejecución** | 2026-12-14 |
| **Stack de automatización** | Playwright 1.52 + TypeScript 5.8 (strict) + Page Object Model + Custom Fixtures |
| **Navegadores objetivo** | Chromium (Desktop Chrome) y Firefox (Desktop Firefox) en modo headless |
| **Integración Continua** | GitHub Actions (`push` a `main`, `pull_request` y `workflow_dispatch`) |

---

## 1. Objetivo

Validar de punta a punta los flujos críticos de negocio, las validaciones negativas y de borde, la persistencia de estado, la internacionalización y la experiencia responsive del e-commerce **Toolshop v5.0** mediante una suite automatizada mantenible, determinista y ejecutable en múltiples navegadores.

## 2. Alcance

### En alcance (In-Scope)
- **Catálogo y descubrimiento:** carga inicial de productos, búsqueda exacta y sin coincidencias, limpieza de filtros (reset), filtrado por categoría, ordenamiento ascendente por precio y paginación.
- **Detalle de producto y carrito:** visualización de ficha técnica y precio, incremento de cantidad, agregado al carrito con confirmación visual (toast y badge), bloqueo de compra para ítems sin stock (`Out of stock`), actualización de cantidad con recálculo y persistencia tras recarga (`page.reload()`), y eliminación de productos del carrito.
- **Formulario de contacto:** validación de campos obligatorios, validación de longitud mínima de mensaje (50 caracteres) y envío exitoso contra el endpoint `/messages`.
- **Autenticación (Login):** validación de campos vacíos y manejo de credenciales inválidas.
- **Responsive e internacionalización:** renderizado en viewport mobile (`375x812`) sin desbordamiento horizontal, despliegue de menú hamburguesa y panel de filtros colapsable, y cambio de idioma (`EN` → `ES`).

### Fuera de alcance (Out-of-Scope)
- Pruebas de carga, estrés o rendimiento de infraestructura.
- Pruebas de seguridad ofensiva (penetration testing) o pasarelas de pago reales.
- Creación persistente de usuarios/órdenes en base de datos compartida que puedan contaminar el entorno público de pruebas.

## 3. Estrategia de Pruebas y Arquitectura

1. **Page Object Model (POM):** cada vista funcional se encapsula en una clase dedicada bajo `pages/`, heredando acciones comunes de navegación desde `BasePage`.
2. **Custom Fixtures (`fixtures/test-fixtures.ts`):** los Page Objects se inyectan directamente en cada test extendiendo `base.extend`, evitando instanciación repetitiva y mejorando la legibilidad.
3. **Locators resilientes:** se priorizan `getByTestId` (configurado con `testIdAttribute: 'data-test'`), `getByRole`, `getByLabel` y `getByText`, evitando XPath frágiles.
4. **Sincronización determinista:** se espera explícitamente a las respuestas HTTP reales de la API (`api.practicesoftwaretesting.com`) y a aserciones auto-reintentables de Playwright, eliminando `waitForTimeout` arbitrarios.
5. **Estrategia de etiquetado (Tagging):**
   - `@smoke` (5 casos): verificación rápida de rutas críticas (carga de catálogo, búsqueda, agregar al carrito, envío de contacto, rechazo de login inválido).
   - `@regression` (10 casos): validaciones negativas, casos borde (sin stock, búsquedas vacías), persistencia, paginación, filtros, responsive e i18n.
6. **Evidencia y observabilidad:** `trace: 'on-first-retry'`, `screenshot: 'only-on-failure'`, `retries: process.env.CI ? 2 : 0`, y publicación del reporte HTML como artifact en cada ejecución de GitHub Actions.

## 4. Criterios de Entrada y Salida

- **Criterios de entrada:** aplicación accesible en `https://practicesoftwaretesting.com`, `npm run typecheck` sin errores de compilación TypeScript y navegadores Chromium/Firefox instalados.
- **Criterios de salida:** 100% de los casos automatizados en estado `Passed` en Chromium y Firefox (30/30 ejecuciones), sin flakiness y con pipeline de GitHub Actions en verde.

## 5. Riesgos y Mitigaciones

| Riesgo | Impacto | Mitigación implementada |
| --- | --- | --- |
| Latencia variable de la API pública en CI | Medio | Sincronización por `waitForResponse`, `workers: 2` y `retries: 2` en CI. |
| Dependencia de estado compartido entre tests | Alto | Contexto aislado por test en Playwright (cookies/storage independientes) y sin mutación permanente de cuentas. |
| Falta de accesibilidad en botón eliminar del carrito (`BUG-E2E-001`) | Medio | Documentado formalmente en `docs/bugs/BUG-E2E-001.md` y aislado en un único locator dentro de `CartPage`. |

## 6. Hallazgos Técnicos de Exploración

Durante la fase exploratoria previa a la automatización se detectaron dos defectos reales en Toolshop v5.0:
1. **`BUG-E2E-001` (Accesibilidad / Semántica HTML — Severidad Media/Alta):** el botón para eliminar un ítem en `/checkout` es un `<a class="btn btn-danger">` sin `href`, `role="button"`, `aria-label` ni capacidad de foco por teclado (incumple WCAG 2.1 SC 2.1.1 y SC 4.1.2). Reportado con evidencia real en [docs/bugs/BUG-E2E-001.md](./bugs/BUG-E2E-001.md).
2. **Observación en consola (`/checkout` vacío):** acceder directamente a `/checkout` sin un carrito creado genera excepciones repetidas `TypeError: Cannot read properties of null (reading 'cart_items')` en el ciclo de detección de cambios de Angular.

## 7. Resumen de Resultados de Ejecución

- **Fecha de ejecución verificada:** 2026-12-14
- **Total de casos de prueba:** 15 (`5 @smoke` + `10 @regression`)
- **Ejecuciones Cross-Browser:** 30/30 `Passed` (15 en Chromium + 15 en Firefox)
- **Verificación de tipos (`tsc --noEmit`):** 0 errores
- **Matriz detallada:** ver [casos-de-prueba-e2e.csv](./casos-de-prueba-e2e.csv)
