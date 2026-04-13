import js from "@eslint/js";
import tseslint from "typescript-eslint";

export default [
  // 1. On définit ce qu'on ignore en premier
  {
    ignores: [
      "**/node_modules/**",
      "**/dist/**",
      "**/build/**",
      "**/gulpfile.mjs"
    ]
  },
  // 2. Config de base pour JS
  js.configs.recommended,
  // 3. Config pour TypeScript (sans vérification de projet stricte pour éviter les crashs)
  ...tseslint.configs.recommended,
  {
    files: ["**/*.ts", "**/*.tsx"],
    languageOptions: {
      parser: tseslint.parser,
      sourceType: "module",
    },
    rules: {
      "@typescript-eslint/no-explicit-any": "off", // Moins de sévérité pour le rendu
      "no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": "off"
    }
  },
  // 4. On désactive les erreurs bloquantes pour tout le monde
  {
    rules: {
      "no-undef": "off",
      "no-console": "off"
    }
  }
];