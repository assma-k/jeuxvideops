import js from '@eslint/js';

export default [
  js.configs.recommended,
  {
    // 1. On précise les fichiers visés pour éviter que le linter ne râle sur le SCSS ou le vide
    files: ['**/*.js', '**/*.ts'], 
    
    rules: {
      'indent': ['error', 2],
      'quotes': ['error', 'single'],
      'semi': ['error', 'always'],
      'no-unused-vars': 'off', // Désactivé comme tu le souhaites
      'camelcase': 'off',
      'no-undef': 'off'
    },
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        // Tes globals actuels sont parfaits
        window: 'readonly',
        document: 'readonly',
        console: 'readonly',
        setTimeout: 'readonly',
        clearTimeout: 'readonly',
        requestAnimationFrame: 'readonly',
        location: 'readonly',
        AudioContext: 'readonly',
        AudioBuffer: 'readonly',
        AudioBufferSourceNode: 'readonly',
        GainNode: 'readonly',
        ConvolverNode: 'readonly',
        OfflineAudioContext: 'readonly',
        alert: 'readonly',
        innerWidth: 'readonly',
        innerHeight: 'readonly',
        devicePixelRatio: 'readonly',
        performance: 'readonly',
        addEventListener: 'readonly',
        removeEventListener: 'readonly',
        setInterval: 'readonly',
        clearInterval: 'readonly',
        module: 'readonly',
        Buffer: 'readonly'
      }
    }
  },
  // 2. On ignore explicitement les dossiers de build pour ne pas linter le code généré
  {
    ignores: ['**/build/**', '**/dist/**', '**/node_modules/**', 'space-invaders/**']
  }
];