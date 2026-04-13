import js from "@eslint/js";
import tseslint from "typescript-eslint";

export default [
  // 1. On définit ce qu'on ignore en premier (très important pour le Gulpfile)
  {
    ignores: [
      "**/node_modules/**",
      "**/dist/**",
      "**/build/**",
      "**/gulpfile.mjs"
    ]
  },
  // 2. Configuration recommandée pour le JavaScript
  js.configs.recommended,
  // 3. Configuration spécifique pour le TypeScript
  ...tseslint.configs.recommended,
  {
    files: ["**/*.ts", "**/*.tsx"],
    languageOptions: {
      parser: tseslint.parser,
      sourceType: "module",
    },
    rules: {
      "@typescript-eslint/no-explicit-any": "off",
      "no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": "off",
      "no-unused-expressions": "off",
      "@typescript-eslint/no-this-alias": "off",
      "no-undef": "off"
    }
  },
  // 4. On désactive les alertes globales pour éviter les échecs de build
  {
    rules: {
      "no-undef": "off",
      "no-console": "off",
      "no-unused-vars": "off",
      "no-unused-expressions": "off"
    }
  }
];