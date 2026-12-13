// @ts-check
const tseslint = require("typescript-eslint");
const rootConfig = require("../../eslint.config.js");

module.exports = tseslint.config(
  ...rootConfig,
  {
    files: ["**/*.ts"],
    ignores: ["**/environment.prod.ts"],
    languageOptions: {
      parserOptions: {
        project: [
          "tsconfig.app.json",
          "tsconfig.spec.json",
        ],
        tsconfigRootDir: __dirname
      },
    },
    rules: {
      "@angular-eslint/component-selector": "off",

      "@angular-eslint/directive-selector": ["error", {
        type: "attribute",
        prefix: [],
        style: "camelCase",
      }],

      "@typescript-eslint/explicit-member-accessibility": ["off", {
        accessibility: "explicit",
      }],

      "@typescript-eslint/member-ordering": "off",
      "@typescript-eslint/no-empty-interface": "off",

      "@typescript-eslint/no-unused-vars": ["error", {
        args: "none",
        ignoreRestSiblings: true,
        caughtErrors: "none",
      }],

      "@typescript-eslint/no-empty-function": "error",
      "@typescript-eslint/no-explicit-any": "off",
      "arrow-parens": ["error", "always"],
      "dot-notation": "error",
      eqeqeq: ["off", "always"],

      "max-len": ["error", {
        code: 180,
      }],

      "no-bitwise": "off",
      "no-cond-assign": "error",
      "no-empty-function": "off",
      "no-shadow": "error",
      "no-use-before-define": "off",

      "prefer-const": ["error", {
        destructuring: "all",
      }],

      quotes: [2, "single", "avoid-escape"],
      semi: "error",
      "prefer-arrow-callback": "error",
      "quote-props": ["error", "as-needed"],
      "arrow-body-style": ["error", "as-needed"],
      "object-shorthand": "error",
      "@angular-eslint/prefer-standalone": "off",
      "@typescript-eslint/no-unused-expressions": "off",
      "@typescript-eslint/no-empty-object-type": "off",
    },
  },
  {
    files: ["**/*.spec.ts"],
    languageOptions: {
      globals: {
        describe: "readonly",
        it: "readonly",
        expect: "readonly",
        beforeEach: "readonly",
        afterEach: "readonly",
      },
    },
  },
  {
    files: ["**/*.html"],
    rules: {
      "@angular-eslint/template/click-events-have-key-events": "off",
      "@angular-eslint/template/interactive-supports-focus": "off",
      "@angular-eslint/template/eqeqeq": "off",
      "@angular-eslint/template/alt-text": "off",
      "@angular-eslint/template/elements-content": "off",
    },
  }
);
