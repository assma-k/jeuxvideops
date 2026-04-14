import js from "@eslint/js";
import tseslint from "typescript-eslint";

export default [
  // 1. On ignore les dossiers de build, le gulpfile ET les fichiers de test pour le lint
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
      // --- DESACTIVATION DU STYLE (Les erreurs "Insert ·", "Delete ⏎") ---
      "indent": "off",
      "semi": "off",
      "quotes": "off",
      "eol-last": "off",
      "no-trailing-spaces": "off",
      "comma-dangle": "off",
      "sort-imports": "off",
      
      // --- DESACTIVATION DE LA LOGIQUE NON CRITIQUE ---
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