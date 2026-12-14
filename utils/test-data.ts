export const APP_URLS = {
  todoMvc: 'https://demo.playwright.dev/todomvc/',
  theInternet: 'https://the-internet.herokuapp.com',
} as const;

export const TODO_ITEMS = {
  initial: [
    'Revisar plan de pruebas E2E',
    'Automatizar flujo de login',
    'Validar pipeline en GitHub Actions',
  ],
  edited: 'Automatizar flujo de login (POM)',
  cancelledEdit: 'Cambio cancelado con Escape',
  blankInputs: ['', '   ', '\t  '],
} as const;

export const AUTH_CREDENTIALS = {
  valid: {
    username: 'tomsmith',
    password: 'SuperSecretPassword!',
  },
  invalidUsername: {
    username: 'usuario_invalido_qa',
    password: 'SuperSecretPassword!',
  },
  invalidPassword: {
    username: 'tomsmith',
    password: 'PasswordIncorrecta123!',
  },
} as const;

export const PROMPT_TEXT = 'Prueba E2E Playwright POM - Nicolas Ojeda';

export const MOBILE_VIEWPORT = {
  width: 375,
  height: 812,
} as const;
