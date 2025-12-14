import tsPlugin from "@typescript-eslint/eslint-plugin";
import tsParser from "@typescript-eslint/parser";
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettierConfig from "eslint-config-prettier";
import prettierPlugin from "eslint-plugin-prettier";
import reactPlugin from "eslint-plugin-react";
import simpleImportSort from "eslint-plugin-simple-import-sort";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,

  // ------------------------------------
  // 🟦 TypeScript-specific rules
  // ------------------------------------
  {
    files: ["**/*.ts", "**/*.tsx"],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        project: "./tsconfig.json",
        tsconfigRootDir: import.meta.dirname,
      },
    },
    plugins: {
      "@typescript-eslint": tsPlugin,
    },
    rules: {
      // Disable JS version in favor of TS version
      "no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/consistent-type-imports": "warn",
      "@typescript-eslint/no-floating-promises": "error",
      "@typescript-eslint/ban-ts-comment": "warn",
      "@typescript-eslint/no-non-null-assertion": "warn",
    },
  },

  // ------------------------------------
  // 🟨 JavaScript-only rules
  // ------------------------------------
  {
    files: ["**/*.js", "**/*.jsx"],
    rules: {
      "no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
        },
      ],
    },
  },

  // ------------------------------------
  // 🧠 Code quality, React & formatting
  // ------------------------------------
  {
    plugins: {
      prettier: prettierPlugin,
      "simple-import-sort": simpleImportSort,
      react: reactPlugin,
    },
    rules: {
      // ----------------------------
      // ✨ Prettier
      // ----------------------------
      "prettier/prettier": "warn",

      // ----------------------------
      // 🧠 Code Quality & Safety
      // ----------------------------
      "no-undef": "error",
      "no-debugger": "error",
      "no-redeclare": "error",
      "no-dupe-keys": "error",
      "no-extra-semi": "error",
      "no-unreachable": "error",
      "no-unsafe-finally": "error",
      "no-constant-condition": "warn",
      "no-empty-function": "warn",
      "no-console": ["warn", { allow: ["warn", "error"] }],

      // ----------------------------
      // ⚛️ React / JSX Best Practices
      // ----------------------------
      "react/self-closing-comp": "warn",
      "react/jsx-no-useless-fragment": "warn",
      "react/jsx-key": "error",
      "react/jsx-boolean-value": ["warn", "never"],
      "react/no-array-index-key": "warn",

      // ----------------------------
      // 🔄 Import Sorting (Auto-fix)
      // ----------------------------
      "simple-import-sort/imports": "error",
      "simple-import-sort/exports": "error",

      // ----------------------------
      // ✨ Modern JavaScript
      // ----------------------------
      "prefer-const": "error",
      "arrow-body-style": ["warn", "as-needed"],
      "object-shorthand": "warn",
      "no-var": "error",

      // ----------------------------
      // 🛡️ Logical Bug Prevention
      // ----------------------------
      eqeqeq: ["error", "always"],
      curly: ["error", "all"],
      "default-case": "warn",
      "no-fallthrough": "error",

      // ----------------------------
      // 🚀 Next.js Specific
      // ----------------------------
      "@next/next/no-img-element": "warn",
      "@next/next/no-html-link-for-pages": "off", // App Router
    },
  },

  // ------------------------------------
  // ❌ Disable ESLint rules conflicting with Prettier
  // ------------------------------------
  prettierConfig,

  // ------------------------------------
  // 🚫 Global ignores
  // ------------------------------------
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);

export default eslintConfig;
