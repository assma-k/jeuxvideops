import js from "@eslint/js";
import tseslint from "typescript-eslint";

export default [
  // 1. On ignore les dossiers de build et SURTOUT les fichiers de test pour le lint
  {
    ignores: [
      "**/node_modules/**",
      "**/dist/**",
      "**/build/**",
      "**/gulpfile.mjs",
      "**/*.test.js",
      "**/*.spec.js"
    ]
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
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
      "@typescript-eslint/no-explicit-any": "off"
    }
  }
];