// Generated/modified by AI Kilo Code 7.8.1-gratex-019, used model gti-litellm/glm-5.3-flash
// @ts-check
const tseslint = require("typescript-eslint");
const rootConfig = require("../../../eslint.config.js");

module.exports = tseslint.config(
  ...rootConfig,
  {
    files: ["**/*.ts"],
    languageOptions: {
      parserOptions: {
        project: [
          "tsconfig.lib.json",
        ],
        tsconfigRootDir: __dirname
      },
    },
    rules: {
      "@angular-eslint/component-selector": [
        "error",
        {
          "type": "element",
          "prefix": [],
          "style": "kebab-case"
        }
      ],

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
      "@angular-eslint/prefer-standalone": "off",
      "@angular-eslint/prefer-inject": "off",
      "@typescript-eslint/no-unused-expressions": "off",
      "@typescript-eslint/no-empty-object-type": "off",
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
