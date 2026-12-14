# BUG-E2E-001 — Botón de eliminar producto en el carrito inaccesible por teclado y sin nombre accesible

| Campo | Valor |
| --- | --- |
| **ID** | `BUG-E2E-001` |
| **Reportado por** | Nicolás Ojeda (QA Tester Manual & QA Automation Jr) |
| **Fecha de detección** | 2026-12-14 |
| **Aplicación / Entorno** | Practice Software Testing — Toolshop v5.0 (`https://practicesoftwaretesting.com/checkout`) |
| **Navegadores verificados** | Chromium 160 (Playwright) y Firefox 162 (Playwright) |
| **Tipo** | Accesibilidad (WCAG 2.1 Nivel A) / Semántica HTML / Testabilidad |
| **Severidad** | Alta (impide completar la acción a usuarios de teclado y lectores de pantalla) |
| **Prioridad** | Media-Alta |
| **Estado** | Abierto (detectado en AUT externo; workaround documentado en `pages/cart.page.ts`) |

---

## Descripción

En la tabla del carrito de compras (`/checkout`), el control visual de eliminación de ítems (botón rojo con ícono `X`) está implementado con una etiqueta `<a>` sin atributo `href`, sin `role="button"`, sin `aria-label`, sin texto interno y con su ícono `<svg>` marcado con `aria-hidden="true"`.

Como consecuencia:
1. **Inaccesible por teclado:** un elemento `<a>` sin `href` ni `tabindex` válido no puede recibir foco al navegar con `Tab` (incumple **WCAG 2.1 SC 2.1.1 — Teclado, Nivel A**).
2. **Sin nombre ni rol accesible:** lectores de pantalla no pueden identificar qué elemento es ni qué producto eliminará (incumple **WCAG 2.1 SC 4.1.2 — Nombre, función, valor, Nivel A**).
3. **Baja testabilidad E2E:** no expone un `data-test` ni un rol accesible `button`, obligando a depender de un selector de clase CSS (`tbody a.btn-danger`) en vez de `getByRole('button', { name: ... })` o `getByTestId(...)`.

---

## Pasos para reproducir

1. Navegar a `https://practicesoftwaretesting.com`.
2. Seleccionar el producto **Combination Pliers** y hacer clic en **Add to cart**.
3. Abrir el carrito haciendo clic en el ícono del carrito (`/checkout`).
4. Intentar desplazar el foco hacia el botón rojo `X` de eliminar producto usando la tecla `Tab`, o inspeccionar el nodo DOM en DevTools / Playwright.

---

## Resultado actual

El control se renderiza con el siguiente marcado real obtenido durante la auditoría:

```html
<a class="btn btn-danger">
  <fa-icon class="ng-fa-icon">
    <svg aria-hidden="true" focusable="false" data-prefix="fas" data-icon="xmark" role="img">
      ...
    </svg>
  </fa-icon>
</a>
```

Propiedades verificadas mediante Playwright:
- `tagName`: `"A"`
- `href`: `null`
- `role`: `null`
- `aria-label`: `null`
- `title`: `null`
- `innerText`: `""`
- `data-test`: `null`
- Foco por teclado (`document.activeElement === el` tras `.focus()`): **`false`**

---

## Resultado esperado

El control debería implementarse con un elemento `<button type="button">` semántico, accesible y testeable:

```html
<button
  type="button"
  class="btn btn-danger"
  data-test="remove-item"
  aria-label="Remove Combination Pliers from cart"
>
  <fa-icon aria-hidden="true">...</fa-icon>
</button>
```

De este modo:
- Puede recibir foco mediante `Tab` y activarse con `Enter` o `Space`.
- Los lectores de pantalla anuncian claramente el rol (`button`) y la acción contextual (`Remove Combination Pliers from cart`).
- Los tests E2E pueden localizarlo con `page.getByRole('button', { name: /remove combination pliers/i })` o `page.getByTestId('remove-item')`.

---

## Evidencia visual

Captura generada durante la ejecución automatizada en Playwright sobre `https://practicesoftwaretesting.com/checkout`:

![Evidencia BUG-E2E-001 — Botón eliminar del carrito sin accesibilidad ni foco](./assets/BUG-E2E-001-cart-remove-a11y.png)
