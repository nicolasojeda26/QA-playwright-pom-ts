# BUG-E2E-001 — Checkboxes sin etiqueta semántica (`<label>`) ni nombre accesible en `/checkboxes`

| Campo | Valor |
| --- | --- |
| **ID** | `BUG-E2E-001` |
| **Reportado por** | Nicolás Ojeda (QA Tester Manual & QA Automation Jr) |
| **Fecha de detección** | 2026-12-14 |
| **Aplicación / Entorno** | The Internet (`https://the-internet.herokuapp.com/checkboxes`) |
| **Navegadores verificados** | Chromium 160 (Playwright) y Firefox 162 (Playwright) |
| **Tipo** | Accesibilidad (WCAG 2.1 Nivel A) / Usabilidad (UX) / Testabilidad |
| **Severidad** | Media-Alta (impide identificar los controles en lectores de pantalla y reduce el área clicable) |
| **Prioridad** | Media |
| **Estado** | Abierto (detectado en AUT externo; workaround documentado en `pages/form-controls.page.ts`) |

---

## Descripción

En la vista `/checkboxes` de **The Internet**, ambos controles `<input type="checkbox">` se renderizan sin atributo `id`, sin `aria-label` y sin estar asociados a un elemento `<label>`. Los textos visibles `"checkbox 1"` y `"checkbox 2"` son nodos de texto plano sueltos dentro del `<form>`.

Consecuencias reales verificadas:
1. **Incumplimiento de accesibilidad (WCAG 2.1 Nivel A):** los lectores de pantalla anuncian únicamente controles `"checkbox"` sin nombre accesible, incumpliendo **SC 1.3.1 (Información y relaciones)** y **SC 4.1.2 (Nombre, función, valor)**.
2. **Mala experiencia de usuario (UX):** hacer clic sobre el texto `"checkbox 1"` o `"checkbox 2"` no alterna el estado del checkbox; el usuario está obligado a acertar únicamente sobre el recuadro pequeño del input.
3. **Impacto en testabilidad E2E:** impide localizar los controles mediante `page.getByLabel('checkbox 1')`, forzando el uso de selección posicional (`getByRole('checkbox').nth(0)`).

---

## Pasos para reproducir

1. Navegar a `https://the-internet.herokuapp.com/checkboxes`.
2. Hacer clic directamente sobre el texto `"checkbox 1"`.
3. Inspeccionar el formulario `#checkboxes` en DevTools o mediante Playwright.

---

## Resultado actual

El marcado real de `#checkboxes` es:

```html
<form id="checkboxes">
  <input type="checkbox"> checkbox 1<br>
  <input type="checkbox" checked=""> checkbox 2
</form>
```

Propiedades verificadas mediante Playwright:
- Checkbox 0: `id: ""`, `aria-label: null`, `checked: false`
- Checkbox 1: `id: ""`, `aria-label: null`, `checked: true`
- Clic sobre el texto `"checkbox 1"`: no modifica el estado del input.

---

## Resultado esperado

Cada checkbox debería asociarse explícitamente con su etiqueta mediante `<label for="...">` (o envolviendo el `<input>` dentro de `<label>`):

```html
<form id="checkboxes">
  <label for="checkbox-1">
    <input id="checkbox-1" type="checkbox"> checkbox 1
  </label><br>
  <label for="checkbox-2">
    <input id="checkbox-2" type="checkbox" checked> checkbox 2
  </label>
</form>
```

De esta forma:
- Los lectores de pantalla anuncian `"checkbox 1"` y `"checkbox 2"` con su estado actual.
- Hacer clic sobre el texto activa/desactiva el checkbox correspondiente.
- En Playwright pueden localizarse de forma semántica con `page.getByLabel('checkbox 1')`.

---

## Evidencia visual

Captura generada durante la ejecución automatizada en Playwright sobre `https://the-internet.herokuapp.com/checkboxes`:

![Evidencia BUG-E2E-001 — Checkboxes sin label ni nombre accesible](./assets/BUG-E2E-001-checkboxes-a11y.png)
