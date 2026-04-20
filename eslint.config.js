import js from "@eslint/js";
import tseslint from "typescript-eslint";
import { createRequire } from "module"; //

const require = createRequire(import.meta.url);
const google = require("eslint-config-google");

const { "valid-jsdoc": _, "require-jsdoc": __, ...googleRules } = google.rules;

export default [
  // 1. On ignore les dossiers de build et SURTOUT les fichiers de test pour le lint
  {
    
  ignores: [
    "**/node_modules/**",
    "**/dist/**",
    "**/build/**",
    "**/gulpfile.mjs",
    "**/*.test.js",
    "**/*.spec.js",
    "Two-ships-passing-in-the-night/**",
  ]

  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  // ✅ On ajoute Google Style Guide ici
  {
    rules: {
      ...googleRules,
    }
  },
  {
    files: ["**/*.js", "**/*.ts", "**/*.tsx"],
    rules: {
      // --- DÉSACTIVATION DU STYLE (Les erreurs "Insert ·", "Delete ⏎") ---
      "indent": "off",
      "semi": "off",
      "quotes": "off",
      "eol-last": "off",
      "no-trailing-spaces": "off",
      "comma-dangle": "off",
      "sort-imports": "off",
      "object-curly-spacing": "off",
      "key-spacing": "off",
      
      // --- DÉSACTIVATION DES RÈGLES DE LOGIQUE NON CRITIQUES ---
      "no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": "off",
      "no-unused-expressions": "off",
      "@typescript-eslint/no-unused-expressions": "off",
      "@typescript-eslint/no-this-alias": "off",
      "no-undef": "off",
      "no-console": "off",
      "@typescript-eslint/no-explicit-any": "off",
       "max-len": "off",
    "guard-for-in": "off"
    }
  }
];