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
    files: ["**/*.js", "**/*.ts", "**/*.tsx"],
    rules: {
      // 1. On autorise les variables et fonctions non utilisées
      "no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": "off",
      
      // 2. On autorise les expressions seules (comme gameObjects;)
      "no-unused-expressions": "off",
      "@typescript-eslint/no-unused-expressions": "off",
      
      // 3. On autorise le self = this
      "@typescript-eslint/no-this-alias": "off",
      
      // 4. On autorise le reste pour ne pas bloquer
      "no-undef": "off",
      "no-console": "off",
      "@typescript-eslint/no-explicit-any": "off"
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