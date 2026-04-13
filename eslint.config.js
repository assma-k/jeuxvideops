import js from '@eslint/js';
import globals from 'globals'; // On importe la bibliothèque de globaux standard

export default [
  js.configs.recommended,
  {
    files: ['**/*.js', '**/*.mjs', '**/*.ts'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser, // Tous les globaux du navigateur (window, document...)
        ...globals.node,    // TOUS les globaux Node.js (Buffer, console, process...)
      }
    },
    rules: {
      'indent': 'off',
      'quotes': 'off',
      'semi': 'off',
      'no-unused-vars': 'off',
      'no-undef': 'off', // On désactive le blocage sur les variables non définies
      'no-console': 'off'
    }
  },
  {
    ignores: ['**/node_modules/**', '**/build/**', '**/dist/**']
  }
];