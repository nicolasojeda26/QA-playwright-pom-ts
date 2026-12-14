export const TEST_PRODUCTS = {
  inStock: {
    name: 'Combination Pliers',
    unitPrice: 14.15,
  },
  outOfStock: {
    name: 'Long Nose Pliers',
  },
  searchTerm: 'Hammer',
  nonExistentSearch: 'ProductoInexistenteQA9999',
} as const;

export const CONTACT_DATA = {
  valid: {
    firstName: 'Nicolas',
    lastName: 'Ojeda',
    email: 'nicolas.ojeda.qa@example.com',
    subject: 'customer-service',
    message:
      'Consulta generada por la suite automatizada E2E con Playwright y TypeScript para validar el envio del formulario de contacto.',
  },
  shortMessage: 'Mensaje demasiado corto',
} as const;

export const INVALID_CREDENTIALS = {
  email: 'usuario.invalido.qa@example.com',
  password: 'PasswordIncorrecta123!',
} as const;

export const MOBILE_VIEWPORT = {
  width: 375,
  height: 812,
} as const;
